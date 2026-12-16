# Fiber Academy · Administrator prototype (v7.1 · client requirements + UI fixes)

Open `index.html` in Chrome or Edge. Demo date Tue, Nov 10 2026. **Reset** (bottom bar) restores demo data. **Sign-in demo** shows what users see at sign-in.

**Core principle:** the Admin administers the whole site and can do everything any other role can. That includes certificates, trainee view, mentor links and temporary IDs.

## Change log (mapped to the client requirements)

### 1 · Cohort and program setup
- **Kept:** create a cohort, pick a template (the 9-week program is the default; the screen supports several), and change the template for one cohort.
- **Added:** *Add training* on a cohort (Schedule tab and Cohort setup). It adds a course module on a chosen week and day for that cohort only, marked "Added to this cohort" in the daily plan.
- **Added:** **System › Program settings**:
  - mentor observation forms per visit (default 3)
  - 1 trainee survey per visit
  - which day types count as field visits
  - field-visit mapping by template, and cohort mapping (template, field-week dates, trainers, mentor links)
  - a card listing the open items.

### 2 · User and role management
- **Modified:** Admin issues temporary IDs again. Use **Users › New user › No ATTUID yet**, or **Trainee sign-in › New hire with a temporary ID**, or add new hires to a cohort. A sign-in slip opens straight away. Existing temporary IDs show up so none are duplicated.
- **Modified:** new users have **no role** until one is assigned. The Users page has a "No role yet" tab, and there are a dashboard alert and a bell notification.
- **Modified:** roles are chips grouped as Classroom (Trainee, Instructor), Field (Mentor) and System (Administrator, Super User). A person can hold several roles.
- **Modified:** at first sign-in, anyone with no role picks one from a dropdown (Trainee, Instructor or Mentor) and gets it straight away.
  - **Roles › Roles picked at first sign-in** lists these choices with **Looks right** / **Correct**.
  - A choice that doesn't match the person's WebPhone title is flagged.
- **Kept:** multiple roles are shown everywhere ("+1 persona" on Users, "also Instructor" on Trainees, the role switcher at sign-in).

### 3 · Cohort and trainer management
- **Modified:** a cohort has **one lead plus any number of co-trainers** (Cohort setup › Trainers: Add trainer, Make lead, Remove).
- **Modified:** **Assign temporarily** (with dates). Several can run at once, and the trainer keeps access to their own cohorts; the screen says which cohorts they keep.
- **Kept:** move or extend a trainee, move trainees across cohorts, move a cohort to its next stage.
- **Added:** **Training › Mentor links**: every trainee-to-mentor link (source: mentor self-link or Admin correction), trainees in field training with no mentor, and Correct / Link / Remove. Also on each cohort's Field visits tab.

### 4 · Certificates
- **Added:** **Training › Certificates** covering every trainee, with View, Generate and Print.
  - Generating for someone who hasn't met every graduation rule shows the checklist and asks for a reason; it isn't blocked.
  - Print opens a print-ready certificate (save as PDF from the print dialog). You can also print all issued certificates.
  - Certificates are available from the cohort's Trainees tab and from reports too.

### 5 · Reporting (rebuilt)
- **Scope filter:** state and region, applied to every tab.
- **Overview & drill-down:** all locations → location → cohort → trainee, with a breadcrumb. The trainee page shows completion by week, checkpoints and each field visit.
- **Trainee progress:** where each trainee is (week and day) against expected completion.
- **Completion by week:** a W1–W9 heat map by cohort, or by trainee within a cohort.
- **Checks & surveys:** knowledge checks and exams (scored, average, pass rate), and field-visit survey completion and rating.
- **Field visits:** per cohort or trainee, observation forms done against required (configured number × visits) and trainee surveys done against visits, plus a list of incomplete visits.
- **Exports:**
  - executive workbook (Excel, 6 sheets)
  - one-page executive summary (print or PDF)
  - CSV of the current view.

### Removed
- Operations role, menu and labels (none remained).
- **Manager**:
  - manager-email column, editing and alerts
  - Manager column in reports
  - weekly scorecard to managers
  - manager wording in notifications.
- Collect equipment (it wasn't in the prototype).
- **Admin approval for roles, including mentors:** the Access requests module, approval screens and the "pending approval" sign-in step are gone. Mentors self-register; the Admin views and corrects.

### Design constraints
- **ATTUID lookup** on every person field: new user, lead and co-trainers, temporary assignment, add trainees, mentor link, reporting-line override. Each entry is validated against the company directory as you type (name, title and site filled in), with clear errors. Someone who isn't in the portal yet is created from the directory automatically, and a missing role is added automatically (e.g. the Instructor role for a new trainer).
- **Reporting line from WebPhone:** each person's record shows their supervisor chain from their ATTUID, with Override / Use WebPhone again. It's mocked and labelled "Pending technical check".

## v7.1 · UI fixes
1. **Program settings › Field-visit mapping by template:** the **Edit** in the Target column is now a visible button that opens the template.
2. **Program settings › Cohort mapping:** **Open** is now a visible button that opens the cohort's setup.
3. **Resources are links only.**
   - The "Add resource" form has a single **Link** field (https://…, required and checked); there's no file upload.
   - The list shows each item as a link, and the "Link" type is renamed "Web page".
4. **Evaluation forms: who fills what.**
   - A new card at the top explains each field visit: the **mentor fills 3 observation forms about the trainee** (the number comes from Program settings), and the **trainee fills 1 overall feedback form about the mentor** and the visit.
   - The form list is grouped into Field visits and Checkpoints, and each shows *who → about whom* and *how many per visit*.
   - Each form's page shows Filled by, About and How many.
   - The trainee form's questions are now about the mentor.
5. **Mentor links: changing a trainee's mentor.**
   - Trainees can **Ask to change my mentor** from their dashboard (see Sign-in demo), with a reason.
   - Requests appear at the top of Mentor links, on the Dashboard, on the bell, and as a count in the sidebar.
   - **Change mentor** shows the trainee's reason, prefills the mentor they asked for, and needs the new mentor's ATTUID and a reason. It emails the trainee, the old mentor and the new mentor.
   - **Keep current** needs a short note to the trainee.
   - Past observation forms stay with the old mentor's name, and a "Recent changes" history is kept.
   - Every trainee row also has **Change mentor**.

## Open items (flagged in the prototype, not decided)
- One-off closures: kept minimal, "Needed? To confirm".
- Holiday list: on hold, "May not be needed".
- Field attendance recording: today the trainee records it, "Pending client confirmation".
- WebPhone access: mocked, "Pending technical check".

## Files
- `app.js` and `data.js`: changed.
- `styles.css` and `index.html`: unchanged since v6.
