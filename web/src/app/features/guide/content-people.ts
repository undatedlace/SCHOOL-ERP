import { ADMINS, GuideModule, access, admins } from './guide-types';

/** Getting started, and admissions, students and staff. */
export const PEOPLE_MODULES: GuideModule[] = [
  {
    id: 'sign-in',
    group: 'start',
    title: 'Signing in and out',
    summary: 'How to open the system, choose your password, and what to do if you forget it.',
    icon: 'home',
    where: 'The first page you see',
    who: {
      SUPER_ADMIN: access('full', 'Everyone signs in the same way.'),
      SCHOOL_ADMIN: access('full', 'Everyone signs in the same way.'),
      OFFICE_STAFF: access('full', 'Everyone signs in the same way.'),
      ACCOUNTANT: access('full', 'Everyone signs in the same way.'),
      TEACHER: access('full', 'Everyone signs in the same way.'),
      STAFF: access('full', 'Everyone signs in the same way.'),
      FAMILY: access('full', 'Everyone signs in the same way.'),
    },
    tasks: [
      {
        title: 'Sign in',
        steps: [
          `Open the school's web address in your browser, for example Chrome.`,
          `Type your **Email or mobile number**. Parents and students type the student ID instead, for example hesj0001.`,
          `Type your **Password**.`,
          `Click **Sign in**.`,
          `The first time, the school gives you a temporary password. The next screen asks you to choose your own password. Do this within 2 days. After 2 days the temporary password stops working and the school has to give you a new one.`,
        ],
        image: {
          file: 'login',
          alt: 'The sign in page with an email or mobile number box, a password box and a Sign in button.',
        },
        tip: 'Your new password must be at least 10 characters long. Do not share it with anyone.',
      },
      {
        title: 'If you forget your password',
        steps: [
          `Tell the school office. You cannot reset it yourself.`,
          `A member of staff: an administrator opens **Settings**, then **Users**, finds you, and clicks **Reset password**.`,
          `A parent or student: the office opens the student's page, goes to the login section and gives a new temporary password.`,
          `You get a new temporary password. Sign in with it and choose a new password.`,
        ],
      },
      {
        title: 'Sign out',
        steps: [
          `Staff: click **Log out** at the bottom of the left menu. On a phone, open the menu first.`,
          `Parents and students: click **Log out** at the top right of the page.`,
        ],
        tip: 'Always sign out on a shared or office computer.',
      },
    ],
  },
  {
    id: 'find-way',
    group: 'start',
    title: 'Finding your way around',
    summary:
      'The menu, the search box, the bell for messages, and the light and dark look. You only see the pages you are allowed to use.',
    icon: 'home',
    where: 'Every page',
    who: {
      SUPER_ADMIN: access('full', 'Sees every page.'),
      SCHOOL_ADMIN: access('full', 'Sees every page except those for the Super Admin only.'),
      OFFICE_STAFF: access('some', 'Sees the pages for admissions, students and the calendar.'),
      ACCOUNTANT: access('some', 'Sees the pages for fees and students.'),
      TEACHER: access('some', 'Sees the pages for their classes.'),
      STAFF: access('some', 'Sees their own details, leave and notices.'),
    },
    tasks: [
      {
        title: 'Use the menu',
        steps: [
          `The menu is on the left. It is grouped: Admissions, Students, Staff, Academics, Finance, Attendance, Timetable and so on.`,
          `Click a group name to open it. Click a page inside to go there.`,
          `If a page you expect is missing, your role is not allowed to use it. Ask an administrator if you think that is wrong.`,
          `To make more room, click the small menu button at the top left. The menu folds into icons. Click it again to open it.`,
        ],
        image: {
          file: 'find-way',
          alt: 'The dashboard with the menu on the left, the search box and the bell at the top.',
        },
      },
      {
        title: 'Search for a student, a staff member or an application',
        steps: [
          `Click the search box at the top, or press the **/** key.`,
          `Type at least two letters of a name. You can also type a parent's phone number.`,
          `Click a result to open it.`,
        ],
        tip: 'You only find people you are allowed to see. A teacher finds the students of the school, a parent finds only their own children.',
      },
      {
        title: 'Read your messages from the system',
        steps: [
          `Look at the **bell** at the top right. A red number means you have new messages.`,
          `Click the bell. The latest messages open in a small list.`,
          `Click a message to read it. It takes you to the right page and marks it as read.`,
          `Click **Mark all as read** to clear the number.`,
        ],
        tip: 'Leave requests, homework, results and fee reminders arrive here.',
      },
      {
        title: 'Switch between light and dark',
        steps: [
          `Click the moon or sun button at the top. Your choice is remembered on that device.`,
        ],
      },
    ],
  },
  {
    id: 'dashboard',
    group: 'start',
    title: 'Dashboard',
    summary: 'The first page after you sign in. A quick look at the school today.',
    icon: 'home',
    where: 'Dashboard',
    link: { path: '/app/dashboard' },
    who: {
      SUPER_ADMIN: access('view', 'Sees admissions, students, staff, fees and attendance.'),
      SCHOOL_ADMIN: access('view', 'Sees admissions, students, staff, fees and attendance.'),
      OFFICE_STAFF: access('view', 'Sees admissions, students and upcoming events.'),
      ACCOUNTANT: access('view', 'Sees fees and upcoming events.'),
      TEACHER: access('view', 'Sees their own classes.'),
      STAFF: access('view', 'Sees a short welcome and upcoming events.'),
    },
    tasks: [
      {
        title: 'Read the dashboard',
        steps: [
          `The number boxes at the top show students, applications waiting, fees collected and staff.`,
          `Below them you see the newest applications and the next events.`,
          `Further down are charts for fees, attendance over the last 30 days, admissions by year and staff by year. Each person only sees the charts they are allowed to see.`,
          `Use the buttons at the top right, for example **New application** or **Record payment**, to start common jobs quickly.`,
        ],
        image: {
          file: 'dashboard',
          alt: 'The dashboard showing number boxes, recent applications and upcoming events.',
        },
      },
    ],
  },

  {
    id: 'admissions',
    group: 'people',
    title: 'Applications (admissions)',
    summary:
      'Write down each admission form, decide on it, and turn an accepted child into a student.',
    icon: 'clipboard',
    where: 'Admissions, Applications',
    link: { path: '/app/admissions', permission: 'admissions.read' },
    who: {
      ...admins('full', 'Can add, change and decide on applications.'),
      OFFICE_STAFF: access('full', 'Can add, change and decide on applications.'),
      ACCOUNTANT: access('view', 'Can look at applications. Cannot change them.'),
    },
    tasks: [
      {
        title: 'Add a new application',
        roles: [...ADMINS, 'OFFICE_STAFF'],
        steps: [
          `Click **Admissions** in the menu, then **Applications**.`,
          `Click **New application**.`,
          `Choose the **Class applied for**. Then fill in the form as it is on the paper form. Boxes with a star (*) must be filled in.`,
          `To add a photograph, click the photo box and choose the picture.`,
          `Click **Save application**.`,
        ],
        image: {
          file: 'admissions-new',
          alt: 'The new application form with the class box and the Save application button marked.',
        },
        tip: 'Leave **Form number** empty and the system gives the next number. Type the number only if the paper form already has one. If the child is younger than the class allows, the page tells you, but you can still save.',
      },
      {
        title: 'Find an application',
        steps: [
          `Open **Applications**.`,
          `Use the tabs at the top to see only one status: Received, Under review, Granted, Refused or Withdrawn. The number on each tab says how many there are.`,
          `Type a child's name or a form number in **Search**. You can also choose a class or dates.`,
          `Click the child's name to open the application.`,
        ],
        image: {
          file: 'admissions-list',
          alt: 'The applications list with status tabs, a search box and the New application button.',
        },
      },
      {
        title: 'Decide on an application',
        roles: [...ADMINS, 'OFFICE_STAFF'],
        steps: [
          `Open the application.`,
          `Click **Start review** when you begin to look at it.`,
          `To accept the child, click **Grant admission**. Choose the class. You may choose the division now or later. Click **Grant admission** again.`,
          `To say no, click **Refuse** and write the reason. A reason is required.`,
          `If the family changes its mind, click **Mark as withdrawn**.`,
        ],
        image: {
          file: 'admissions-detail',
          alt: 'An application page with the Start review, Grant admission, Refuse and Mark as withdrawn buttons.',
        },
        tip: 'A granted application is final. A refused or withdrawn one can be opened again.',
      },
      {
        title: 'Make the student record',
        roles: [...ADMINS, 'OFFICE_STAFF'],
        steps: [
          `Open an application that has been granted.`,
          `Click **Admit as student**.`,
          `Choose the **Division**. Leave **Admission number** empty to get the next number.`,
          `Check the parents' details. They come from the application. Correct anything that is wrong.`,
          `Click **Admit student**. The student, the parents and the first class place are made together.`,
        ],
        image: {
          file: 'admissions-admit',
          alt: 'The Admit as student window with the division, admission number and the parents.',
        },
        tip: 'Do this once only. Doing it again does not make a second student.',
      },
    ],
    good: [
      'Applications for a past year can be brought in from Excel. See Excel imports under Settings.',
      'The questions on the form can be changed. See Admission form.',
    ],
  },
  {
    id: 'admission-form',
    group: 'people',
    title: 'Admission form (change the questions)',
    summary:
      'The admission form is a set of questions. Administrators can add, change, move or remove questions without a programmer.',
    icon: 'file',
    where: 'Admissions, Admission form',
    link: { path: '/app/settings/forms', permission: 'forms.manage' },
    who: admins('full', 'Can change the admission form and the forms for new staff.'),
    tasks: [
      {
        title: 'Change a question',
        steps: [
          `Click **Admissions**, then **Admission form**.`,
          `Click **Open** next to **Application for admission**. The page says you are editing a draft. Nothing changes for the office yet.`,
          `Click **Edit** on a question to change its words. Click **Remove** to take it out. Click **Add question** to add a new one. Use **Up** and **Down** to move things.`,
          `Click **Preview** to see how it will look.`,
          `Click **Save draft** to keep your work, or **Publish** to start using it.`,
        ],
        image: {
          file: 'forms',
          alt: 'The list of forms: the admission form and the staff onboarding forms.',
        },
        tip: 'Old applications keep the questions they were filled in with. A few questions are locked (class, name, gender and date of birth) because the system needs them. You can reword them but not remove them.',
      },
    ],
  },
  {
    id: 'students',
    group: 'people',
    title: 'Students',
    summary:
      'Every student at the school: their class, parents, attendance, fees and papers, all on one page.',
    icon: 'students',
    where: 'Students, All students',
    link: { path: '/app/students', permission: 'students.read' },
    who: {
      ...admins(
        'full',
        'Can change, move, mark as left, remove and restore a student, and give logins.',
      ),
      OFFICE_STAFF: access(
        'some',
        'Can change and move a student and give logins. Cannot remove a student.',
      ),
      ACCOUNTANT: access('view', 'Can read student details and fees. Cannot change anything.'),
      TEACHER: access(
        'view',
        'Can read every student. Cannot change anything. Sees attendance only for their own classes.',
      ),
      FAMILY: access('own', 'Sees only their own student in the family pages.', 'family-home'),
    },
    tasks: [
      {
        title: 'Find a student and open the page',
        roles: ['SUPER_ADMIN', 'SCHOOL_ADMIN', 'OFFICE_STAFF', 'ACCOUNTANT', 'TEACHER'],
        steps: [
          `Click **Students**, then **All students**.`,
          `The tiles at the top show each class. Click one to see only that class.`,
          `Use the search and the filters (class, division, status, gender) to narrow the list. Click **Clear filters** to start again.`,
          `Click a student's name to open their page.`,
        ],
        image: {
          file: 'students-list',
          alt: 'The students list with class tiles, a search box and filters.',
        },
      },
      {
        title: 'Read a student page',
        roles: ['SUPER_ADMIN', 'SCHOOL_ADMIN', 'OFFICE_STAFF', 'ACCOUNTANT', 'TEACHER'],
        steps: [
          `The top of the page shows the name, class, status and student ID.`,
          `On the left are the details, the parents, the student login and the class history.`,
          `On the right are attendance, fees and documents.`,
        ],
        image: {
          file: 'student-profile',
          alt: 'A student page with the details on the left and attendance and fees on the right.',
        },
        tip: 'Scanned papers (birth certificate and so on) are only shown to administrators, office staff and the accountant.',
      },
      {
        title: 'Change details, or move to another division',
        roles: [...ADMINS, 'OFFICE_STAFF'],
        steps: [
          `Open the student's page.`,
          `To fix a detail, click **Edit**, change it, and save.`,
          `To change the class or division, click **Move to another division**. Choose the class and the division, then click **Move student**.`,
          `If fees were already billed for the old class, the page tells you the accountant should check them. Fees are never changed on their own.`,
        ],
      },
      {
        title: 'Mark a student as left, or remove one',
        roles: [...ADMINS],
        steps: [
          `Open the student's page.`,
          `Click **Mark as left** if the child has left the school, then confirm. Today's date is recorded and the history is kept. Click **Rejoin** if it was a mistake.`,
          `Click **Remove student** only for records made by mistake. Write the reason. The student disappears from the lists and the login stops working. Fees, receipts and attendance are kept.`,
          `An administrator can restore a removed student later with **Restore student**.`,
        ],
        tip: 'Marking as left switches off the login and signs the student out at once.',
      },
      {
        title: 'Give a parent or student a login',
        roles: [...ADMINS, 'OFFICE_STAFF'],
        steps: [
          `Open the student's page.`,
          `Under **Student login**, click **Give login**. A parent can also be given a login from the parents list.`,
          `A temporary password is shown **once**. Click **Copy** and give it to the family, then click **Done**.`,
          `The family signs in with the student ID (or the parent's mobile number for a parent login) and this password. They must choose a new password within 2 days.`,
          `If the password is lost, click **Reset password** in the same place. A new temporary password is shown.`,
        ],
        tip: 'One login belongs to one student. A family with two children has two logins.',
      },
      {
        title: 'Add fees from an earlier year',
        roles: [...ADMINS, 'ACCOUNTANT'],
        steps: [
          `Open the student's page and find the **Fees** section.`,
          `Click **Past year's fees**.`,
          `Choose the academic year, type what was billed and what was paid so far, then click **Save**. What is still due is worked out for you.`,
        ],
      },
    ],
  },
  {
    id: 'student-leave',
    group: 'people',
    title: 'Student leave (absence reported by families)',
    summary:
      'A family tells the school that the child will be away. The class teacher says yes or no.',
    icon: 'attendance',
    where: 'Students, Student leave',
    link: {
      path: '/app/student-leave',
      anyPermission: ['student_leave.decide', 'student_leave.read_all', 'student_leave.decide_all'],
    },
    who: {
      ...admins('full', 'Can approve or refuse any request.'),
      OFFICE_STAFF: access('view', 'Can see every request. Cannot decide.'),
      TEACHER: access('some', 'The class teacher can approve or refuse requests for their class.'),
      FAMILY: access('own', 'Asks for leave for their own child.', 'family-absence'),
    },
    tasks: [
      {
        title: 'Look at the requests',
        roles: ['OFFICE_STAFF'],
        steps: [
          `Click **Students**, then **Student leave**.`,
          `Click a tab to see **Waiting**, **Approved**, **Not approved**, **Withdrawn** or **All** requests. You can also choose a class and dates.`,
          `You can read every request. The class teacher decides, not the office.`,
        ],
      },
      {
        title: 'Approve or refuse a request',
        roles: [...ADMINS, 'TEACHER'],
        steps: [
          `Click **Students**, then **Student leave**.`,
          `Click the **Waiting** tab to see what needs an answer.`,
          `Click **Approve** to say yes. Click **Refuse** to say no and write a short note. A note is needed to refuse.`,
          `The family is told the answer.`,
        ],
        image: {
          file: 'student-leave',
          alt: 'The student leave list with Waiting requests and Approve and Refuse buttons.',
        },
        tip: 'Only the class teacher of that division can decide, not every teacher. Approved leave is suggested as "Leave" when attendance is taken. It is never written automatically.',
      },
    ],
  },
  {
    id: 'promotion',
    group: 'people',
    title: 'Year-end promotion',
    summary: 'Move every class up to the next academic year. Old records are kept.',
    icon: 'students',
    where: 'Students, Year-end promotion',
    link: { path: '/app/promotion', permission: 'students.promote' },
    who: admins('full', 'Only administrators can promote students.'),
    tasks: [
      {
        title: 'Promote a class',
        steps: [
          `First make sure the new academic year exists in **Academic setup**.`,
          `Click **Students**, then **Year-end promotion**.`,
          `Check the two years at the top: moving from and moving into.`,
          `Click **Open** next to a division.`,
          `For each student choose **Moves up**, **Stays in class** or **Leaves school**. Choose the division for those who move up. The usual choice is already filled in.`,
          `Click the **Move** button at the bottom (it says how many students, for example "Move 9 students"), then click **Move them** to confirm. The whole division moves at once. If anything goes wrong, nothing is changed.`,
        ],
        image: {
          file: 'promotion',
          alt: 'The year-end promotion page listing every division with how many students are dealt with.',
        },
        tip: 'Students who leave have their login switched off. Unpaid fees stay visible in the new year. Fees for the new year are made later by the accountant (see Fee setup).',
      },
    ],
  },
  {
    id: 'staff',
    group: 'people',
    title: 'Staff',
    summary:
      'Teachers and other staff: their details, papers, joining and leaving dates, and logins.',
    icon: 'teachers',
    where: 'Staff, All staff',
    link: { path: '/app/staff', permission: 'staff.read_all' },
    who: {
      ...admins('full', 'Can add, change and mark staff as left.'),
      OFFICE_STAFF: access('view', 'Can look at the staff list. Cannot change it.'),
    },
    tasks: [
      {
        title: 'Add a member of staff',
        roles: [...ADMINS],
        steps: [
          `Click **Staff**, then **All staff**.`,
          `Click **Add staff member**.`,
          `Fill in the name, **Designation** and **Type of staff**. The type decides which extra questions and papers are asked.`,
          `Turn on **Give this person a login** if they need to sign in. Choose their role. A temporary password is shown **once**. Copy it for them. A peon or helper usually needs no login.`,
          `Click **Save**.`,
        ],
        image: {
          file: 'staff-add',
          alt: 'The Add staff member window with name, designation, type of staff and login choices.',
        },
        tip: 'Details and papers can be added later. The staff page shows a checklist such as "5 of 9 papers received" so you can see what is missing.',
      },
      {
        title: 'Find a member of staff',
        roles: [...ADMINS, 'OFFICE_STAFF'],
        steps: [
          `Open **All staff**. The tiles at the top count each kind of staff.`,
          `Search by name, or filter by type, status or login.`,
          `Click a name to open the page.`,
        ],
        image: { file: 'staff-list', alt: 'The staff list with tiles for each kind of staff.' },
      },
      {
        title: 'When someone leaves the school',
        roles: [...ADMINS],
        steps: [
          `Open the staff member's page.`,
          `Click **Mark as left** and confirm. Today's date is recorded.`,
          `Their login is switched off and they are signed out everywhere at once. Their history is kept.`,
          `If they come back, click **Rejoin** and the login works again.`,
        ],
        tip: 'Staff are never deleted. This keeps the yearly counts of who joined and left correct.',
      },
    ],
  },
  {
    id: 'staff-leave',
    group: 'people',
    title: 'Staff leave',
    summary:
      'Teachers and staff ask for leave. An administrator says yes or no and sees who is away.',
    icon: 'calendar',
    where: 'Staff, My leave (staff) or Leave requests (administrators)',
    link: { path: '/app/leave', permission: 'leave.manage' },
    who: {
      ...admins('full', 'Approves or refuses leave, and can record leave for someone.'),
      TEACHER: access('own', 'Asks for their own leave and sees their balance.'),
      STAFF: access('own', 'Asks for their own leave and sees their balance.'),
    },
    tasks: [
      {
        title: 'Ask for leave',
        roles: ['TEACHER', 'STAFF'],
        steps: [
          `Click **Staff**, then **My leave**. You see how many days you have left for each kind of leave.`,
          `Click **Ask for leave**.`,
          `Choose the **Kind of leave** and the **First day**. Add a **Last day** if it is more than one day.`,
          `For half a day, tick **Half a day**. This works for a single day only.`,
          `Write the **Reason** and click **Send request**.`,
          `Wait for the answer. You get a message on the bell. You can click **Withdraw** while it is waiting, or before it starts.`,
        ],
        image: {
          file: 'my-leave',
          alt: 'The My leave page showing balances for each kind of leave and the Ask for leave button.',
        },
        tip: 'Sundays and school holidays are not counted. You cannot ask for more days than you have left.',
      },
      {
        title: 'Approve or refuse leave',
        roles: [...ADMINS],
        steps: [
          `Click **Staff**, then **Leave requests**.`,
          `Waiting requests are listed first. Read the kind of leave, the days and the reason.`,
          `Click **Approve**, or click **Refuse** and write why. A reason is required to refuse.`,
          `The person gets a message with your answer.`,
        ],
        image: {
          file: 'leave-requests',
          alt: 'The leave requests page with Approve and Refuse buttons and a Record leave for someone button.',
        },
      },
      {
        title: 'Record leave for someone',
        roles: [...ADMINS],
        steps: [
          `On **Leave requests**, click **Record leave for someone**.`,
          `Choose the staff member, the kind of leave and the days.`,
          `Click **Record leave**. It is approved at once. You may record leave for days in the past.`,
        ],
      },
      {
        title: 'Set up kinds of leave and days a year',
        roles: [...ADMINS],
        steps: [
          `Click **Settings**, then **Leave**. Do this before the academic year starts.`,
          `Under **Kinds of leave**, click **Add a kind** (for example Casual or Sick). Choose how many days can be carried to the next year.`,
          `Under **Days a year**, type how many days each kind gives. You can give a different number to each type of staff.`,
          `Click **Save the allowance**. To copy last year, choose that year and click **Copy**.`,
        ],
        image: {
          file: 'leave-settings',
          alt: 'The leave settings page with kinds of leave and a table of days a year for each type of staff.',
        },
      },
    ],
    good: [
      'Approved leave shows as "On leave" in staff attendance and on the calendar.',
      'A teacher on leave appears in Daily changes under Timetable, so a substitute can be chosen.',
    ],
  },
];
