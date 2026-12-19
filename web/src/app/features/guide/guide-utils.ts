import { PEOPLE_MODULES } from './content-people';
import { SCHOOL_MODULES } from './content-school';
import { MORE_MODULES } from './content-more';
import { GROUPS, GuideModule, RoleKey, moduleFor, tasksFor } from './guide-types';

/** Every module, in the order the groups are shown. */
export const GUIDE_MODULES: GuideModule[] = [...PEOPLE_MODULES, ...SCHOOL_MODULES, ...MORE_MODULES]
  .map((m, i) => ({ m, i }))
  .sort(
    (a, b) =>
      GROUPS.findIndex((g) => g.id === a.m.group) - GROUPS.findIndex((g) => g.id === b.m.group) ||
      a.i - b.i,
  )
  .map((x) => x.m);

/** Which guide role a person is, from the roles on their account. The most powerful one wins. */
export function roleFromAccount(roles: readonly string[]): RoleKey {
  const order: [string, RoleKey][] = [
    ['SUPER_ADMIN', 'SUPER_ADMIN'],
    ['SCHOOL_ADMIN', 'SCHOOL_ADMIN'],
    ['OFFICE_STAFF', 'OFFICE_STAFF'],
    ['ACCOUNTANT', 'ACCOUNTANT'],
    ['TEACHER', 'TEACHER'],
    ['STAFF', 'STAFF'],
  ];
  for (const [code, key] of order) if (roles.includes(code)) return key;
  return 'FAMILY';
}

/** Splits `text with **bold** words` so a template can show the bold parts without any HTML injection. */
export function textParts(text: string): { text: string; bold: boolean }[] {
  return text
    .split('**')
    .map((t, i) => ({ text: t, bold: i % 2 === 1 }))
    .filter((p) => p.text !== '');
}

/** The picture files are served from `/guide/`. */
export const imageSrc = (file: string) => `/guide/${file}.webp`;

/** Pictures of the family pages are taken at phone width. */
export const isPhoneShot = (file: string) => file.startsWith('portal-');

/** The modules to show for a role and a search. An empty search shows everything for the role. */
export function visibleModules(role: RoleKey | null, query: string): GuideModule[] {
  const q = query.trim().toLowerCase();
  return GUIDE_MODULES.filter((m) => {
    if (!moduleFor(m, role)) return false;
    // A topic with nothing to read for this role (its steps are in another topic) is left out of the list.
    if (role !== null && tasksFor(m, role).length === 0) return false;
    if (!q) return true;
    const haystack = [
      m.title,
      m.summary,
      m.where,
      ...tasksFor(m, role).flatMap((t) => [t.title, ...t.steps]),
    ]
      .join(' ')
      .toLowerCase()
      .replaceAll('**', '');
    return haystack.includes(q);
  });
}
