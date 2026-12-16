/* ===== Fiber Academy · Administrator prototype · data =====
   Everything lives in the portal's own database — no external systems are connected.
   Scope follows the Fiber Academy persona matrix (V3), Admin column: set up the program, people and access,
   build and run cohorts (as secondary SPOC), daily training, assessment, field-visit feedback, finishing and reports.
   Demo date Tue, Nov 10 2026.
   Company account = company user ID (e.g. ab1235) + email ab1235@att.com (same rule as the Instructor prototype).
   Temporary IDs (TMP-DAL-00591) are created by INSTRUCTORS when they enroll a new hire without a company account.
   The Admin never creates one: Admin sees the existing temporary ID, helps with sign-in and links the company account.
   Personas: everyone has Trainee by default; any other persona is requested at sign-in and needs Admin approval. */
const TODAY = new Date(2026, 10, 10);
const ME = { name: "Alice Admin", ini: "AA", role: "Administrator" };
function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }

/* ---------- roles ---------- */
/* portal roles. Classroom: Trainee, Instructor · Field: Mentor · System: Administrator, Super User. A person can hold several. */
const ROLES = [["TRAINEE", "Trainee"], ["INSTRUCTOR", "Instructor"], ["MENTOR", "Mentor"], ["ADMINISTRATOR", "Administrator"], ["SUPER_USER", "Super User"]];
const PROTECTED = ["ADMINISTRATOR", "SUPER_USER"];

/* ---------- program template ---------- */
const DT = { train: ["Training", "train"], disp: ["Field dispatch", "disp"], ride: ["Mentor ride", "ride"], chk: ["Checkpoint", "chk"] };
const WEEKS0 = [
  ["Ladder and Pole Aptitude", "Getting started", "ttttt"], ["Safety Fundamentals", "Safety first", "ttttt"], ["Field Mentor Dispatch", "Out in the field", "dddcd"],
  ["Expert Path Fiber Installation · Part 1", "Building the connection", "ttttt"], ["Expert Path Fiber Installation · Part 2", "Lights on", "ttttt"],
  ["Onboarding · Dispatch & Ride", "Your own truck", "drrcr"], ["Expert Path Fiber Repair · Capstone", "Fix it right", "tttcc"], ["Leading Installs", "Leading the job", "rrrcr"], ["Working Independently", "Ready to go", "rrrcr"]];
const DAY_TITLES = {
  1: ["Welcome & orientation", "Ladders in the pole yard", "Pole climbing", "Working at height", "Climb practical"],
  2: ["Safety self-study", "Confined spaces + Safety Lab", "Field safety & emergencies", "Defensive driving + conduct", "First aid & hazard communication"],
  3: ["Ride with your mentor", "Ride with your mentor", "Ride with your mentor", "Safety Competency Check", "Ride with your mentor"],
  4: ["Fiber fundamentals & the PFP", "Mechanical connections & terminal", "Serving terminal + premises", "Premises lab + turn-up", "Internet & Phone"],
  5: ["Closeout & full install", "Install practice", "Install practice", "Install practice", "Install review"],
  6: ["Truck, tools & supplies", "Ride with your mentor", "Ride with your mentor", "Feedback + ride review", "Ride with your mentor"],
  7: ["Ladders refresher lab", "Repair process", "Repair lab", "Capstone · written", "Capstone · practical"],
  8: ["Lead installs", "Lead installs", "Lead installs", "Feedback + ride review", "Lead installs"],
  9: ["Work on your own", "Work on your own", "Work on your own", "Final feedback + ride review", "Graduation"]};

/* ---------- lessons (admin-owned records) ----------
   [title, type, minutes, course number, region("" = all), placement "week-day-module" or "" (not in a course)]
   type: el self-study · lab instructor-led · act activity */
const CAT_SEED = [
  ["AT&T Orientation", "lab", 225, "", "", "1-1-Orientation"], ["Working with Ladders and Poles · Day 1", "lab", 180, "", "", "1-1-Ladders and poles"],
  ["Working with Ladders and Poles · Day 2", "lab", 405, "", "", "1-2-Ladders and poles"], ["Working with Ladders and Poles · Day 3", "lab", 405, "", "", "1-3-Ladders and poles"],
  ["Working with Ladders and Poles · Day 4", "lab", 405, "", "", "1-4-Ladders and poles"], ["Climb practical", "lab", 405, "", "", "1-5-Ladders and poles"],
  ["AC Foreign Voltage Detector", "el", 60, "70015672", "", "2-1-Voltage detection"], ["DC FVD Safety and Use", "el", 30, "70018567", "", "2-1-Voltage detection"],
  ["Elec Safety Insulating Glvs and Blnkt", "el", 20, "70015724", "", "2-1-Electrical safety"], ["Electrical Safety Awareness", "el", 30, "70021691", "", "2-1-Electrical safety"],
  ["Working with Hand and Power Tools", "el", 30, "70035746", "", "2-1-Tools & ergonomics"], ["Drilling Operations and Ergonomics", "el", 15, "62385714", "", "2-1-Tools & ergonomics"],
  ["Heat Illness Prevention", "el", 20, "70016056", "", "2-1-Health & environmental hazards"], ["Noise Safety Awareness", "el", 15, "62439481", "", "2-1-Health & environmental hazards"],
  ["Respirators: Filtering Facepiece", "el", 30, "62384659", "", "2-1-Health & environmental hazards"], ["Respirators: Filtering Facepiece CA", "el", 30, "62384660", "CA", "2-1-Health & environmental hazards"],
  ["Slips, Trips, and Falls Awareness", "el", 30, "70033942", "", "2-1-Health & environmental hazards"], ["Plants, Animals and Insect Hazards", "el", 30, "62438003", "", "2-1-Health & environmental hazards"],
  ["What Is Asbestos & Why Is It Dangerous?", "el", 40, "70015990", "", "2-1-Asbestos & EH&S"], ["How Asbestos Affects Health", "el", 30, "70015989", "", "2-1-Asbestos & EH&S"],
  ["Asbestos Work Procedures - Outside Plant", "el", 30, "70017670", "", "2-1-Asbestos & EH&S"], ["Asbestos: Preventing Exposure", "el", 30, "70015988", "", "2-1-Asbestos & EH&S"],
  ["EH&S Orientation for New Employees-US", "el", 15, "61289390", "", "2-1-Asbestos & EH&S"],
  ["CA Asbestos Notification", "el", 20, "70013032", "CA", "2-2-Confined spaces & attics"], ["Confined Space Awareness", "el", 20, "62435189", "", "2-2-Confined spaces & attics"],
  ["Attics and Crawlspaces Safety", "el", 60, "70000224", "", "2-2-Confined spaces & attics"], ["Attic and Crawlspace Safety Activity", "act", 25, "70038069", "", "2-2-Confined spaces & attics"],
  ["Safety Fundamentals - Lab", "lab", 307, "", "", "2-2-Safety Fundamentals Lab"], ["Operating Practice No 78 PSAC", "el", 45, "70035962", "", "2-2-Workplace practices"],
  ["Work Area Protection - Ntwk Exposures", "el", 20, "70017131", "", "2-2-Workplace practices"], ["Security Awareness at AT&T", "el", 15, "70038162", "", "2-2-Workplace practices"],
  ["FieldTechExpPremWire-MW,SE,SW", "el", 60, "70037000", "", "2-3-Field tech expectations"], ["ATT Emergency Preparedness Training 2026", "el", 30, "70034268", "", "2-3-Emergencies & personal safety"],
  ["Building Safety", "el", 15, "70015783", "", "2-3-Emergencies & personal safety"], ["Hostile Intruder Training", "el", 30, "61589095", "", "2-3-Emergencies & personal safety"],
  ["Street Smart Training", "el", 60, "70017065", "", "2-3-Emergencies & personal safety"], ["Portable Fire Extinguisher Awareness", "el", 30, "70011173", "", "2-3-Outdoor hazards"],
  ["Tree Trimming Safety", "el", 30, "70015725", "", "2-3-Outdoor hazards"], ["Inclement Weather & Natural Disasters", "el", 30, "62437508", "", "2-3-Outdoor hazards"],
  ["Wildfire Awareness", "el", 30, "70008218", "", "2-3-Outdoor hazards"], ["RF Safety Awareness", "el", 60, "70009188", "", "2-3-Materials, RF & lead"], ["AT&T Lead Safety Training", "el", 15, "70022710", "", "2-3-Materials, RF & lead"],
  ["Defensive Driving - Classroom", "lab", 450, "", "", "2-4-Defensive Driving"], ["2026 AT&T Code of Business Conduct - NH", "el", 18, "70035223", "", "2-4-Conduct, privacy & ethics"],
  ["Protecting CPNI & Sensitive Information", "el", 30, "70036196", "", "2-4-Conduct, privacy & ethics"], ["Fraud Basics", "el", 30, "70035744", "", "2-4-Conduct, privacy & ethics"],
  ["Privacy@AT&T", "el", 30, "70032488", "", "2-4-Conduct, privacy & ethics"], ["Ethics in Every Choice for New Hires", "el", 30, "70035808", "", "2-4-Conduct, privacy & ethics"],
  ["EEO and Anti-Harassment Policy", "el", 15, "70038068", "", "2-4-Conduct, privacy & ethics"],
  ["First Aid/CPR/AED Training - Classroom", "lab", 360, "61540701", "", "2-5-First Aid / CPR / AED"], ["Hazard Communication for Chemical Users", "el", 60, "62428880", "", "2-5-Hazard communication & yards"],
  ["Warehouse, Storerooms, Docks, and Yards", "el", 30, "70011176", "", "2-5-Hazard communication & yards"],
  ["Introduction to Fiber", "el", 55, "70040101", "", "4-1-Fiber fundamentals"], ["Scoping and Cleaning", "el", 60, "70040102", "", "4-1-Fiber fundamentals"], ["Testing and Loss", "el", 60, "70040103", "", "4-1-Fiber fundamentals"],
  ["Interpreting TRUE Fiber Results", "el", 45, "70040104", "", "4-1-Fiber fundamentals"], ["Customer Contact", "el", 50, "70040105", "", "4-1-Customer & the PFP"], ["Working at the PFP", "el", 45, "70040106", "", "4-1-Customer & the PFP"],
  ["Working at the PFP – Lab", "lab", 132, "", "", "4-1-PFP lab"], ["Mechanical Connections – Lab", "lab", 203, "", "", "4-2-Mechanical connections lab"],
  ["Serving Terminal: Aerial", "el", 40, "70040107", "", "4-2-Serving terminal"], ["Serving Terminal: Buried", "el", 60, "70040108", "", "4-2-Serving terminal"],
  ["Optical Fiber Safety Training", "el", 15, "70035722", "", "4-2-Field safety"], ["Battery Safety Awareness", "el", 45, "62426508", "", "4-2-Field safety"],
  ["Working at the Serving Terminal – Lab", "lab", 397, "", "", "4-3-Serving terminal lab"], ["Working at the Premises", "el", 45, "70040109", "", "4-3-Working at the premises"],
  ["Working at the Premises – Lab", "lab", 207, "", "", "4-4-Premises lab"], ["Test and Turn-up", "el", 60, "70040110", "", "4-4-Test & turn-up"], ["Interpreting LSBBT Results", "el", 45, "70040111", "", "4-4-Test & turn-up"],
  ["AT&T Internet: Support", "el", 60, "70040112", "", "4-5-Internet & Phone support"], ["AT&T Phone", "el", 45, "70040113", "", "4-5-Internet & Phone support"], ["AT&T Internet and AT&T Phone – Lab", "lab", 295, "", "", "4-5-Internet & Phone lab"],
  ["Fiber Closeout", "el", 45, "70040114", "", "5-1-Closeout & install process"], ["Expert Path Install Process", "el", 60, "70040115", "", "5-1-Closeout & install process"], ["Expert Path Install – Lab", "lab", 345, "", "", "5-1-Expert Path Install lab"],
  ["Working with Ladders Refresher – Lab", "lab", 432, "", "", "7-1-Ladders refresher lab"], ["Technician Resources and Programs", "el", 60, "70040116", "", "7-2-Repair process"],
  ["Expert Path Repair Process", "el", 90, "70040117", "", "7-2-Repair process"], ["Fiber Drop Repair Kit", "el", 30, "70022838", "", "7-2-Repair process"], ["Expert Path Repair – Lab", "lab", 545, "", "", "7-3-Expert Path Repair lab"],
  // created but not yet placed in a course
  ["Small Spill Cleanup Non-CA", "el", 30, "70021133", "", ""], ["Records & Information Management", "el", 20, "70035805", "", ""], ["Wire, Fiber, and Samson Rope", "el", 30, "70012019", "", ""],
  ["Service Orders", "el", 30, "70040118", "", ""], ["SHM: Customer Conversations", "el", 30, "70022675", "", ""]
];

/* ---------- courses: every lesson belongs to a module, every module to a course ---------- */
const COURSE_DEF = [
  ["ladder", "Ladder and Pole Aptitude", "LPA-100", "Ladder handling, pole climbing and working safely at height."],
  ["safety", "Safety Fundamentals", "SAF-110", "Electrical, environmental and workplace safety, driving and first aid."],
  ["fmd", "Field Mentor Dispatch", "FMD-120", "First ride-alongs with a field mentor."],
  ["install", "Expert Path Fiber Installation", "EPI-200", "From the PFP to the premises: install, test and turn up."],
  ["onboard", "Onboarding · Vehicle, Tools & Supplies", "ONB-130", "Truck stock, tools and daily checks."],
  ["repair", "Expert Path Fiber Repair", "EPR-300", "Repair process, drop repair kit and repair lab."],
  ["ride", "Field Mentor Ride", "FMR-310", "Leading installs and working independently with a mentor."],
  ["cert", "Certification & Capstone", "CRT-400", "Safety Competency Check, Capstone and graduation."]];
const WEEK_COURSE = { 1: "ladder", 2: "safety", 3: "fmd", 4: "install", 5: "install", 6: "onboard", 7: "repair", 8: "ride", 9: "ride" };
const courseFor = (w, d) => (w === 7 && d === 1) ? "ladder" : WEEK_COURSE[w];

/* ---------- holidays ---------- */
const CAL0 = [
  { code: "US_NATIONAL", name: "US National · company holidays", type: "National", parent: "", tz: "America/New_York", through: "2027-01-31",
    hol: [["2026-01-01", "New Year's Day"], ["2026-05-25", "Memorial Day"], ["2026-07-03", "Independence Day (observed)"], ["2026-09-07", "Labor Day"], ["2026-11-26", "Thanksgiving"], ["2026-11-27", "Day after Thanksgiving"], ["2026-12-24", "Christmas Eve"], ["2026-12-25", "Christmas Day"], ["2027-01-01", "New Year's Day"]] },
  { code: "TX_REGION", name: "Texas region", type: "Region", parent: "US_NATIONAL", tz: "America/Chicago", through: "2027-12-31", hol: [] },
  { code: "DAL_SITE", name: "Dallas Training Center", type: "Site", parent: "TX_REGION", tz: "America/Chicago", through: "2027-12-31", hol: [["2026-12-31", "Year-end site maintenance"]] },
  { code: "HOU_SITE", name: "Houston Training Center", type: "Site", parent: "TX_REGION", tz: "America/Chicago", through: "2027-12-31", hol: [["2026-10-12", "Facility power work"]] },
  { code: "AUS_SITE", name: "Austin Training Center", type: "Site", parent: "TX_REGION", tz: "America/Chicago", through: "2027-12-31", hol: [] },
  { code: "SAT_SITE", name: "San Antonio Training Center", type: "Site", parent: "TX_REGION", tz: "America/Chicago", through: "2027-12-31", hol: [] },
  { code: "OKC_SITE", name: "Oklahoma City Training Center", type: "Site", parent: "US_NATIONAL", tz: "America/Chicago", through: "2027-12-31", hol: [] }];
/* sites (each has a holiday calendar) · [name, calendar, region, state] */
const SITES = [["Dallas", "DAL_SITE", "North Texas", "TX"], ["Houston", "HOU_SITE", "South Texas", "TX"], ["Austin", "AUS_SITE", "Central Texas", "TX"], ["San Antonio", "SAT_SITE", "South Texas", "TX"], ["Oklahoma City", "OKC_SITE", "Central Oklahoma", "OK"]];
const STATE_NAMES = { TX: "Texas", OK: "Oklahoma" };

/* ---------- people ---------- */
const FIRSTS = ["Dane", "Tanya", "Marcus", "Sofia", "Kevin", "Aisha", "Luis", "Mei", "Jordan", "Priscilla", "Andre", "Hannah", "Victor", "Brianna", "Omar", "Emily", "Tyrell", "Grace", "Noah", "Chloe", "Ethan", "Zoe", "Isaac", "Lily", "Mason", "Ava", "Lucas", "Nora"];
const LASTS = ["Johnson", "Brooks", "Lee", "Reyes", "Park", "Khan", "Ortega", "Chen", "Hayes", "Gomez", "Williams", "Patel", "Nguyen", "Scott", "Haddad", "Carter", "Jackson", "Kim", "Bennett", "Adams", "Rivera", "Mitchell", "Turner", "Foster", "Hughes", "Coleman", "Price", "Simmons"];
const COMPANY_DOMAIN = "att.com"; /* one setting: the company email domain */
const SITE_CODE = { Dallas: "DAL", Houston: "HOU", Austin: "AUS", "San Antonio": "SAT", "Oklahoma City": "OKC" };
const SITE_LEAD = { Dallas: "Tomás Nguyen", Houston: "Hannah Park", Austin: "Oscar Reed", "San Antonio": "Maria Lopez", "Oklahoma City": "Rachel Moore" };
function buildUsers() {
  const u = [], seen = new Set(), uidFor = (f, l) => { const b = (f[0] + l[0]).normalize("NFD").replace(/[^A-Za-z]/g, "").toLowerCase(); let n = 1200 + (u.length * 389) % 8700; while (seen.has(b + n)) n += 7; seen.add(b + n); return b + n; };
  const add = (first, last, role, x) => { const id = uidFor(first, last); u.push(Object.assign({ id: u.length + 1, first, last, email: id + "@" + COMPANY_DOMAIN, emp: id, role, status: "ACTIVE", site: "Dallas", seen: 1 + (u.length * 7) % 9, joined: 40 + (u.length * 11) % 300 }, x || {})); };
  add("Alice", "Admin", "ADMINISTRATOR", { seen: 0 }); add("Victor", "Cruz", "ADMINISTRATOR"); add("Oscar", "Reed", "INSTRUCTOR", { site: "Austin" }); add("Hannah", "Park", "INSTRUCTOR", { site: "Houston" }); add("Sam", "Rivera", "SUPER_USER");
  add("Tomás", "Nguyen", "INSTRUCTOR"); add("Rachel", "Moore", "INSTRUCTOR", { site: "Oklahoma City" }); add("Maria", "Lopez", "INSTRUCTOR", { site: "San Antonio" }); add("James", "Carter", "INSTRUCTOR", { site: "Houston", seen: 47 });
  add("Rob", "Castillo", "MENTOR"); add("Dee", "Williams", "MENTOR"); add("Ana", "Morales", "MENTOR", { site: "Houston" }); add("Ray", "Ortiz", "MENTOR", { site: "Austin" });
  for (let i = 0; i < 64; i++) add(FIRSTS[i % FIRSTS.length], LASTS[(i * 5 + Math.floor(i / FIRSTS.length)) % LASTS.length], "TRAINEE", { site: SITES[i % SITES.length][0], joined: 8 + (i * 3) % 70 });
  add("Uma", "Shah", "TRAINEE", { status: "INACTIVE", note: "Exited · Oct 2" }); add("Caleb", "Flores", "TRAINEE", { status: "INACTIVE", note: "Exited · Sep 18" });
  add("Ivy", "Russell", "MENTOR", { seen: 104 }); add("Paul", "Grant", "INSTRUCTOR", { seen: 96, site: "Austin" });
  // signed in this week and chose their own role from the dropdown (no approval) — the Admin reviews and corrects (see CHOICE0)
  add("Kofi", "Mensah", "TRAINEE", { site: "Houston", seen: 0, joined: 1, chose: 1 }); add("Lara", "Quinn", "MENTOR", { seen: 0, joined: 2, chose: 2 });
  add("Jane", "Doe", "INSTRUCTOR", { seen: 0, joined: 1, chose: 1, dirTitle: "Fiber Technician (new hire)" }); add("Ben", "Fox", "INSTRUCTOR", { site: "Austin", seen: 0, joined: 3, chose: 3 });
  // added by the admin, no role yet — the Admin assigns one, or they pick one at first sign-in
  add("Test", "Three", "PENDING", { seen: null, joined: 0, nocoh: true }); add("Nia", "Brooks", "PENDING", { site: "San Antonio", seen: null, joined: 1, nocoh: true });
  add("Ana", "Ortiz", "MENTOR", { seen: 1, joined: 41, site: "Houston" });
  /* ---- temporary IDs: created by the instructor at enrollment for new hires with no company account ----
     They sign in with the temporary ID + a one-time password, then set their own password. The company account is
     linked later (by the trainee, the instructor or the Admin); progress stays on the same record. */
  const tr = u.filter(x => x.role === "TRAINEE" && x.status === "ACTIVE");
  PROV0.forEach(([i, seq, st, on]) => { const t = tr[i]; Object.assign(t, { email: "", emp: "", tmp: `TMP-${SITE_CODE[t.site]}-${String(seq).padStart(5, "0")}`, tmpBy: SITE_LEAD[t.site], tmpOn: on, acct: { status: st, otp: ["sent", "slip", "nocontact"].includes(st) ? "Rk7-" + seq + "pQ" : null, sent: st === "sent" ? "Nov 5" : null, tries: 0 } }, ["sent", "slip", "nocontact"].includes(st) ? { seen: null } : {}); });
  LINKED0.forEach(([i, seq, by, ago]) => Object.assign(tr[i], { fromTmp: `TMP-${SITE_CODE[tr[i].site]}-${String(seq).padStart(5, "0")}`, linkedBy: by, linkedAgo: ago }));
  u.forEach(x => x.personas = x.role === "PENDING" ? [] : [x.role]);
  const ben = u.find(x => x.first === "Ben" && x.last === "Fox"); ben.personas = ["INSTRUCTOR", "TRAINEE"]; /* instructor also enrolled as a trainee */
  return u;
}
/* [trainee index, sequence, sign-in status, created on] · status as in the Instructor prototype:
   nocontact = slip not printed · sent = details sent · slip = slip printed · in = using the temporary ID · locked = too many wrong passwords */
const PROV0 = [[58, 591, "sent", "Nov 4"], [59, 588, "in", "Oct 5"], [60, 427, "in", "Sep 21"], [61, 433, "in", "Oct 19"], [62, 402, "locked", "Aug 31"], [63, 592, "nocontact", "Nov 4"], [48, 590, "slip", "Nov 3"], [55, 431, "in", "Sep 21"]];
/* trainees who started on a temporary ID and were linked to a company account later: [trainee index, sequence, linked by, days ago] */
const LINKED0 = [[0, 412, "Tomás Nguyen", 41], [5, 418, "Alice Admin", 33], [10, 421, "Victor Cruz", 27]];
/* roles people picked for themselves at first sign-in: [user, role, days ago, how they signed in] — granted straight away, the Admin corrects mistakes */
const CHOICE0 = [["Kofi Mensah", "TRAINEE", 1, "Company sign-in"], ["Lara Quinn", "MENTOR", 2, "Company sign-in"], ["Jane Doe", "INSTRUCTOR", 1, "Company sign-in"], ["Ben Fox", "INSTRUCTOR", 3, "Company sign-in"], ["@60", "TRAINEE", 5, "Temporary ID sign-in"]];
/* role descriptions shown in User management → Roles: [summary, can, good to know] */
const ROLE_INFO = {
  TRAINEE: ["Classroom role · learns: completes lessons, checks and exams, records field visits and gives one overall survey per visit.", ["See the schedule and daily plan", "Complete lessons and confirm them (Code of Conduct)", "Take knowledge checks, exams and the competency check", "Record field visits and complete the visit survey", "Download own learning record and certificate"], ["Can be picked at first sign-in, or assigned by the Admin", "New hires without an ATTUID get a temporary ID (Instructor or Admin)"]],
  INSTRUCTOR: ["Classroom role · runs cohorts. A cohort can have several trainers.", ["Enroll trainees and issue temporary IDs", "Take attendance and track progress", "Score practicals, upload exam scores, release results and allow retakes", "Graduate trainees or record exits", "Run cohort reports"], ["Can be picked at first sign-in — the Admin corrects it if it's wrong", "Can also be enrolled as a trainee"]],
  MENTOR: ["Field role · coaches trainees on field visits.", ["Self-registers and links to their own trainee", "Fills the observation forms for each visit (coaching, no pass or fail)"], ["No approval — the Admin only views and corrects mentor links", "Gets an email when the Admin gives feedback on a form"]],
  ADMINISTRATOR: ["Administers the whole site — can do everything any other role can.", ["Program set-up: cohorts, templates, trainings, checkpoints, field-visit settings", "Users, temporary IDs and roles", "Trainers, covers, moves and mentor links", "Certificates for any trainee", "All reports, every location, with exports"], ["Assigned by an Administrator only", "Keep at least two administrators"]],
  SUPER_USER: ["Views all reports and metrics — program, location and cohort.", ["See every report and metric", "Export reports"], ["Assigned by an Administrator only", "Does not change anything"]]};

/* ---------- evaluation forms, notifications, reports ---------- */
const FORMS0 = [
  { id: "ride", name: "Field visit observation form", used: "Every field visit · filled by the mentor about the trainee", by: "Mentor", about: "Trainee", per: "obs", kind: "field", scale: 5, pass: "Not graded — coaching notes", version: 3,
    fields: ["Safety & PPE on site", "Customer greeting & professionalism", "Drop placement", "ONT install & activation", "Testing & documentation", "Clean-up & site exit", "Asks for help appropriately", "Time management"] },
  { id: "climb", kind: "check", by: "Instructor", about: "Trainee", per: 1, name: "Climb practical", used: "Week 1 · Day 5 · instructors", scale: 4, pass: "Average 2.5 or more and no parameter at 1", version: 2,
    fields: ["Pole inspection & sounding", "Gaff & harness check", "Climbing technique", "Working position at height", "Descent & fall protection"] },
  { id: "scc", kind: "check", by: "Instructor", about: "Trainee", per: 1, name: "Safety Competency Check · demonstration", used: "Week 3 · Day 4 · instructors", scale: 4, pass: "Exam 80% or more and no item at 1", version: 2,
    fields: ["Voltage test with FVD", "Glove air test & inspection", "PPE fit & respirator seal check", "Hazard spotting walk-through"] },
  { id: "cap", kind: "check", by: "Instructor", about: "Trainee", per: 1, name: "Capstone · practical", used: "Week 7 · Day 5 · instructors", scale: 4, pass: "Average 2.5 or more and no parameter at 1", version: 1,
    fields: ["Safety & site setup", "Drop placement & workmanship", "Connectorization", "Test & turn-up", "Documentation & closeout", "Customer interaction"] },
  { id: "l1", name: "Field visit feedback (overall)", used: "Every field visit · filled by the trainee about the mentor and the visit", by: "Trainee", about: "Mentor", per: 1, kind: "field", scale: 5, pass: "Not graded", version: 1,
    fields: ["My mentor explained each step before I did it.", "My mentor kept me safe on site.", "My mentor gave me useful feedback.", "Overall, how was this field visit?", "Anything else about your mentor or this visit?"] }];
const NOTIF0 = [
  ["Weekly admin summary", "Administrator", "Monday 8:00 AM", ["Monday 8:00 AM", "Friday 4:00 PM", "Daily 8:00 AM"], "Email"],
  ["New user waiting for a role", "Administrator", "In the weekly summary", ["Immediately", "Daily digest", "In the weekly summary"], "Email"],
  ["Holiday calendar running out", "Administrator", "60 days before", ["30 days before", "60 days before", "90 days before"], "Email"],
  ["Day unlocked", "Trainee", "At unlock", ["At unlock", "Evening before"], "In-app"], ["Behind on lessons", "Trainee", "Day after it closes", ["Day after it closes", "2 days after"], "In-app + email"],
  ["Ride-along reminder", "Trainee", "24h before", ["24h before", "48h before", "Morning of"], "In-app + email"], ["Checkpoint result released", "Trainee", "Immediately", ["Immediately"], "In-app + email"],
  ["Evaluation waiting", "Instructor", "2 days after session", ["1 day after session", "2 days after session"], "In-app"],
  ["AT&T ID to link", "Administrator", "When a request comes in", ["When a request comes in", "Daily digest"], "In-app + email"], ["Temporary ID not linked in time", "Administrator", "Weekly digest", ["Daily digest", "Weekly digest"], "In-app + email"]];

/* resources: [title, type, who sees it, applies to, opens in last 30 days, archived note] */
/* resources are links only (SharePoint or another site) — nothing is uploaded to the portal */
const RES0 = [["Learning portal home", "Link", ["Trainee", "Instructor"], "Program", 412], ["Fiber safety handbook", "Document", ["Trainee", "Instructor", "Mentor"], "Program", 288],
  ["Asbestos work procedures card", "Handout", ["Trainee", "Instructor", "Mentor"], "Safety Fundamentals", 164], ["Glove air-test & FVD station checklist", "Checklist", ["Instructor"], "Safety Fundamentals", 37],
  ["Repair lab facilitator guide", "Guide", ["Instructor"], "Expert Path Fiber Repair", 12], ["Vehicle, tools & supplies checklist", "Checklist", ["Trainee", "Instructor", "Mentor"], "Onboarding · Vehicle, Tools & Supplies", 95],
  ["Ladder and pole quick guide", "Handout", ["Trainee", "Instructor"], "Ladder and Pole Aptitude", 141], ["Pole yard facilitator guide", "Guide", ["Instructor"], "Ladder and Pole Aptitude", 22],
  ["Safety Fundamentals Lab guide", "Guide", ["Instructor"], "Safety Fundamentals", 30], ["Safety lab slides", "Slides", ["Instructor"], "Safety Fundamentals", 26],
  ["Install lab facilitator guide", "Guide", ["Instructor"], "Expert Path Fiber Installation", 18], ["Exam proctor guide", "Guide", ["Instructor"], "Certification & Capstone", 9],
  ["Ride day brief for mentors", "Guide", ["Mentor", "Instructor"], "Field Mentor Ride", 54], ["Cohort Teams channel", "Link", ["Trainee"], "Program", 0],
  ["Fiber safety handbook (2025)", "Document", ["Trainee"], "Program", 0, "Old version — replaced"]];
const AUDIT0 = [["Victor Cruz", "Approved persona access", "Ben Fox → Instructor · On the Austin instructor roster", 1440 * 3], ["Alice Admin", "Rejected persona access", "Jane Doe → Super User · Not on the program office list", 1440 * 2],
  ["Victor Cruz", "Updated a holiday calendar", "Dallas Training Center · 2026-12-31 Year-end site maintenance", 300],
  ["Alice Admin", "Published a form", "Climb practical v2", 1300], ["Victor Cruz", "Added lessons to a module", "3 → Fiber fundamentals", 2900],
  ["Victor Cruz", "Published a program template", "Reimagined New Hire Training v3", 1440 * 6], ["Alice Admin", "Changed a role", "Hannah Park · Mentor → Instructor", 1440 * 9],
  ["Victor Cruz", "Created a lesson", "Service Orders", 1440 * 12], ["Alice Admin", "Updated a report", "Learner scorecards: PDF", 1440 * 20], ["Victor Cruz", "Archived a resource", "Fiber safety handbook (2025)", 1440 * 26], ["Victor Cruz", "Linked a company account", "Andre Turner · TMP-DAL-00421 → company user ID · progress kept", 1440 * 27]];

/* ---------- cohorts (persona matrix §3–7) ----------
   [id, name, site, template, start (Monday), lead instructor (name), stage]
   Stages: 0 Enrolling · 1 Classroom · 2 Field training · 3 Assessment · 4 Graduation · 5 Closed */
const STAGES = ["Enrolling", "Classroom", "Field training", "Assessment", "Graduation", "Closed"];
const COH0 = [["C1", "Dallas · NH-26-09", "Dallas", "T1", "2026-09-21", "Tomás Nguyen", 2],
  ["C2", "Houston · NH-26-10", "Houston", "T1", "2026-10-19", "Hannah Park", 1],
  ["C3", "Austin · NH-26-08", "Austin", "T1", "2026-08-31", "Oscar Reed", 4],
  ["C4", "San Antonio · NH-26-11", "San Antonio", "T1", "2026-11-30", "Maria Lopez", 0],
  ["C5", "Oklahoma City · NH-26-10", "Oklahoma City", "T1", "2026-10-05", "Rachel Moore", 2]];
/* checkpoints: [id, name, type, week, day, pass mark %, evaluation form] — week/day are on the 9-week template */
const CPS0 = [["kc", "Knowledge checks (average)", "Knowledge check", 0, 0, 80, ""], ["climb", "Climb practical", "Practical", 1, 5, 70, "climb"],
  ["scc", "Safety Competency Check", "Exam", 3, 4, 80, "scc"], ["capw", "Capstone · written", "Exam", 7, 4, 75, ""], ["capp", "Capstone · practical", "Practical", 7, 5, 70, "cap"]];
const OBS_NOTES = ["Safe ladder setup and good PPE habits. Rushed the drop labelling at the NID.", "Confident with the customer. Needs practice reading the light-level test.",
  "Clean connectorization; slow on closeout paperwork.", "Asked good questions. Let them lead the next install.", "Struggled with the aerial terminal; coached on bonding and grounding."];

/* ---------- company directory (WebPhone) — mocked: ATTUID → title, site, supervisor ATTUID ----------
   Pending technical check: can the portal read WebPhone? Until then this mock stands in and the Admin can override. */
const DIR_EXTRA = [["dr0101", "Denise Ramos", "Director, Field Training", "Dallas", ""], ["sl0210", "Sergio Lane", "Supervisor, Field Ops – Dallas", "Dallas", "dr0101"], ["mw0220", "Monica Webb", "Supervisor, Field Ops – Houston", "Houston", "dr0101"],
  ["gk0230", "Gavin Kerr", "Supervisor, Field Ops – Austin", "Austin", "dr0101"], ["hb0240", "Helena Brandt", "Supervisor, Field Ops – San Antonio", "San Antonio", "dr0101"], ["fo0250", "Frank Osei", "Supervisor, Field Ops – Oklahoma City", "Oklahoma City", "dr0101"],
  ["ac5101", "Adrian Cole", "Fiber Technician (new hire)", "Dallas", "sl0210"], ["bp5102", "Bianca Price", "Fiber Technician (new hire)", "Dallas", "sl0210"], ["cn5103", "Calvin Nash", "Fiber Technician (new hire)", "Houston", "mw0220"],
  ["dv5104", "Dalia Vance", "Fiber Technician (new hire)", "Austin", "gk0230"], ["ew5105", "Elliot Ward", "Senior Fiber Technician", "Houston", "mw0220"], ["fm5106", "Farah Malik", "Training Instructor", "San Antonio", "hb0240"]];
const SITE_SUP = { Dallas: "sl0210", Houston: "mw0220", Austin: "gk0230", "San Antonio": "hb0240", "Oklahoma City": "fo0250" };
const DIR_TITLE = { TRAINEE: "Fiber Technician (new hire)", INSTRUCTOR: "Training Instructor", MENTOR: "Senior Fiber Technician", ADMINISTRATOR: "Program Administrator", SUPER_USER: "Program Analyst", PENDING: "Fiber Technician" };

/* trainees who asked to change their mentor: [trainee index, wanted mentor (name or ""), reason, days ago] */
const MREQ0 = [[7, "", "Our schedules never line up — I've missed two visits", 1], [21, "Dee Williams", "I'd like a mentor who works the same shift as me", 0]];
