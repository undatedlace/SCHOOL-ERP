import { Routes } from '@angular/router';
import {
  anyPermissionGuard,
  authGuard,
  guestGuard,
  homeGuard,
  loggedInGuard,
  permissionGuard,
  portalGuard,
  staffGuard,
} from './core/auth.guards';
import { IMPORT_PERMISSIONS } from './core/nav';
import { AuthShell } from './layouts/auth-shell';
import { PortalShell } from './layouts/portal-shell';
import { PlatformShell } from './layouts/platform-shell';
import { ownerGuard, ownerGuestGuard, ownerSignedInGuard } from './core/platform.guards';
import { StaffShell } from './layouts/staff-shell';

export const routes: Routes = [
  { path: '', pathMatch: 'full', canActivate: [homeGuard], children: [] },

  // The platform owner: onboarding schools. Its own sign-in, separate from the schools'.
  // The main area comes first: with nothing after /platform, the sign-in group would match too.
  {
    path: 'platform',
    component: PlatformShell,
    canActivate: [ownerGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('./features/platform/schools-page').then((m) => m.PlatformSchoolsPage),
      },
      {
        path: 'schools/:id',
        loadComponent: () =>
          import('./features/platform/school-page').then((m) => m.PlatformSchoolPage),
      },
    ],
  },
  {
    path: 'platform',
    component: AuthShell,
    children: [
      {
        path: 'login',
        canActivate: [ownerGuestGuard],
        loadComponent: () =>
          import('./features/platform/platform-login').then((m) => m.PlatformLogin),
      },
      {
        path: 'change-password',
        canActivate: [ownerSignedInGuard],
        loadComponent: () =>
          import('./features/platform/platform-change-password').then(
            (m) => m.PlatformChangePassword,
          ),
      },
    ],
  },

  {
    path: '',
    component: AuthShell,
    children: [
      {
        path: 'login',
        canActivate: [guestGuard],
        loadComponent: () => import('./features/auth/login').then((m) => m.Login),
      },
      {
        path: 'change-password',
        canActivate: [loggedInGuard],
        loadComponent: () =>
          import('./features/auth/change-password').then((m) => m.ChangePassword),
      },
    ],
  },

  {
    path: 'app',
    component: StaffShell,
    canActivate: [authGuard, staffGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'academic-setup',
        canActivate: [permissionGuard('academics.read')],
        loadComponent: () =>
          import('./features/academic-setup/academic-setup').then((m) => m.AcademicSetup),
      },
      {
        path: 'admissions',
        canActivate: [permissionGuard('admissions.read')],
        loadComponent: () =>
          import('./features/admissions/applications').then((m) => m.Applications),
      },
      {
        // Before ':id', so "new" is not read as an id.
        path: 'admissions/new',
        canActivate: [permissionGuard('admissions.manage')],
        loadComponent: () =>
          import('./features/admissions/application-new').then((m) => m.ApplicationNew),
      },
      {
        path: 'admissions/:id',
        canActivate: [permissionGuard('admissions.read')],
        loadComponent: () =>
          import('./features/admissions/application-page').then((m) => m.ApplicationPage),
      },
      {
        path: 'notices',
        canActivate: [permissionGuard('notices.read')],
        loadComponent: () => import('./features/notices/notices-page').then((m) => m.NoticesPage),
      },
      {
        path: 'staff-attendance',
        canActivate: [permissionGuard('staff_attendance.read_all')],
        loadComponent: () =>
          import('./features/staff-attendance/staff-attendance-page').then(
            (m) => m.StaffAttendancePage,
          ),
      },
      {
        path: 'my-attendance',
        canActivate: [permissionGuard('staff_attendance.read')],
        loadComponent: () =>
          import('./features/staff-attendance/my-attendance-page').then((m) => m.MyAttendancePage),
      },
      {
        path: 'timetable',
        canActivate: [permissionGuard('timetable.read_all')],
        loadComponent: () =>
          import('./features/timetable/timetable-page').then((m) => m.TimetablePage),
      },
      {
        path: 'timetable/timings',
        canActivate: [permissionGuard('timetable.manage')],
        loadComponent: () => import('./features/timetable/timings-page').then((m) => m.TimingsPage),
      },
      {
        path: 'timetable/today',
        canActivate: [permissionGuard('timetable.manage')],
        loadComponent: () =>
          import('./features/timetable/day-changes-page').then((m) => m.DayChangesPage),
      },
      {
        path: 'my-timetable',
        canActivate: [permissionGuard('timetable.read')],
        loadComponent: () =>
          import('./features/timetable/my-timetable-page').then((m) => m.MyTimetablePage),
      },
      {
        path: 'guide',
        loadComponent: () => import('./features/guide/guide-page').then((m) => m.GuidePage),
      },
      {
        path: 'calendar',
        canActivate: [permissionGuard('calendar.read')],
        loadComponent: () =>
          import('./features/calendar/calendar-page').then((m) => m.CalendarPage),
      },
      {
        path: 'promotion',
        canActivate: [permissionGuard('students.promote')],
        loadComponent: () =>
          import('./features/promotion/promotion-page').then((m) => m.PromotionPage),
      },
      {
        path: 'attendance',
        canActivate: [permissionGuard('attendance.read')],
        loadComponent: () =>
          import('./features/attendance/attendance-page').then((m) => m.AttendancePage),
      },
      {
        path: 'fees/dues',
        canActivate: [permissionGuard('fees.read_all')],
        loadComponent: () => import('./features/fees/dues-page').then((m) => m.DuesPage),
      },
      {
        path: 'fees/collection',
        canActivate: [permissionGuard('fees.read_all')],
        loadComponent: () =>
          import('./features/fees/collection-page').then((m) => m.CollectionPage),
      },
      {
        path: 'fees/setup',
        canActivate: [permissionGuard('fees.read_all')],
        loadComponent: () => import('./features/fees/fees-setup').then((m) => m.FeesSetup),
      },
      {
        path: 'students',
        canActivate: [permissionGuard('students.read')],
        loadComponent: () =>
          import('./features/students/students-list').then((m) => m.StudentsList),
      },
      {
        path: 'students/:id',
        canActivate: [permissionGuard('students.read')],
        loadComponent: () => import('./features/students/student-page').then((m) => m.StudentPage),
      },
      {
        path: 'staff',
        canActivate: [permissionGuard('staff.read_all')],
        loadComponent: () => import('./features/staff/staff-list').then((m) => m.StaffList),
      },
      {
        path: 'staff/:id',
        canActivate: [permissionGuard('staff.read_all')],
        loadComponent: () => import('./features/staff/staff-page').then((m) => m.StaffPage),
      },
      {
        path: 'messages',
        canActivate: [anyPermissionGuard(['messages.use', 'messages.read_all'])],
        loadComponent: () =>
          import('./features/messages/messages-page').then((m) => m.MessagesPage),
      },
      {
        path: 'messages/:id',
        canActivate: [anyPermissionGuard(['messages.use', 'messages.read_all'])],
        loadComponent: () =>
          import('./features/messages/messages-page').then((m) => m.MessagesPage),
      },
      {
        path: 'notifications',
        loadComponent: () =>
          import('./features/notifications/notifications-page').then((m) => m.NotificationsPage),
      },
      {
        path: 'results',
        canActivate: [permissionGuard('marks.enter')],
        loadComponent: () => import('./features/results/results-page').then((m) => m.ResultsPage),
      },
      {
        path: 'results/:id',
        canActivate: [permissionGuard('marks.enter')],
        loadComponent: () => import('./features/results/marks-page').then((m) => m.MarksPage),
      },
      {
        path: 'homework',
        canActivate: [permissionGuard('homework.manage')],
        loadComponent: () =>
          import('./features/homework/homework-page').then((m) => m.HomeworkPage),
      },
      {
        path: 'leave',
        canActivate: [permissionGuard('leave.manage')],
        loadComponent: () => import('./features/leave/leave-requests').then((m) => m.LeaveRequests),
      },
      {
        path: 'student-leave',
        canActivate: [
          anyPermissionGuard([
            'student_leave.decide',
            'student_leave.read_all',
            'student_leave.decide_all',
          ]),
        ],
        loadComponent: () =>
          import('./features/student-leave/student-leave-page').then((m) => m.StudentLeavePage),
      },
      {
        path: 'my-leave',
        canActivate: [permissionGuard('leave.apply')],
        loadComponent: () => import('./features/leave/my-leave').then((m) => m.MyLeave),
      },
      {
        path: 'settings/leave',
        canActivate: [permissionGuard('leave.manage')],
        loadComponent: () =>
          import('./features/settings/leave-settings').then((m) => m.LeaveSettings),
      },
      {
        path: 'settings/staff-types',
        canActivate: [permissionGuard('forms.manage')],
        loadComponent: () => import('./features/settings/staff-types').then((m) => m.StaffTypes),
      },
      {
        path: 'settings/forms',
        canActivate: [permissionGuard('forms.manage')],
        loadComponent: () => import('./features/forms/forms-list').then((m) => m.FormsList),
      },
      {
        path: 'settings/forms/:key',
        canActivate: [permissionGuard('forms.manage')],
        loadComponent: () => import('./features/forms/form-builder').then((m) => m.FormBuilder),
      },
      {
        path: 'settings/school',
        canActivate: [permissionGuard('settings.manage')],
        loadComponent: () =>
          import('./features/settings/school-settings').then((m) => m.SchoolSettings),
      },
      {
        path: 'settings/users',
        canActivate: [permissionGuard('users.manage')],
        loadComponent: () => import('./features/settings/users').then((m) => m.Users),
      },
      {
        path: 'settings/imports',
        canActivate: [anyPermissionGuard(IMPORT_PERMISSIONS)],
        loadComponent: () =>
          import('./features/imports/imports-history').then((m) => m.ImportsHistory),
      },
      {
        path: 'audit-log',
        canActivate: [permissionGuard('audit.read')],
        loadComponent: () => import('./features/audit/audit-log').then((m) => m.AuditLog),
      },
    ],
  },

  {
    path: 'portal',
    component: PortalShell,
    canActivate: [authGuard, portalGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./features/portal/portal-home').then((m) => m.PortalHome),
      },
      {
        path: 'attendance',
        data: { kind: 'attendance' },
        loadComponent: () =>
          import('./features/portal/portal-child-page').then((m) => m.PortalChildPage),
      },
      {
        path: 'fees',
        data: { kind: 'fees' },
        loadComponent: () =>
          import('./features/portal/portal-child-page').then((m) => m.PortalChildPage),
      },
      {
        path: 'guide',
        loadComponent: () => import('./features/guide/guide-page').then((m) => m.GuidePage),
      },
      {
        path: 'calendar',
        loadComponent: () =>
          import('./features/calendar/calendar-page').then((m) => m.CalendarPage),
      },
      {
        path: 'notifications',
        loadComponent: () =>
          import('./features/notifications/notifications-page').then((m) => m.NotificationsPage),
      },
      {
        path: 'results',
        data: { kind: 'results' },
        loadComponent: () =>
          import('./features/portal/portal-child-page').then((m) => m.PortalChildPage),
      },
      {
        path: 'homework',
        loadComponent: () =>
          import('./features/homework/portal-homework').then((m) => m.PortalHomework),
      },
      {
        path: 'timetable',
        loadComponent: () =>
          import('./features/timetable/portal-timetable').then((m) => m.PortalTimetable),
      },
      {
        path: 'absence',
        canActivate: [permissionGuard('student_leave.request')],
        loadComponent: () =>
          import('./features/student-leave/portal-absence').then((m) => m.PortalAbsence),
      },
      {
        path: 'messages',
        canActivate: [permissionGuard('messages.use')],
        loadComponent: () =>
          import('./features/messages/messages-page').then((m) => m.MessagesPage),
      },
      {
        path: 'messages/:id',
        canActivate: [permissionGuard('messages.use')],
        loadComponent: () =>
          import('./features/messages/messages-page').then((m) => m.MessagesPage),
      },
      {
        path: 'notices',
        loadComponent: () =>
          import('./features/portal/portal-notices').then((m) => m.PortalNotices),
      },
    ],
  },

  { path: '**', redirectTo: '' },
];
