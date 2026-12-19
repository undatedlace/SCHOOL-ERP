/**
 * Takes the pictures used by the user guide (web/public/guide/*.webp).
 *
 * It signs in as each kind of person on a running copy of the app, opens each page, draws numbered
 * markers that match the steps in the guide, and saves a small WebP file. Run it again whenever a
 * screen shown in the guide changes. How to run it: docs/user-guide.md.
 *
 *   GUIDE_BASE=http://localhost:4200 DEMO_PASSWORD='...' node web/scripts/guide-shots.mjs [name ...]
 *
 * Use a DEMO database only. The pictures show whatever data is on screen, and GUIDE_PREPARE=1 adds
 * sample homework and payments.
 */
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { chromium } from 'playwright-core';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const require = createRequire(ROOT + 'api/package.json');
const sharp = require('sharp');
const OUT = ROOT + 'web/public/guide';

const BASE = process.env.GUIDE_BASE ?? 'http://localhost:4200';
const PW = process.env.DEMO_PASSWORD;
const CHROME =
  process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!PW) {
  console.error('Set DEMO_PASSWORD to the password of the demo logins (see docs/ppe-render.md).');
  process.exit(1);
}
const USERS = {
  admin: process.env.GUIDE_ADMIN_EMAIL ?? 'admin@school.local',
  principal: 'principal@demo.school',
  accountant: 'accounts@demo.school',
  office: 'office@demo.school',
  teacher: 'teacher@demo.school',
  parent: '9000000001',
};
const launch = () => chromium.launch({ executablePath: CHROME, headless: true });
const only = process.argv.slice(2);
const DESK = { width: 1280, height: 800 };
const PHONE = { width: 390, height: 844 };

const b = await launch();
const sessions = {};
async function login(who, vp, dsf = 1) {
  const ctx = await b.newContext({
    viewport: vp,
    deviceScaleFactor: dsf,
    locale: 'en-IN',
    timezoneId: 'Asia/Kolkata',
    ...(vp === PHONE ? { isMobile: false, hasTouch: false } : {}),
  });
  const page = await ctx.newPage();
  await page.goto(BASE + '/login');
  await page.waitForSelector('input');
  await page.locator('input').nth(0).fill(USERS[who]);
  await page.locator('input[type=password]').first().fill(PW);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForURL(/\/(app|portal)/, { timeout: 20000 });
  await page.waitForLoadState('networkidle');
  return { ctx, page };
}
async function as(who) {
  if (!sessions[who])
    sessions[who] = await login(who, who === 'parent' ? PHONE : DESK, who === 'parent' ? 2 : 1);
  return sessions[who].page;
}
async function go(page, p, wait = 900) {
  await page.goto(BASE + p);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(wait);
}
async function mark(page, items) {
  const vp = page.viewportSize();
  const boxes = [];
  for (const [n, loc] of items) {
    try {
      const l = (typeof loc === 'string' ? page.locator(loc) : loc).first();
      const bx = await l.boundingBox({ timeout: 4000 });
      if (!bx) {
        console.log('  NO BOX for mark', n);
        continue;
      }
      if (bx.y > vp.height - 4 || bx.x > vp.width)
        console.log('  OFFSCREEN mark', n, Math.round(bx.y));
      boxes.push({ n, ...bx });
    } catch (e) {
      console.log('  MARK FAILED', n, String(e).split('\n')[0].slice(0, 100));
    }
  }
  await page.evaluate((boxes) => {
    for (const b of boxes) {
      const o = document.createElement('div');
      o.style.cssText = `position:fixed;left:${b.x - 3}px;top:${b.y - 3}px;width:${b.width + 6}px;height:${b.height + 6}px;border:3px solid #e3a52b;border-radius:8px;pointer-events:none;z-index:2147483646`;
      const c = document.createElement('div');
      c.textContent = String(b.n);
      const small = b.width < 240 && b.height < 60;
      const outside = b.x >= 40;
      const cl = small ? b.x - 12 : outside ? b.x - 36 : b.x + 8;
      const ct = small
        ? b.y - 14
        : b.height < 60
          ? b.y + b.height / 2 - 13
          : b.y + (outside ? 4 : 8);
      c.style.cssText = `position:fixed;left:${cl}px;top:${Math.max(4, ct)}px;width:26px;height:26px;border-radius:50%;background:#0e5e61;color:#fff;border:2px solid #fff;font:700 14px system-ui,sans-serif;display:grid;place-items:center;box-shadow:0 1px 5px rgba(0,0,0,.45);pointer-events:none;z-index:2147483647`;
      document.body.append(o, c);
    }
  }, boxes);
}
async function save(page, name) {
  const buf = await page.screenshot({ type: 'png' });
  await sharp(buf).webp({ quality: 80 }).toFile(`${OUT}/${name}.webp`);
  console.log('saved', name);
  await page.evaluate(() =>
    document
      .querySelectorAll('body > div[style*="2147483646"], body > div[style*="2147483647"]')
      .forEach((e) => e.remove()),
  );
}
const tall = async (page, h) => page.setViewportSize({ width: 1280, height: h });
const normal = async (page) => page.setViewportSize(DESK);
const exact = (page, name) => page.getByRole('button', { name: new RegExp('^' + name + '(?!d)') });
const btn = (page, name) => page.getByRole('button', { name });
const dlg = (page) => page.locator('[role=dialog]').last();
const closeDlg = async (page) => {
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
};
const card = (page, heading) =>
  page
    .getByText(heading, { exact: true })
    .first()
    .locator('xpath=ancestor::*[contains(@class,"rounded-xl")][1]');

const SHOTS = {
  async login() {
    const ctx = await b.newContext({ viewport: DESK, locale: 'en-IN' });
    const page = await ctx.newPage();
    await page.goto(BASE + '/login');
    await page.waitForSelector('input');
    await page.waitForTimeout(600);
    await mark(page, [
      [2, page.locator('input').first()],
      [3, page.locator('input[type=password]').first()],
      [4, btn(page, 'Sign in')],
    ]);
    await save(page, 'login');
    await ctx.close();
  },
  async 'find-way'() {
    const p = await as('principal');
    await go(p, '/app/dashboard');
    await mark(p, [
      [1, p.locator('aside').first()],
      [4, btn(p, 'Collapse the menu')],
    ]);
    await save(p, 'find-way');
  },
  async dashboard() {
    const p = await as('principal');
    await go(p, '/app/dashboard');
    await mark(p, [
      [1, p.locator('app-stat-tile').first().locator('..')],
      [2, card(p, 'Recent applications')],
      [4, btn(p, 'Record payment')],
    ]);
    await save(p, 'dashboard');
  },
  async 'admissions-list'() {
    const p = await as('principal');
    await go(p, '/app/admissions');
    await mark(p, [
      [2, p.locator('p-selectbutton').first()],
      [3, p.locator('main input').first()],
      [4, p.locator('main a[href*="/app/admissions/"]').first()],
    ]);
    await save(p, 'admissions-list');
  },
  async 'admissions-new'() {
    const p = await as('principal');
    await go(p, '/app/admissions/new');
    await mark(p, [
      [
        3,
        p
          .getByText('Class applied for')
          .first()
          .locator('xpath=ancestor::*[self::div or self::label][1]'),
      ],
    ]);
    await save(p, 'admissions-new');
  },
  async 'admissions-detail'() {
    const p = await as('principal');
    await go(p, '/app/admissions');
    await p.getByText('Sara Shaikh').first().click();
    await p.waitForLoadState('networkidle');
    await p.waitForTimeout(900);
    await mark(p, [
      [2, btn(p, 'Start review')],
      [3, btn(p, 'Grant admission')],
      [4, btn(p, 'Refuse')],
      [5, btn(p, 'Mark as withdrawn')],
    ]);
    await save(p, 'admissions-detail');
  },
  async 'admissions-admit'() {
    const p = await as('principal');
    await go(p, '/app/admissions');
    await p.getByText('Zayd Reddy').first().click();
    await p.waitForLoadState('networkidle');
    await p.waitForTimeout(800);
    await btn(p, 'Admit as student').click();
    await p.waitForTimeout(900);
    await mark(p, [
      [3, dlg(p).getByText('Division', { exact: false }).first()],
      [4, dlg(p).getByText('Parents and guardians').first()],
      [5, dlg(p).getByRole('button', { name: 'Admit student' })],
    ]);
    await save(p, 'admissions-admit');
    await closeDlg(p);
  },
  async forms() {
    const p = await as('principal');
    await go(p, '/app/settings/forms');
    await mark(p, [[2, p.locator('main a:has-text("Open")').first()]]);
    await save(p, 'forms');
  },
  async 'students-list'() {
    const p = await as('principal');
    await go(p, '/app/students');
    await mark(p, [
      [
        2,
        p
          .locator('main')
          .getByText('Nursery', { exact: true })
          .first()
          .locator('xpath=ancestor::*[contains(@class,"rounded")][1]'),
      ],
      [3, p.locator('main input').first()],
      [4, p.locator('main a[href*="/app/students/"]').first()],
    ]);
    await save(p, 'students-list');
  },
  async 'student-profile'() {
    const p = await as('principal');
    await go(p, '/app/students');
    await p.locator('main a[href*="/app/students/"]').first().click();
    await p.waitForTimeout(1600);
    await mark(p, [
      [1, p.locator('main h1').first()],
      [2, card(p, 'Details')],
      [
        3,
        p
          .locator('main')
          .getByText('Attendance', { exact: true })
          .first()
          .locator('xpath=ancestor::*[contains(@class,"rounded")][1]'),
      ],
    ]);
    await save(p, 'student-profile');
  },
  async 'student-leave'() {
    const p = await as('principal');
    await go(p, '/app/student-leave');
    await mark(p, [
      [2, p.getByText('Waiting', { exact: false }).first()],
      [3, exact(p, 'Approve')],
      [4, exact(p, 'Refuse')],
    ]);
    await save(p, 'student-leave');
  },
  async promotion() {
    const p = await as('principal');
    await go(p, '/app/promotion');
    await mark(p, [
      [3, p.locator('main [aria-label="Moving from"]').first()],
      [4, p.locator('main a:has-text("Open"), main button:has-text("Open")').first()],
    ]);
    await save(p, 'promotion');
  },
  async 'staff-add'() {
    const p = await as('principal');
    await tall(p, 1200);
    await go(p, '/app/staff');
    await btn(p, 'Add staff member').click();
    await p.waitForTimeout(800);
    await mark(p, [
      [3, dlg(p).getByText('Type of staff').first()],
      [4, dlg(p).getByText('Give this person a login').first()],
      [5, dlg(p).getByRole('button', { name: 'Save' })],
    ]);
    await save(p, 'staff-add');
    await closeDlg(p);
    await normal(p);
  },
  async 'staff-list'() {
    const p = await as('principal');
    await go(p, '/app/staff');
    await mark(p, [
      [
        1,
        p
          .locator('main')
          .getByText('Teacher', { exact: true })
          .first()
          .locator('xpath=ancestor::*[contains(@class,"rounded")][1]'),
      ],
      [2, p.locator('main input').first()],
      [3, p.locator('main a[href*="/app/staff/"]').first()],
    ]);
    await save(p, 'staff-list');
  },
  async 'my-leave'() {
    const p = await as('teacher');
    await go(p, '/app/my-leave');
    await mark(p, [[2, btn(p, 'Ask for leave')]]);
    await save(p, 'my-leave');
  },
  async 'leave-requests'() {
    const p = await as('principal');
    await go(p, '/app/leave');
    await mark(p, [
      [3, exact(p, 'Approve')],
      [4, exact(p, 'Refuse')],
    ]);
    await save(p, 'leave-requests');
  },
  async 'leave-settings'() {
    const p = await as('principal');
    await go(p, '/app/settings/leave');
    await mark(p, [
      [2, btn(p, 'Add a kind')],
      [4, btn(p, 'Save the allowance')],
    ]);
    await save(p, 'leave-settings');
  },
  async 'academic-setup'() {
    const p = await as('principal');
    await go(p, '/app/academic-setup');
    await mark(p, [
      [2, btn(p, 'Add academic year')],
      [3, btn(p, 'Make current')],
    ]);
    await save(p, 'academic-setup');
  },
  async 'attendance-register'() {
    const p = await as('teacher');
    await go(p, '/app/attendance');
    await p.getByText('Nursery-A').first().click();
    await p.waitForTimeout(1200);
    await mark(p, [
      [3, p.locator('main app-date-field').first()],
      [
        4,
        p
          .locator('main')
          .getByRole('button', { name: 'Present', exact: true })
          .first()
          .locator('xpath=..'),
      ],
      [5, btn(p, 'Mark everyone present')],
      [6, btn(p, 'Save attendance')],
    ]);
    await save(p, 'attendance-register');
  },
  async 'attendance-staff'() {
    const p = await as('principal');
    await go(p, '/app/staff-attendance');
    await mark(p, [
      [2, btn(p, 'Mark everyone present')],
      [3, btn(p, 'Save attendance')],
    ]);
    await save(p, 'attendance-staff');
  },
  async 'homework-new'() {
    const p = await as('teacher');
    await tall(p, 1000);
    await go(p, '/app/homework');
    await btn(p, 'Set homework').click();
    await p.waitForTimeout(900);
    await mark(p, [
      [3, dlg(p).getByText('Title').first()],
      [4, dlg(p).getByText('Attach a worksheet or picture').first()],
      [5, dlg(p).getByText('Students hand work in through the app').first()],
      [6, dlg(p).getByText('Who is it for?').first()],
      [7, dlg(p).getByRole('button', { name: 'Send to families' })],
    ]);
    await save(p, 'homework-new');
    await closeDlg(p);
    await normal(p);
  },
  async 'homework-list'() {
    const p = await as('teacher');
    await go(p, '/app/homework');
    await mark(p, [
      [1, exact(p, 'Hand-ins')],
      [2, exact(p, 'Change')],
    ]);
    await save(p, 'homework-list');
  },
  async 'marks-entry'() {
    const p = await as('principal');
    await go(p, '/app/results');
    await p.locator('main a[href*="/app/results/"]').first().click();
    await p.waitForLoadState('networkidle');
    await p.waitForTimeout(900);
    await mark(p, [
      [4, p.locator('main input').first()],
      [5, btn(p, 'Save marks')],
    ]);
    await save(p, 'marks-entry');
    await mark(p, [[3, btn(p, 'Publish results')]]);
    await save(p, 'results-publish');
  },
  async timetable() {
    const p = await as('principal');
    await go(p, '/app/timetable');
    await mark(p, [
      [
        2,
        p
          .getByText('Show the timetable for')
          .first()
          .locator('xpath=ancestor::*[self::div or self::section][1]'),
      ],
      [3, btn(p, 'This week')],
      [4, btn(p, 'Print')],
    ]);
    await save(p, 'timetable');
  },
  async 'my-timetable'() {
    const p = await as('teacher');
    await go(p, '/app/my-timetable');
    await save(p, 'my-timetable');
  },
  async 'timetable-today'() {
    const p = await as('principal');
    await go(p, '/app/timetable/today');
    await mark(p, [[2, btn(p, 'Next day')]]);
    await save(p, 'timetable-today');
  },
  async timings() {
    const p = await as('principal');
    await tall(p, 1250);
    await go(p, '/app/timetable/timings');
    await mark(p, [
      [2, btn(p, 'New timings')],
      [3, p.getByText('Work it out for me').first()],
      [4, btn(p, 'Save the rows')],
    ]);
    await save(p, 'timings');
    await normal(p);
  },
  async calendar() {
    const p = await as('principal');
    await go(p, '/app/calendar');
    await mark(p, [
      [2, p.locator('p-selectbutton').first()],
      [3, btn(p, 'Today')],
    ]);
    await save(p, 'calendar');
  },
  async 'fees-setup'() {
    const p = await as('principal');
    await go(p, '/app/fees/setup');
    await mark(p, [
      [2, p.getByRole('tab', { name: 'Kinds of fee' })],
      [3, btn(p, 'Edit')],
    ]);
    await save(p, 'fees-setup');
  },
  async 'student-fees'() {
    const p = await as('principal');
    await go(p, '/app/fees/dues');
    const href = await p.locator('main a[href*="/app/students/"]').first().getAttribute('href');
    await go(p, href + '?pay=1', 1800);
    await p.waitForTimeout(800);
    await mark(p, [
      [3, dlg(p).getByText('Amount received').first()],
      [4, dlg(p).getByText('Date').first()],
      [5, dlg(p).getByRole('button', { name: 'Save payment' })],
    ]);
    await save(p, 'student-fees');
    await closeDlg(p);
  },
  async 'fees-collection'() {
    const p = await as('principal');
    await go(p, '/app/fees/collection');
    await mark(p, [[2, btn(p, 'This month')]]);
    await save(p, 'fees-collection');
  },
  async 'fees-dues'() {
    const p = await as('principal');
    await go(p, '/app/fees/dues');
    await mark(p, [
      [3, p.locator('[aria-label="Show students by fee status"]')],
      [4, p.locator('[aria-label="Show fees for everyone, boys or girls"]')],
      [5, p.locator('[aria-label="Search students"]')],
    ]);
    await save(p, 'fees-dues');
  },
  async 'notice-new'() {
    const p = await as('principal');
    await go(p, '/app/notices');
    await btn(p, 'New notice').click();
    await p.waitForTimeout(800);
    await mark(p, [
      [2, dlg(p).getByText('Title').first()],
      [3, dlg(p).getByText('Send to').first()],
      [5, dlg(p).getByRole('button', { name: 'Send notice' })],
    ]);
    await save(p, 'notice-new');
    await closeDlg(p);
  },
  async messages() {
    const p = await as('teacher');
    await go(p, '/app/messages');
    await mark(p, [[1, btn(p, 'New message')]]);
    await save(p, 'messages');
  },
  async 'school-settings'() {
    const p = await as('admin');
    await tall(p, 1300);
    await go(p, '/app/settings/school');
    await mark(p, [
      [2, p.getByText('School name').first()],
      [3, p.getByText('ID prefix').first()],
      [4, p.getByRole('button', { name: 'Save' }).first()],
    ]);
    await save(p, 'school-settings');
    await normal(p);
  },
  async users() {
    const p = await as('principal');
    await go(p, '/app/settings/users');
    await mark(p, [[2, btn(p, 'Add user')]]);
    await save(p, 'users');
  },
  async 'staff-types'() {
    const p = await as('principal');
    await go(p, '/app/settings/staff-types');
    await mark(p, [
      [2, btn(p, 'Add a staff type')],
      [
        4,
        p
          .locator(
            'main a:has-text("Edit onboarding form"), main button:has-text("Edit onboarding form")',
          )
          .first(),
      ],
    ]);
    await save(p, 'staff-types');
  },
  async 'import-dialog'() {
    const p = await as('principal');
    await go(p, '/app/fees/dues');
    await btn(p, 'Import from Excel').click();
    await p.waitForTimeout(1000);
    await mark(p, [
      [3, btn(p, 'Download template')],
      [5, btn(p, 'Choose file and check')],
    ]);
    await save(p, 'import-dialog');
  },
  async 'audit-log'() {
    const p = await as('admin');
    await go(p, '/app/audit-log');
    await save(p, 'audit-log');
  },
  // Family pages (phone)
  async 'portal-home'() {
    const p = await as('parent');
    await go(p, '/portal');
    await mark(p, [
      [3, p.locator('nav[aria-label=Sections]')],
      [4, p.locator('app-notification-bell button').first()],
    ]);
    await save(p, 'portal-home');
  },
  async 'portal-fees'() {
    const p = await as('parent');
    await go(p, '/portal/fees', 1200);
    await save(p, 'portal-fees');
  },
  async 'portal-notices'() {
    const p = await as('parent');
    await go(p, '/portal/notices');
    await save(p, 'portal-notices');
  },
  async 'portal-attendance'() {
    const p = await as('parent');
    await go(p, '/portal/attendance', 2500);
    await save(p, 'portal-attendance');
  },
  async 'portal-timetable'() {
    const p = await as('parent');
    await go(p, '/portal/timetable', 2500);
    await save(p, 'portal-timetable');
  },
  async 'portal-homework'() {
    const p = await as('parent');
    await go(p, '/portal/homework', 2500);
    await save(p, 'portal-homework');
  },
  async 'portal-results'() {
    const p = await as('parent');
    await go(p, '/portal/results', 2500);
    await save(p, 'portal-results');
  },
  async 'portal-absence'() {
    const p = await as('parent');
    await go(p, '/portal/absence', 2500);
    await mark(p, [
      [2, p.getByText('First day').first()],
      [4, btn(p, 'Send to the school')],
    ]);
    await save(p, 'portal-absence');
  },
  async 'portal-messages'() {
    const p = await as('parent');
    await go(p, '/portal/messages', 2500);
    await save(p, 'portal-messages');
  },
};

/** Sample data the pictures need: one homework, and three payments received today. Demo databases only. */
async function prepare() {
  const t = await login('teacher', DESK);
  const aud = await (await t.ctx.request.get(BASE + '/api/homework/audiences')).json();
  const division = aud.divisions.find((d) => /Nursery/.test(d.label)) ?? aud.divisions[0];
  const dueOn = new Date(Date.now() + 3 * 864e5).toISOString().slice(0, 10);
  const made = await t.ctx.request.post(BASE + '/api/homework', {
    headers: { Origin: BASE, 'Content-Type': 'application/json' },
    data: {
      title: 'Draw your favourite animal',
      instructions:
        'Draw your favourite animal and colour it. Write its name under the picture.\nBring it to class on the day.',
      dueOn,
      handIn: true,
      divisionIds: [division.id],
    },
  });
  console.log('sample homework', made.status());
  await t.ctx.close();

  const a = await login('accountant', DESK);
  await go(a.page, '/app/fees/dues');
  const hrefs = await a.page
    .locator('main a[href*="/app/students/"]')
    .evaluateAll((els) => els.slice(0, 3).map((e) => e.getAttribute('href')));
  const plan = [
    ['Cash', '6000', null],
    ['UPI', '9000', 'UPI4821'],
    ['Cash', '4000', null],
  ];
  for (let i = 0; i < plan.length && hrefs[i]; i++) {
    const [mode, amount, ref] = plan[i];
    await go(a.page, hrefs[i] + '?pay=1', 1500);
    const d = a.page.locator('[role=dialog]').last();
    await d.locator('input').first().fill(amount);
    if (mode !== 'Cash') {
      await d.locator('p-select, .p-select').first().click();
      await a.page.getByRole('option', { name: mode }).click();
      await d.locator('input').nth(1).fill(ref);
    }
    await d.getByRole('button', { name: 'Save payment' }).click();
    await a.page.waitForTimeout(1500);
  }
  console.log('sample payments recorded');
  await a.ctx.close();
}

if (process.env.GUIDE_PREPARE === '1') await prepare();

for (const [name, fn] of Object.entries(SHOTS)) {
  if (
    only.length &&
    !only.some((o) => name === o || (o.endsWith('*') && name.startsWith(o.slice(0, -1))))
  )
    continue;
  try {
    await fn();
  } catch (e) {
    console.log('FAILED', name, String(e).split('\n')[0]);
  }
}
await b.close();
