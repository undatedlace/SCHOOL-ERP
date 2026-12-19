# The user guide

A page inside the app that teaches non-technical people how to use each part of the system, in simple English, with numbered steps and pictures. Built 19 Dec 2026 (branch `feature/user-guide`).

- **Staff:** `User guide` in the left menu (`/app/guide`). **Parents and students:** the `Guide` tab in the portal (`/portal/guide`).
- It opens for the signed-in person's own role. Staff can switch the role at the top ("Show the guide for") to see what another role can do, for example the office checking what a teacher sees. A family sees only the family guide.
- A search box ("Look for something"), a list of topics, an "Open all steps / Fold all steps" button, and a table "Who can do what, at a glance" (Full, Some, View, Own, or a dash).
- A topic shows "Open this page" only to people who may open that page.

## Where the words are

`web/src/app/features/guide/`

| File | What |
|---|---|
| `guide-types.ts` | The shapes, the role names, `access()` and `admins()` helpers |
| `content-people.ts` | Getting started; admissions, students, staff |
| `content-school.ts` | Academic setup, attendance, homework, tests, timetable, calendar |
| `content-more.ts` | Fees, notices, messages, settings, and the family pages and mobile app |
| `guide-utils.ts` | Which role a person is, searching, the order of topics |
| `guide-page.ts` | The page |
| `guide.spec.ts` | Tests |

Each **topic** has a title, a one-line summary, "where to find it" (the menu words), `who` (which roles can use it, with `full`, `some`, `view` or `own` and one sentence), and **tasks**. Each task has steps. In a step, `**bold**` marks a button, tab or menu name exactly as it appears on screen. A task may be limited to some roles (`roles: [...]`), may carry one picture, and may have one "Good to know" line.

Rules the tests enforce, so the guide cannot drift into nonsense:

- Every role listed for a topic has steps to read there. If the steps for a role are in another topic (for example a parent's attendance steps are in *Attendance, timetable, homework and results*), the role's entry names it with `see`, and that topic must have steps for the role.
- A task is never written for a role that cannot use the topic.
- Every picture named exists in `web/public/guide/`, has a description, and no stray file is left in the folder.
- Every `**` is closed, every link points at a real page.

**Writing style:** short sentences, the button names as they are on screen, no technical words, one action per step. Say what a person can *not* do as plainly as what they can.

**Keep the access claims true.** They were checked against the roles in `api/prisma/seed.ts` and a seeded database on 19 Dec 2026. When a role gains or loses a permission, change the matching topic's `who` and any task `roles`.

## The pictures

`web/public/guide/*.webp` (49 files, 10 to 90 KB each, about 2 MB in all). They are real screenshots of the app with sample data, with numbered markers that match the step numbers. A topic's picture is named by `image.file`.

To take them again (do this whenever a screen shown in the guide changes):

1. Run the API and the web app against a **demo database** (never real data: the pictures show what is on screen). The demo seed is in `docs/ppe-render.md`. A copy of your own demo database works: `createdb -T school_erp school_erp_guide`, then start the API with that `DATABASE_URL`, `PORT` and `APP_ORIGINS` for the port the web app uses.
2. In `web/`: `npm i --no-save playwright-core` (it is not a project dependency) and have Google Chrome installed (`CHROME_PATH` if it is not in the usual place on a Mac).
3. Run:
   ```
   GUIDE_BASE=http://localhost:4200 DEMO_PASSWORD='the demo password' node scripts/guide-shots.mjs
   ```
   Give picture names to retake only those, for example `login dashboard`; a trailing `*` takes a group (`portal-*`). `GUIDE_ADMIN_EMAIL` is the Super Admin's login (default `admin@school.local`).
4. First time on a database, add `GUIDE_PREPARE=1`. It adds one sample homework and three payments received today, which a few pictures need.
5. If a picture says a marker could not find its place, the screen's wording changed: update the locator in `scripts/guide-shots.mjs` and the step text together.

The sign-in is rate limited. If many runs in a row make the sign-in fail, wait a minute.

## Not covered

- Platform owner screens (they are for the people who run the system, not a school).
- Mobile app screens have no pictures (they would need a phone or an emulator); the steps are written from the app's own screens.
- Report cards, grades and online payment (they do not exist yet; the guide says so where it matters).
