import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { NAV_ENTRIES, visibleEntries } from '../../core/nav';
import { GuidePage } from './guide-page';
import { GROUPS, ROLE_ORDER, tasksFor } from './guide-types';
import { GUIDE_MODULES, roleFromAccount, textParts, visibleModules } from './guide-utils';

/**
 * The picture files on disk. The web project has no Node type definitions (and needs none), so the
 * file system is reached through a dynamic import: the tests run in Node, the app never does.
 */
async function pictureFiles(): Promise<Set<string>> {
  const nodeFs = 'node:fs';
  const fs = (await import(/* @vite-ignore */ nodeFs)) as { readdirSync(p: string): string[] };
  const cwd = (globalThis as unknown as { process: { cwd(): string } }).process.cwd();
  return new Set(fs.readdirSync(`${cwd}/public/guide`).filter((f) => !f.startsWith('.')));
}

describe('the guide content', () => {
  it('has unique topic ids, in known groups, with the words a reader needs', () => {
    const ids = GUIDE_MODULES.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const m of GUIDE_MODULES) {
      expect(
        GROUPS.map((g) => g.id),
        m.id,
      ).toContain(m.group);
      expect(m.title.trim(), m.id).not.toBe('');
      expect(m.summary.trim(), m.id).not.toBe('');
      expect(m.where.trim(), m.id).not.toBe('');
      expect(m.tasks.length, m.id).toBeGreaterThan(0);
      expect(Object.keys(m.who).length, m.id).toBeGreaterThan(0);
    }
  });

  it('has steps in every task, and every ** mark is closed', () => {
    for (const m of GUIDE_MODULES) {
      for (const t of m.tasks) {
        expect(t.steps.length, `${m.id}: ${t.title}`).toBeGreaterThan(0);
        for (const s of t.steps) {
          expect(s.trim(), `${m.id}: ${t.title}`).not.toBe('');
          expect(s.split('**').length % 2, `${m.id}: ${s}`).toBe(1);
        }
      }
    }
  });

  it('gives every role listed for a topic something to read there', () => {
    for (const m of GUIDE_MODULES) {
      for (const role of ROLE_ORDER) {
        const access = m.who[role];
        if (!access) continue;
        if (tasksFor(m, role).length > 0) continue;
        // No steps for this role here: the steps must be pointed to, in a topic that has them.
        const target = GUIDE_MODULES.find((x) => x.id === access.see);
        expect(target, `${m.id} has no steps for ${role} and no pointer`).toBeDefined();
        expect(tasksFor(target!, role).length, `${m.id} points to ${access.see}`).toBeGreaterThan(
          0,
        );
      }
    }
  });

  it('never writes a task for a role that cannot use the topic', () => {
    for (const m of GUIDE_MODULES) {
      for (const t of m.tasks) {
        for (const r of t.roles ?? []) {
          expect(m.who[r], `${m.id}: "${t.title}" is for ${r}`).toBeDefined();
        }
        // The task must reach somebody.
        const readers = ROLE_ORDER.filter((r) => m.who[r] && (!t.roles || t.roles.includes(r)));
        expect(readers.length, `${m.id}: "${t.title}" reaches nobody`).toBeGreaterThan(0);
      }
    }
  });

  it('has a picture file for every picture named, with a description, and no stray files', async () => {
    const onDisk = await pictureFiles();
    const named = new Set<string>();
    for (const m of GUIDE_MODULES) {
      for (const t of m.tasks) {
        if (!t.image) continue;
        expect(t.image.alt.trim(), `${m.id}: ${t.image.file}`).not.toBe('');
        expect(onDisk.has(`${t.image.file}.webp`), `missing ${t.image.file}.webp`).toBe(true);
        named.add(`${t.image.file}.webp`);
      }
    }
    expect([...onDisk].filter((f) => !named.has(f))).toEqual([]);
  });

  it('opens a page only where the menu would: every link points at a real page', () => {
    const known = new Set(
      NAV_ENTRIES.flatMap((e) => (e.item ? [e.item] : (e.items ?? []))).map((i) => i.path),
    );
    // Pages that are not on the menu, or are the family pages.
    const extra = new Set([
      '/portal',
      '/portal/attendance',
      '/portal/fees',
      '/portal/absence',
      '/portal/messages',
    ]);
    for (const m of GUIDE_MODULES) {
      if (!m.link) continue;
      expect(known.has(m.link.path) || extra.has(m.link.path), `${m.id}: ${m.link.path}`).toBe(
        true,
      );
    }
  });
});

describe('the guide helpers', () => {
  it('picks the strongest role on an account, and family for parents and students', () => {
    expect(roleFromAccount(['TEACHER', 'SCHOOL_ADMIN'])).toBe('SCHOOL_ADMIN');
    expect(roleFromAccount(['SUPER_ADMIN'])).toBe('SUPER_ADMIN');
    expect(roleFromAccount(['STAFF'])).toBe('STAFF');
    expect(roleFromAccount(['PARENT'])).toBe('FAMILY');
    expect(roleFromAccount(['STUDENT'])).toBe('FAMILY');
    expect(roleFromAccount([])).toBe('FAMILY');
  });

  it('splits bold words without any HTML', () => {
    expect(textParts('Click **Save** now')).toEqual([
      { text: 'Click ', bold: false },
      { text: 'Save', bold: true },
      { text: ' now', bold: false },
    ]);
    expect(textParts('<b>x</b>')[0]).toEqual({ text: '<b>x</b>', bold: false });
  });

  it('shows each role only the topics it can use', () => {
    const accountant = visibleModules('ACCOUNTANT', '').map((m) => m.id);
    expect(accountant).toContain('fee-collect');
    expect(accountant).not.toContain('promotion');
    expect(accountant).not.toContain('audit-log');
    const teacher = visibleModules('TEACHER', '').map((m) => m.id);
    expect(teacher).toContain('homework');
    expect(teacher).not.toContain('fee-setup');
    // The audit log is for the Super Admin alone.
    expect(visibleModules('SCHOOL_ADMIN', '').map((m) => m.id)).not.toContain('audit-log');
    expect(visibleModules('SUPER_ADMIN', '').map((m) => m.id)).toContain('audit-log');
    expect(visibleModules(null, '').length).toBe(GUIDE_MODULES.length);
  });

  it('lists only topics with steps for a family, not the staff topics that merely mention them', () => {
    const family = visibleModules('FAMILY', '').map((m) => m.id);
    expect(family).toContain('family-fees');
    expect(family).toContain('family-learning');
    expect(family).toContain('mobile-app');
    // The staff versions of these have no steps for a family; their steps are in the family topics.
    for (const staffOnly of [
      'students',
      'attendance',
      'homework',
      'results',
      'fee-collect',
      'student-leave',
    ]) {
      expect(family, staffOnly).not.toContain(staffOnly);
    }
    // Every topic a family sees has steps written for a family.
    for (const id of family) {
      const m = GUIDE_MODULES.find((x) => x.id === id)!;
      expect(tasksFor(m, 'FAMILY').length, id).toBeGreaterThan(0);
    }
  });

  it('keeps tasks for the right role: only the Super Admin reverses a payment', () => {
    const fees = GUIDE_MODULES.find((m) => m.id === 'fee-collect')!;
    const titles = (r: Parameters<typeof tasksFor>[1]) => tasksFor(fees, r).map((t) => t.title);
    expect(titles('SUPER_ADMIN')).toContain('Reverse a wrong payment');
    expect(titles('SCHOOL_ADMIN')).not.toContain('Reverse a wrong payment');
    expect(titles('ACCOUNTANT')).not.toContain('Reverse a wrong payment');
    expect(titles('ACCOUNTANT')).toContain('Record a payment');
  });

  it('finds topics by a word in the steps', () => {
    const found = visibleModules('TEACHER', 'handed in').map((m) => m.id);
    expect(found).toContain('homework');
    expect(visibleModules('TEACHER', 'zzzzqqqq')).toEqual([]);
  });

  it('is on the menu for everyone', () => {
    const entries = visibleEntries(NAV_ENTRIES, () => false).map((e) => e.label);
    expect(entries).toContain('User guide');
  });
});

describe('the guide page', () => {
  function setup(roles: string[], permissions: string[] = []) {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const auth = TestBed.inject(AuthService);
    auth.clear();
    auth.me.set({ id: 'u', fullName: 'Test', roles, permissions, mustChangePassword: false });
    const fixture = TestBed.createComponent(GuidePage);
    fixture.detectChanges();
    return fixture;
  }

  it('opens for a teacher with the teacher view', () => {
    const el: HTMLElement = setup(['TEACHER']).nativeElement;
    const text = el.textContent ?? '';
    expect(text).toContain('User guide');
    expect(text).toContain('Take attendance for a class');
    expect(text).not.toContain('Reverse a wrong payment');
    // Pictures load lazily and say what they show.
    const img = el.querySelector('img');
    expect(img?.getAttribute('loading')).toBe('lazy');
    expect(img?.getAttribute('alt')?.length).toBeGreaterThan(5);
  });

  it('opens for a parent with the family guide and no role chooser', () => {
    const el: HTMLElement = setup(['PARENT']).nativeElement;
    const text = el.textContent ?? '';
    expect(text).toContain('This guide is for parents and students');
    expect(text).toContain('Report an absence');
    expect(text).not.toContain('Year-end promotion');
    expect(el.querySelector('p-selectbutton')).toBeNull();
  });

  it('shows "Open this page" only to people who may open it', () => {
    const withIt = setup(['SCHOOL_ADMIN'], ['admissions.read']).nativeElement as HTMLElement;
    const links = Array.from(withIt.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(links).toContain('/app/admissions');
    TestBed.resetTestingModule();
    const without = setup(['SCHOOL_ADMIN'], []).nativeElement as HTMLElement;
    const none = Array.from(without.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(none).not.toContain('/app/admissions');
  });
});
