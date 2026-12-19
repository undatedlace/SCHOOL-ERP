/**
 * The user guide is written as data, so the page, its role filter and its tests all read one source.
 * It is plain text for non-technical readers: short sentences, steps in order, the real button names.
 */

/** The kinds of person who use the system. Parents and students share one: a family signs in with the student's login. */
export type RoleKey =
  'SUPER_ADMIN' | 'SCHOOL_ADMIN' | 'OFFICE_STAFF' | 'ACCOUNTANT' | 'TEACHER' | 'STAFF' | 'FAMILY';

export const ROLE_ORDER: RoleKey[] = [
  'SUPER_ADMIN',
  'SCHOOL_ADMIN',
  'OFFICE_STAFF',
  'ACCOUNTANT',
  'TEACHER',
  'STAFF',
  'FAMILY',
];

export const ROLE_LABEL: Record<RoleKey, string> = {
  SUPER_ADMIN: 'Super Admin',
  SCHOOL_ADMIN: 'School Admin',
  OFFICE_STAFF: 'Office staff',
  ACCOUNTANT: 'Accountant',
  TEACHER: 'Teacher',
  STAFF: 'Other staff',
  FAMILY: 'Parent or student',
};

/** One line on who each role is, shown when a role is chosen. */
export const ROLE_ABOUT: Record<RoleKey, string> = {
  SUPER_ADMIN:
    'The trustees. Can do everything. Only the Super Admin sets up school settings, makes other administrators, reads the audit log, reverses payments and gives fee concessions.',
  SCHOOL_ADMIN:
    'The principal or management. Runs the school day to day. Can do everything except the few things only the Super Admin can do.',
  OFFICE_STAFF:
    'The front office. Looks after admissions and student records, and gives families their logins.',
  ACCOUNTANT: 'The accounts office. Looks after fees and payments.',
  TEACHER:
    'Teaching staff. Takes attendance, sets homework and tests, enters marks and writes to families for their own classes.',
  STAFF: 'Other staff, such as clerks and helpers. Can see their own details, leave and notices.',
  FAMILY:
    'Parents and students. A family signs in with the student login and can only see that student.',
};

/** How much a role can do in a part of the system. Always written in words too, never colour alone. */
export type Level = 'full' | 'some' | 'view' | 'own';

export const LEVEL_LABEL: Record<Level, string> = {
  full: 'Full',
  some: 'Some',
  view: 'View',
  own: 'Own',
};

export interface Access {
  level: Level;
  /** What this role can and cannot do here, in one sentence. */
  note: string;
  /** When the steps for this role are written in another module, its id. */
  see?: string;
}

export interface GuideImage {
  /** File name without extension, in `public/guide/` (served as `/guide/<file>.webp`). */
  file: string;
  alt: string;
  caption?: string;
}

export interface GuideTask {
  title: string;
  /** Who this task is for. Leave out when it is for everyone who can use the module. */
  roles?: RoleKey[];
  /** Steps in order. `**bold**` marks a button, tab or menu name exactly as it is on screen. */
  steps: string[];
  image?: GuideImage;
  /** One helpful extra line. */
  tip?: string;
}

export type GroupId = 'start' | 'people' | 'school' | 'money' | 'talk' | 'admin' | 'family';

export interface GuideGroup {
  id: GroupId;
  title: string;
}

export interface GuideModule {
  id: string;
  group: GroupId;
  title: string;
  /** What it is for, in one or two plain sentences. */
  summary: string;
  /** An icon name from the app's icon set. */
  icon: string;
  /** Where to find it, as the words on the menu: "Admissions, Applications". */
  where: string;
  /** A link to open the page, shown only to people who may open it. */
  link?: { path: string; permission?: string; anyPermission?: string[] };
  /** Who can use it. A role not listed here cannot. */
  who: Partial<Record<RoleKey, Access>>;
  tasks: GuideTask[];
  /** Things worth knowing. */
  good?: string[];
}

/** A small helper so the content reads clearly. */
export const access = (level: Level, note: string, see?: string): Access =>
  see ? { level, note, see } : { level, note };

export const ADMINS: RoleKey[] = ['SUPER_ADMIN', 'SCHOOL_ADMIN'];
export const ALL_STAFF: RoleKey[] = [
  'SUPER_ADMIN',
  'SCHOOL_ADMIN',
  'OFFICE_STAFF',
  'ACCOUNTANT',
  'TEACHER',
  'STAFF',
];

/** Both administrators get the same note in most places. */
export function admins(level: Level, note: string): Partial<Record<RoleKey, Access>> {
  return { SUPER_ADMIN: access(level, note), SCHOOL_ADMIN: access(level, note) };
}

export const GROUPS: GuideGroup[] = [
  { id: 'start', title: 'Getting started' },
  { id: 'people', title: 'Admissions, students and staff' },
  { id: 'school', title: 'Running the school day' },
  { id: 'money', title: 'Fees' },
  { id: 'talk', title: 'Notices and messages' },
  { id: 'admin', title: 'Settings' },
  { id: 'family', title: 'For parents and students' },
];

/** Does this module have anything for the role? */
export function moduleFor(m: GuideModule, role: RoleKey | null): boolean {
  return role === null || m.who[role] !== undefined;
}

/** The tasks of a module that apply to the role. */
export function tasksFor(m: GuideModule, role: RoleKey | null): GuideTask[] {
  return m.tasks.filter((t) => role === null || !t.roles || t.roles.includes(role));
}
