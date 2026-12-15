# Fiber Academy · Administrator prototype (v6 · aligned with Instructor v19)

Open `index.html` in Chrome or Edge. Demo date Tue, Nov 10 2026. **Reset** (bottom bar) restores demo data. **Sign-in demo** (bottom bar) shows what trainees and staff see when they sign in.

## What changed in v6

### 1 · Admin modules aligned with the Instructor prototype
- **All cohorts** (Training › All cohorts) uses the same layout as the Instructor's All cohorts page, across every location:
  - KPI cards you click to filter: Active, Graduating soon, Needs attention, Upcoming.
  - Search, location filter and sort.
  - A timeline of active cohorts.
  - Cohort cards with a week ladder, figures and status mix.
  - Upcoming and Closed lists.
  - Click a cohort to open it; the breadcrumb goes back to All cohorts. The cohort tabs are unchanged.
- **Trainee sign-in** (Training › Trainee sign-in) is the Instructor's screen across every location:
  - KPIs: Needs you, Not signed in yet, Using temporary ID, Linked.
  - Print slip, Resend, Reset password and Link company account.
  - **Link accounts in bulk**, with the same preview and per-line statuses.
- **Temporary IDs module removed.** It's gone from the sidebar, the dashboard and Progression rules, along with "Issue IDs in advance" and Admin-created codes.

### 2 · Enrollment and temporary IDs
- Instructors enroll new hires. A temporary ID (`TMP-DAL-00591`) is created only at that point, and the demo data shows which instructor created each one and when.
- **Users › New user**:
  - Starts with **"Already enrolled by an instructor?"** — search a name or TMP ID to see the existing temporary ID, created by and cohort, read-only.
  - Typing a name that matches an enrolled trainee shows the same notice.
  - The Admin can only add people **with a company account** (user ID `ab1235` or `ab1235@att.com`, same rule as Instructor v19). There is no "generate temporary ID" option anywhere.
- Opening a trainee on a temporary ID shows the ID **read-only** with **Link company account** and **Reset password**.
- Bulk import and "new trainees" in a cohort need a company user ID. Rows without one are skipped with a message saying the instructor enrolls them.

### 3 · Sign-in and persona selection (Sign-in demo)
1. The trainee signs in with **Temporary ID + password**. On first sign-in, the one-time password is followed by setting their own password.
2. The persona screen lists all five personas with a status: Available, Needs Admin approval, Pending approval, Not approved.
3. **Trainee** opens the Trainee dashboard straight away.
4. **Any other persona** shows "Request X access?" with name, ID, requested persona and approval status. **Send request to Admin** creates a pending request, and the user carries on as Trainee.

### 4 · Admin notification and approval (User management › Access requests)
- **Notification:** the bell (top right) lists each pending request: user's name, temporary ID or ATTUID, requested persona and "Pending approval". The Dashboard and the sidebar also show the count.
- **Access requests screen:**
  - Filters: Pending, Approved, Rejected, All, plus search and persona filter.
  - **Approve** shows a verification checklist. "How you verified" is required for Administrator and Super User.
  - **Reject** needs a reason; the person keeps Trainee only.
  - **Remove access** takes back an approved persona.
  - Each decision emails the user and is written to the Audit log.
- Pending requests can also be approved or rejected from **Roles** and from the person's record.

### 5 · Role-based access
- Everyone has **Trainee** by default, including people added by the Admin and bulk imports.
- Other personas are usable only once approved.
- In the signed-in view, the persona switcher shows approved personas. Pending ones appear locked, and clicking them is refused with a message. Access is re-checked on every switch, so a persona removed by Admin can't be opened.
- Users list: "+N persona" and "Access pending" tags, and the role filter matches any persona a person holds.
- **Roles › Add people** grants a persona on top of what they have; Admin is the approver.

## Changes to the persona matrix (V3) rows
- *Add users and issue temporary IDs* → Admin adds users with a company account. Temporary IDs are issued by Instructors only (requirement 1–2).
- *Choose own role at first sign-in* → choose a persona at sign-in. Trainee is immediate; anything else needs Admin approval (requirements 3–5).
- All other Admin rows are unchanged, and the 28-row check still passes.

## Files
- `app.js` and `data.js`: changed.
- `styles.css`: Instructor v19 component styles appended, recoloured to the Admin grey scheme; nothing existing removed.
- `index.html`: unchanged.
