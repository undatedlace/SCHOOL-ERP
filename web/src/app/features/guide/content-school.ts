import { ADMINS, GuideModule, access, admins } from './guide-types';

/** The school day: setup, attendance, homework, tests, the timetable and the calendar. */
export const SCHOOL_MODULES: GuideModule[] = [
  {
    id: 'academic-setup',
    group: 'school',
    title: 'Academic setup',
    summary:
      'The structure of the school: academic years, classes, divisions, subjects, and which teacher teaches what.',
    icon: 'book',
    where: 'Academics, Academic setup',
    link: { path: '/app/academic-setup', permission: 'academics.read' },
    who: {
      ...admins('full', 'Can change everything on this page.'),
      OFFICE_STAFF: access('view', 'Can look. Cannot change.'),
      ACCOUNTANT: access('view', 'Can look. Cannot change.'),
      TEACHER: access('view', 'Can look. Cannot change.'),
    },
    tasks: [
      {
        title: 'Look at the setup',
        roles: ['OFFICE_STAFF', 'ACCOUNTANT', 'TEACHER'],
        steps: [
          `Click **Academics**, then **Academic setup**.`,
          `Use the tabs: **Academic years**, **Classes and divisions**, **Subjects** and **Teaching**. The **Teaching** tab says who is the class teacher of each division and who teaches each subject.`,
          `You can read everything here. Only an administrator can change it.`,
        ],
      },
      {
        title: 'Start a new academic year',
        roles: [...ADMINS],
        steps: [
          `Click **Academics**, then **Academic setup**. Stay on the **Academic years** tab.`,
          `Click **Add academic year**. Type the name (for example 2027-2028) and the first and last dates.`,
          `When the new year begins, click **Make current** next to it. Only one year is current at a time.`,
          `Go to the **Teaching** tab and click **Copy from another year** to bring last year's teachers across. Anyone who already has a place in the new year is left alone.`,
        ],
        image: {
          file: 'academic-setup',
          alt: 'The Academic setup page with tabs for Academic years, Classes and divisions, Subjects and Teaching.',
        },
        tip: 'Classes, divisions and subjects belong to the school, so they carry into every new year by themselves. An academic year is never deleted, because the history depends on it.',
      },
      {
        title: 'Add classes, divisions and subjects',
        roles: [...ADMINS],
        steps: [
          `Open the **Classes and divisions** tab. Click **Add class**, then **Add division** under it.`,
          `Open the **Subjects** tab and click **Add subject**.`,
          `The order of the classes matters. The system treats a class lower in the list as a higher class when it promotes students.`,
        ],
        tip: 'Each class can have a minimum age and an "open for admission" switch. The admission form uses them to warn the office.',
      },
      {
        title: 'Say who teaches what',
        roles: [...ADMINS],
        steps: [
          `Open the **Teaching** tab.`,
          `Click **Assign a teacher**. Choose the division and whether the person is the class teacher or the teacher of a subject. Choose the teacher.`,
          `Use **Change** to give the place to someone else, and **Remove** to leave it empty.`,
        ],
        tip: 'Each division has one class teacher. Each subject in a division has one teacher. Attendance, homework, marks and messages all follow these choices, so keep them right.',
      },
    ],
  },
  {
    id: 'attendance',
    group: 'school',
    title: 'Attendance',
    summary:
      'Take attendance for a class each day, see reports, and keep the attendance of teachers and staff.',
    icon: 'attendance',
    where: 'Attendance, Students (and Staff, My attendance)',
    link: { path: '/app/attendance', permission: 'attendance.read' },
    who: {
      ...admins(
        'full',
        'Can mark any class on any past day, change or remove a mark, and mark staff attendance.',
      ),
      OFFICE_STAFF: access('view', 'Can look at student and staff attendance. Cannot change it.'),
      TEACHER: access(
        'some',
        'Marks and corrects their own classes for today and the last 7 days. Sees their own attendance.',
      ),
      STAFF: access('own', 'Sees only their own attendance.'),
      FAMILY: access('own', 'Sees the attendance of their own child.', 'family-learning'),
    },
    tasks: [
      {
        title: 'Take attendance for a class',
        roles: [...ADMINS, 'TEACHER'],
        steps: [
          `Click **Attendance**, then **Students**.`,
          `Under **Marked today**, click your class. A teacher sees only their own classes. The cards say "Not marked yet" until you save.`,
          `Check the **Date**. It is today unless you change it.`,
          `For each student choose **Present**, **Absent**, **Late** or **Leave**. Add a note if you want.`,
          `To mark the whole class present first, click **Mark everyone present**, then change only the children who are away.`,
          `Click **Save attendance**.`,
        ],
        image: {
          file: 'attendance-register',
          alt: 'The attendance register for a class with Present, Absent, Late and Leave for each student, and the Save attendance button.',
        },
        tip: 'A child with approved leave is suggested as "Leave". You still save it yourself. A teacher can change a mark for 7 days. After that only an administrator can.',
      },
      {
        title: 'See an attendance report',
        roles: [...ADMINS, 'OFFICE_STAFF', 'TEACHER'],
        steps: [
          `On **Attendance, Students**, choose the class and click **Report**.`,
          `Choose **From** and **To** dates, or click **This month** or **Last month**.`,
          `Read the grid. Students are down the side and days across. A tick is present, a cross is absent, L is late and Lv is on leave. A dash means nothing was taken that day.`,
          `The last column is the attendance percentage. Under 75% is marked **Low**.`,
        ],
        tip: 'Approved leave is not counted against the child.',
      },
      {
        title: 'Take staff attendance',
        roles: [...ADMINS],
        steps: [
          `Click **Attendance**, then **Staff**.`,
          `Choose the date. Click **Mark everyone present**, then change the people who were absent, late or on leave.`,
          `Click **Save attendance**.`,
        ],
        image: {
          file: 'attendance-staff',
          alt: 'The staff attendance page listing each staff member with Present, Absent, Late and Leave.',
        },
        tip: 'Approved staff leave already shows as "On leave". The office can look at this page but not change it.',
      },
      {
        title: 'See your own attendance',
        roles: ['TEACHER', 'STAFF'],
        steps: [
          `Click **Attendance**, then **My attendance**.`,
          `Click **This month** or **Last month** to look at another month.`,
        ],
      },
    ],
  },
  {
    id: 'homework',
    group: 'school',
    title: 'Homework',
    summary:
      'Teachers set homework for a whole division or for single students. Families see it and can hand work in.',
    icon: 'book',
    where: 'Academics, Homework',
    link: { path: '/app/homework', permission: 'homework.manage' },
    who: {
      ...admins('full', 'Can see and set homework for any division.'),
      TEACHER: access('some', 'Sets homework for the divisions they teach.'),
      FAMILY: access(
        'own',
        'Sees homework for their own child, and hands work in.',
        'family-learning',
      ),
    },
    tasks: [
      {
        title: 'Set homework',
        roles: [...ADMINS, 'TEACHER'],
        steps: [
          `Click **Academics**, then **Homework**.`,
          `Click **Set homework**.`,
          `Type the **Title** and the **Instructions**. Add a **Subject** and a **Hand in by** date if you want.`,
          `To give a worksheet, click **Attach a worksheet or picture**. You can add up to 5 files.`,
          `Tick **Students hand work in through the app** if children should send their work back.`,
          `Choose **Who is it for?**: **Whole divisions** (then choose the divisions) or **Individual students**.`,
          `Click **Send to families**. Parents and students get a message.`,
        ],
        image: {
          file: 'homework-new',
          alt: 'The Set homework window with title, instructions, hand in date, attachments and who it is for.',
        },
        tip: 'The day before the hand in date, families who have not handed in get a reminder.',
      },
      {
        title: 'Look at the work that was handed in',
        roles: [...ADMINS, 'TEACHER'],
        steps: [
          `Open **Homework** and click **Hand-ins** on the homework.`,
          `You see who has handed in and who has not. Late work is marked **Handed in late**.`,
          `Open a hand-in to read the note and see the photos or files.`,
          `Click **Mark** to give marks (optional, out of a maximum you choose) and a comment. Or click **Send back** to ask for the work to be done again. A comment is needed to send it back.`,
        ],
        image: {
          file: 'homework-list',
          alt: 'The homework list with the Hand-ins, Change and Remove buttons on each homework.',
        },
        tip: 'Marked work is locked. Work that was sent back can be handed in again. Handing in after the date is allowed and shown as late.',
      },
      {
        title: 'Change or remove homework',
        roles: [...ADMINS, 'TEACHER'],
        steps: [
          `Open **Homework**. Use the filters to find it.`,
          `Click **Change** to edit the title, instructions, subject or date, or **Remove** to take it away.`,
        ],
        tip: 'You cannot change who it was sent to after it is sent. Removing hides it. It is not deleted.',
      },
    ],
  },
  {
    id: 'results',
    group: 'school',
    title: 'Tests and results',
    summary:
      'Set a test, enter marks, and publish the results. Families see nothing until you publish.',
    icon: 'book',
    where: 'Academics, Tests and results',
    link: { path: '/app/results', permission: 'marks.enter' },
    who: {
      ...admins('full', 'Can work on any test.'),
      TEACHER: access(
        'some',
        'Sets tests and enters marks for their own classes and subjects, and publishes them.',
      ),
      FAMILY: access('own', 'Sees published results for their own child.', 'family-learning'),
    },
    tasks: [
      {
        title: 'Set a test and enter marks',
        roles: [...ADMINS, 'TEACHER'],
        steps: [
          `Click **Academics**, then **Tests and results**.`,
          `Click **New test**. Type the name, choose the kind (unit test, mock test, term exam or other), the division, the subject, the date and the **Out of** marks. Click **Create test**.`,
          `Click the test to open it.`,
          `Type each student's marks. If a student was away, tick **Absent**. You can add a short remark.`,
          `Click **Save marks**. At the top you see how many are entered, the average, the highest and the lowest.`,
        ],
        image: {
          file: 'marks-entry',
          alt: 'The marks entry page with a mark box for each student, an Absent tick and the Save marks button.',
        },
        tip: 'A teacher can only set a test for a division where they are the class teacher, or for their own subject.',
      },
      {
        title: 'Publish the results',
        roles: [...ADMINS, 'TEACHER'],
        steps: [
          `Open the test. It shows "Draft: only you can see it".`,
          `Check the marks. At least one mark must be entered.`,
          `Click **Publish results**. Parents and students get a message and can see the results.`,
          `If you must take it back, open the test again and click **Take results back**. You can also change a mark after publishing. The change is recorded.`,
        ],
        image: {
          file: 'results-publish',
          alt: 'A test page with the Publish results button above the marks.',
        },
      },
    ],
    good: [
      'Grades, pass marks and report cards are not in the system yet. They wait for the school to decide its board and grading scheme.',
    ],
  },
  {
    id: 'timetable',
    group: 'school',
    title: 'Timetable',
    summary:
      'The weekly timetable for every class and teacher, with changes for a single day such as a substitute or a cancelled period.',
    icon: 'clock',
    where: 'Timetable',
    link: { path: '/app/timetable', permission: 'timetable.read_all' },
    who: {
      ...admins(
        'full',
        'Can build and change timetables, set period timings, and arrange substitutes.',
      ),
      TEACHER: access(
        'view',
        'Sees any class and their own week, including periods they cover. Cannot change anything.',
      ),
      FAMILY: access('own', "Sees their own child's class.", 'family-learning'),
    },
    tasks: [
      {
        title: 'Look at a timetable',
        roles: [...ADMINS, 'TEACHER'],
        steps: [
          `Click **Timetable**, then **Timetable**.`,
          `Choose **Class** or **Teacher** under "Show the timetable for". Then choose the class or the teacher.`,
          `Use **Previous**, **This week** and **Next** to move between weeks. Today's column is highlighted.`,
          `Click **Print** to print the week.`,
        ],
        image: {
          file: 'timetable',
          alt: 'The weekly timetable of a class with a row for each period and a column for each day.',
        },
        tip: "A substitute is shown with the new teacher's name. A cancelled period is crossed out.",
      },
      {
        title: 'See your own timetable',
        roles: ['TEACHER'],
        steps: [
          `Click **Timetable**, then **My timetable**.`,
          `You see your lessons, the periods you cover for someone else, and your own lessons that were covered or cancelled.`,
        ],
        image: { file: 'my-timetable', alt: "A teacher's own timetable for the week." },
      },
      {
        title: 'Change a lesson for every week',
        roles: [...ADMINS],
        steps: [
          `Open the **Timetable** for the class.`,
          `Click the box you want to change.`,
          `Choose the **Subject**. Leave **Teacher** empty to use the subject teacher from Academic setup, or choose another teacher. Add a **Room** if you like.`,
          `Click **Save for every week**.`,
        ],
        tip: 'A teacher cannot be in two classes at the same time. The system refuses it and says so. To give a whole subject to a new teacher, click **Hand a subject to another teacher**.',
      },
      {
        title: 'Change one day only: a substitute or a cancelled period',
        roles: [...ADMINS],
        steps: [
          `Open the **Timetable** and click the box for that period.`,
          `In the lower part of the window, under "Only on" and the date, type the **Reason**. A reason is required.`,
          `Choose a **Substitute** from the list of teachers who are free. The best fits come first. Click **Set substitute**.`,
          `Or click **Cancel this period** if nobody will teach it.`,
          `The substitute is told, and so is the usual teacher. Families see the change in their timetable.`,
        ],
      },
      {
        title: 'Find out which periods need a substitute',
        roles: [...ADMINS],
        steps: [
          `Click **Timetable**, then **Daily changes**.`,
          `Choose the day with **Previous day**, **Today** and **Next day**.`,
          `The page lists teachers on approved leave and each of their periods. It suggests free teachers.`,
          `Choose a substitute for each period, or cancel it.`,
        ],
        image: {
          file: 'timetable-today',
          alt: 'The Daily changes page with teachers on leave, periods needing a substitute and changes made for the day.',
        },
      },
      {
        title: 'Set the period times',
        roles: [...ADMINS],
        steps: [
          `Click **Timetable**, then **Timings**.`,
          `Click **New timings**. Give them a name, for example "Primary".`,
          `In **Work it out for me**, fill in when the first period starts, how long a period is, how many periods a day, the gap between them and the breaks. The rows below are filled in for the days you choose.`,
          `You can still change any row. Click **Save the rows**.`,
          `Choose which classes follow these timings.`,
        ],
        image: {
          file: 'timings',
          alt: 'The Timings page with the period length, number of periods and breaks used to fill in the rows.',
        },
        tip: "Each class follows one set of timings. A class's timings can be changed only after its week has been cleared.",
      },
    ],
    good: [
      'The timetable can be brought in from Excel. Use **Import from Excel** on the Timetable page.',
      'The office and the accountant do not use the timetable.',
    ],
  },
  {
    id: 'calendar',
    group: 'school',
    title: 'Calendar',
    summary: 'School events, holidays, exams and meetings, with the dates everyone needs.',
    icon: 'calendar',
    where: 'Calendar',
    link: { path: '/app/calendar', permission: 'calendar.read' },
    who: {
      ...admins('full', 'Can add, change and remove events.'),
      OFFICE_STAFF: access('full', 'Can add, change and remove events.'),
      ACCOUNTANT: access('view', 'Can look at events.'),
      TEACHER: access('view', 'Sees events for everyone and for their classes.'),
      STAFF: access('view', 'Sees events for everyone and for staff.'),
      FAMILY: access('view', "Sees events for everyone and for their child's class."),
    },
    tasks: [
      {
        title: 'Look at the calendar',
        roles: ['FAMILY'],
        steps: [
          `Click **Calendar** in the tabs.`,
          `Choose **Day**, **Week**, **Month** or **Year** at the top.`,
          `Use **Previous**, **Today** and **Next** to move. Click a day to see its events.`,
          `You see events for everyone and events for your child's class. Holidays and exams are marked.`,
        ],
      },
      {
        title: 'Look at the calendar',
        roles: ['SUPER_ADMIN', 'SCHOOL_ADMIN', 'OFFICE_STAFF', 'ACCOUNTANT', 'TEACHER', 'STAFF'],
        steps: [
          `Click **Calendar**.`,
          `Choose **Day**, **Week**, **Month** or **Year** at the top. The choice is remembered.`,
          `Use **Previous**, **Today** and **Next** to move.`,
          `Click a day to see its events on the right.`,
        ],
        image: {
          file: 'calendar',
          alt: 'A month calendar with events and holidays, and the New event button.',
        },
      },
      {
        title: 'Add an event',
        roles: [...ADMINS, 'OFFICE_STAFF'],
        steps: [
          `Click **New event**.`,
          `Type the **Title** and choose the **Kind**: event, holiday, exam or meeting.`,
          `Choose the **First day**. Add a **Last day** if it lasts more than one day. Add start and end times if you want.`,
          `Choose **Who sees it**: **Everyone**, **Staff only**, **Classes** or **Divisions**.`,
          `Tick **Also send a notice about it** if people should be told. The notice appears in Notices.`,
          `Click **Add to calendar**.`,
        ],
        tip: 'A holiday for everyone is not counted as a leave day for staff.',
      },
    ],
  },
];
