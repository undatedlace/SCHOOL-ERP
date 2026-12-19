import { ADMINS, GuideModule, access, admins } from './guide-types';

/** Fees, notices and messages, settings, and the pages for families. */
export const MORE_MODULES: GuideModule[] = [
  {
    id: 'fee-setup',
    group: 'money',
    title: 'Fee setup',
    summary: "Decide what each class pays and when, then bill the year's fees to every student.",
    icon: 'finance',
    where: 'Finance, Fee setup',
    link: { path: '/app/fees/setup', permission: 'fees.read_all' },
    who: {
      ...admins('full', 'Can set up fees and bill them.'),
      ACCOUNTANT: access('full', 'Can set up fees and bill them.'),
    },
    tasks: [
      {
        title: 'Set what each class pays',
        steps: [
          `Click **Finance**, then **Fee setup**. Check the academic year shown at the top.`,
          `Open the **Kinds of fee** tab if you need a new kind, for example Tuition Fee or Annual Day. Type the name and click **Add**. A kind you no longer use can be switched off. It is never deleted.`,
          `Go back to **Class fees**. Click **Set up** next to a class, or **Edit** if it already has fees.`,
          `Click **Add a fee** for each kind of fee and type the amount. The total is shown as you go.`,
          `Click **Add an instalment** for each payment. Type the share (for example 40%) and the due date. The shares must add up to 100%.`,
          `Click **Save**.`,
        ],
        image: {
          file: 'fees-setup',
          alt: 'The fee setup page listing each class with its fees, total and instalments.',
        },
        tip: 'Saving again replaces the setup, but bills that were already made do not change.',
      },
      {
        title: "Bill the year's fees",
        steps: [
          `When every class has its fees, click **Bill this year's fees**.`,
          `The system makes a bill for every active student enrolled this year. It is safe to press again. Students who already have a bill are not billed twice.`,
          `If a class has no fees set up, the page tells you which one.`,
        ],
        tip: 'Do this once at the start of the year, and again after new students join.',
      },
      {
        title: "Copy last year's fees",
        steps: [
          `Click **Copy fees from another year**.`,
          `Choose the year to copy from and click **Copy fees**.`,
          `Each class gets last year's fees, with the due dates moved on by the right number of years. A class that already has fees is left alone.`,
        ],
      },
    ],
  },
  {
    id: 'fee-collect',
    group: 'money',
    title: 'Taking payments and giving receipts',
    summary:
      'Record cash, cheque, UPI or bank transfer received at the school. Parents get a receipt.',
    icon: 'finance',
    where: 'Finance, Fee dues (and Fee collection)',
    link: { path: '/app/fees/collection', permission: 'fees.read_all' },
    who: {
      ...admins(
        'full',
        'Can record payments. Only the Super Admin can reverse a payment or give a concession.',
      ),
      ACCOUNTANT: access('some', 'Can record payments and give receipts. Cannot reverse them.'),
      FAMILY: access(
        'own',
        'Sees the fees and receipts of their own child. Pays at the school.',
        'family-fees',
      ),
    },
    tasks: [
      {
        title: 'Record a payment',
        roles: [...ADMINS, 'ACCOUNTANT'],
        steps: [
          `Click **Record payment** at the top of the dashboard or the **Fee dues** page.`,
          `Type the student's name and choose them. Their fees page opens with the payment form ready.`,
          `Type the **Amount received**. Choose how it was paid in **Paid by**: cash, cheque, UPI or bank transfer. For a cheque, type the **Cheque number**. For UPI or bank transfer, type the reference.`,
          `Check the **Date**. It cannot be a future date. Add a **Note** if you want.`,
          `Click **Save payment**.`,
        ],
        image: {
          file: 'student-fees',
          alt: 'The fees section of a student page with the balance, instalments and the Record payment button.',
        },
        tip: 'The oldest dues are paid first. An earlier year is paid before this year. You cannot take more than the student owes.',
      },
      {
        title: 'Give a receipt',
        roles: [...ADMINS, 'ACCOUNTANT'],
        steps: [
          `Open the student's page and find the **Fees** section.`,
          `Under the payments, click **Receipt** next to the payment.`,
          `A one-page receipt (PDF) opens. Print it or save it. Receipt numbers go in order for each academic year, for example 2026-27/00012.`,
        ],
      },
      {
        title: 'See the money received on a day',
        roles: [...ADMINS, 'ACCOUNTANT'],
        steps: [
          `Click **Finance**, then **Fee collection**.`,
          `Click **Today** or **This month**, or choose **From** and **To** dates.`,
          `You see the total for each way of paying and every receipt. A reversed payment is shown struck through and is not counted.`,
          `Click **Receipt** on a row to download it.`,
        ],
        image: {
          file: 'fees-collection',
          alt: 'The fee collection page with the money received, a box for each payment mode and the list of receipts.',
        },
      },
      {
        title: 'Reverse a wrong payment',
        roles: ['SUPER_ADMIN'],
        steps: [
          `Open the student's page and find the payment under **Fees**.`,
          `Click **Reverse**.`,
          `Write the reason. A reason is required. Click to confirm.`,
          `The payment stays in the list, marked **Reversed**. A bounced cheque is handled the same way.`,
        ],
        tip: 'Payments are never edited or deleted. A mistake is corrected by a reversal, so the record stays honest.',
      },
      {
        title: 'Give a fee concession',
        roles: ['SUPER_ADMIN'],
        steps: [
          `Open the student's page and find the bill under **Fees**.`,
          `Click **Concession**. Type the amount in rupees and the reason.`,
          `Click **Save**. It can never be more than what is still unpaid.`,
          `To cancel a concession, click **Take back** next to it and write the reason.`,
        ],
      },
    ],
  },
  {
    id: 'fee-dues',
    group: 'money',
    title: 'Fee dues: who owes what',
    summary: 'See which students still owe fees, how late they are, and remind the class teacher.',
    icon: 'finance',
    where: 'Finance, Fee dues',
    link: { path: '/app/fees/dues', permission: 'fees.read_all' },
    who: {
      ...admins('full', "Can see every student's dues."),
      ACCOUNTANT: access('full', "Can see every student's dues."),
    },
    tasks: [
      {
        title: 'See who owes fees',
        steps: [
          `Click **Finance**, then **Fee dues**.`,
          `The boxes at the top show what was billed, collected, still to collect and overdue.`,
          `Click a tab to see only one group: **All**, **Overdue**, **Part paid**, **Not paid** or **Paid**. The number on each tab says how many students.`,
          `Click **Boys** or **Girls** in the cards to look at one group.`,
          `Type a name in **Search students** or choose a class.`,
        ],
        image: {
          file: 'fees-dues',
          alt: 'The fee dues page with totals, status tabs, a list of students and the longest overdue list.',
        },
        tip: 'Dues from earlier years are included, so they stay visible after promotion.',
      },
      {
        title: 'Remind the class teacher',
        steps: [
          `Open a student's **Fees** section, or use the **Longest overdue** list on the Fee dues page.`,
          `Click **Remind class teacher**.`,
          `The class teacher gets a message with the student, the class and the amount pending.`,
        ],
        tip: 'It does not work when nothing is pending, or when the class has no class teacher with a login.',
      },
    ],
  },

  {
    id: 'notices',
    group: 'talk',
    title: 'Notices',
    summary: 'Messages from the school to staff, parents and students, shown in the app.',
    icon: 'notice',
    where: 'Notices',
    link: { path: '/app/notices', permission: 'notices.read' },
    who: {
      ...admins('full', 'Can write to anyone, and change or remove any notice.'),
      OFFICE_STAFF: access('some', 'Can write to anyone. Changes only their own notices.'),
      ACCOUNTANT: access('some', 'Can write to anyone. Changes only their own notices.'),
      TEACHER: access(
        'some',
        'Can write only to the divisions they teach. Changes only their own notices.',
      ),
      STAFF: access('view', 'Reads notices.'),
      FAMILY: access('view', "Reads notices for everyone and for their child's class."),
    },
    tasks: [
      {
        title: 'Write a notice',
        roles: [...ADMINS, 'OFFICE_STAFF', 'ACCOUNTANT', 'TEACHER'],
        steps: [
          `Click **Notices**, then **New notice**.`,
          `Type the **Title** and the **Message**. It is shown exactly as you type it.`,
          `Choose **Send to**: **Everyone**, **Staff only**, **Classes** or **Divisions**. If you choose classes or divisions, pick which ones. A teacher can only pick their own divisions.`,
          `Add **Show until** if the notice should stop after a day. Otherwise it stays until you remove it.`,
          `Click **Send notice**.`,
        ],
        image: {
          file: 'notice-new',
          alt: 'The New notice window with title, message, who it is sent to and a show until date.',
        },
        tip: 'A notice is plain text. It is not an SMS or WhatsApp message. People see it inside the app.',
      },
      {
        title: 'Change or remove a notice',
        roles: [...ADMINS, 'OFFICE_STAFF', 'ACCOUNTANT', 'TEACHER'],
        steps: [
          `Open **Notices**. Click **Ones I can change** to see your own.`,
          `Click **Change** to edit it, or **Remove** to take it away.`,
        ],
        tip: 'Removing hides the notice. It is not deleted.',
      },
      {
        title: 'Read notices',
        roles: ['STAFF'],
        steps: [`Click **Notices**. The newest are first. A notice disappears after its last day.`],
      },
      {
        title: 'Read notices',
        roles: ['FAMILY'],
        steps: [
          `Click **Notices** in the tabs. The newest are first.`,
          `You see notices for everyone and notices for your child's class. A notice disappears after its last day.`,
        ],
        image: {
          file: 'portal-notices',
          alt: 'The family Notices page listing notices from the school.',
        },
      },
    ],
  },
  {
    id: 'messages',
    group: 'talk',
    title: 'Messages (teacher and family)',
    summary:
      "A private chat between one teacher and one student's family. Both sides can start it.",
    icon: 'mail',
    where: 'Messages',
    link: { path: '/app/messages', anyPermission: ['messages.use', 'messages.read_all'] },
    who: {
      ...admins(
        'some',
        'Can read every conversation for safety, and close one with a reason. The school reads them, it does not write in them.',
      ),
      TEACHER: access('some', 'Writes to the families of students in the divisions they teach.'),
      FAMILY: access(
        'some',
        "Writes to their child's class teacher or subject teachers.",
        'family-messages',
      ),
    },
    tasks: [
      {
        title: 'Start a conversation',
        roles: ['TEACHER'],
        steps: [
          `Click **Messages**, then **New message**.`,
          `Choose one of your students. The message goes to their family.`,
          `Type a **Subject** and your **Message**. You can attach up to 3 photos or PDFs.`,
          `Click **Send**.`,
        ],
        image: {
          file: 'messages',
          alt: 'The messages page with a list of conversations and the New message button.',
        },
        tip: 'You can send 30 messages an hour. Messages to a teacher sent late at night or on Sunday arrive at once, but the phone alert waits until morning.',
      },
      {
        title: 'Read the conversations as an administrator',
        roles: [...ADMINS],
        steps: [
          `Click **Messages** to see every conversation.`,
          `Open one to read it. It is read only, and each time you open one it is recorded.`,
          `To stop a conversation, close it and write the reason. Both sides are told.`,
        ],
        tip: 'Everyone is told that the school can read messages for safety.',
      },
    ],
    good: [
      'A conversation becomes read only when the teacher stops teaching that division, the teacher leaves, or an administrator closes it.',
    ],
  },

  {
    id: 'school-settings',
    group: 'admin',
    title: 'School settings',
    summary: "The school's name, address and contact details, and how student IDs are made.",
    icon: 'settings',
    where: 'Settings, School settings',
    link: { path: '/app/settings/school', permission: 'settings.manage' },
    who: { SUPER_ADMIN: access('full', 'Only the Super Admin can change these.') },
    tasks: [
      {
        title: 'Change the school details',
        steps: [
          `Click **Settings**, then **School settings**.`,
          `Change the **School name**, **Address**, **Phone**, **Email** or **Board**. These are shown on receipts and the family pages.`,
          `Under **Student IDs and e-mail**, choose the **ID prefix** (letters, for example hesj), the number of digits and, if the school has its own e-mail domain, the domain.`,
          `Further down, set the **quiet hours**. A message from a family to a teacher arrives at once, but the phone alert waits until the quiet hours end (by default 19:00 to 07:00, and all day Sunday).`,
          `Click **Save changes**.`,
        ],
        image: {
          file: 'school-settings',
          alt: 'The school settings page with name, address, phone, email, board and the student ID rules.',
        },
        tip: 'A new ID style is used only for students admitted after the change. IDs already given never change.',
      },
    ],
  },
  {
    id: 'users',
    group: 'admin',
    title: 'Users and passwords',
    summary: 'Everyone who can sign in: their roles, whether they are active, and new passwords.',
    icon: 'settings',
    where: 'Settings, Users',
    link: { path: '/app/settings/users', permission: 'users.manage' },
    who: {
      SUPER_ADMIN: access('full', 'Can make and change every account, including administrators.'),
      SCHOOL_ADMIN: access('some', 'Can make and change accounts, but not administrator accounts.'),
    },
    tasks: [
      {
        title: 'Add a user',
        steps: [
          `Click **Settings**, then **Users**.`,
          `Click **Add user**.`,
          `Type the **Full name** and an **Email** or **Mobile**. Choose one or more **Roles**.`,
          `Click **Save**. A temporary password is shown once. Copy it and give it to the person.`,
        ],
        image: {
          file: 'users',
          alt: 'The users page listing people with their roles and status, and the Add user button.',
        },
        tip: 'The School Admin cannot make or change Super Admin or School Admin accounts. Only the Super Admin can. A person can hold more than one role.',
      },
      {
        title: 'Give a new temporary password',
        steps: [
          `On **Users**, find the person. Use the filters or the search.`,
          `Click **Reset password**.`,
          `Copy the new temporary password and give it to them. They must change it within 2 days.`,
        ],
        tip: 'Under **Edit** you can change a role or switch an account off. A person switched off is signed out at once.',
      },
    ],
  },
  {
    id: 'staff-types',
    group: 'admin',
    title: 'Staff types and onboarding forms',
    summary:
      'Kinds of staff, such as Teacher, Clerk and Peon. Each kind has its own form and list of papers.',
    icon: 'teachers',
    where: 'Settings, Staff types',
    link: { path: '/app/settings/staff-types', permission: 'forms.manage' },
    who: admins('full', 'Can add types and change their forms.'),
    tasks: [
      {
        title: 'Add a kind of staff',
        steps: [
          `Click **Settings**, then **Staff types**.`,
          `Click **Add a staff type**. Type the name, for example Driver. Tick **This kind of staff teaches** if they teach. Click **Save**.`,
          `It starts with a ready-made form and list of papers.`,
          `Click **Edit onboarding form** to change the questions or the papers asked for. Publish it when it is ready.`,
        ],
        image: {
          file: 'staff-types',
          alt: 'The staff types page listing Teacher, Clerk and Peon with Edit onboarding form buttons.',
        },
        tip: 'Use **Rename** to change a name and **Switch off** for a type you no longer use. Nothing is deleted.',
      },
    ],
  },
  {
    id: 'imports',
    group: 'admin',
    title: 'Excel imports',
    summary:
      'Bring in many records at once from Excel: old admission forms, fees billed and paid, attendance registers and the timetable.',
    icon: 'file',
    where: 'The page the records belong to, then Settings, Excel imports for the history',
    link: {
      path: '/app/settings/imports',
      anyPermission: [
        'admissions.manage',
        'fees.structure.manage',
        'attendance.mark_all',
        'staff_attendance.manage',
        'timetable.manage',
      ],
    },
    who: {
      ...admins('full', 'Can import admissions, fees, attendance and the timetable.'),
      OFFICE_STAFF: access('some', 'Can import admission applications.'),
      ACCOUNTANT: access('some', 'Can import fees billed and paid.'),
    },
    tasks: [
      {
        title: 'Import a file',
        steps: [
          `Go to the page the records belong to. For fees this is **Fee dues**. For old applications it is **Applications**. For attendance it is **Attendance**. For the timetable it is **Timetable**.`,
          `Click **Import from Excel**.`,
          `Under step 1, choose the academic year if the page asks for it, then click **Download template**. The template is filled in from the school's own data. Read the first sheet. It explains each column.`,
          `Fill in the sheet in Excel. Keep the columns as they are.`,
          `Under step 2, click **Choose file and check**. Nothing is saved yet. Every row is checked first.`,
          `Read what the check found. Click **Download rows to fix** to get the wrong rows back with an **Error** column that says what is wrong. Fix them in your file and upload again, or import the good rows now.`,
          `Click the **Import** button. It says how many rows will go in, for example "Import 40 rows". Then click **Done**. Each file can be imported once.`,
        ],
        image: {
          file: 'import-dialog',
          alt: 'The Import from Excel window with a Download template button and a Choose file and check button.',
        },
        tip: 'Nothing is saved until you click Import. Rows are imported one at a time, so one bad row never stops the others.',
      },
      {
        title: 'See what was imported before',
        steps: [
          `Click **Settings**, then **Excel imports** to see each file, what went in and what needs fixing.`,
        ],
      },
    ],
  },
  {
    id: 'audit-log',
    group: 'admin',
    title: 'Audit log',
    summary: 'A record of who did what and when: sign-ins, payments, reversals and changes.',
    icon: 'settings',
    where: 'Settings, Audit log',
    link: { path: '/app/audit-log', permission: 'audit.read' },
    who: { SUPER_ADMIN: access('view', 'Only the Super Admin can read the audit log.') },
    tasks: [
      {
        title: 'Look up what happened',
        steps: [
          `Click **Settings**, then **Audit log**.`,
          `Read the list. It shows when, who, the action and which record.`,
          `Use the filters to find a person, an action or a date.`,
        ],
        image: {
          file: 'audit-log',
          alt: 'The audit log with a list of what happened, who did it and when.',
        },
        tip: 'Nothing in the log can be changed.',
      },
    ],
  },

  {
    id: 'family-home',
    group: 'family',
    title: 'The family pages: first look',
    summary:
      "The pages for parents and students. Open the school's web address on a phone or a computer, or use the app.",
    icon: 'home',
    where: 'After you sign in',
    link: { path: '/portal' },
    who: { FAMILY: access('own', 'Everything here is for your own child.') },
    tasks: [
      {
        title: 'Read the home page',
        steps: [
          `Sign in with the student ID and your password.`,
          `The **Home** page shows your child's name and class, the attendance for the year, what is owed in fees, the next events and the latest notices.`,
          `Use the tabs under the top bar to go to **Attendance**, **Fees**, **Timetable**, **Homework**, **Results**, **Report absence**, **Calendar**, **Messages** and **Notices**.`,
          `The bell at the top shows new messages from the school.`,
        ],
        image: {
          file: 'portal-home',
          alt: "The family home page with the child's name, attendance, fees owed, upcoming events and notices.",
        },
        tip: 'You only ever see your own child. The page never shows other children.',
      },
    ],
  },
  {
    id: 'family-learning',
    group: 'family',
    title: 'Attendance, timetable, homework and results',
    summary: 'See how your child is doing at school, and hand in homework.',
    icon: 'attendance',
    where: 'The tabs: Attendance, Timetable, Homework, Results',
    link: { path: '/portal/attendance' },
    who: { FAMILY: access('own', "Reads their own child's records and hands in homework.") },
    tasks: [
      {
        title: 'See attendance',
        steps: [
          `Click **Attendance**.`,
          `You see the percentage for the year and how many days were present, late, absent and on leave. Days not present are listed below.`,
        ],
        image: {
          file: 'portal-attendance',
          alt: "The attendance page with the child's percentage and the counts of present, late, absent and leave days.",
        },
        tip: 'Present and late count as attended. Approved leave is left out, so it does not count against your child.',
      },
      {
        title: 'See the timetable',
        steps: [
          `Click **Timetable**.`,
          `Use **Previous**, **This week** and **Next** to move between weeks.`,
          `A substitute teacher or a cancelled period for a day is shown in the box.`,
        ],
        image: {
          file: 'portal-timetable',
          alt: "The child's weekly timetable.",
        },
      },
      {
        title: 'See and hand in homework',
        steps: [
          `Click **Homework**. It shows what is still to do. Click **Everything** to see all of it.`,
          `Open a homework to read the instructions and download any worksheet.`,
          `If the teacher allowed it, you can hand in work: type a short note for the teacher, click **Attach a photo or PDF** (up to 5 files), then click **Hand in**.`,
          `You can take the work back until the teacher marks it. If the teacher sends it back, do it again and hand it in again.`,
        ],
        image: {
          file: 'portal-homework',
          alt: 'The homework page listing homework still to do for the child.',
        },
        tip: 'Handing in after the date is allowed. It is shown as late.',
      },
      {
        title: 'See test results',
        steps: [
          `Click **Results**.`,
          `You see each test, the subject, the date, the marks, the percentage and the class average.`,
        ],
        image: {
          file: 'portal-results',
          alt: "The results page with each test, the child's marks and the class average.",
        },
        tip: 'Results show only after the teacher has published them. Report cards are not in the system yet.',
      },
    ],
  },
  {
    id: 'family-fees',
    group: 'family',
    title: 'Fees and receipts',
    summary: "See what your child's fees are, what you have paid and what is still to pay.",
    icon: 'finance',
    where: 'Fees',
    link: { path: '/portal/fees', permission: 'fees.read' },
    who: { FAMILY: access('own', "Reads their own child's fees and downloads receipts.") },
    tasks: [
      {
        title: "See your child's fees and receipts",
        steps: [
          `Click **Fees** in the tabs.`,
          `You see what was billed, any concession, what was paid and what is still to pay. Overdue dues are marked.`,
          `Click **By instalment** to see each payment due and its date, or **Statement** to see every line in date order.`,
          `Click **Receipt** next to a payment to download it.`,
          `To pay, go to the school office. Paying in the app is not available yet.`,
        ],
        image: {
          file: 'portal-fees',
          alt: 'The family Fees page with what was billed, the concession, what was paid and what is still to pay.',
        },
        tip: 'Fees from an earlier year that are still unpaid stay on this page.',
      },
    ],
  },
  {
    id: 'family-absence',
    group: 'family',
    title: 'Report an absence',
    summary: 'Tell the school that your child will be away. The class teacher says yes or no.',
    icon: 'attendance',
    where: 'Report absence',
    link: { path: '/portal/absence', permission: 'student_leave.request' },
    who: { FAMILY: access('own', 'Asks for leave for their own child.') },
    tasks: [
      {
        title: 'Ask for leave for your child',
        steps: [
          `Click **Report absence**.`,
          `Choose the **First day**. Add a **Last day** if it is more than one day. For half a day, tick **Half day**. This works for a single day only.`,
          `Write the **Reason**.`,
          `Click **Send to the school**.`,
          `The class teacher answers. You get a message. Your requests are listed below the form. You can click **Withdraw** while one is waiting, or before it starts.`,
        ],
        image: {
          file: 'portal-absence',
          alt: 'The report absence page with first day, last day, reason and the Send to the school button.',
        },
        tip: 'Sundays and school holidays are not counted. Approved leave is not counted against your child in attendance. You can ask up to 60 days ahead.',
      },
    ],
  },
  {
    id: 'family-messages',
    group: 'family',
    title: 'Writing to a teacher',
    summary: "Send a private message to your child's class teacher or a subject teacher.",
    icon: 'mail',
    where: 'Messages',
    link: { path: '/portal/messages', permission: 'messages.use' },
    who: { FAMILY: access('some', "Writes to their child's teachers.") },
    tasks: [
      {
        title: 'Send a message',
        steps: [
          `Click **Messages**, then **New message**.`,
          `Choose the teacher. You can write to the class teacher and the subject teachers of your child.`,
          `Type a **Subject** and your **Message**. You can attach up to 3 photos or PDFs.`,
          `Click **Send**. Open the conversation later to read the answer.`,
        ],
        image: {
          file: 'portal-messages',
          alt: 'The messages page with a conversation with a teacher.',
        },
        tip: 'The school can read messages for safety. Please keep them polite and about school. Do not send passwords.',
      },
    ],
  },
  {
    id: 'mobile-app',
    group: 'family',
    title: 'The mobile app',
    summary:
      "The school's app for Android phones. It shows the same things as the family pages, and tells you when something new arrives.",
    icon: 'home',
    where: 'The app on your phone',
    who: {
      FAMILY: access('own', 'Uses the app for their own child.'),
      TEACHER: access(
        'some',
        'Teachers have their own screens in the app for attendance, homework and marks.',
      ),
    },
    tasks: [
      {
        title: 'Install and sign in',
        roles: ['FAMILY', 'TEACHER'],
        steps: [
          `Ask the school office for the link to the app, or open the school's web address followed by /download on your phone.`,
          `Install the app. Your phone may ask you to allow installing from this source. Allow it.`,
          `Open the app. Type your **Student ID or email** and your **Password**, then tap **Sign in**. Teachers type their email.`,
          `The first time, you must choose a new password. Type it twice and tap **Save new password**.`,
        ],
        tip: 'Choose a password of at least 10 characters.',
      },
      {
        title: 'Find things in the app (parents and students)',
        roles: ['FAMILY'],
        steps: [
          `The bottom bar has **Home**, **Homework**, **Messages**, **Timetable** and **More**.`,
          `Tap **More** for **Fees**, **Results**, **Attendance**, **Notices**, **Calendar**, **Report absence**, **Notifications** and **Profile and settings**.`,
          `Home shows today's lessons, attendance, homework due, results, notices, events and fees owed.`,
          `To hand in homework, open it and take a photo with the camera, choose one from the gallery, or choose a PDF.`,
        ],
      },
      {
        title: 'More than one child',
        roles: ['FAMILY'],
        steps: [
          `Each child has their own login. Sign in with the first child.`,
          `Tap **More**, then **Profile and settings**. Under **Accounts on this phone**, tap **Add another account** and sign in with the next child.`,
          `To switch, tap the name at the top of the screen and choose the child.`,
        ],
        tip: 'Nothing about a child is saved on the phone after you sign out. You can turn on **Lock the app** in Profile and settings to ask for your face, fingerprint or passcode when the app opens.',
      },
      {
        title: 'Change your password in the app',
        roles: ['FAMILY', 'TEACHER'],
        steps: [`Tap **More**, then **Profile and settings**, then **Change password**.`],
      },
      {
        title: 'What a teacher sees in the app',
        roles: ['TEACHER'],
        steps: [
          `The bottom bar has **Today**, **Attendance**, **Messages**, **Homework** and **More**.`,
          `**Today** shows your lessons with a **Register** button and a **Marks** button on each, the work waiting to be marked, and student leave waiting for your answer.`,
          `**Attendance** shows your classes. Tap one to take the register. You can look back 7 days.`,
          `**More** has your tests and marks, your leave, your own attendance, the students, and notices.`,
        ],
      },
    ],
  },
];
