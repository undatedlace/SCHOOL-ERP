export interface NavItem {
  label: string;
  path: string;
  description: string;
  /** Hidden unless the user holds this permission. */
  permission?: string;
  /** Hidden unless the user holds at least one of these. */
  anyPermission?: string[];
  /** Hidden from anyone who holds this permission (for pages meant only for the people it does not cover). */
  hiddenWith?: string;
}

/** A sidebar entry: a single link (`item`) or a group that opens to show its pages (`items`). */
export interface NavEntry {
  label: string;
  icon: string;
  /** Where it sits in the sidebar: the overview at the top, the office's daily work, then administration. */
  section: 'overview' | 'office' | 'admin';
  /** Set for a single link. */
  item?: NavItem;
  /** Set for a group; the group is hidden when the user may open none of its pages. */
  items?: NavItem[];
}

/** The people who bring data in from Excel: the import history is theirs. */
export const IMPORT_PERMISSIONS = [
  'admissions.manage',
  'fees.structure.manage',
  'attendance.mark_all',
  'staff_attendance.manage',
  'timetable.manage',
];

const dashboard: NavItem = {
  label: 'Dashboard',
  path: '/app/dashboard',
  description: 'Your overview',
};
const calendar: NavItem = {
  label: 'Calendar',
  path: '/app/calendar',
  description: 'School events, holidays and exams, and what is coming up',
  permission: 'calendar.read',
};
const guide: NavItem = {
  label: 'User guide',
  path: '/app/guide',
  description: 'How to use each part of the system, step by step',
};
const academicSetup: NavItem = {
  label: 'Academic setup',
  path: '/app/academic-setup',
  description: 'Academic years, classes, divisions and subjects',
  permission: 'academics.read',
};
const admissions: NavItem = {
  label: 'Applications',
  path: '/app/admissions',
  description: 'Admission applications and decisions',
  permission: 'admissions.read',
};
const forms: NavItem = {
  label: 'Admission form',
  path: '/app/settings/forms',
  description: 'Change the questions on the admission form',
  permission: 'forms.manage',
};
const students: NavItem = {
  label: 'All students',
  path: '/app/students',
  description: 'Enrolled students, their classes and families',
  permission: 'students.read',
};
const promotion: NavItem = {
  label: 'Year-end promotion',
  path: '/app/promotion',
  description: 'Move each class into the next academic year',
  permission: 'students.promote',
};
const studentLeave: NavItem = {
  label: 'Student leave',
  path: '/app/student-leave',
  description: 'Absences reported by families: approve or refuse them',
  anyPermission: ['student_leave.decide', 'student_leave.read_all', 'student_leave.decide_all'],
};
const staff: NavItem = {
  label: 'All staff',
  path: '/app/staff',
  description: 'Teachers and other staff, their joining and leaving dates',
  permission: 'staff.read_all',
};
const attendance: NavItem = {
  label: 'Students',
  path: '/app/attendance',
  description: 'Mark the day for a division, and see attendance totals',
  permission: 'attendance.read',
};
const homework: NavItem = {
  label: 'Homework',
  path: '/app/homework',
  description: 'Set homework and assignments for your classes or individual students',
  permission: 'homework.manage',
};
const results: NavItem = {
  label: 'Tests and results',
  path: '/app/results',
  description: 'Set tests, enter marks and publish results to families',
  permission: 'marks.enter',
};
const staffAttendance: NavItem = {
  label: 'Staff',
  path: '/app/staff-attendance',
  description: 'Mark and review the attendance of teachers and other staff',
  permission: 'staff_attendance.read_all',
};
const myAttendance: NavItem = {
  label: 'My attendance',
  path: '/app/my-attendance',
  description: 'Your own attendance, day by day',
  permission: 'staff_attendance.read',
  hiddenWith: 'staff_attendance.read_all',
};
const feeDues: NavItem = {
  label: 'Fee dues',
  path: '/app/fees/dues',
  description: 'Who owes what, by class and student',
  permission: 'fees.read_all',
};
const feeCollection: NavItem = {
  label: 'Fee collection',
  path: '/app/fees/collection',
  description: 'Money received today or between two dates, with receipts',
  permission: 'fees.read_all',
};
const feeSetup: NavItem = {
  label: 'Fee setup',
  path: '/app/fees/setup',
  description: 'Kinds of fee, what each class pays, and when',
  permission: 'fees.read_all',
};
const messages: NavItem = {
  label: 'Messages',
  path: '/app/messages',
  description: 'Write to the families of your students, or read conversations as an administrator',
  anyPermission: ['messages.use', 'messages.read_all'],
};
const notices: NavItem = {
  label: 'Notices',
  path: '/app/notices',
  description: 'Messages from the school to staff, parents and students',
  permission: 'notices.read',
};
const users: NavItem = {
  label: 'Users',
  path: '/app/settings/users',
  description: 'Staff and parent accounts, roles and passwords',
  permission: 'users.manage',
};
const leaveRequests: NavItem = {
  label: 'Leave requests',
  path: '/app/leave',
  description: 'Approve staff leave and record leave for someone',
  permission: 'leave.manage',
};
const myLeave: NavItem = {
  label: 'My leave',
  path: '/app/my-leave',
  description: 'What you have left, and ask for leave',
  permission: 'leave.apply',
  hiddenWith: 'leave.manage',
};
const leaveSettings: NavItem = {
  label: 'Leave',
  path: '/app/settings/leave',
  description: 'Kinds of leave and days a year, set before the year starts',
  permission: 'leave.manage',
};
const staffTypes: NavItem = {
  label: 'Staff types',
  path: '/app/settings/staff-types',
  description: 'Teacher, clerk, peon and so on, each with its own onboarding form',
  permission: 'forms.manage',
};
const schoolSettings: NavItem = {
  label: 'School settings',
  path: '/app/settings/school',
  description: 'School name, address and contact details',
  permission: 'settings.manage',
};
const importHistory: NavItem = {
  label: 'Excel imports',
  path: '/app/settings/imports',
  description: 'Files brought in from Excel: what went in and what needs fixing',
  anyPermission: IMPORT_PERMISSIONS,
};
const auditLog: NavItem = {
  label: 'Audit log',
  path: '/app/audit-log',
  description: 'Who did what, and when',
  permission: 'audit.read',
};

const timetable: NavItem = {
  label: 'Timetable',
  path: '/app/timetable',
  description: 'The week for every class, and changes for single days',
  permission: 'timetable.read_all',
};
const dayChanges: NavItem = {
  label: 'Daily changes',
  path: '/app/timetable/today',
  description: 'Teachers on leave, substitutes and cancelled periods for a day',
  permission: 'timetable.manage',
};
const timings: NavItem = {
  label: 'Timings',
  path: '/app/timetable/timings',
  description: 'Period times, breaks and periods a day for each Std',
  permission: 'timetable.manage',
};
const myTimetable: NavItem = {
  label: 'My timetable',
  path: '/app/my-timetable',
  description: 'Your lessons this week, and periods you cover',
  permission: 'timetable.read',
  hiddenWith: 'timetable.manage',
};

/** The staff menu, grouped. Each page is also protected by a route guard and, above all, by the API. */
export const NAV_ENTRIES: NavEntry[] = [
  { label: 'Dashboard', icon: 'home', section: 'overview', item: dashboard },
  { label: 'Calendar', icon: 'calendar', section: 'overview', item: calendar },
  { label: 'User guide', icon: 'help', section: 'overview', item: guide },
  { label: 'Admissions', icon: 'clipboard', section: 'office', items: [admissions, forms] },
  {
    label: 'Students',
    icon: 'students',
    section: 'office',
    items: [students, studentLeave, promotion],
  },
  {
    label: 'Staff',
    icon: 'teachers',
    section: 'office',
    items: [staff, leaveRequests, myLeave],
  },
  {
    label: 'Academics',
    icon: 'book',
    section: 'office',
    items: [academicSetup, homework, results],
  },
  {
    label: 'Finance',
    icon: 'finance',
    section: 'office',
    items: [feeDues, feeCollection, feeSetup],
  },
  {
    label: 'Attendance',
    icon: 'attendance',
    section: 'office',
    items: [attendance, staffAttendance, myAttendance],
  },
  {
    label: 'Timetable',
    icon: 'clock',
    section: 'office',
    items: [timetable, myTimetable, dayChanges, timings],
  },
  { label: 'Messages', icon: 'mail', section: 'office', item: messages },
  { label: 'Notices', icon: 'notice', section: 'office', item: notices },
  {
    label: 'Settings',
    icon: 'settings',
    section: 'admin',
    items: [schoolSettings, users, staffTypes, leaveSettings, importHistory, auditLog],
  },
];

/** Every page, flat (used for the dashboard shortcuts). */
export const NAV: NavItem[] = NAV_ENTRIES.flatMap((e) => (e.item ? [e.item] : (e.items ?? [])));

/** The entries a user may see: pages they may not open are dropped, and so are empty groups. */
export function visibleEntries(
  entries: NavEntry[],
  has: (permission: string) => boolean,
): NavEntry[] {
  const ok = (i: NavItem) =>
    (!i.permission || has(i.permission)) &&
    (!i.anyPermission || i.anyPermission.some(has)) &&
    !(i.hiddenWith && has(i.hiddenWith));
  return entries.flatMap((e) => {
    if (e.item) return ok(e.item) ? [e] : [];
    const items = (e.items ?? []).filter(ok);
    return items.length ? [{ ...e, items }] : [];
  });
}
