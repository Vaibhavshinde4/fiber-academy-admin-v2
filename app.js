/* ===== Fiber Academy · Administrator prototype · app logic =====
   Same shell, components and behaviour as the trainee and instructor portals; grey colour scheme.
   Everything lives in the portal's own database — nothing syncs from outside.
   Scope = every row ticked for Admin in the Fiber Academy persona matrix (V3), nothing else:
   1 Set up the program · 2 People and access · 3 Build cohorts · 4 Daily training · 5 Assess · 6 Field visits (feedback)
   7 Finish · 8 Reports. The admin is the secondary SPOC, so every instructor cohort and training task is here too.
   People choose their own role at first sign-in (no role tagging); the admin can change a role afterwards.
   v6 (aligned with Instructor v19): All cohorts and Trainee sign-in work like the Instructor's. Temporary IDs are created by
   instructors when they enroll new hires — the Admin only sees them. Persona access: Trainee by default; anything else is
   requested at sign-in and stays locked until the Admin approves it (Access requests). */
(function () {
"use strict";
/* ---------- icons ---------- */
const I = {
  home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>', users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.3.2 4 1.8 4.5 4.5"/>',
  check:'<path d="M5 12l5 5 9-11"/>', okc:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>', clip:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12l2 2 4-4"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', plan:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v16M3 14.5h18"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', file:'<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>', warn:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.1"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  shield:'<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>', mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  chev:'<path d="M9 6l6 6-6 6"/>', chevl:'<path d="M15 6l-6 6 6 6"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>', send:'<path d="M4 12l16-8-6 16-2-7z"/>',
  dl:'<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>', up:'<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>', refresh:'<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8"/><path d="M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16"/><path d="M20 20v-4h-4"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>', gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>', msg:'<path d="M4 5h16v11H8l-4 4z"/>', log:'<path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h4"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', badge:'<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M8.5 16c.7-1.6 2-2.5 3.5-2.5s2.8.9 3.5 2.5"/>', cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/><path d="M22 9v6"/>', archive:'<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>', bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  pulse:'<path d="M3 12h4l3-7 4 14 3-7h4"/>', key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>'
};
const ic = (n, s) => `<svg ${s ? `width="${s}" height="${s}"` : ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${I[n] || ""}</svg>`;
const GLOBE = '<svg viewBox="0 0 48 48" width="40" height="40"><circle cx="24" cy="24" r="21" fill="#374151"/><path d="M6 17c8 3 28 3 36 0M4 25c10 3 30 3 40 0M7 33c8 3 26 3 34 0" stroke="#fff" stroke-width="3.2" fill="none"/></svg>';
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], DOW = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const D = s => new Date(s + "T00:00"), fd = d => `${DOW[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}`, fdy = d => `${MON[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
const hm = m => m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? " " + (m % 60) + "m" : ""}` : `${m} min`;
const ago = m => m < 60 ? `${Math.max(1, m)} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago`;
const AVC = ["#374151", "#4b5563", "#52606d", "#6b7280", "#3f4a5a", "#556070", "#2f3742"];
const av = (n, s = 32) => `<span class="av" style="background:${AVC[[...n].reduce((a, c) => a + c.charCodeAt(0), 0) % AVC.length]};width:${s}px;height:${s}px">${n.split(" ").map(x => x[0]).join("").slice(0, 2)}</span>`;
const pill = (c, t) => `<span class="pill ${c}">${t}</span>`;
const btn = (t, act, extra = "", cls = "") => `<span class="btn ${cls}" data-act="${act}" ${extra}>${t}</span>`;
const lnk = (h, t) => `<span class="lnk" data-act="go" data-to="${h}">${t}</span>`;
const bar = (p, c = "") => `<div class="bar ${c}"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></div>`;
const ct = (i, t, r = "") => `<div class="ct">${ic(i)}${t}<div class="r">${r}</div></div>`;
const chk = on => `<span class="chk ${on ? "on" : ""}">${on ? ic("check") : ""}</span>`;
const kcard = (i, k, v, f, act = "", cls = "") => `<div class="kcard ${cls}" ${act}><div class="kt"><span class="ki">${ic(i)}</span>${k}</div><div class="kv">${v}</div><div class="kf">${f}</div></div>`;
const sw = (on, act, attrs = "") => `<span class="sw ${on ? "on" : ""}" data-act="${act}" ${attrs}><i></i></span>`;
const roleL = r => r === "PENDING" ? "No role yet" : (ROLES.find(x => x[0] === r) || [r, r])[1];
const clone = o => JSON.parse(JSON.stringify(o));
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const TYL = { el: "Self-study", lab: "Instructor-led", act: "Activity" };

/* ---------- seed ---------- */
function fresh() {
  const lessons = CAT_SEED.map(([title, type, min, code, region], i) => ({ id: "L" + (i + 1), title, type, min, code, region, link: "", mod: "" }));
  const courses = COURSE_DEF.map(([id, name, code, desc]) => ({ id, name, code, desc })), modules = [], dayMap = {}, key = {};
  CAT_SEED.forEach((r, i) => { const place = r[5]; if (!place) return; const [w, d, ...m] = place.split("-"), name = m.join("-"), cid = courseFor(+w, +d), k = cid + "|" + name;
    let mod = key[k]; if (!mod) { mod = { id: "M" + (modules.length + 1), courseId: cid, name, lessons: [] }; modules.push(mod); key[k] = mod; }
    mod.lessons.push(lessons[i].id); lessons[i].mod = mod.id; const dk = w + "-" + d; (dayMap[dk] = dayMap[dk] || []); if (!dayMap[dk].includes(mod.id)) dayMap[dk].push(mod.id); });
  const w1 = WEEKS0.map(([title, theme, types], wi) => ({ n: wi + 1, title, theme, course: WEEK_COURSE[wi + 1], days: [...types].map((t, di) => ({ n: di + 1, type: { t: "train", d: "disp", r: "ride", c: "chk" }[t], title: DAY_TITLES[wi + 1][di], tbc: wi === 4 && di > 0, mods: (dayMap[(wi + 1) + "-" + (di + 1)] || []).slice() })) }));
  const w2 = [0, 1, 3, 6, 8].map((i, k) => Object.assign(clone(w1[i]), { n: k + 1 })); w2[2].title = "Expert Path Fiber Installation"; w2[2].theme = "Install, test and turn up";
  S = { lessons, courses, modules,
    tpls: [{ id: "T1", name: "Reimagined New Hire Training", desc: "9 weeks · technicians new to fiber", version: 3, published: "Nov 4, 2026", by: "Victor Cruz", weeks: w1, draft: null, changed: false, inUse: 5 },
      { id: "T2", name: "Experienced Hire · Accelerated", desc: "5 weeks · technicians with prior fiber experience", version: 0, published: "", by: "", weeks: [], draft: { weeks: w2 }, changed: false, inUse: 0 }],
    users: buildUsers(),
    forms: FORMS0.map(f => Object.assign(clone(f), { draft: null })), notif: NOTIF0.map(([name, who, trig, opts, ch]) => ({ name, who, trig, opts, ch, on: true })),
    res: RES0.map(([title, type, aud, scope, opens, note], i) => ({ id: i + 1, title, type: type === "Link" ? "Web page" : type, aud, scope, opens, status: note ? "Archived" : "Active", note, url: "https://att.sharepoint.com/sites/fiber-academy/" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-") })), cals: clone(CAL0),
    rules: { gating: "DAY", close: "23:59", behind: 1, att: 90, risk: 70, retake: 1, grace: 10, help: 8, code: 14, link: 30 },
    audit: AUDIT0.map(([who, what, detail, min], i) => ({ id: i, who, what, detail, at: Date.now() - min * 60000 })),
    ui: { mv: "ext", tpl: "T1", wk: 2, day: 2, csel: "safety", cq: "", cpage: 1, utab: "ALL", urole: "", uidf: "", uq: "", upage: 1, rrole: "TRAINEE", rmq: "", rmpage: 1, tf: "ALL", tq: "", usel: {}, psel: {}, cal: "DAL_SITE", yr: 2026, form: "ride", arange: "ALL", aq: "", rq: "", rsel: "all" } };
  seedTraining();
  seedV7();
  Object.assign(S.ui, { acf: "all", cfl: "all", rptab: "over", rstate: "ALL", rreg: "ALL", dl: {}, rpc: "all" });
  return S;
}
const KEY = "fa-admin-v11";
let S;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
function audit(what, detail) { S.audit.unshift({ id: Date.now() + Math.random(), who: ME.name, what, detail, at: Date.now() }); }

/* ---------- derived ---------- */
const U = id => S.users.find(u => u.id === id), nm = u => u.first + " " + u.last;
const pending = () => S.users.filter(u => u.status === "ACTIVE" && u.seen == null && !prov(u));
const activeOf = r => S.users.filter(u => personasOf(u).includes(r) && u.status === "ACTIVE");
const staleStaff = () => S.users.filter(u => u.status === "ACTIVE" && !["TRAINEE", "PENDING"].includes(u.role) && u.seen > 90);
/* company account (same rule as the Instructor prototype) + temporary IDs created by instructors at enrollment */
const UID_RX = /^[a-z]{2,3}\d{3,6}$/;
const uidMail = x => x ? `${x}@${COMPANY_DOMAIN}` : "";
function normUid(v) { v = String(v || "").trim().toLowerCase(); if (!v) return { err: "Enter the company user ID or email" };
  if (v.includes("@")) { const [a, d] = v.split("@"); if (d !== COMPANY_DOMAIN) return { err: `Use a @${COMPANY_DOMAIN} email` }; v = a; }
  if (!UID_RX.test(v)) return { err: "That doesn't look like a company user ID (e.g. ab1235)" }; return { uid: v }; }
const uidTaken = (x, except) => S.users.some(u => u !== except && u.emp === x);
const prov = u => !!u.tmp;
const provActive = () => S.users.filter(u => prov(u) && u.status === "ACTIVE");
const lockedOut = () => provActive().filter(u => u.acct.status === "locked");
const idOf = u => prov(u) ? u.tmp : (u.email || "No company account");
const personasOf = u => u.personas || (u.role === "PENDING" ? [] : [u.role]);
const canUse = (u, p) => personasOf(u).includes(p);
function setRole(u, r) { if (r === "PENDING") { u.role = "PENDING"; u.personas = []; return; } const was = u.role; u.role = r; u.personas = [...new Set([...personasOf(u).filter(p => p !== was || p === "TRAINEE"), r])]; }
const L = id => S.lessons.find(c => c.id === id), MOD = id => S.modules.find(m => m.id === id), CRS = id => S.courses.find(c => c.id === id);
const TPL = () => S.tpls.find(t => t.id === S.ui.tpl) || S.tpls[0];
const W = (t = TPL()) => (t.draft || t).weeks;
const modMin = m => m.lessons.reduce((s, id) => s + ((L(id) || {}).region ? 0 : (L(id) || { min: 0 }).min), 0);
const courseMods = cid => S.modules.filter(m => m.courseId === cid);
const courseLessons = cid => courseMods(cid).reduce((s, m) => s + m.lessons.length, 0);
const unassigned = () => S.lessons.filter(c => !c.mod);
function modUses(mid) { const out = []; S.tpls.forEach(t => W(t).forEach(w => w.days.forEach(d => { if (d.mods.includes(mid)) out.push([t, w.n, d.n]); }))); return out; }
const courseWeeks = cid => { const out = {}; S.tpls.forEach(t => W(t).forEach(w => { if (w.days.some(d => d.mods.some(m => (MOD(m) || {}).courseId === cid))) (out[t.id] = out[t.id] || []).push(w.n); })); return out; };
const unplacedMods = () => S.modules.filter(m => m.lessons.length && !modUses(m.id).length);
function touch(mid) { S.tpls.forEach(t => { if (t.version && t.weeks.some(w => w.days.some(d => d.mods.includes(mid)))) t.changed = true; }); }
const tFv = t => t.draft && t.draft.fv != null ? t.draft.fv : (t.fv || 0);
function ensureDraft(t = TPL()) { if (!t.draft) { t.draft = { weeks: clone(t.weeks), fv: t.fv || 0 }; audit("Started a template draft", `${t.name} v${t.version + 1}`); } return t.draft.weeks; }
/* holidays */
const cal = code => S.cals.find(c => c.code === code);
const chain = code => { const out = []; let c = cal(code); while (c && out.length < 5) { out.push(c); c = cal(c.parent); } return out; };
const holSet = code => { const m = {}; chain(code).slice().reverse().forEach(c => c.hol.forEach(([d, n]) => m[d] = [n, c.code])); return m; };
const throughOf = code => chain(code).reduce((m, c) => c.through < m ? c.through : m, "9999");
const inheritors = code => S.cals.filter(c => c.code !== code && chain(c.code).some(x => x.code === code));
const daysLeft = c => Math.round((D(c.through) - TODAY) / 864e5);
const endingCals = () => S.cals.filter(c => daysLeft(c) < 120);
/* US federal-style holidays computed for a year — suggested dates the admin reviews (nothing external) */
function suggestUS(y) {
  const nth = (m, wd, n) => { const d = new Date(y, m, 1); while (d.getDay() !== wd) d.setDate(d.getDate() + 1); d.setDate(d.getDate() + 7 * (n - 1)); return d; };
  const last = (m, wd) => { const d = new Date(y, m + 1, 0); while (d.getDay() !== wd) d.setDate(d.getDate() - 1); return d; };
  const obs = d => { const x = new Date(d); if (x.getDay() === 6) x.setDate(x.getDate() - 1); else if (x.getDay() === 0) x.setDate(x.getDate() + 1); return x; };
  const tg = nth(10, 4, 4), af = new Date(tg); af.setDate(af.getDate() + 1);
  const ce = obs(new Date(y, 11, 24)), cd = obs(new Date(y, 11, 25)); if (iso(ce) === iso(cd)) ce.setDate(ce.getDate() - 1);
  return [[obs(new Date(y, 0, 1)), "New Year's Day"], [last(4, 1), "Memorial Day"], [obs(new Date(y, 6, 4)), "Independence Day"], [nth(8, 1, 1), "Labor Day"], [tg, "Thanksgiving"], [af, "Day after Thanksgiving"], [ce, "Christmas Eve"], [cd, "Christmas Day"]]
    .map(([d, n]) => [iso(d), n + (d.getMonth() === 6 && d.getDate() !== 4 || d.getMonth() === 0 && d.getDate() !== 1 && n.startsWith("New") ? " (observed)" : "")]);
}
/* checks */
function checks(weeks) {
  const out = [];
  weeks.forEach(w => {
    if (!w.course) out.push(["a", w.n, 1, `Week ${w.n} has no course`]);
    w.days.forEach(d => {
      const at = `Week ${w.n} · Day ${d.n}`, mods = d.mods.map(MOD).filter(Boolean), mins = mods.reduce((s, m) => s + modMin(m), 0);
      if (d.type === "train" && !mods.length && !d.tbc) out.push(["r", w.n, d.n, `${at} is a training day with no modules`]);
      if (d.tbc) out.push(["a", w.n, d.n, `${at} is "to be confirmed" — trainees see a placeholder`]);
      if (mins > 540) out.push(["a", w.n, d.n, `${at} has ${hm(mins)} of content — more than a 9-hour day`]);
      mods.forEach(m => { if (!m.lessons.length) out.push(["r", w.n, d.n, `Module "${m.name}" in ${at} has no lessons`]); });
    });
  });
  return out;
}
function diff(a, b) {
  const ids = ws => ws.flatMap(w => w.days.flatMap(d => d.mods.map(id => `${w.n}-${d.n}-${id}`)));
  const A = new Set(ids(a)), B = new Set(ids(b)), add = [...B].filter(x => !A.has(x)), rem = [...A].filter(x => !B.has(x));
  let other = Math.abs(a.length - b.length);
  a.forEach((w, i) => { const e = b[i]; if (!e) return; if (w.title !== e.title || w.course !== e.course) other++; w.days.forEach((d, j) => { const f = e.days[j]; if (f && (d.title !== f.title || d.type !== f.type || d.tbc !== f.tbc)) other++; }); });
  return { add, rem, other, total: add.length + rem.length + other };
}

/* ---------- exceptions (dashboard + weekly summary) ---------- */
function attention() {
  const out = [], p = pending(), un = unassigned().length, st = staleStaff(), live = S.tpls.find(t => t.version), lc = live ? checks(live.weeks) : [];
  /* training exceptions across cohorts (admin is secondary SPOC) */
  S.cohorts.filter(c => c.stage < 5).forEach(c => {
    const bh = inTraining(c).filter(behind); if (bh.length) out.push(["warn", `${c.name}: ${bh.length} trainee${bh.length > 1 ? "s" : ""} behind`, bh.slice(0, 4).map(nm).join(", ") + (bh.length > 4 ? "…" : "") + " · progress or attendance", btn("Follow up", "goco", `data-c="${c.id}" data-tab="prog"`, "xs"), bh.length > 2]);
    const ur = S.cps.filter(cp => !released(c, cp) && members(c).some(u => u.sc[cp.id] != null)); if (ur.length) out.push(["chart", `${c.name}: ${ur.map(x => x.name).join(", ")} ready to release`, "Trainees can't see these results yet", btn("Review", "goco", `data-c="${c.id}" data-tab="scores"`, "xs"), false]);
    const ob = S.obs.filter(o => !o.fb && members(c).some(u => u.id === o.uid)).length; if (ob) out.push(["clip", `${c.name}: ${ob} observation form${ob > 1 ? "s" : ""} waiting for feedback`, "Your feedback is emailed to the mentor", btn("Open", "goco", `data-c="${c.id}" data-tab="field"`, "xs gh"), false]);
    const el = inTraining(c).filter(u => c.stage >= 3 && isEligible(u)); if (el.length) out.push(["okc", `${c.name}: ${el.length} trainee${el.length > 1 ? "s" : ""} ready to graduate`, "Every graduation rule is met", btn("Graduate", "goco", `data-c="${c.id}" data-tab="trainees"`, "xs"), false]);
  });
  const nr = noRole(); if (nr.length) out.unshift(["shield", `${plural(nr.length, "user")} with no role yet`, nr.slice(0, 3).map(nm).join(", ") + " · assign a field or classroom role", btn("Assign", "go", 'data-to="#/users" data-u="NOROLE"', "xs"), true]);
  const mq = S.mreqs.filter(r => r.status === "PENDING"); if (mq.length) out.unshift(["refresh", `${plural(mq.length, "trainee")} asked to change mentor`, mq.map(r => `${nm(U(r.tid))} (${nm(U(r.from))})`).join(", "), btn("Review", "go", 'data-to="#/mentors"', "xs"), false]);
  const rv = toReview(); if (rv.length) out.push(["users", `${rv.length} role${rv.length > 1 ? "s" : ""} picked at first sign-in to review`, rv.slice(0, 3).map(r => `${nm(U(r.uid))} → ${roleL(r.role)}`).join(", ") + " · correct any that are wrong", btn("Review", "go", 'data-to="#/roles"', "xs gh"), rv.some(dirMismatch)]);
  if (false) endingCals().forEach(c => out.push(["cal", `${c.name}: holidays loaded only to ${fdy(D(c.through))}`, `${daysLeft(c)} days left · ${inheritors(c.code).length ? inheritors(c.code).length + " calendars inherit it" : "Schedules after that date can't skip holidays"}`, btn(ic("plus") + "Add next year's dates", "suggest", `data-cal="${c.code}"`, "xs") + btn("Open", "go", `data-to="#/holidays" data-cal="${c.code}" data-yr="2027"`, "xs gh"), daysLeft(c) < 90]));
  S.tpls.forEach(t => { if (t.draft) { const e = checks(t.draft.weeks).filter(x => x[0] === "r").length; out.push(["plan", `${t.name}: draft v${t.version + 1} not published`, e ? `${e} problem${e > 1 ? "s" : ""} to fix first` : "Checks passed — ready to publish", btn("Open", "go", `data-to="#/templates" data-t="${t.id}"`, "xs"), false]); }
    else if (t.changed) out.push(["layers", `${t.name}: course content changed since v${t.version}`, "Republish so new cohorts get the updated lessons", btn("Open", "go", `data-to="#/templates" data-t="${t.id}"`, "xs"), false]); });
  const tbc = lc.filter(x => x[3].includes("to be confirmed")).length;
  if (tbc) out.push(["warn", `${tbc} day${tbc > 1 ? "s" : ""} in ${live.name} still "to be confirmed"`, "Trainees see a placeholder on those days", btn("Review", "go", `data-to="#/templates/5-2" data-t="${live.id}"`, "xs gh"), false]);
  if (un) out.push(["file", `${un} lesson${un > 1 ? "s" : ""} not in any course`, "Add them to a module or delete them", btn("Organise", "go", 'data-to="#/catalog" data-c="_un"', "xs gh"), false]);
  if (st.length) out.push(["clock", `${st.length} staff account${st.length > 1 ? "s" : ""} with no sign-in for 90+ days`, st.map(nm).join(", ") + " · nothing is deactivated without you", btn("Review", "go", 'data-to="#/users" data-u="STALE"', "xs gh"), false]);
  S.forms.filter(f => f.draft).forEach(f => out.push(["clip", `${f.name} has an unpublished draft`, `Still using v${f.version}`, btn("Open", "go", `data-to="#/forms" data-f="${f.id}"`, "xs gh"), false]));
  const ce = lockedOut(); if (ce.length) out.push(["lock", `${ce.length} trainee${ce.length > 1 ? "s" : ""} locked out of their temporary ID`, ce.map(nm).join(", ") + " · reset their password so they can sign in", btn("Review", "go", 'data-to="#/signin"', "xs gh"), false]);
  if (activeOf("ADMINISTRATOR").length < 2) out.push(["shield", "Only one administrator", "Add a second so access is never locked out", btn("Roles", "go", 'data-to="#/roles" data-r="ADMINISTRATOR"', "xs gh"), true]);
  return out;
}

/* ---------- shell ---------- */
function parse() { const p = (location.hash || "#/dashboard").replace(/^#\//, "").split("/"); return { r: p[0] || "dashboard", a: p[1] }; }
function nav(h) { if (location.hash === h) render(); else location.hash = h; }
let q = "";
function shell(r, body) {
  const at = attention().length, dr = S.tpls.filter(t => t.draft || t.changed).length, un = unassigned().length, bh = S.cohorts.reduce((s, c) => s + inTraining(c).filter(behind).length, 0);
  const G = [["OVERVIEW", [["home", "Dashboard", "dashboard", at ? `<span class="cnt">${at}</span>` : ""], ["chart", "Reports", "reports", ""]]],
    ["TRAINING", [["layers", "All cohorts", "cohorts", bh ? `<span class="cnt">${bh}</span>` : ""], ["lock", "Trainee sign-in", "signin", siRows().filter(needsAct).length ? `<span class="cnt">${siRows().filter(needsAct).length}</span>` : ""], ["clip", "Mentor links", "mentors", S.mreqs.filter(r => r.status === "PENDING").length ? `<span class="cnt">${S.mreqs.filter(r => r.status === "PENDING").length}</span>` : ""], ["cap", "Certificates", "certs", ""]]],
    ["PROGRAM", [["layers", "Course catalog", "catalog", un ? `<span class="cnt t">${un}</span>` : ""], ["plan", "Program templates", "templates", dr ? `<span class="cnt t">${dr}</span>` : ""], ["clip", "Evaluation forms", "forms", ""], ["file", "Resources", "resources", ""], ["cal", "Holidays", "holidays", `<span class="cnt t">On hold</span>`]]],
    ["USER MANAGEMENT", [["users", "Users", "users", ""], ["shield", "Roles", "roles", noRole().length + toReview().length ? `<span class="cnt">${noRole().length + toReview().length}</span>` : ""]]],
    ["SYSTEM", [["pulse", "Program settings", "settings", ""], ["gear", "Progression rules", "rules", ""], ["log", "Audit log", "audit", ""]]]];
  const navh = G.map(([g, it]) => `<div class="ml">${g}</div><div class="nav">${it.map(([i, l, h, x]) => `<div class="nl ${r === h ? "on" : ""}" data-act="go" data-to="#/${h}">${ic(i)}<span>${l}</span>${x}</div>`).join("")}</div>`).join("");
  return `<div class="app"><aside class="sb"><div class="brand" data-act="go" data-to="#/dashboard">${GLOBE}<div><b>Fiber Academy</b><small>ADMINISTRATOR</small></div></div>${navh}
<div class="me" data-act="profile" title="My profile"><div class="a">${ME.ini}</div><div><b>${ME.name}</b><small>${ME.role} · all sites</small></div></div></aside>
<div class="main"><div class="top"><div class="srch">${ic("search")}<input id="gq" placeholder="Find a cohort, course, lesson, user or temporary ID" autocomplete="off" value="${esc(q)}">${q.length > 1 ? srchRes() : ""}</div>
<div class="tr"><span class="ib" data-act="bell" title="Notifications">${ic("bell")}${noRole().length || toReview().length || at ? '<i class="dot"></i>' : ""}</span><span class="av0" data-act="profile" title="My profile">${ME.ini}</span>${S.ui.bell ? bellPanel() : ""}</div></div>
<div class="sc" id="sc"><div class="wrap" id="wrap">${body}</div></div></div></div>`;
}
function srchRes() { const k = q.toLowerCase(), out = [];
  S.cohorts.filter(c => (c.name + c.site).toLowerCase().includes(k)).slice(0, 3).forEach(c => out.push(["users", c.name, `Cohort · ${STAGES[c.stage]} · ${inTraining(c).length} in training`, `data-act="go" data-to="#/cohorts/${c.id}"`]));
  S.courses.filter(c => (c.name + c.code).toLowerCase().includes(k)).slice(0, 3).forEach(c => out.push(["layers", c.name, `${c.code} · ${courseMods(c.id).length} modules`, `data-act="go" data-to="#/catalog" data-c="${c.id}"`]));
  S.lessons.filter(c => (c.title + c.code).toLowerCase().includes(k)).slice(0, 4).forEach(c => { const m = MOD(c.mod); out.push(["file", c.title, (c.code ? "#" + c.code + " · " : "") + (m ? CRS(m.courseId).name + " › " + m.name : "not in a course"), `data-act="ledit" data-id="${c.id}"`]); });
  S.users.filter(u => (nm(u) + (u.email || "") + (u.emp || "") + (u.tmp || "") + (u.fromTmp || "")).toLowerCase().includes(k)).slice(0, 3).forEach(u => out.push([prov(u) ? "key" : "users", nm(u), roleL(u.role) + " · " + idOf(u), `data-act="uedit" data-id="${u.id}"`]));
  S.cals.forEach(c => c.hol.filter(h => h[1].toLowerCase().includes(k)).slice(0, 2).forEach(h => out.push(["cal", h[1], fdy(D(h[0])) + " · " + c.name, `data-act="go" data-to="#/holidays" data-cal="${c.code}" data-yr="${h[0].slice(0, 4)}"`])));
  return `<div class="srch-res">${out.slice(0, 10).map(([i, t, s, a]) => `<div class="dd-item" ${a}><span class="ico">${ic(i)}</span><div style="flex:1"><b>${esc(t)}</b><span>${esc(s)}</span></div></div>`).join("") || '<div class="empty">No match</div>'}</div>`; }
const hd = (t, sub, r = "", tag = "") => `<div class="hd"><div>${tag ? `<div class="ptag">${tag}</div>` : ""}<div class="h1">${t}</div>${sub ? `<div class="sub">${sub}</div>` : ""}</div>${r ? `<div class="r">${r}</div>` : ""}</div>`;
const seg = (act, cur, items) => `<div><div class="seg">${items.map(([k, l]) => `<span class="${cur === k ? "on" : ""}" data-act="${act}" data-v="${k}">${l}</span>`).join("")}</div></div>`;
const pager = (act, cur, pages, n, noun) => `<div class="pager"><span class="m">${n} ${noun}${n === 1 ? "" : "s"}</span><span class="ib s ${cur === 1 ? "dis" : ""}" data-act="${act}" data-v="${cur - 1}">${ic("chevl")}</span>${Array.from({ length: pages }, (_, i) => `<span class="pgn ${i + 1 === cur ? "on" : ""}" data-act="${act}" data-v="${i + 1}">${i + 1}</span>`).join("")}<span class="ib s ${cur === pages ? "dis" : ""}" data-act="${act}" data-v="${cur + 1}">${ic("chev")}</span></div>`;
const hbars = (rows, max, fmt = v => v, lowIdx = -1) => `<div class="hbars">${rows.map(([l, v, act], i) => `<div class="hb ${i === lowIdx ? "low" : ""} ${act ? "clk" : ""}" ${act || ""}><span title="${esc(l)}">${esc(l)}</span>${bar(pct(v, max || 1))}<b>${fmt(v)}</b></div>`).join("")}</div>`;

/* ================= Dashboard ================= */
function vDashboard() {
  const at = attention(), act = S.users.filter(u => u.status === "ACTIVE" && u.role !== "PENDING").length, live = S.tpls.filter(t => t.version), run = S.cohorts.filter(c => c.stage >= 1 && c.stage < 5), inT = S.cohorts.reduce((s, c) => s + inTraining(c).length, 0), bh = S.cohorts.reduce((s, c) => s + inTraining(c).filter(behind).length, 0);
  const quick = [["users", "Cohorts", "Run training day to day", "cohorts"], ["chart", "Reports", "Metrics, exports, scorecards", "reports"], ["layers", "Course catalog", "Courses, modules, lessons", "catalog"], ["plan", "Program templates", "Weeks, days, field visits", "templates"],
    ["cap", "Certificates", "View, generate, print", "certs"], ["clip", "Mentor links", "View and correct", "mentors"], ["shield", "User management", "Users, roles, temporary IDs", "users"], ["log", "Audit log", "Change history", "audit"]];
  return hd(`Good morning, <em>${esc(ME.name.split(" ")[0])}</em>`, `${fd(TODAY)} · Only things that need a decision are listed — program setup and every cohort you support.`, btn(ic("plus") + "New cohort", "conew", "", "gh") + btn(ic("plus") + "New user", "unew"), "Administrator · Overview") +
  `<div class="kgrid">${kcard("layers", "Courses", S.courses.length, `${S.modules.length} modules · ${S.lessons.length} lessons`, 'data-act="go" data-to="#/catalog"')}
${kcard("plan", "Program templates", live.length + `<small> live</small>`, S.tpls.filter(t => t.draft).length ? `${S.tpls.filter(t => t.draft).length} draft in progress` : "All published", 'data-act="go" data-to="#/templates"')}
${kcard("users", "Cohorts running", run.length, `${inT} trainees in training · ${bh} behind`, 'data-act="go" data-to="#/cohorts"', bh ? "alert" : "")}
${kcard("shield", "Active users", act, `${provActive().length} on temporary IDs · ${noRole().length} with no role`, 'data-act="go" data-to="#/users"')}</div>
<div class="c">${ct("warn", "Needs your decision", at.length ? pill("r", at.length + " open") : pill("g", "All clear"))}${at.map(([i, t, s, b, hi]) => `<div class="act ${hi ? "hi" : ""}"><span class="ico ${hi ? "red" : ""}">${ic(i)}</span><div class="rm"><b>${t}</b><span>${s}</span></div><div style="display:flex;gap:6px;flex-wrap:wrap">${b}</div></div>`).join("") || '<div class="empty">Nothing needs you right now.</div>'}</div>
<div class="c">${ct("gear", "Manage")}<div class="qgrid">${quick.map(([i, t, s, k]) => `<div class="qtile" data-act="go" data-to="#/${k}"><span class="ico">${ic(i)}</span><div><b>${t}</b><span>${s}</span></div></div>`).join("")}</div></div>
<div class="c">${ct("log", "Recent changes", lnk("#/audit", "Audit log " + ic("chev")))}${S.audit.slice(0, 5).map(a => `<div class="row">${av(a.who, 32)}<div class="rm"><b>${esc(a.what)}</b><span>${esc(a.who)} · ${esc(a.detail)}</span></div><span class="m small">${ago(Math.round((Date.now() - a.at) / 60000))}</span></div>`).join("")}</div>`;
}

/* ================= Course catalog ================= */
const lessonRow = (c, extra = "") => `<i class="ldot ${c.type === "lab" ? "t" : c.type === "act" ? "a" : "g"}"></i><span class="lt">${esc(c.title)}<small>${TYL[c.type]} · ${hm(c.min)}${c.code ? " · #" + c.code : ""}${c.region ? " · " + c.region + " only" : ""}${extra}</small></span>`;
function vCatalog() {
  const sel = S.ui.csel, un = unassigned().length;
  const list = `<div class="c crsl">${ct("layers", "Courses", `<span class="lnk" data-act="crsnew">${ic("plus")}New</span>`)}
${S.courses.map(c => { const w1 = (courseWeeks(c.id).T1 || []); return `<div class="crs ${sel === c.id ? "on" : ""}" data-act="csel" data-v="${c.id}"><div class="rm"><b>${esc(c.name)}</b><span>${courseMods(c.id).length} modules · ${courseLessons(c.id)} lessons${w1.length ? " · W" + w1.join(",") : ""}</span></div></div>`; }).join("")}
<div class="lbl" style="margin:12px 4px 4px">Library</div>${[["_un", "Not in a course", "Lessons to organise", un, "r"], ["_all", "All lessons", "Search every lesson", S.lessons.length, ""]].map(([k, t, s, n, tone]) => `<div class="crs ${sel === k ? "on" : ""}" data-act="csel" data-v="${k}"><div class="rm"><b>${t}</b><span>${s}</span></div>${n ? `<span class="crn ${n && tone ? tone : ""}">${n}</span>` : ""}</div>`).join("")}</div>`;
  const body = sel === "_un" ? catUnassigned() : sel === "_all" ? catAll() : catCourse(CRS(sel) || S.courses[0]);
  return hd("Course catalog", "Courses hold modules, modules hold lessons. Click any lesson to edit it; changes save as you go and templates that use it are marked for republishing.", btn(ic("up") + "Import lessons", "limport", "", "gh") + btn(ic("plus") + "New course", "crsnew"), "Administrator · Course catalog") +
  `<div class="g reslay">${list}<div class="g" style="align-content:start">${body}</div></div>`;
}
function catCourse(c) {
  const mods = courseMods(c.id), wk = courseWeeks(c.id), mins = mods.reduce((s, m) => s + modMin(m), 0);
  const used = S.tpls.filter(t => wk[t.id]).map(t => `${t.name} · Week ${wk[t.id].join(", ")}`);
  return `<div class="c"><div class="crshd"><div style="flex:1;min-width:0"><div class="eyebrow">${esc(c.code)}</div><input class="inl big" value="${esc(c.name)}" data-cf="name" data-c="${c.id}" aria-label="Course name">
<input class="inl" style="width:100%;margin-top:6px;font-weight:600" value="${esc(c.desc)}" data-cf="desc" data-c="${c.id}" placeholder="Short description" aria-label="Description"></div>
<div style="display:flex;gap:6px">${btn(ic("plus") + "Add module", "madd", `data-c="${c.id}"`, "xs")}${mods.length ? "" : btn(ic("trash"), "crsdel", `data-c="${c.id}"`, "xs gh dng")}</div></div>
<div class="mini" style="grid-template-columns:repeat(3,1fr);margin-top:12px"><div><span>Modules</span><b>${mods.length}</b></div><div><span>Lessons</span><b>${courseLessons(c.id)}</b></div><div><span>Learning time</span><b>${hm(mins)}</b></div></div>
<div class="note" style="margin-top:10px">${used.length ? "Used in " + used.map(esc).join(" · ") + ". Changes reach new cohorts when you republish the template." : "Not used in any program template yet — place its modules on a day in Program templates."}</div></div>
${mods.map((m, i) => { const u = modUses(m.id); return `<div class="c mcard"><div class="mdh"><span class="mnum">${i + 1}</span><input class="inl" value="${esc(m.name)}" data-mf="name" data-m="${m.id}" aria-label="Module name"><span>${m.lessons.length} lesson${m.lessons.length === 1 ? "" : "s"} · ${hm(modMin(m))}</span>
<span class="ib s ${i ? "" : "dis"}" data-act="mup" data-m="${m.id}" title="Move up">${ic("up")}</span><span class="ib s" data-act="mdel" data-m="${m.id}" title="Delete module">${ic("trash")}</span></div>
<div class="m small" style="margin:2px 0 6px 34px">${u.length ? "On " + u.map(([t, w, d]) => `${t.id === "T1" ? "" : t.name.split(" ·")[0] + " "}W${w}·D${d}`).join(", ") : "Not placed on any day yet"}</div>
${m.lessons.map((id, li) => { const l = L(id); return l ? `<div class="lrow clk" data-act="ledit" data-id="${l.id}">${lessonRow(l)}<span class="ib s ${li ? "" : "dis"}" data-act="lup" data-m="${m.id}" data-i="${li}" title="Move up">${ic("up")}</span><span class="ib s" data-act="lrem" data-m="${m.id}" data-i="${li}" title="Remove from module">${ic("x")}</span></div>` : ""; }).join("") || '<div class="m small" style="padding:6px 0 6px 34px">No lessons yet.</div>'}
<div style="padding:8px 0 0 34px;display:flex;gap:6px;flex-wrap:wrap">${btn(ic("plus") + "New lesson", "lnew", `data-m="${m.id}"`, "xs")}${btn("Add existing", "lpick", `data-m="${m.id}"`, "xs gh")}</div></div>`; }).join("") || `<div class="c"><div class="empty">No modules yet. ${btn(ic("plus") + "Add the first module", "madd", `data-c="${c.id}"`, "xs")}</div></div>`}`;
}
const modOptions = (selId = "") => S.courses.map(c => `<optgroup label="${esc(c.name)}">${courseMods(c.id).map(m => `<option value="${m.id}" ${m.id === selId ? "selected" : ""}>${esc(m.name)}</option>`).join("")}</optgroup>`).join("");
function catUnassigned() {
  const xs = unassigned();
  return `<div class="c">${ct("file", `Not in a course · ${xs.length}`, btn(ic("plus") + "New lesson", "lnew", "", "xs gh"))}<p class="sub" style="margin:-6px 0 8px">Lessons that exist but aren't in any module, so trainees never see them. Add them to a module or delete them.</p>
${xs.map(c => `<div class="row"><span class="lrow clk" style="flex:1;border:none;padding:0" data-act="ledit" data-id="${c.id}">${lessonRow(c)}</span><select class="rsel" data-addto="${c.id}" aria-label="Add to module"><option value="">Add to module…</option>${modOptions()}</select></div>`).join("") || '<div class="empty">Every lesson is in a course.</div>'}</div>`;
}
function catAll() {
  const k = S.ui.cq.toLowerCase(), list = S.lessons.filter(c => !k || (c.title + c.code).toLowerCase().includes(k));
  const per = 15, pages = Math.max(1, Math.ceil(list.length / per)); if (S.ui.cpage > pages) S.ui.cpage = pages;
  return `<div class="c" style="padding:12px"><div style="display:flex;margin-bottom:8px"><div class="cinput" style="margin-left:auto">${ic("search")}<input id="cq" placeholder="Title or course number" value="${esc(S.ui.cq)}"></div></div>
<div class="tlist"><div class="trc h"><span>Lesson</span><span>Type</span><span>Time</span><span class="hide-sm">Course › module</span></div>${list.slice((S.ui.cpage - 1) * per, S.ui.cpage * per).map(c => { const m = MOD(c.mod); return `<div class="trc" data-act="ledit" data-id="${c.id}"><div><b>${esc(c.title)}</b><small class="m" style="display:block">${c.code ? "#" + c.code : "No course number"}</small></div><span class="small">${TYL[c.type]}</span><span class="small">${hm(c.min)}</span><span class="small hide-sm">${m ? esc(CRS(m.courseId).name) + " › " + esc(m.name) : '<span class="neg">Not in a course</span>'}</span></div>`; }).join("") || '<div class="empty">No lessons match.</div>'}</div>${pager("cpg", S.ui.cpage, pages, list.length, "lesson")}</div>`;
}
function lessonModal(l, mid) {
  const n = !l; l = l || { title: "", type: "el", min: 30, code: "", region: "", link: "", mod: mid || "" };
  const u = l.mod ? modUses(l.mod) : [];
  modal(mh("file", n ? "New lesson" : "Edit lesson", n ? "Saved straight into the catalog" : (MOD(l.mod) ? `${esc(CRS(MOD(l.mod).courseId).name)} › ${esc(MOD(l.mod).name)}` : "Not in a course")) + `<div class="mb">
<div class="fld"><label>Title</label><input id="lt" value="${esc(l.title)}" placeholder="e.g. OTDR Basics"></div>
<div class="g g3"><div class="fld"><label>Type</label><select id="lty">${Object.entries(TYL).map(([k, v]) => `<option value="${k}" ${k === l.type ? "selected" : ""}>${v}</option>`).join("")}</select></div>
<div class="fld"><label>Minutes</label><input id="lmin" type="number" min="5" max="600" value="${l.min}"></div><div class="fld"><label>Region</label><select id="lreg"><option value="">All regions</option>${["CA", "SW", "MW", "SE"].map(r => `<option ${r === l.region ? "selected" : ""}>${r}</option>`).join("")}</select></div></div>
<div class="g g2"><div class="fld"><label>Course number (optional)</label><input id="lcode" value="${esc(l.code)}" placeholder="e.g. 70041002"></div><div class="fld"><label>Module</label><select id="lmod"><option value="">Not in a course</option>${modOptions(l.mod)}</select></div></div>
<div class="fld"><label>Content link (optional)</label><input id="llink" value="${esc(l.link || "")}" placeholder="https://… (where trainees open the lesson)"></div>
${u.length ? `<div class="note">Used on ${u.map(([t, w, d]) => `${t.name.split(" ·")[0]} W${w}·D${d}`).join(", ")}. Changes reach new cohorts when the template is republished.</div>` : ""}</div>
<div class="mf">${n ? "" : btn(ic("trash") + "Delete", "ldel", `data-id="${l.id}"`, "gh dng")}<span style="margin-right:auto"></span><span class="btn gh" data-act="close">Cancel</span>${btn(n ? "Create lesson" : "Save", "lsave", `data-id="${l.id || ""}"`)}</div>`);
}
function lessonPicker(mid) {
  const m = MOD(mid), k = (S.ui.pq || "").toLowerCase(), sel = S.ui.psel || {};
  const pool = S.lessons.filter(c => c.mod !== mid && (!k || (c.title + c.code).toLowerCase().includes(k))).sort((a, b) => (a.mod ? 1 : 0) - (b.mod ? 1 : 0)).slice(0, 40);
  return mh("layers", `Add lessons to ${esc(m.name)}`, `${esc(CRS(m.courseId).name)} · lessons not in a course are listed first`) + `<div class="mb"><div class="cinput" style="width:100%">${ic("search")}<input id="pq" placeholder="Search title or course number" value="${esc(S.ui.pq || "")}" style="width:100%"></div>
<div class="plist">${pool.map(c => { const om = MOD(c.mod); return `<div class="row clk" data-act="psel" data-id="${c.id}">${chk(sel[c.id])}<div class="rm"><b>${esc(c.title)}</b><span>${TYL[c.type]} · ${hm(c.min)}${c.code ? " · #" + c.code : ""} · ${om ? "moves from " + esc(om.name) : "not in a course"}</span></div></div>`; }).join("") || '<div class="empty">No lessons match.</div>'}</div></div>
<div class="mf"><span class="m small" style="margin-right:auto">${Object.values(sel).filter(Boolean).length} selected</span><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="lpickok" data-m="${mid}">${ic("plus")}Add</span></div>`;
}
let LIMP = [];
function lessonImport(step) {
  if (step === 2) { const ok = LIMP.filter(r => !r.err).length;
    return modal(mh("up", "Import lessons · check", `${ok} ready · ${LIMP.length - ok} will be skipped`) + `<div class="mb"><div class="steps2"><span class="dn">1 Paste</span><span class="on">2 Check &amp; import</span></div>
<div class="tw2"><table><tr><th>#</th><th>Lesson</th><th>Module</th><th>Result</th></tr>${LIMP.map((r, i) => `<tr class="${r.err ? "bad" : ""}"><td class="m">${i + 2}</td><td><b>${esc(r.title)}</b><br><span class="m small">${esc(TYL[r.type] || r.type)} · ${r.min} min</span></td><td>${esc(r.modName || "Not in a course")}</td><td>${r.err ? pill("r", r.err) : pill(r.dup ? "x" : "g", r.dup ? "Update" : "New")}</td></tr>`).join("")}</table></div><p class="m small">Nothing is saved until you import.</p></div>
<div class="mf"><span class="btn gh" data-act="limport">Back</span>${btn(`Import ${ok}`, "limpok", "", ok ? "" : "dis")}</div>`, true); }
  modal(mh("up", "Import lessons", "Paste from Excel or a CSV: title, type (el/lab/act), minutes, course number, module name") + `<div class="mb"><div class="steps2"><span class="on">1 Paste</span><span>2 Check &amp; import</span></div>
<textarea class="ta" id="lcsv" style="min-height:150px;font-family:ui-monospace,monospace;font-size:12px">title,type,minutes,courseNumber,module
OTDR Basics,el,40,70041002,Test & turn-up
Fiber Splicing Fundamentals,el,45,70041001,Fiber fundamentals
Splicing Lab,lab,240,,Splicing lab
Customer Privacy Essentials,el,25,70041004,Conduct, privacy & ethics</textarea>
<div class="note">Rows with an existing course number update that lesson. A module name that doesn't exist yet leaves the lesson in “Not in a course”.</div></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span>${btn("Check rows", "lcheck")}</div>`, true);
}

/* ================= Program templates ================= */
function vTemplates(a) {
  if (a) { const [w, d] = a.split("-"); S.ui.wk = +w; S.ui.day = +d || 1; }
  const t = TPL(), weeks = W(t); if (S.ui.wk > weeks.length) { S.ui.wk = 1; S.ui.day = 1; }
  const w = weeks[S.ui.wk - 1], d = w.days[S.ui.day - 1], ed = !!t.draft, ck = checks(weeks), err = ck.filter(x => x[0] === "r"), df = ed ? diff(t.weeks, t.draft.weeks) : null;
  if (df && tFv(t) !== (t.fv || 0) && t.version) { df.other++; df.total++; }
  const lc = wn => { const xs = ck.filter(x => x[1] === wn); return xs.some(x => x[0] === "r") ? "r" : xs.length ? "a" : "g"; };
  const tabs = seg("tplsel", t.id, S.tpls.map(x => [x.id, x.name + (x.version ? " · v" + x.version : " · draft")]));
  const ver = ed ? `<div class="notice a">${ic("edit")}<span><b>Editing draft v${t.version + 1}</b> · ${df.total} change${df.total === 1 ? "" : "s"} · saved as you go. ${t.version ? `Cohorts keep v${t.version} until you publish.` : "Cohorts can use this template once it's published."}</span><div class="r">${btn("Discard", "pdiscard", "", "xs gh dng")}${btn(ic("send") + "Publish v" + (t.version + 1), "ppublish", "", "xs " + (err.length ? "dis" : ""))}</div></div>`
    : `<div class="notice t">${ic("plan")}<span><b>v${t.version} is live</b> · published ${t.published} by ${t.by} · used by ${inUse(t)} running cohort${inUse(t) === 1 ? "" : "s"}.${t.changed ? " <b>Course content changed since publish.</b>" : ""}</span><div class="r">${t.changed ? btn(ic("send") + "Republish", "prepub", "", "xs") : ""}${btn(ic("edit") + "Edit template", "pedit", "", "xs " + (t.changed ? "gh" : ""))}</div></div>`;
  const wl = weeks.map((x, i) => `<div class="crs ${x === w ? "on" : ""}" data-act="pwk" data-v="${x.n}"><span class="wn">${x.n}</span><div class="rm"><b>${esc(x.title)}</b><span>${x.course ? (CRS(x.course) && CRS(x.course).name === x.title ? esc(x.theme || "") : esc((CRS(x.course) || {}).name || "")) : "No course"}</span></div>${ed ? `<span class="ib s ${i ? "" : "dis"}" data-act="wup" data-v="${x.n}" title="Move week up">${ic("up")}</span>` : ""}<span class="ldot ${lc(x.n)}"></span></div>`).join("");
  const tiles = w.days.map(x => `<div class="dtile ${x === d ? "on" : ""}" data-act="pday" data-v="${x.n}"><div class="lbl" style="margin:0">Day ${x.n} <span class="tyd k-${x.type}"></span></div><b>${esc(x.title)}</b><span>${x.tbc ? "To be confirmed" : x.type === "train" ? x.mods.length + " module" + (x.mods.length === 1 ? "" : "s") : DT[x.type][0]}</span></div>`).join("");
  const mods = d.mods.map(MOD).filter(Boolean), mins = mods.reduce((s, m) => s + modMin(m), 0);
  const modCards = mods.map((m, i) => `<div class="mdl"><div class="mdh"><b>${esc(m.name)}</b><span>${esc(CRS(m.courseId).name)} · ${m.lessons.length} lessons · ${hm(modMin(m))}</span>${ed ? `<span class="ib s ${i ? "" : "dis"}" data-act="dmup" data-i="${i}" title="Move up">${ic("up")}</span><span class="ib s" data-act="dmdel" data-i="${i}" title="Remove from day">${ic("x")}</span>` : ""}</div>
${m.lessons.slice(0, 4).map(id => L(id) ? `<div class="lrow">${lessonRow(L(id))}</div>` : "").join("")}${m.lessons.length > 4 ? `<div class="m small" style="padding:4px 0 2px 20px">+${m.lessons.length - 4} more · <span class="lnk" data-act="go" data-to="#/catalog" data-c="${m.courseId}">edit in Course catalog</span></div>` : ""}</div>`).join("");
  return hd("Program templates", "The weeks and days a cohort follows. Each day places modules from the Course catalog. Pick a published template when you create a cohort.", btn(ic("copy") + "New template", "tnew", "", "gh") + btn(ic("dl") + "Export", "pexport", "", "gh"), "Administrator · Program templates") + tabs + ver +
  `<div class="g reslay"><div class="c crsl">${ct("plan", `${weeks.length}-week journey`, ed ? `<span class="lnk" data-act="wadd">${ic("plus")}Week</span>` : "")}${wl}
<div class="gate"><label class="opt2" data-act="gatet">${chk(S.rules.gating !== "DAY")}<span>Enforce sequential gating</span></label><small>${S.rules.gating === "DAY" ? "Days open on their date; trainees can go back to earlier days." : "Each week unlocks only after the previous week is complete."}</small></div>
<div class="gate"><div class="fld"><label>Field-visit target</label><div style="display:flex;gap:6px;align-items:center"><input type="number" min="0" max="40" value="${tFv(t)}" data-tfv="1" style="width:90px" ${ed ? "" : "disabled"}><span class="m small">visits per trainee</span></div></div><small>${W(t).flatMap(w => w.days).filter(x => x.type === "ride" || x.type === "disp").length} field days in this template. Used for graduation. ${ed ? (t.version && tFv(t) !== (t.fv || 0) ? `<b>Live: ${t.fv || 0} · reaches cohorts when you publish.</b>` : "Reaches cohorts when you publish.") : "Choose Edit template to change it."}</small></div></div>
<div class="g" style="align-content:start"><div class="c"><div class="phd">${ed ? `<div class="fld" style="flex:2"><label>Week ${w.n}</label><input value="${esc(w.title)}" data-pf="wtitle"></div><div class="fld" style="flex:1.2"><label>Course</label><select data-pf="wcourse"><option value="">—</option>${S.courses.map(c => `<option value="${c.id}" ${c.id === w.course ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></div>${weeks.length > 1 ? btn(ic("trash"), "wdel", "", "xs gh dng") : ""}` : `<div><div class="eyebrow">Week ${w.n} · ${w.course && CRS(w.course) ? esc(CRS(w.course).name) : "no course"}</div><div class="h2">${esc(w.title)}</div><div class="m small">${esc(w.theme)}</div></div>`}</div>
<div class="dtiles">${tiles}</div>
<div class="dayhead"><div style="flex:1">${ed ? `<div class="fld"><label>Day ${d.n} title</label><input value="${esc(d.title)}" data-pf="dtitle"></div>` : `<b class="h2" style="font-size:16px">Day ${d.n} · ${esc(d.title)}</b>`}</div>
${ed ? `<div class="fld" style="width:170px"><label>Day type</label><select data-pf="dtype">${Object.entries(DT).map(([k, v]) => `<option value="${k}" ${k === d.type ? "selected" : ""}>${v[0]}</option>`).join("")}</select></div><label class="opt2" data-act="ptbc">${chk(d.tbc)}<span>To be confirmed</span></label>` : `<span class="m small">${DT[d.type][0]}${mods.length ? ` · ${mods.length} modules · ${hm(mins)}` : ""}</span>`}</div>
${mins > 540 ? `<div class="notice a" style="margin-top:10px">${ic("warn")}<span>${hm(mins)} of content — more than a 9-hour day. Move a module to another day.</span></div>` : ""}
${modCards || `<div class="empty">${d.type === "train" ? (d.tbc ? "To be confirmed — trainees see a placeholder." : "No modules yet.") : DT[d.type][0] + " day — no modules needed; trainees see the field or checkpoint card."}</div>`}
${ed ? `<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">${btn(ic("plus") + "Add modules", "mpick", "", "xs")}${btn(ic("copy") + "Copy this day to…", "pcopy", "", "xs gh")}</div>` : ""}</div>
<div class="c">${ct("check", "Checks", err.length ? pill("r", err.length + " to fix") : pill("g", "Ready"))}${ck.slice(0, 7).map(([c, wn, dn, tx]) => `<div class="lrow clk" data-act="go" data-to="#/templates/${wn}-${dn}"><i class="ldot ${c}"></i><span class="lt">${esc(tx)}</span>${ic("chev", 14)}</div>`).join("") || '<div class="m small">No problems found.</div>'}${ck.length > 7 ? `<div class="m small" style="margin-top:6px">+${ck.length - 7} more</div>` : ""}</div></div></div>`;
}
function pmut(fn) { const w = ensureDraft()[S.ui.wk - 1]; fn(w, w.days[S.ui.day - 1]); }
function modPicker() {
  const t = TPL(), w = W(t)[S.ui.wk - 1], d = w.days[S.ui.day - 1], k = (S.ui.pq || "").toLowerCase(), sel = S.ui.psel || {};
  const order = [w.course, ...S.courses.map(c => c.id).filter(id => id !== w.course)].filter(id => id && CRS(id));
  const groups = order.map(cid => [cid, courseMods(cid).filter(m => !d.mods.includes(m.id) && (!k || (m.name + CRS(cid).name).toLowerCase().includes(k)))]).filter(([, ms]) => ms.length);
  return mh("layers", `Add modules to Week ${w.n} · Day ${d.n}`, w.course && CRS(w.course) ? `${esc(CRS(w.course).name)} first — this week's course` : "From the Course catalog") + `<div class="mb"><div class="cinput" style="width:100%">${ic("search")}<input id="pq" placeholder="Search modules or courses" value="${esc(S.ui.pq || "")}" style="width:100%"></div>
<div class="plist">${groups.map(([cid, ms]) => `<div class="lbl" style="margin:10px 0 2px">${esc(CRS(cid).name)}</div>${ms.map(m => { const u = modUses(m.id).filter(x => x[0] === t); return `<div class="row clk" data-act="msel" data-id="${m.id}">${chk(sel[m.id])}<div class="rm"><b>${esc(m.name)}</b><span>${m.lessons.length} lessons · ${hm(modMin(m))} · ${u.length ? "already on " + u.map(x => `W${x[1]}·D${x[2]}`).join(", ") : "not placed yet"}</span></div></div>`; }).join("")}`).join("") || '<div class="empty">No modules match.</div>'}</div></div>
<div class="mf"><span class="m small" style="margin-right:auto">${Object.values(sel).filter(Boolean).length} selected</span><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="mpickok">${ic("plus")}Add</span></div>`;
}

/* ================= Holidays ================= */
function vHolidays() {
  const c = cal(S.ui.cal) || S.cals[0], yr = S.ui.yr, ch = chain(c.code), hs = holSet(c.code);
  const own = new Set(c.hol.map(h => h[0])), yrH = Object.entries(hs).filter(([d]) => d.startsWith(yr)).sort(), inh = inheritors(c.code), site = SITES.find(s => s[1] === c.code);
  const end = endingCals().find(x => x.code === c.code) || chain(c.code).find(x => endingCals().includes(x));
  const banner = end ? `<div class="notice ${daysLeft(end) < 90 ? "r" : "a"}">${ic("cal")}<span><b>${esc(end.name)} only runs to ${fdy(D(end.through))}.</b> Add next year's dates once and ${inheritors(end.code).length ? `all ${inheritors(end.code).length} calendars that inherit it are covered` : "this calendar is covered"}.</span><div class="r">${btn(ic("plus") + "Add next year's dates", "suggest", `data-cal="${end.code}"`, "xs")}</div></div>` : "";
  const months = Array.from({ length: 12 }, (_, m) => { const f = new Date(yr, m, 1), n = new Date(yr, m + 1, 0).getDate(), pad = (f.getDay() + 6) % 7;
    return `<div class="mon"><b>${MON[m]}</b><div class="mg">${["M", "T", "W", "T", "F", "S", "S"].map(x => `<i class="dh">${x}</i>`).join("")}${"<i></i>".repeat(pad)}${Array.from({ length: n }, (_, i) => { const d = new Date(yr, m, i + 1), k = iso(d), h = hs[k];
      return `<i class="${h ? (own.has(k) ? "h" : "hi") : d.getDay() % 6 ? "" : "we"} ${k === iso(TODAY) ? "td" : ""}" ${h ? `title="${esc(h[0])} · ${cal(h[1]).name}"` : ""}>${i + 1}</i>`; }).join("")}</div></div>`; }).join("");
  const list = S.cals.map(x => { const tt = throughOf(x.code), short = Math.round((D(tt) - TODAY) / 864e5) < 120; return `<div class="crs ${x === c ? "on" : ""}" data-act="hcal" data-v="${x.code}"><div class="rm"><b>${esc(x.name)}</b><span>${x.type} · ${x.hol.length} own date${x.hol.length === 1 ? "" : "s"}</span></div>${short ? pill("a", "Ends " + MON[D(tt).getMonth()] + " " + D(tt).getFullYear()) : ""}</div>`; }).join("");
  return hd("Holidays", "Each site inherits its region and the national list, so a date is added once. Ready for review — holiday lists are on hold for launch, so schedules don't use them yet.", seg("hyr", String(yr), [["2026", "2026"], ["2027", "2027"]]).replace("<div><div", "<div style='display:inline-block'><div") + btn(ic("up") + "Paste dates", "hpaste", "", "gh") + btn(ic("plus") + "Add a holiday", "hadd"), "Administrator · Holidays") + `<div class="notice a">${ic("warn")}<span><b>On hold for launch · may not be needed (to confirm with the client).</b> You can keep these lists up to date, but cohort schedules won't skip holidays until after launch. Use one-off closures on a cohort for now.</span><div class="r">${btn("Cohorts", "go", 'data-to="#/cohorts"', "xs gh")}</div></div>` + banner +
  `<div class="g reslay"><div class="c crsl">${ct("cal", "Calendars", `<span class="lnk" data-act="hnew">${ic("plus")}New</span>`)}${list}</div><div class="g" style="align-content:start">
<div class="c">${ct("cal", `${esc(c.name)} · ${yr}`, `<span class="m small">${yrH.length} holiday${yrH.length === 1 ? "" : "s"} · ${c.tz}</span>`)}<div class="chain">${ch.map(x => `<span>${esc(x.name)}</span>`).join(`<i>${ic("chevl", 12)} inherits</i>`)}</div>
<div class="yr">${months}</div><div class="lg" style="margin-top:10px"><span><i style="background:#374151"></i>${esc(c.name)}</span><span><i style="background:#e5e7eb;border:1px solid #c5cad1"></i>Inherited</span><span><i style="background:#fff;outline:2px solid var(--deep)"></i>Today</span></div></div>
<div class="g g2"><div class="c">${ct("log", `Dates in ${yr}`)}${yrH.map(([d, [n, src]]) => `<div class="row"><span class="ico ${src === c.code ? "dk" : ""}">${ic("cal")}</span><div class="rm"><b>${esc(n)}</b><span>${fd(D(d))} · ${src === c.code ? "this calendar" : "from " + cal(src).name}</span></div>${src === c.code ? `<span class="ib s" data-act="hdel" data-d="${d}" title="Remove">${ic("trash")}</span>` : ""}</div>`).join("") || '<div class="empty">No holidays in ' + yr + ".</div>"}
${c.type === "Site" && !c.hol.some(h => h[0].startsWith("2027")) && c.hol.some(h => h[0].startsWith("2026")) ? `<div style="margin-top:10px">${btn(ic("copy") + "Repeat 2026 site closures in 2027", "hrepeat", "", "xs gh")}</div>` : ""}</div>
<div class="c">${ct("layers", "Where it applies")}${site ? `<div class="row"><span class="ico">${ic("home")}</span><div class="rm"><b>${site[0]} site</b><span>Every cohort at this site will use this calendar after launch</span></div></div>` : ""}
${inh.map(x => `<div class="row clk" data-act="hcal" data-v="${x.code}"><span class="ico">${ic("cal")}</span><div class="rm"><b>${esc(x.name)}</b><span>${x.type} · inherits these dates</span></div>${ic("chev", 14)}</div>`).join("")}${!site && !inh.length ? '<div class="empty">Not used by a site yet.</div>' : ""}
<div class="note" style="margin-top:8px">Loaded through ${fdy(D(throughOf(c.code)))}. You'll be reminded ${S.notif[2].trig} it runs out.</div></div></div></div></div>`;
}
function confirmHol(code, add, rem, label, through) {
  const inh = inheritors(code); S._h = { code, add, rem, through };
  modal(mh("cal", label, cal(code).name) + `<div class="mb">${add.length ? `<div class="lbl">Adding · ${add.length}</div>${add.map(h => `<div class="lrow"><i class="ldot r"></i><span class="lt">${esc(h[1])}<small>${fd(D(h[0]))}, ${h[0].slice(0, 4)}</small></span></div>`).join("")}` : ""}${rem.length ? `<div class="lbl">Removing</div>${rem.map(d => `<div class="lrow"><i class="ldot x"></i><span class="lt">${fd(D(d))}, ${d.slice(0, 4)}</span></div>`).join("")}` : ""}
<div class="lbl" style="margin-top:6px">Applies to</div><div class="lrow"><i class="ldot t"></i><span class="lt">${esc(cal(code).name)}${inh.length ? `<small>and ${inh.length} calendar${inh.length > 1 ? "s" : ""} that inherit it: ${inh.map(x => esc(x.name)).join(", ")}</small>` : ""}</span></div>
${through ? `<div class="note">The calendar will be marked as loaded through ${fdy(D(through))}.</div>` : ""}
<div class="note">Schedules at these sites move around the date automatically. Past days and finished work don't change; you're told if a graduation date moves.</div></div>
<div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="hok">${ic("check")}Save</span></div>`);
}

/* ================= Evaluation forms ================= */
function vForms() {
  const f = S.forms.find(x => x.id === S.ui.form) || S.forms[0], ed = !!f.draft, cur = f.draft || f;
  const per = x => x.per === "obs" ? S.fvset.obs : x.per || 1, item = x => `<div class="crs ${x === f ? "on" : ""}" data-act="fsel" data-v="${x.id}"><div class="rm"><b>${esc(x.name)}</b><span>${x.by || "—"} → ${x.about || "—"} · ${per(x)} per ${x.kind === "field" ? "visit" : "trainee"} · v${x.version}${x.draft ? " · draft" : ""}</span></div></div>`;
  const list = `<div class="lbl" style="margin:6px 0 2px">Field visits</div>${S.forms.filter(x => x.kind === "field").map(item).join("")}<div class="lbl" style="margin:10px 0 2px">Checkpoints</div>${S.forms.filter(x => x.kind !== "field").map(item).join("")}`;
  const ob = S.forms.find(x => x.id === "ride"), fb = S.forms.find(x => x.id === "l1"), N = S.fvset.obs;
  const fv = `<div class="c">${ct("cal", "Field visit forms · who fills what")}<p class="sub" style="margin:-6px 0 10px">Every field visit has ${N + 1} forms: the mentor fills ${N} observation forms about the trainee, and the trainee fills 1 overall feedback form about the mentor and the visit.</p>
<div class="g g2"><div class="c flat" data-act="fsel" data-v="ride" style="cursor:pointer;background:#f6f7f8;box-shadow:none"><div class="eyebrow">Mentor → Trainee</div><div class="h2" style="font-size:16px">${esc(ob.name)}</div><p class="sub">${ob.fields.length} criteria · 1–${ob.scale} scale · ${esc(ob.pass)}</p><div class="chips" style="margin-top:8px">${Array.from({ length: N }, (_, i) => pill("x", "Form " + (i + 1))).join("")}</div><p class="m small" style="margin-top:8px"><b>${N} per visit</b> · set in ${lnk("#/settings", "Program settings")}</p></div>
<div class="c flat" data-act="fsel" data-v="l1" style="cursor:pointer;background:#f6f7f8;box-shadow:none"><div class="eyebrow">Trainee → Mentor</div><div class="h2" style="font-size:16px">${esc(fb.name)}</div><p class="sub">${fb.fields.length} questions · 1–${fb.scale} scale · ${esc(fb.pass)}</p><div class="chips" style="margin-top:8px">${pill("t", "1 overall form")}</div><p class="m small" style="margin-top:8px"><b>1 per visit</b> · feedback about the mentor</p></div></div>
<div class="note" style="margin-top:10px">Completion of both is tracked per visit in ${lnk("#/reports", "Reports › Field visits")} and on each cohort's Field visits tab.</div></div>`;
  return hd("Evaluation forms", "Forms for field visits and checkpoints. Editing creates a new version; results already given keep the version they used.", "", "Administrator · Form builder") + fv +
  `<div class="g reslay"><div class="c crsl">${ct("clip", "Forms")}${list}</div><div class="c">${ct("clip", esc(f.name), ed ? pill("a", "Draft v" + (f.version + 1)) : pill("g", "Live v" + f.version))}<p class="sub" style="margin:-6px 0 8px">${f.used}</p>
<div class="mini" style="grid-template-columns:repeat(3,1fr);margin-bottom:12px">${sbox("Filled by", f.by || "—", "")}${sbox("About", f.about || "—", "")}${sbox("How many", per(f) + (f.kind === "field" ? " per visit" : " per trainee"), f.per === "obs" ? "from Program settings" : "")}</div>
<div class="g g2" style="margin-bottom:10px"><div class="fld"><label>Scale</label><select data-ff="scale" ${ed ? "" : "disabled"}><option value="4" ${cur.scale == 4 ? "selected" : ""}>1–4</option><option value="5" ${cur.scale == 5 ? "selected" : ""}>1–5</option></select></div><div class="fld"><label>Pass rule</label><input value="${esc(cur.pass)}" data-ff="pass" ${ed ? "" : "disabled"}></div></div>
<div class="lbl">Fixed parameters · ${cur.fields.length}</div>${cur.fields.map((x, i) => `<div class="lrow"><i class="ldot t"></i>${ed ? `<input class="inl" style="flex:1" value="${esc(x)}" data-ffl="${i}"><span class="ib s" data-act="ffup" data-i="${i}">${ic("up")}</span><span class="ib s" data-act="ffdel" data-i="${i}">${ic("trash")}</span>` : `<span class="lt">${i + 1}. ${esc(x)}</span>`}</div>`).join("")}
<div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">${ed ? btn(ic("plus") + "Add parameter", "ffadd", "", "xs gh") + '<span style="flex:1"></span>' + btn("Discard", "ffdiscard", "", "xs gh dng") + btn(ic("send") + "Publish v" + (f.version + 1), "ffpub", "", "xs") : btn(ic("edit") + "Edit (new version)", "ffedit", "", "xs")}</div></div></div>`;
}

/* ================= Resources ================= */
const RSCOPES = () => ["Program", ...S.courses.map(c => c.name)];
function vResources() {
  const k = S.ui.rq.toLowerCase(), sc = S.ui.rsel, cnt = s => S.res.filter(r => r.scope === s && r.status === "Active").length;
  const list = S.res.filter(r => (sc === "all" || r.scope === sc) && (!k || (r.title + r.scope).toLowerCase().includes(k)));
  const left = `<div class="c crsl">${ct("file", "Applies to")}<div class="crs ${sc === "all" ? "on" : ""}" data-act="rsel" data-v="all"><div class="rm"><b>All resources</b><span>${S.res.length} items</span></div></div>
${RSCOPES().map(s => `<div class="crs ${sc === s ? "on" : ""}" data-act="rsel" data-v="${esc(s)}"><div class="rm"><b>${s === "Program" ? "Program-wide" : esc(s)}</b><span>${cnt(s)} active</span></div></div>`).join("")}</div>`;
  return hd("Resources", "One library of links for every persona, organised by course. Each resource is a link to SharePoint or another site — nothing is uploaded here. Choose who sees each item.", btn(ic("plus") + "Add resource", "rnew"), "Administrator · Resources") +
  `<div class="g reslay">${left}<div class="c" style="padding:12px"><div style="display:flex;margin-bottom:8px;align-items:center;flex-wrap:wrap;gap:8px"><b class="h2" style="font-size:15px;margin-left:6px">${sc === "all" ? "All resources" : sc === "Program" ? "Program-wide" : esc(sc)}</b><div class="cinput" style="margin-left:auto">${ic("search")}<input id="rq" placeholder="Search resources" value="${esc(S.ui.rq)}"></div></div>
<div class="tlist"><div class="trr h"><span>Resource</span><span>Who sees it</span><span class="hide-sm">Opened · 30 days</span><span>Status</span></div>${list.map(r => `<div class="trr" data-act="redit" data-id="${r.id}"><div><b>${esc(r.title)}</b><small class="m" style="display:block">${ic("send", 11)} ${r.type} link · ${r.scope === "Program" ? "Program-wide" : esc(r.scope)}${r.note ? " · " + r.note : ""}</small></div><div class="chips">${r.aud.map(a => pill(a === "Trainee" ? "t" : "x", a)).join("")}</div><span class="small hide-sm ${r.status === "Active" && !r.opens ? "neg" : ""}">${r.opens} times</span><span>${r.status === "Active" ? pill("g", "Active") : pill("x", "Archived")}</span></div>`).join("") || '<div class="empty">No resources here yet.</div>'}</div></div></div>`;
}
function resModal(r) { const n = !r; r = r || { title: "", type: "Document", aud: ["Trainee"], scope: S.ui.rsel !== "all" ? S.ui.rsel : "Program", status: "Active" };
  modal(mh("file", n ? "Add resource" : "Edit resource", "Paste a link (SharePoint or another site) — it opens in a new tab. Files aren't uploaded to the portal.") + `<div class="mb"><div class="fld"><label>Title</label><input id="rt" value="${esc(r.title)}"></div>
<div class="g g2"><div class="fld"><label>Type</label><select id="rty">${["Guide", "Slides", "Checklist", "Handout", "Video", "Document", "Web page"].map(t => `<option ${t === r.type ? "selected" : ""}>${t}</option>`).join("")}</select></div><div class="fld"><label>Applies to</label><select id="rs">${RSCOPES().map(s => `<option value="${esc(s)}" ${s === r.scope ? "selected" : ""}>${s === "Program" ? "Program-wide" : esc(s)}</option>`).join("")}</select></div></div>
<div class="fld"><label>Who sees it</label><div style="display:flex;gap:16px">${["Trainee", "Instructor", "Mentor"].map(a => `<label class="opt2"><input type="checkbox" data-aud="${a}" ${r.aud.includes(a) ? "checked" : ""}> ${a}</label>`).join("")}</div></div>
<div class="fld"><label>Link</label><input id="rurl" type="url" value="${esc(r.url || "")}" placeholder="https://…"><small class="hint">Only links are added here. Keep the file in SharePoint (or another source) and paste its link.</small></div></div>
<div class="mf">${n ? "" : btn(r.status === "Active" ? "Archive" : "Restore", "rarch", `data-id="${r.id}"`, "gh")}<span style="margin-right:auto"></span><span class="btn gh" data-act="close">Cancel</span>${btn("Save", "rsave", `data-id="${r.id || ""}"`)}</div>`); }

/* ================= Users & roles ================= */
/* ================= User management · Users ================= */
const seenTxt = u => u.status !== "ACTIVE" ? [esc(u.note || "Deactivated"), "m"] : prov(u) && u.acct.status === "locked" ? ["Locked out", "neg"] : u.seen == null ? ["Not signed in yet", "m"] : [u.seen ? u.seen + " d ago" : "Today", u.seen > 60 ? "neg" : "m"];
const userRow = (u, selectable = true) => { const [st, sc] = seenTxt(u); return `<div class="tr2 ${selectable ? "" : "nosel"} ${S.ui.usel[u.id] ? "sel" : ""}" data-act="uedit" data-id="${u.id}">${selectable ? `<span data-act="usel" data-id="${u.id}">${chk(S.ui.usel[u.id])}</span>` : "<span></span>"}<div class="nm">${av(nm(u))}<div style="min-width:0"><span style="display:block">${nm(u)}${u.id === 1 ? " " + pill("t", "You") : ""}</span><small class="m" style="font-weight:600">${prov(u) ? `<span class="tid">${u.tmp}</span>` : u.email || "No company account"}</small></div></div>
<div class="chips">${pill(u.role === "PENDING" ? "t" : PROTECTED.includes(u.role) ? "a" : "x", roleL(u.role))}${prov(u) ? pill("t", "Temp ID") : ""}${personasOf(u).length > 1 ? pill("x", "+" + (personasOf(u).length - 1) + " persona") : ""}${!personasOf(u).length && u.status === "ACTIVE" ? pill("a", "No role yet") : ""}</div><div class="hide-sm small">${u.site || "—"}</div><div class="hide-sm small ${sc}">${st}</div></div>`; };
function vUsers() {
  const T = S.ui.utab, R = S.ui.urole, I = S.ui.uidf, k = S.ui.uq.toLowerCase();
  const base = u => T === "OFF" ? u.status !== "ACTIVE" : T === "STALE" ? staleStaff().includes(u) : T === "NOROLE" ? noRole().includes(u) : u.status === "ACTIVE";
  let list = S.users.filter(u => base(u) && (!R || personasOf(u).includes(R)) && (!I || (I === "TMP" ? prov(u) : !prov(u))));
  if (k) list = list.filter(u => (nm(u) + (u.email || "") + (u.emp || "") + (u.tmp || "") + (u.fromTmp || "") + u.site).toLowerCase().includes(k));
  const per = 15, pages = Math.max(1, Math.ceil(list.length / per)); if (S.ui.upage > pages) S.ui.upage = pages;
  const page = list.slice((S.ui.upage - 1) * per, S.ui.upage * per), sel = Object.keys(S.ui.usel).filter(x => S.ui.usel[x]);
  const act = S.users.filter(u => u.status === "ACTIVE"), p = pending().length, pa = provActive().length, off = S.users.length - act.length;
  const filtered = R || I || k;
  return hd("Users", "Every account in the academy. Open a person to see their ATTUID or temporary ID, roles and reporting line. Add people by ATTUID; new hires without one get a temporary ID.", btn(ic("up") + "Bulk import", "uimport", "", "gh") + btn(ic("plus") + "New user", "unew"), "User management · Users") +
  `<div class="kgrid">${kcard("users", "Active accounts", act.length, `${act.filter(u => u.role !== "TRAINEE" && u.role !== "PENDING").length} staff · ${act.filter(u => u.role === "TRAINEE").length} trainees`, 'data-act="utab" data-v="ALL"')}
${kcard("shield", "No role yet", noRole().length, "Assign a field or classroom role", 'data-act="go" data-to="#/users" data-u="NOROLE"', noRole().length ? "alert" : "")}
${kcard("lock", "On temporary IDs", pa, "Issued by instructors or you · see Trainee sign-in", 'data-act="go" data-to="#/signin"')}
${kcard("clock", "Deactivated", off, "Records kept · can be reactivated", 'data-act="utab" data-v="OFF"')}</div>
<div class="c" style="padding:14px 14px 12px"><div class="fbar">${seg("utab", T, [["ALL", "Active"], ["NOROLE", `No role yet · ${noRole().length}`], ["STALE", `No sign-in 90+ d · ${staleStaff().length}`], ["OFF", "Deactivated"]])}
<select class="rsel" data-uf="urole" aria-label="Role"><option value="">All roles</option>${ROLES.map(([r, l]) => `<option value="${r}" ${R === r ? "selected" : ""}>${l}</option>`).join("")}</select>
<select class="rsel" data-uf="uidf" aria-label="ID type"><option value="">Any ID</option><option value="EMP" ${I === "EMP" ? "selected" : ""}>Company account (ATTUID)</option><option value="TMP" ${I === "TMP" ? "selected" : ""}>Temporary ID</option></select>
${filtered ? `<span class="lnk" data-act="uclr">Clear filters</span>` : ""}<div class="cinput" style="margin-left:auto">${ic("search")}<input id="uq" placeholder="Name, ATTUID, email or temporary ID" value="${esc(S.ui.uq)}"></div></div>
${sel.length ? `<div class="bulk" style="margin-top:10px">${sel.length} selected<span style="margin-left:auto"></span>${btn("Change role", "bulkrole", "", "xs")}${btn("Deactivate", "bulkoff", "", "xs gh")}${btn("Clear", "uclear", "", "xs gh")}</div>` : T === "STALE" && list.length ? `<div class="notice a" style="margin-top:10px">${ic("clock")}<span>Staff with no sign-in for 90+ days. Deactivate the ones who've left; records are kept.</span><div class="r">${btn("Select all", "uselall", "", "xs gh")}</div></div>` : ""}
<div class="tlist" style="margin-top:10px"><div class="tr2 h"><span></span><span>User</span><span>Role</span><span class="hide-sm">Site</span><span class="hide-sm">Last sign-in</span></div>${page.map(u => userRow(u)).join("") || '<div class="empty">No users match.</div>'}</div>${pager("upg", S.ui.upage, pages, list.length, "user")}</div>`;
}
/* ================= User management · Roles ================= */
function vRoles() {
  const p = pending(), ps = S.ui.psel || {}, pn = p.filter(u => ps[u.id]).length, r = S.ui.rrole, info = ROLE_INFO[r], k = S.ui.rmq.toLowerCase();
  let mem = activeOf(r); if (k) mem = mem.filter(u => (nm(u) + (u.email || "") + (u.tmp || "") + u.site).toLowerCase().includes(k));
  const per = 10, pages = Math.max(1, Math.ceil(mem.length / per)); if (S.ui.rmpage > pages) S.ui.rmpage = pages;
  const queue = choicesCard();
  const left = `<div class="c crsl">${ct("shield", "Roles")}${ROLES.map(([c, l]) => `<div class="crs ${c === r ? "on" : ""}" data-act="rsel2" data-v="${c}"><div class="rm"><b>${l}</b><span>${activeOf(c).length} active${PROTECTED.includes(c) ? " · protected" : ""}</span></div></div>`).join("")}</div>`;
  const right = `<div class="g" style="align-content:start"><div class="c"><div class="crshd"><div style="flex:1;min-width:0"><div class="eyebrow">${PROTECTED.includes(r) ? "Protected role" : "Role"}</div><div class="h2" style="font-size:20px">${roleL(r)}</div><p class="sub">${info[0]}</p></div>${btn(ic("plus") + "Add people", "raddpick", "", "xs")}</div>
<div class="g g2" style="margin-top:14px"><div><div class="lbl">Can</div>${info[1].map(x => `<div class="lrow"><i class="ldot g"></i><span class="lt">${x}</span></div>`).join("")}</div>
<div><div class="lbl">Good to know</div>${info[2].map(x => `<div class="lrow"><i class="ldot t"></i><span class="lt">${x}</span></div>`).join("")}${PROTECTED.includes(r) ? `<div class="lrow"><i class="ldot a"></i><span class="lt">Giving this role needs a reason, which goes to the audit log</span></div>` : ""}</div></div></div>
<div class="c" style="padding:14px">${ct("users", `People with this role · ${activeOf(r).length}`, `<div class="cinput">${ic("search")}<input id="rmq" placeholder="Search people" value="${esc(S.ui.rmq)}"></div>`)}
<div class="tlist"><div class="tr2 h"><span></span><span>User</span><span>Role</span><span class="hide-sm">Site</span><span class="hide-sm">Last sign-in</span></div>${mem.slice((S.ui.rmpage - 1) * per, S.ui.rmpage * per).map(u => userRow(u, false)).join("") || '<div class="empty">Nobody has this role.</div>'}</div>${pager("rmpg", S.ui.rmpage, pages, mem.length, "member")}
<p class="m small" style="margin-top:8px">Open a person to see or change their personas. Trainee is everyone's default.</p></div></div>`;
  return hd("Roles", "What each role can do and who holds it. People pick their role at first sign-in — or you assign one — and you correct mistakes here.", "", "User management · Roles") + queue + `<div class="g reslay">${left}${right}</div>`;
}
function rolePicker() { const r = S.ui.rrole, k = (S.ui.rpq || "").toLowerCase(), sel = S.ui.rpsel || {};
  const pool = S.users.filter(u => u.status === "ACTIVE" && !personasOf(u).includes(r) && u.id !== 1 && (!k || (nm(u) + (u.email || "") + (u.tmp || "")).toLowerCase().includes(k))).sort((a, b) => (b.role === "PENDING") - (a.role === "PENDING")).slice(0, 40), n = Object.values(sel).filter(Boolean).length;
  return mh("shield", `Add people to ${roleL(r)}`, "Grants this persona on top of what they have · you are the approver") + `<div class="mb"><div class="cinput" style="width:100%">${ic("search")}<input id="rpq" placeholder="Search name, email or temp ID" value="${esc(S.ui.rpq || "")}" style="width:100%"></div>
<div class="plist">${pool.map(u => `<div class="row clk" data-act="rpsel" data-id="${u.id}">${chk(sel[u.id])}<div class="rm"><b>${nm(u)}</b><span>${roleL(u.role)} now · ${prov(u) ? u.tmp : esc(u.email)} · ${u.site}</span></div></div>`).join("") || '<div class="empty">No one matches.</div>'}</div>
${PROTECTED.includes(r) ? `<div class="fld"><label>Reason (needed for a protected role)</label><input id="rpreason" value="${esc(S.ui.rpreason || "")}"></div>` : ""}</div>
<div class="mf"><span class="m small" style="margin-right:auto">${n} selected</span><span class="btn gh" data-act="close">Cancel</span>${btn(ic("plus") + "Add", "raddok")}</div>`; }
function impactOfUser(u) { const out = [];
  if (u.role === "TRAINEE" && u.coh && isOn(u)) out.push("To end their training, record an exit on their cohort instead.");
  if (u.role === "INSTRUCTOR" && S.cohorts.some(c => c.lead === u.id && c.stage < 5)) out.push(`They lead ${S.cohorts.filter(c => c.lead === u.id && c.stage < 5).map(c => c.name).join(", ")} — assign a new lead instructor in Cohorts.`);
  if (u.role === "MENTOR") out.push("Their observation forms stay on each trainee's record.");
  if (prov(u)) out.push(`Their temporary ID ${u.tmp} and password stop working. The ID is never given to anyone else.`);
  return out; }
/* temporary ID — read-only for the Admin: created by the instructor at enrollment */
/* New user: look up first — trainees enrolled by an instructor already have a temporary ID */
let IMP = [];
function importModal(step) {
  if (step === 2) { const ok = IMP.filter(r => !r.err).length, tm = IMP.filter(r => !r.err && r.tmp).length;
    return modal(mh("up", "Bulk import · check", `${ok} ready · ${IMP.length - ok} will be skipped`) + `<div class="mb"><div class="steps2"><span class="dn">1 Paste</span><span class="on">2 Check &amp; import</span></div>
<div class="tw2"><table><tr><th>#</th><th>Name</th><th>Site</th><th>Result</th></tr>${IMP.map((r, i) => `<tr class="${r.err ? "bad" : ""}"><td class="m">${i + 2}</td><td><b>${esc(r.first + " " + r.last)}</b><br><span class="m small">${r.uid ? uidMail(r.uid) : r.enr ? "Enrolled by an instructor · " + r.enr : "No company user ID"}</span></td><td>${esc(r.site)}</td><td>${r.err ? pill("r", r.err) : pill(r.dup ? "x" : "g", r.dup ? "Update" : "New")}</td></tr>`).join("")}</table></div>
<p class="m small">Nothing is saved until you import. Everyone starts with the Trainee persona.</p></div>
<div class="mf"><span class="btn gh" data-act="uimport">Back</span>${btn(`Import ${ok}`, "uimpok", "", ok ? "" : "dis")}</div>`, true); }
  modal(mh("up", "Bulk import users", "Paste from Excel or a CSV: first, last, company user ID or email, site") + `<div class="mb"><div class="steps2"><span class="on">1 Paste</span><span>2 Check &amp; import</span></div>
<textarea class="ta" id="ucsv" style="min-height:170px;font-family:ui-monospace,monospace;font-size:12px">first,last,companyId,site
Ana,Gomez,ag4120,Dallas
Ben,Wade,bw4126@att.com,Austin
Chris,Ward,,Dallas
Eli,Moss,eli.moss@gmail.com,Dallas
Dina,Holt,dh4133,Houston</textarea>
<div class="note">Every row needs a <b>company user ID</b> (ab1235) or company email (ab1235@${COMPANY_DOMAIN}). New hires without one aren't imported here — their instructor enrolls them and creates their temporary ID. Everyone starts as Trainee; other personas need your approval.</div></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span>${btn("Check rows", "ucheck")}</div>`, true); }

/* ================= Rules · Audit ================= */
function vRules() {
  const r = S.rules, row = (t, d, input) => `<div class="row"><div class="rm"><b>${t}</b><span>${d}</span></div><div style="width:210px">${input}</div></div>`;
  const num = (k, mn, mx, u) => `<div style="display:flex;gap:6px;align-items:center"><div class="fld" style="width:90px"><input type="number" min="${mn}" max="${mx}" value="${r[k]}" data-rule="${k}"></div><span class="m small">${u}</span></div>`;
  const g = S.grad, swr = (t, d, k) => `<div class="row"><div class="rm"><b>${t}</b><span>${d}</span></div>${sw(g[k], "gradt", `data-k="${k}"`)}</div>`;
  return hd("Progression rules", "Checkpoints, pass marks and graduation rules — set once for every cohort. Changes save on their own, apply from tomorrow and are written to the audit log.", "", "Administrator · Progression rules") +
  `<div class="c">${ct("chart", "Checkpoints & pass marks", lnk("#/forms", "Evaluation forms " + ic("chev")) + btn(ic("plus") + "Add checkpoint", "cpnew", "", "xs"))}${S.cps.map(cp => row(cp.name, `${cp.type}${cp.wk ? ` · Week ${cp.wk}, Day ${cp.d}` : " · end of each self-study module"}${cp.form ? " · scored with “" + esc((S.forms.find(f => f.id === cp.form) || {}).name || "") + "”" : ""}`, `<div style="display:flex;gap:6px;align-items:center"><div class="fld" style="width:90px"><input type="number" min="0" max="100" value="${cp.pass}" data-cpp="${cp.id}"></div><span class="m small">% to pass</span>${(() => { const used = S.users.some(u => u.sc && u.sc[cp.id] != null); return `<span class="ib s ${used ? "dis" : ""}" data-act="cprm" data-cp="${cp.id}" title="${used ? "Has scores — can't be removed" : "Remove checkpoint"}" style="margin-left:auto">${ic("trash")}</span>`; })()}</div>`)).join("")}<p class="m small" style="margin-top:8px">A checkpoint that already has scores can't be removed.</p></div>
<div class="c">${ct("okc", "Graduation rules")}<p class="sub" style="margin:-6px 0 6px">A trainee can graduate when all of these are true. An instructor or admin can still graduate someone with a reason.</p>
${row("Attendance", "Same as “Attendance to graduate” below", `<span class="m small"><b>${S.rules.att}%</b> or more</span>`)}${swr("Every checkpoint passed", "Uses the pass marks above", "cps")}${swr("Field-visit target met", "Target is set on each program template", "fv")}${swr("Code of Conduct confirmed", "Trainees confirm it in their first lessons", "coc")}
${row("Observation forms", "Mentor coaching forms on record", `<div style="display:flex;gap:6px;align-items:center"><div class="fld" style="width:90px"><input type="number" min="0" max="10" value="${g.obs}" data-gobs="1"></div><span class="m small">or more</span></div>`)}</div>` +
  `<div class="c">${ct("plan", "Unlocking")}${row("How lessons open", "For every cohort", `<div class="fld"><select data-rule="gating"><option value="DAY" ${r.gating === "DAY" ? "selected" : ""}>Day by day</option><option value="WEEK" ${r.gating === "WEEK" ? "selected" : ""}>Week by week</option><option value="PREREQ" ${r.gating === "PREREQ" ? "selected" : ""}>After the previous week is complete</option></select></div>`)}
${row("A day closes at", "After this, open lessons count as not complete", `<div class="fld"><input type="time" value="${r.close}" data-rule="close"></div>`)}</div>
<div class="c">${ct("warn", "Flags & thresholds")}${row("Behind alert after", "Days after a day closes", num("behind", 0, 5, "days"))}${row("Attendance to graduate", "Also the low-attendance flag", num("att", 50, 100, "%"))}${row("At-risk checkpoint score", "Below this the trainee is flagged", num("risk", 40, 100, "%"))}${row("Retake opens after", "Working days after a Not yet", num("retake", 0, 10, "days"))}${row("Offline exam grace", "Late answers still count (flagged)", num("grace", 0, 30, "min"))}${row("Help-request reply target", "Working hours before it's overdue", num("help", 1, 48, "hours"))}</div>
`;
}
function vAudit() {
  const k = S.ui.aq.toLowerCase(), rng = { D1: 1440, D7: 10080, D30: 43200, ALL: 1e12 }[S.ui.arange];
  const list = S.audit.filter(a => (Date.now() - a.at) / 60000 <= rng && (!k || (a.who + a.what + a.detail).toLowerCase().includes(k)));
  return hd("Audit log", "Every configuration change by every person. Entries can't be edited or deleted.", btn(ic("dl") + "Export", "audexp", "", "gh"), "Administrator · Audit log") +
  `<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">${seg("arange", S.ui.arange, [["D1", "24 hours"], ["D7", "7 days"], ["D30", "30 days"], ["ALL", "All"]])}<div class="cinput" style="margin-left:auto">${ic("search")}<input id="aq" placeholder="Person, action, detail" value="${esc(S.ui.aq)}"></div></div>
<div class="c">${list.map(a => `<div class="row">${av(a.who, 34)}<div class="rm"><b>${esc(a.what)}</b><span>${esc(a.who)} · ${esc(a.detail)}</span></div><span class="m small">${ago(Math.round((Date.now() - a.at) / 60000))}</span></div>`).join("") || '<div class="empty">Nothing in this range.</div>'}<p class="m small" style="margin-top:8px">Showing ${list.length} of ${S.audit.length} entries</p></div>`;
}

/* ================= Training · cohorts (persona matrix §3–7, Admin as secondary SPOC) ================= */
const COH = id => S.cohorts.find(c => c.id === id);
const inUse = t => S.cohorts.filter(c => c.tpl === t.id && c.stage < 5).length;
const tplOf = c => S.tpls.find(t => t.id === c.tpl) || S.tpls[0];
const liveWeeks = t => t.weeks.length ? t.weeks : (t.draft ? t.draft.weeks : []);
const siteOf = n => SITES.find(s => s[0] === n) || SITES[0];
const wdBetween = (a, b) => { let n = 0; const d = new Date(a); while (d < b) { if (d.getDay() % 6) n++; d.setDate(d.getDate() + 1); } return n; };
const addWd = (a, n) => { const d = new Date(a), st = n < 0 ? -1 : 1; let i = 0; while (i < Math.abs(n)) { d.setDate(d.getDate() + st); if (d.getDay() % 6) i++; } return d; };
function cday(c) { const t = tplOf(c), total = liveWeeks(t).length * 5, s = D(c.start); if (TODAY < s) return { n: 0, total, wk: 0, d: 0, pre: true };
  const n = wdBetween(s, TODAY) + 1; if (n > total) return { n: total, total, wk: total / 5, d: 5, done: true }; return { n, total, wk: Math.ceil(n / 5), d: (n - 1) % 5 + 1 }; }
const dateOfDay = (c, n) => addWd(D(c.start), n - 1);
const members = c => S.users.filter(u => u.coh === c.id && u.role === "TRAINEE");
const inTraining = c => members(c).filter(u => u.ts === "ACTIVE" || u.ts === "EXT");
const cpWk = (cp, c) => { const n = liveWeeks(tplOf(c)).length; return n >= 9 ? cp.wk : Math.max(1, Math.round(cp.wk * n / 9)); };
const cpDue = (cp, c) => { const x = cday(c); if (x.pre) return false; if (x.done) return true; if (cp.id === "kc") return x.n > 1; const w = cpWk(cp, c); return w < x.wk || (w === x.wk && cp.d < x.d); };
const expPct = c => { const x = cday(c); return x.pre ? 0 : Math.round(x.n / x.total * 100); };
const isOn = u => u.ts === "ACTIVE" || u.ts === "EXT";
const behind = u => { const c = COH(u.coh); return !!c && isOn(u) && !cday(c).pre && !cday(c).done && (u.prog < expPct(c) - 8 || u.att < S.rules.att); };
const fvTarget = c => tplOf(c).fv || 0;
const obsOf = u => S.obs.filter(o => o.uid === u.id);
const released = (c, cp) => !!c.rel[cp.id] || (cp.type === "Knowledge check" && c.kcAuto);
const notifyLine = t => `<span class="m small" style="margin-right:auto;display:inline-flex;gap:6px;align-items:center">${ic("mail", 14)}Emails ${t}</span>`;
const emailed = who => toast(`Email sent to ${who}`, "mail");
function eligible(u) { const c = COH(u.coh), g = S.grad, out = [];
  out.push([`Attendance ${S.rules.att}% or more`, u.att >= S.rules.att, u.att + "%"]);
  if (g.cps) { const miss = S.cps.filter(cp => !(u.sc[cp.id] >= cp.pass)); out.push(["Every checkpoint passed", !miss.length, miss.length ? miss.length + " not passed" : "All passed"]); }
  if (g.fv) out.push([`Field-visit target met (${fvTarget(c)})`, u.fv >= fvTarget(c), `${u.fv} of ${fvTarget(c)}`]);
  if (g.obs) out.push([`At least ${g.obs} observation form${g.obs > 1 ? "s" : ""}`, obsOf(u).length >= g.obs, String(obsOf(u).length)]);
  if (g.coc) out.push(["Code of Conduct confirmed", !!u.coc, u.coc ? "Confirmed" : "Not yet"]);
  return out; }
const isEligible = u => eligible(u).every(x => x[1]);

function seedTraining() {
  S.tpls[0].fv = 12; S.tpls[1].fv = 6;
  S.cps = CPS0.map(([id, name, type, wk, d, pass, form]) => ({ id, name, type, wk, d, pass, form }));
  S.grad = { cps: true, fv: true, obs: 2, coc: true };
  S.obs = []; S.att = {}; S.fu = {}; S.profile = null;
  const byName = n => S.users.find(u => nm(u) === n);
  S.cohorts = COH0.map(([id, name, site, tpl, start, lead, stage]) => ({ id, name, site, tpl, start, lead: byName(lead).id, stage, cover: null, closures: [], kcAuto: true, rel: {}, sent: null }));
  S.cohorts[1].cover = { who: byName("James Carter").id, from: "2026-11-09", to: "2026-11-13" };
  S.cohorts[0].closures.push({ date: "2026-11-12", why: "Severe storm warning · field visits called off" });
  const rr = (u, k, a, b) => a + ((u.id * 37 + k * 101) % (b - a + 1));
  const mentors = S.users.filter(u => u.role === "MENTOR" && u.status === "ACTIVE" && u.seen < 90).map(u => u.id);
  S.cohorts.forEach(c => {
    const x = cday(c), exp = expPct(c), t = tplOf(c), ws = liveWeeks(t);
    const fieldDays = ws.flatMap(w => w.days).slice(0, x.pre ? 0 : x.n).filter(d => d.type === "ride" || d.type === "disp").length;
    const allField = ws.flatMap(w => w.days).filter(d => d.type === "ride" || d.type === "disp").length || 1;
    S.users.filter(u => u.role === "TRAINEE" && u.status === "ACTIVE" && u.site === c.site && !u.chose && !u.nocoh).forEach((u, i) => {
      const weak = i % 7 === 3;
      Object.assign(u, { coh: c.id, ts: "ACTIVE", ext: 0, coc: !x.pre, sc: {}, retake: {},
        att: x.pre ? 100 : weak ? rr(u, 1, 78, 86) : rr(u, 1, 91, 100),
        prog: x.pre ? 0 : x.done ? (weak ? 94 : 100) : Math.max(0, Math.min(100, exp + (weak ? -rr(u, 2, 12, 20) : rr(u, 2, -4, 4)))),
        fv: x.done ? (i === 4 ? t.fv - 1 : t.fv) : Math.max(0, Math.round(fieldDays / allField * t.fv) - (weak ? 1 : 0)) });
      S.cps.forEach((cp, k) => { if (!cpDue(cp, c)) return; let v = rr(u, 3 + k, cp.pass + 3, 98); if (weak && k % 2) v = rr(u, 9 + k, cp.pass - 16, cp.pass - 4); if (c.id === "C3" && i === 9 && cp.id === "capp") v = cp.pass - 6; if (c.id === "C3" && weak) v = Math.max(v, cp.pass + 2); u.sc[cp.id] = v; });
      if (c.id === "C3" && i < 6) Object.assign(u, { ts: "GRAD", cert: "FA-" + (24100 + u.id), gradOn: "2026-11-0" + (3 + (i % 3)) });
      if (c.stage >= 2) { const n = c.id === "C3" ? (i === 4 ? 1 : 2) : Math.min(3, Math.floor(u.fv / 2));
        for (let k = 0; k < n; k++) S.obs.push({ id: "O" + u.id + k, uid: u.id, mentor: mentors[(i + k) % mentors.length], date: iso(addWd(TODAY, -(2 + k * 6 + i % 4))), avg: (3 + ((u.id + k) % 3) * .5).toFixed(1), note: OBS_NOTES[(u.id + k) % OBS_NOTES.length],
          fb: c.id === "C3" || (u.id + k) % 7 ? { by: nm(U(c.lead)), text: "Agreed — pair them with a senior tech on the next visit.", date: iso(addWd(TODAY, -1)) } : null }); }
    });
    const due = S.cps.filter(cp => cpDue(cp, c) && cp.id !== "kc"); due.forEach((cp, k) => c.rel[cp.id] = c.id === "C3" || k < due.length - 1);
  });
  Object.assign(S.ui, { coh: "C1", cotab: "today", cowk: 0, coday: 0, attd: iso(TODAY), attDraft: null, rptab: "over", rstate: "ALL", rreg: "ALL", rcoh: "C1", rtype: "Progress", scoh: "C1" });
}

/* ---------- cohort list + detail ---------- */
const TSL = { ACTIVE: ["x", "In training"], EXT: ["a", "Extended"], GRAD: ["g", "Graduated"], EXIT: ["r", "Exited"] };
function vCohorts(a) { if (!a || !COH(a)) return vCohortList();
  if (a && COH(a) && a !== S.ui.coh) { S.ui.coh = a; S.ui.cowk = 0; S.ui.coday = 0; } const c = COH(S.ui.coh) || S.cohorts[0];
  const list0 = S.cohorts.map(x => { const d = cday(x); return `<div class="crs ${x === c ? "on" : ""}" data-act="go" data-to="#/cohorts/${x.id}"><span class="wn">${x.stage + 1}</span><div class="rm"><b>${esc(x.name)}</b><span>${d.pre ? "Starts " + fdy(D(x.start)) : d.done ? "Training days complete" : `Week ${d.wk} · Day ${d.d}`} · ${inTraining(x).length} in training</span></div>${inTraining(x).some(behind) ? `<span class="crn r">${inTraining(x).filter(behind).length}</span>` : ""}</div>`; }).join("");
  const unplaced = S.users.filter(u => u.role === "TRAINEE" && u.status === "ACTIVE" && !u.coh).length;
  const d = cday(c), t = tplOf(c), on = inTraining(c), lead = U(c.lead), trs = trainersOf(c), cvs = activeCov(c);
  const avgAtt = on.length ? Math.round(on.reduce((s, u) => s + u.att, 0) / on.length) : 0;
  const head = `<div class="c"><div class="crshd"><div style="flex:1;min-width:0"><div class="eyebrow">${esc(c.site)} · ${esc(t.name)}${t.version ? " v" + t.version : ""}</div><div class="h2" style="font-size:20px">${esc(c.name)}</div>
<p class="sub">Lead ${esc(nm(lead))}${(c.co || []).length ? ` · co-trainers ${c.co.map(id => esc(nm(U(id)))).join(", ")}` : ""}${cvs.length ? ` · temporary ${cvs.map(v => esc(nm(U(v.who)))).join(", ")}` : ""} · started ${fdy(D(c.start))}</p></div>
${c.stage < 5 ? btn(ic("send") + "Move to " + STAGES[c.stage + 1], "costage", `data-c="${c.id}"`, "xs") : pill("x", "Closed")}</div>
<div class="steps2" style="margin-top:14px;flex-wrap:wrap">${STAGES.map((s, i) => `<span class="${i === c.stage ? "on" : i < c.stage ? "dn" : ""}">${s}</span>`).join("")}</div>
<div class="mini" style="margin-top:12px"><div><span>In training</span><b>${on.length}</b><small>${members(c).filter(u => u.ts === "GRAD").length} graduated · ${members(c).filter(u => u.ts === "EXIT").length} exited</small></div>
<div><span>Where they are</span><b>${d.pre ? "Not started" : d.done ? "Complete" : `W${d.wk} · D${d.d}`}</b><small>${d.pre ? "Starts " + fdy(D(c.start)) : `${d.n} of ${d.total} days`}</small></div>
<div><span>Attendance</span><b class="${avgAtt && avgAtt < S.rules.att ? "neg" : ""}">${d.pre ? "—" : avgAtt + "%"}</b><small>Target ${S.rules.att}%</small></div>
<div><span>Behind</span><b class="${on.filter(behind).length ? "neg" : ""}">${on.filter(behind).length}</b><small>Progress or attendance</small></div></div></div>`;
  const tabs = [["today", "Schedule"], ["trainees", "Trainees"], ["att", "Attendance"], ["prog", "Progress"], ["scores", "Scores & results"], ["field", "Field visits"], ["setup", "Cohort setup"]];
  const body = ({ today: coSchedule, trainees: coTrainees, att: coAttendance, prog: coProgress, scores: coScores, field: coField, setup: coSetup }[S.ui.cotab] || coSchedule)(c);
  return crumbs([["#/cohorts", "All cohorts"], [null, esc(c.name)]]) + head + seg("cotab", S.ui.cotab, tabs) + body;
}

function coSchedule(c) {
  const d = cday(c), ws = liveWeeks(tplOf(c)); if (!ws.length) return `<div class="c"><div class="empty">This template has no weeks yet.</div></div>`;
  const wk = Math.min(ws.length, Math.max(1, S.ui.cowk || d.wk || 1)), w = ws[wk - 1], todayN = d.pre || d.done ? 0 : d.n;
  const selD = S.ui.coday || (wk === d.wk && !d.done ? d.d : 1), day = w.days[selD - 1], n = (wk - 1) * 5 + selD, dt = dateOfDay(c, n);
  const closed = c.closures.find(x => x.date === iso(dt));
  const tiles = w.days.map(x => { const nn = (wk - 1) * 5 + x.n, dd = dateOfDay(c, nn), cl = c.closures.find(y => y.date === iso(dd));
    return `<div class="dtile ${x.n === selD ? "on" : ""}" data-act="coday" data-v="${x.n}"><div class="lbl" style="margin:0">${DOW[dd.getDay()]} ${MON[dd.getMonth()]} ${dd.getDate()}${nn === todayN ? " · today" : ""}</div><b>${esc(x.title)}</b><span>${cl ? '<span class="neg">Closed</span>' : DT[x.type][0]}<i class="tyd k-${x.type}"></i></span></div>`; }).join("");
  const xtra = c.extra.filter(x => x.wk === wk && x.d === selD).map(x => MOD(x.mod)).filter(Boolean), mods = day.mods.map(MOD).filter(Boolean).concat(xtra);
  return `${d.pre ? `<div class="notice t">${ic("cal")}<span>Starts <b>${fd(D(c.start))}</b>. This is the plan trainees will follow.</span></div>` : d.done ? `<div class="notice t">${ic("okc")}<span>All ${d.total} training days are complete. Graduate trainees or record exits on the <b>Trainees</b> tab.</span><div class="r">${btn("Open trainees", "cotab", 'data-v="trainees"', "xs")}</div></div>` : ""}
<div class="c"><div class="phd"><div style="flex:1"><div class="eyebrow">Week ${wk} of ${ws.length}</div><div class="h2">${esc(w.title)}</div><p class="sub">${esc(w.theme || "")}</p></div>
<span class="ib s ${wk === 1 ? "dis" : ""}" data-act="cowk" data-v="${wk - 1}" title="Previous week">${ic("chevl")}</span><span class="ib s ${wk === ws.length ? "dis" : ""}" data-act="cowk" data-v="${wk + 1}" title="Next week">${ic("chev")}</span>${btn(ic("plus") + "Add training", "coxtra", `data-c="${c.id}"`, "xs gh")}${btn(ic("plus") + "Add a closure", "coclose", `data-c="${c.id}"`, "xs gh")}</div>
<div class="dtiles">${tiles}</div>
<div class="dayhead"><div style="flex:1"><div class="lbl" style="margin:0">${n === todayN ? "Today's plan" : "Daily plan"} · ${fd(dt)}</div><div class="h2" style="font-size:16px">${esc(day.title)}</div></div>${pill(n === todayN ? "g" : "t", DT[day.type][0])}</div>
${closed ? `<div class="notice r" style="margin-top:10px">${ic("warn")}<span><b>Closed</b> · ${esc(closed.why)}</span></div>` : ""}
${mods.length ? mods.map(m => `<div class="mdl"><div class="mdh"><b>${esc(m.name)}${xtra.includes(m) ? " " + pill("x", "Added to this cohort") : ""}</b><span>${esc(CRS(m.courseId).name)} · ${hm(modMin(m))}</span></div>${m.lessons.map(id => L(id) ? `<div class="lrow">${lessonRow(L(id))}</div>` : "").join("")}</div>`).join("")
  : `<div class="empty">${day.type === "train" ? (day.tbc ? "To be confirmed in the template." : "No modules on this day.") : day.type === "chk" ? "Checkpoint day — scored on the Scores & results tab." : "Out in the field with a mentor."}</div>`}</div>`;
}

function attDraft(c) {
  const key = c.id + "|" + S.ui.attd; if (!S.ui.attDraft || S.ui.attDraft._k !== key) { const sv = S.att[key] || {}; S.ui.attDraft = { _k: key }; inTraining(c).forEach(u => S.ui.attDraft[u.id] = (sv[u.id] || ["P", ""]).slice()); } return S.ui.attDraft;
}
function coAttendance(c) {
  const d = cday(c); if (d.pre) return `<div class="c"><div class="empty">Attendance opens on day one (${fd(D(c.start))}).</div></div>`;
  const dr = attDraft(c), key = c.id + "|" + S.ui.attd, saved = !!S.att[key], cl = c.closures.find(x => x.date === S.ui.attd), dt = D(S.ui.attd), we = !(dt.getDay() % 6);
  const opts = [["P", "Present"], ["L", "Late"], ["A", "Absent"]];
  return `<div class="c">${ct("clip", "Attendance", `<input class="inl" type="date" value="${S.ui.attd}" data-attdate="1" aria-label="Date">${saved ? pill("g", "Saved") : pill("a", "Not taken")}`)}
${cl || we ? `<div class="notice t">${ic("cal")}<span>${cl ? "Closed · " + esc(cl.why) : "Weekend"} — no attendance needed.</span></div>` :
  `${inTraining(c).map(u => `<div class="row">${av(nm(u))}<div class="rm"><b>${nm(u)}</b><span>So far ${u.att}%</span></div><div class="seg">${opts.map(([k, l]) => `<span class="${dr[u.id][0] === k ? "on" : ""}" data-act="attset" data-id="${u.id}" data-v="${k}">${l}</span>`).join("")}</div>
<input class="inl" style="width:220px" data-attn="${u.id}" value="${esc(dr[u.id][1])}" placeholder="${dr[u.id][0] === "P" ? "Note (optional)" : "Note needed for late or absent"}"></div>`).join("") || '<div class="empty">No one in training.</div>'}
<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px">${btn("Mark everyone present", "attall", "", "gh")}${btn(ic("check") + "Save attendance", "attsave", `data-c="${c.id}"`)}</div>`}</div>`;
}

function coProgress(c) {
  const exp = expPct(c), xs = inTraining(c).slice().sort((a, b) => behind(b) - behind(a) || a.prog - b.prog);
  return `<div class="c">${ct("chart", "Progress", `<span>Expected today: <b>${exp}%</b></span>`)}<p class="sub" style="margin:-6px 0 6px">Behind = more than 8 points under the expected progress, or attendance under ${S.rules.att}%. Log what you agreed when you follow up.</p>
${xs.map(u => { const b = behind(u), f = (S.fu[u.id] || [])[0];
  return `<div class="row">${av(nm(u))}<div class="rm"><b>${nm(u)}</b><span>${f ? `Last follow-up ${fdy(D(f.d))} · ${esc(f.note)}` : "No follow-up logged"}</span></div>
<div style="width:200px">${bar(u.prog, u.prog < exp - 8 ? "r" : "")}<span class="m small">${u.prog}% done · attendance <b class="${u.att < S.rules.att ? "neg" : ""}">${u.att}%</b></span></div>${b ? pill("r", "Behind") : pill("g", "On track")}${btn("Log follow-up", "cofu", `data-id="${u.id}"`, "xs" + (b ? "" : " gh"))}</div>`; }).join("") || '<div class="empty">No one in training.</div>'}</div>`;
}

function coScores(c) {
  const xs = members(c).filter(u => u.ts !== "EXIT"), cell = (u, cp) => { const v = u.sc[cp.id];
    if (v == null) return cpDue(cp, c) ? `<span class="lnk" data-act="coscore" data-id="${u.id}" data-cp="${cp.id}">Add</span>` : '<span class="m">—</span>';
    const ok = v >= cp.pass; return `<span class="lnk ${ok ? "pos" : "neg"}" data-act="coscore" data-id="${u.id}" data-cp="${cp.id}">${v}%</span>${ok ? "" : (u.retake && u.retake[cp.id] ? '<br><span class="m small">Retake allowed</span>' : `<br><span class="lnk" style="font-size:11.5px" data-act="coretake" data-id="${u.id}" data-cp="${cp.id}">Allow retake</span>`)}`; };
  return `<div class="c">${ct("chart", "Scores & results", btn(ic("up") + "Upload exam scores", "coup", `data-c="${c.id}"`, "xs gh"))}
<div class="row" style="border-top:none;padding-top:0">${sw(c.kcAuto, "kcauto", `data-c="${c.id}"`)}<div class="rm"><b>Release knowledge-check results automatically</b><span>${c.kcAuto ? "Trainees see knowledge-check scores as soon as they finish." : "You release knowledge-check results yourself, below."}</span></div></div>
<p class="m small" style="margin:4px 0 10px">Click a score to enter or change it — practicals are scored here, exams can be uploaded in bulk. Trainees only see a result once it's released.</p>
<div class="tw2" style="max-height:none"><table><tr><th>Trainee</th>${S.cps.map(cp => `<th>${esc(cp.name)}<br><span style="text-transform:none;letter-spacing:0;font-weight:700">${cp.type} · pass ${cp.pass}%</span></th>`).join("")}</tr>
${xs.map(u => `<tr><td><b style="white-space:nowrap">${nm(u)}</b></td>${S.cps.map(cp => `<td>${cell(u, cp)}</td>`).join("")}</tr>`).join("")}
<tr><td><b>Results</b></td>${S.cps.map(cp => { const any = xs.some(u => u.sc[cp.id] != null); return `<td>${!any ? '<span class="m small">Not scored</span>' : released(c, cp) ? pill("g", c.rel[cp.id] ? "Released" : "Auto-released") : btn("Release", "corel", `data-c="${c.id}" data-cp="${cp.id}"`, "xs")}</td>`; }).join("")}</tr></table></div></div>`;
}

/* ================= Reports (persona matrix §8) ================= */
const avgOf = a => a.length ? Math.round(a.reduce((s, v) => s + v, 0) / a.length) : 0;
function rpRows() { return S.cohorts.filter(c => (S.ui.rstate === "ALL" || siteOf(c.site)[3] === S.ui.rstate) && (S.ui.rreg === "ALL" || siteOf(c.site)[2] === S.ui.rreg)); }
/* ================= My profile + first sign-in (persona matrix §2) ================= */
function profileModal() { const me = U(1);
  modal(mh("users", "My profile", "How instructors, mentors and trainees see you") + `<div class="mb"><div class="g g2"><div class="fld"><label>First name</label><input id="pf" value="${esc(me.first)}"></div><div class="fld"><label>Last name</label><input id="pl" value="${esc(me.last)}"></div></div>
<div class="g g2"><div class="fld"><label>Work email</label><input value="${esc(me.email)}" disabled></div><div class="fld"><label>Phone</label><input id="pph" value="${esc(me.phone || "(214) 555-0142")}"></div></div>
<div class="g g2"><div class="fld"><label>Site</label><select id="ps">${SITES.map(s => `<option ${s[0] === me.site ? "selected" : ""}>${s[0]}</option>`).join("")}</select></div><div class="fld"><label>Role</label><input value="Administrator" disabled></div></div>
<div class="note">Email and employee ID come from your AT&T account. Another administrator can change your role.</div></div>
<div class="mf"><span class="btn gh dng" data-act="go" data-to="#/login" style="margin-right:auto">Sign out</span><span class="btn gh" data-act="close">Cancel</span>${btn("Save profile", "profok")}</div>`); }

/* ================= v6 · aligned with the Instructor prototype (v19) =================
   All cohorts (same layout as the Instructor's) · Trainee sign-in (same as the Instructor's, every location)
   Temporary IDs are created by instructors at enrollment — the Admin only sees them, helps with sign-in and links company accounts.
   Persona access: Trainee by default; any other persona is requested at sign-in and needs Admin approval. */
const crumbs = p => `<div class="bc">${p.map(([h, t], i) => (i ? '<span class="m">›</span>' : "") + (h ? `<span class="lnk" data-act="go" data-to="${h}">${t}</span>` : `<b>${t}</b>`)).join("")}</div>`;
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const sbox = (l, v, s, cls = "") => `<div><span>${l}</span><b class="${cls}">${v}</b><small>${s}</small></div>`;
const PL = p => roleL(p);
const gradDate = c => dateOfDay(c, cday(c).total || liveWeeks(tplOf(c)).length * 5);
const cState = c => c.stage >= 5 ? "closed" : cday(c).pre ? "upcoming" : "active";
const cAvgAtt = c => { const on = inTraining(c); return on.length && !cday(c).pre ? avgOf(on.map(u => u.att)) : null; };
const cHealth = c => { if (cState(c) !== "active") return []; const on = inTraining(c), why = [], bh = on.filter(behind).length, at = cAvgAtt(c);
  if (bh >= 2) why.push(`${bh} trainees behind`); if (at != null && at < S.rules.att) why.push(`attendance ${at}%`);
  const ur = S.cps.filter(cp => !released(c, cp) && members(c).some(u => u.sc[cp.id] != null)).length; if (ur) why.push(`${plural(ur, "result")} to release`);
  const ob = S.obs.filter(o => !o.fb && members(c).some(u => u.id === o.uid)).length; if (ob >= 3) why.push(`${ob} forms need feedback`); return why; };
const gradSoon = c => { const d = cday(c); return cState(c) === "active" && (d.done || d.wk >= liveWeeks(tplOf(c)).length - 1); };
function statusMix(c) { const m = members(c), N = m.length || 1, on = inTraining(c);
  const parts = [["g", on.filter(u => !behind(u)).length, "on track"], ["r", on.filter(behind).length, "behind"], ["x", m.filter(u => u.ts === "GRAD").length, "graduated"], ["a", m.filter(u => u.ts === "EXIT").length, "exited"]];
  return { bar: `<div class="stk">${parts.map(([k, n]) => n ? `<i class="${k}" style="width:${n / N * 100}%"></i>` : "").join("")}</div>`, txt: parts.filter(p => p[1]).map(([, n, l]) => `${n} ${l}`).join(" · ") || "No trainees yet" }; }

/* ---------- All cohorts (list) ---------- */
function vCohortList() {
  const all = S.cohorts, act = all.filter(c => cState(c) === "active"), up = all.filter(c => cState(c) === "upcoming"), done = all.filter(c => cState(c) === "closed");
  const F = S.ui.cfl || "all", soon = act.filter(gradSoon), attn = act.filter(c => cHealth(c).length), k = (S.ui.coq || "").toLowerCase(), L0 = S.ui.cloc || "all";
  const match = c => (!k || `${c.name} ${c.site} ${nm(U(c.lead))}`.toLowerCase().includes(k)) && (L0 === "all" || c.site === L0);
  const kc = (f, i, l, v, sub, cls = "") => kcard(i, l, v, sub, `data-act="cfl" data-v="${f}" title="${F === f ? "Click to clear the filter" : "Click to filter"}"`, (F === f ? "on " : "") + cls);
  const kp = `<div class="kgrid">${kc("active", "layers", "Active cohorts", act.length, `${act.reduce((a, c) => a + inTraining(c).length, 0)} trainees in training`)}${kc("soon", "cap", "Graduating soon", soon.length, soon.length ? soon.map(c => `${c.site} · ${fdy(gradDate(c)).replace(/, \d+$/, "")}`).slice(0, 2).join(" · ") : "No cohort in its last weeks")}${kc("attn", "warn", "Needs attention", attn.length, attn.length ? attn.map(c => c.site).slice(0, 3).join(" · ") : "Every cohort on course", attn.length ? "alert" : "")}${kc("upcoming", "cal", "Upcoming", up.length, up.length ? up.map(c => `${c.site} · ${fdy(D(c.start)).replace(/, \d+$/, "")}`).slice(0, 2).join(" · ") : "Nothing set up yet")}</div>`;
  const FL = { active: "Active cohorts", soon: "Graduating soon", attn: "Needs attention", upcoming: "Upcoming", closed: "Closed" };
  const tools = `<div class="ctool"><div class="cinput">${ic("search")}<input id="coq" placeholder="Cohort, location or instructor" value="${esc(S.ui.coq || "")}"></div><select class="rsel" id="cloc"><option value="all">All locations</option>${SITES.map(s => `<option ${L0 === s[0] ? "selected" : ""}>${s[0]}</option>`).join("")}</select>${F !== "all" ? `<span class="fchip">${ic("pulse", 12)}${FL[F]}<span data-act="cfl" data-v="${F}" title="Clear">${ic("x", 12)}</span></span>` : ""}<span style="margin-left:auto"></span><span class="m small">Sort</span><select class="rsel" id="csort">${[["grad", "Graduation date"], ["attn", "Needs attention first"], ["start", "Newest first"], ["name", "Cohort name"]].map(([v, l]) => `<option value="${v}" ${(S.ui.csort || "grad") === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>`;
  const so = { grad: (a, b) => gradDate(a) - gradDate(b), attn: (a, b) => cHealth(b).length - cHealth(a).length || gradDate(a) - gradDate(b), start: (a, b) => D(b.start) - D(a.start), name: (a, b) => a.name.localeCompare(b.name) }[S.ui.csort || "grad"];
  let body = "";
  if (["all", "active", "soon", "attn"].includes(F)) { const Lc = (F === "soon" ? soon : F === "attn" ? attn : act).filter(match).sort(so);
    body += `<div class="c">${ct("cal", "Timeline · active cohorts", `<span class="m small">${plural(Lc.length, "cohort")}${Lc.length !== act.length ? ` of ${act.length}` : ""}</span>`)}${cTimeline(Lc)}</div>
<div class="lbl">${F === "all" ? "Active" : FL[F]} · ${Lc.length}</div>${Lc.length ? `<div class="g g3 cgrid">${Lc.map(cCard).join("")}</div>` : '<div class="c"><div class="empty">No active cohorts match.</div></div>'}`; }
  if (["all", "upcoming"].includes(F)) { const U0 = up.filter(match).sort((a, b) => D(a.start) - D(b.start));
    body += `<div class="c" style="padding:14px 16px">${ct("cal", "Upcoming", `<span class="m small">${U0.length} · editable until Day 1</span>`)}<div class="rows">${U0.map(c => { const nc = members(c).filter(u => prov(u) && ["nocontact", "slip"].includes(u.acct.status)).length;
      return `<div class="row clk" data-act="go" data-to="#/cohorts/${c.id}"><span class="ico">${ic("cal")}</span><div class="rm"><b>${esc(c.name)}</b><span>Starts ${fd(D(c.start))} · ${plural(members(c).length, "trainee")} · lead ${esc(nm(U(c.lead)))}</span></div>${!members(c).length ? pill("a", "Needs trainees") : nc ? pill("a", `${nc} slip${nc > 1 ? "s" : ""} to print`) : pill("g", "Ready")}${btn("Open", "go", `data-to="#/cohorts/${c.id}"`, "xs gh")}</div>`; }).join("") || '<div class="empty">No upcoming cohorts.</div>'}</div></div>`; }
  if (F === "all" && done.length) body += `<div class="c" style="padding:14px 16px">${ct("archive", "Closed", `<span class="m small">${done.length}</span>`)}<div class="rows">${done.filter(match).map(c => `<div class="row clk" data-act="go" data-to="#/cohorts/${c.id}"><span class="ico">${ic("cap")}</span><div class="rm"><b>${esc(c.name)}</b><span>${c.site} · graduated ${fdy(gradDate(c))} · ${members(c).filter(u => u.ts === "GRAD").length} of ${members(c).length} graduated</span></div>${statusMix(c).bar}</div>`).join("")}</div></div>`;
  return hd("All cohorts", "Every cohort at every location — from set-up to close. Click a number to filter.", btn(ic("lock") + "Trainee sign-in", "go", 'data-to="#/signin"', "gh") + btn(ic("plus") + "New cohort", "conew"), "Training · All cohorts") + kp + tools + body;
}
function cCard(c) {
  const d = cday(c), h = cHealth(c), mix = statusMix(c), on = inTraining(c), at = cAvgAtt(c), ws = liveWeeks(tplOf(c)), w = ws[Math.max(0, (d.wk || 1) - 1)];
  const hp = d.done ? pill("g", "Training complete") : h.length ? pill("a", "Needs attention") : pill("t", "On course");
  const cov = activeCov(c).map(v => `<div class="covtag">${ic("users")}${esc(nm(U(v.who)))} assigned temporarily · ${fdy(D(v.from)).replace(/, \d+$/, "")}–${fdy(D(v.to)).replace(/, \d+$/, "")}</div>`).join("");
  const ladder = `<div class="wkl">${ws.map((x, i) => `<i class="${i + 1 < d.wk || d.done ? "d" : i + 1 === d.wk ? "cur" : ""}" title="Week ${i + 1} · ${esc(x.title)}"></i>`).join("")}</div>`;
  const proj = on.filter(u => !behind(u)).length;
  return `<div class="c ccard2 ${h.length ? "attn" : ""}" data-act="go" data-to="#/cohorts/${c.id}">
<div class="cc-h"><div style="min-width:0"><b class="h2" style="font-size:16px">${esc(c.name)}</b><div class="m small">${c.site} · lead ${esc(nm(U(c.lead)))}${(c.co || []).length ? ` +${c.co.length}` : ""}</div></div><span style="margin-left:auto">${hp}</span></div>${cov}
<div class="cc-w"><div class="cc-wl"><b>${d.done ? "All days done" : `Week ${d.wk} · Day ${d.d}`}</b><span>${esc(w ? w.title : "")}</span></div><div class="cc-wr"><b>${fdy(gradDate(c)).replace(/, \d+$/, "")}</b><span>graduation · ${STAGES[c.stage]}</span></div></div>${ladder}
<div class="mini" style="margin-top:12px">${sbox("Trainees", on.length, "in training")}${sbox("Complete", (on.length ? avgOf(on.map(u => u.prog)) : 0) + "%", "expected " + expPct(c) + "%")}${sbox("Attendance", at == null ? "—" : at + "%", "till date", at != null && at < S.rules.att ? "neg" : "")}${sbox("On track", `${proj}/${on.length}`, "not behind", on.length && proj / on.length < .8 ? "neg" : "")}</div>
<div class="cc-mix">${mix.bar}<small>${mix.txt}</small></div>${h.length ? `<div class="chips" style="margin-top:8px">${h.map(x => pill("a", x)).join("")}</div>` : ""}
<div class="cc-a">${btn("Open", "go", `data-to="#/cohorts/${c.id}"`, "xs gh")}${btn(ic("clip") + "Attendance", "goco", `data-c="${c.id}" data-tab="att"`, "xs gh")}${c.stage >= 3 || d.done ? btn(ic("cap") + "Graduation", "goco", `data-c="${c.id}" data-tab="trainees"`, "xs") : ""}</div></div>`;
}
function cTimeline(cs) {
  if (!cs.length) return '<div class="empty">No active cohorts match.</div>';
  const s0 = c => +D(c.start), s1 = c => +gradDate(c), t0 = Math.min(...cs.map(s0)), t1 = Math.max(...cs.map(s1)), span = (t1 - t0) || 1, P = x => (+x - t0) / span * 100;
  const months = []; for (let d = new Date(new Date(t0).getFullYear(), new Date(t0).getMonth() + 1, 1); +d <= t1; d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) months.push(d);
  const tp = Math.max(0, Math.min(100, P(TODAY))), grid = months.map(m => `<i class="mline" style="left:${P(m)}%"></i>`).join("") + `<i class="now" style="left:${tp}%"></i>`;
  const ax = `<div class="tlr ax"><span></span><div class="tick">${months.map(m => `<span style="left:${P(m)}%">${MON[m.getMonth()]}</span>`).join("")}<span class="nowl" style="left:${tp}%">Today</span></div><span class="tlh">Trainees</span></div>`;
  const rows = cs.map(c => { const h = cHealth(c), d = cday(c), l = P(s0(c)), w = P(s1(c)) - l, mix = statusMix(c), cls = d.done || gradSoon(c) ? "g" : h.length ? "a" : "";
    return `<div class="tlr" data-act="go" data-to="#/cohorts/${c.id}" title="${esc(c.name)} · ${fdy(D(c.start))} – ${fdy(gradDate(c))}${h.length ? " · " + h.join(", ") : ""}"><div class="tll"><b>${esc(c.name)}${h.length ? ' <i class="hdot"></i>' : ""}</b><small>${c.site} · ${esc(nm(U(c.lead)))}</small></div>
<div class="trk">${grid}<div class="span ${cls}" style="left:${l}%;width:${w}%"><i style="width:${Math.round(d.n / (d.total || 1) * 100)}%"></i><em>${d.done ? "Complete" : "W" + d.wk}</em></div></div><div class="tlx">${mix.bar}<small>${inTraining(c).length} · ${mix.txt.split(" · ").slice(0, 2).join(" · ")}</small></div></div>`; }).join("");
  return `<div class="tl">${ax}${rows}</div><div class="lg" style="margin-top:10px"><span><i style="background:var(--deep)"></i>Done so far</span><span><i style="background:#d98a00"></i>Needs attention</span><span><i style="background:#2ca01c"></i>Graduating</span><span><i style="background:#e5e7eb"></i>Still to come</span><span><i style="background:#b53232;width:3px"></i>Today</span><span class="m">Each bar runs from Day 1 to graduation. Click a row to open the cohort.</span></div>`;
}

/* ---------- Trainee sign-in (same as the Instructor's, across every location) ---------- */
const AST = { nocontact: ["a", "Slip not printed"], sent: ["x", "Details sent"], slip: ["x", "Slip printed"], in: ["t", "Using temporary ID"], locked: ["r", "Locked out"], linked: ["g", "Linked"] };
const OTPC = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
const genOtp = () => { let s = ""; for (let i = 0; i < 8; i++) s += OTPC[Math.floor(Math.random() * OTPC.length)]; return s.slice(0, 3) + "-" + s.slice(3); };
const siStatus = u => u.tmp ? u.acct.status : "linked";
const siRows = () => S.users.filter(u => u.tmp || u.fromTmp).map(u => ({ u, key: u.tmp || u.fromTmp, st: siStatus(u), coh: u.coh ? COH(u.coh) : null, contact: u.acct && u.acct.status !== "nocontact" }));
const needsAct = r => ["nocontact", "locked"].includes(r.st);
function vSignin() {
  const all = siRows(), F = S.ui.acf || "all", k = (S.ui.acq || "").toLowerCase(), C = S.ui.acc || "all";
  const grp = { act: needsAct, wait: r => ["sent", "slip"].includes(r.st), in: r => r.st === "in", linked: r => r.st === "linked" };
  const L = all.filter(r => (F === "all" || grp[F](r)) && (C === "all" || (r.coh && r.coh.id === C)) && (!k || `${nm(r.u)} ${r.key}`.toLowerCase().includes(k)));
  const kc = (f, i, l, sub, cls = "") => kcard(i, l, all.filter(grp[f]).length, sub, `data-act="acf" data-v="${f}"`, (F === f ? "on " : "") + cls);
  const next = r => { const s = r.st, id = r.u.id;
    return s === "nocontact" || s === "slip" ? btn(ic("file") + "Print slip", "slip1", `data-id="${id}"`, "xs gh")
      : s === "sent" ? btn(ic("send") + "Resend", "resend", `data-id="${id}"`, "xs gh")
      : s === "locked" ? btn(ic("refresh") + "Reset password", "areset", `data-id="${id}"`, "xs gh")
      : s === "in" ? btn("Link company account", "alink", `data-id="${id}"`, "xs gh") + `<span class="ib s" data-act="areset" data-id="${id}" title="Reset password">${ic("refresh")}</span>` : ""; };
  return hd("Trainee sign-in", `New hires use a temporary ID until their company account (user ID @${COMPANY_DOMAIN}) is linked. Temporary IDs are issued by the instructor at enrollment, or by you.`, btn(ic("badge") + "Link accounts in bulk", "apaste", "", "gh") + btn(ic("plus") + "New hire with a temporary ID", "umode", 'data-v="TMP"'), "Training · Trainee sign-in") +
`<details class="c howto"><summary>${ic("bulb", 15)}How it works</summary><ol><li><b>Instructor or Admin enrolls them</b> — name + personal email or mobile. A temporary ID is issued at this point.</li><li><b>Portal sends</b> the temporary ID and a one-time password (or the instructor prints a slip).</li><li><b>First sign-in</b> — they set their own password. Anyone with no role yet picks one from a dropdown; you correct it if it's wrong.</li><li><b>Company account arrives</b> — they link it at their first company sign-in, or the instructor or you link it here.</li></ol></details>
<div class="kgrid k4">${kc("act", "warn", "Needs you", "Locked out, or slip not printed", all.filter(grp.act).length ? "alert" : "")}${kc("wait", "send", "Not signed in yet", "Details sent or slip printed")}${kc("in", "clock", "Using temporary ID", "Waiting for a company account")}${kc("linked", "check", "Linked", "Now use company sign-in")}</div>
<div class="c" style="padding:14px 16px"><div class="ctool" style="margin-bottom:6px"><div class="cinput">${ic("search")}<input id="acq" placeholder="Name or temporary ID" value="${esc(S.ui.acq || "")}"></div><select class="rsel" id="acc"><option value="all">All cohorts</option>${S.cohorts.map(c => `<option value="${c.id}" ${C === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select>${F !== "all" ? `<span class="fchip">${{ act: "Needs you", wait: "Not signed in yet", in: "Using temporary ID", linked: "Linked" }[F]}<span data-act="acf" data-v="${F}">${ic("x", 12)}</span></span>` : ""}<span style="margin-left:auto" class="m small">${L.length === 1 ? "1 person" : L.length + " people"}</span></div>
<div class="tlist">${L.map(r => `<div class="arow">${av(nm(r.u), 30)}<div class="rm"><b>${nm(r.u)}</b><span><span class="tid">${r.key}</span>${r.st === "linked" ? " → " + esc(r.u.email) : ""} · ${r.coh ? esc(r.coh.name) + (cState(r.coh) === "upcoming" ? " · upcoming" : "") : "Not in a cohort"} · created by ${esc(r.u.tmpBy || "instructor")}${r.u.tmpOn ? " on " + r.u.tmpOn : ""}</span></div><div class="ast">${pill(AST[r.st][0], AST[r.st][1])}</div><div class="acts">${next(r)}</div></div>`).join("") || '<div class="empty">Nobody here.</div>'}</div>
${F === "act" && L.some(r => ["nocontact", "slip"].includes(r.st)) ? `<div style="display:flex;justify-content:flex-end;margin-top:10px">${btn(ic("file") + "Print all slips", "slipall", "", "xs")}</div>` : ""}</div>`;
}
function slipModal2(ids) {
  const us = ids.map(U); us.forEach(u => { u.acct.otp = genOtp(); if (u.acct.status === "nocontact") u.acct.status = "slip"; });
  const html = us.map(u => `<div class="islip"><b>Fiber Academy · sign-in</b><div>${esc(nm(u))} · ${u.coh ? esc(COH(u.coh).name) : ""}</div><div class="sl2"><span>Temporary ID</span><code>${u.tmp}</code></div><div class="sl2"><span>One-time password</span><code>${u.acct.otp}</code></div><ol><li>Open the Fiber Academy portal and enter the temporary ID.</li><li>Enter the one-time password above.</li><li>Set your own password, then choose <b>Trainee</b>.</li></ol></div>`).join("");
  S.ui._slip = html; audit("Printed sign-in slips", us.map(nm).join(", "));
  modal(mh("file", `Sign-in slip${us.length > 1 ? "s · " + us.length : ""}`, "A new one-time password is created now — any earlier one stops working. The temporary ID stays the same.") + `<div class="mb"><div class="islips">${html}</div></div><div class="mf"><span class="btn gh" data-act="close">Close</span>${btn(ic("dl") + "Download to print", "slipdl2")}</div>`, true);
  render();
}
function linkModal(u) {
  modal(mh("badge", `Link ${esc(nm(u))}'s company account`, `${u.tmp}${u.coh ? " · " + esc(COH(u.coh).name) : ""}`) + `<div class="mb">
<div class="fld"><label>Company user ID or email</label><div class="uidf"><input class="inp" id="lkuid" placeholder="ab1235" autocomplete="off" data-id="${u.id}"><span>@${COMPANY_DOMAIN}</span></div><small class="hint" id="lkprev">Their sign-in will be <b>…@${COMPANY_DOMAIN}</b></small><small class="err" id="lkerr"></small></div>
<div class="covsum">${ic("check")}<span>All their lessons, attendance and results move to this account. ${u.tmp} stops working and stays in their ID history. From then on they use company sign-in. Their personas don't change.</span></div></div>
<div class="mf"><span class="btn gh" data-act="close">Cancel</span><span class="btn" data-act="alinkok" data-id="${u.id}">${ic("check")}Link</span></div>`);
  setTimeout(() => { const i = document.getElementById("lkuid"); if (i) i.focus(); }, 0);
}
function linkTmp(u, x, by) { audit("Linked a company account", `${nm(u)} · ${u.tmp} → ${uidMail(x)} · progress kept`); Object.assign(u, { fromTmp: u.tmp, tmp: "", emp: x, email: uidMail(x), linkedBy: by || ME.name, linkedAgo: 0 }); u.acct = Object.assign(u.acct || {}, { status: "linked", link: x }); }
function bulkParse(txt) {
  const mine = new Map(S.users.filter(u => u.tmp || u.fromTmp).map(u => [u.tmp || u.fromTmp, u])), seenT = new Set(), seenU = new Set();
  return txt.split(/\n+/).map(l => l.trim()).filter(l => l && !/^temporary id/i.test(l)).map(l => {
    const parts = l.split(/[,\t;]+|\s+/).map(x => x.replace(/^"|"$/g, "").trim()).filter(Boolean), key = (parts.find(p => /^tmp-/i.test(p)) || "").toUpperCase(), raw = parts.filter(p => !/^tmp-/i.test(p)).pop() || "";
    const n = normUid(raw), u = mine.get(key), o = { line: l, key, uid: n.uid, name: u ? nm(u) : "", id: u ? u.id : null };
    o.st = !key ? "fmt" : n.err ? "fmt" : !u ? "notmine" : !u.tmp ? "done" : seenT.has(key) || seenU.has(n.uid) ? "dup" : uidTaken(n.uid, u) ? "taken" : "ok";
    o.why = { fmt: !key ? "No temporary ID on this line" : n.err, notmine: "Not a temporary ID in the portal", done: "Already linked", dup: "Appears twice in the list", taken: `${uidMail(n.uid)} is already in use`, ok: "Ready" }[o.st];
    if (o.st === "ok") { seenT.add(key); seenU.add(n.uid); } return o; });
}
function bulkModal(txt) { const B = S.ui._bulk, ok = B ? B.filter(x => x.st === "ok").length : 0;
  modal(mh("badge", "Link company accounts in bulk", "For trainees still using a temporary ID") + `<div class="mb">
<div class="steps3"><div><b>1</b><span>${btn(ic("dl") + "Download the list", "apdl", "", "xs gh")} of everyone still on a temporary ID — or ask HR for one.</span></div><div><b>2</b><span>Fill in each person's <b>company user ID</b> (like <code>ab1235</code>) or email (<code>ab1235@${COMPANY_DOMAIN}</code>).</span></div><div><b>3</b><span>Paste it below — one person per line, temporary ID first. Commas, tabs or spaces all work.</span></div></div>
<textarea class="ta mono" id="aptxt" placeholder="TMP-DAL-00427, tj4826&#10;TMP-HOU-00433  mh5517@${COMPANY_DOMAIN}">${esc(txt || "")}</textarea>
${B ? `<div class="bres">${B.map(x => `<div class="brow ${x.st}"><span class="bk">${esc(x.key || x.line)}</span><span class="bn">${esc(x.name)}</span><span class="bu">${x.uid ? uidMail(x.uid) : ""}</span><span class="bs">${pill(x.st === "ok" ? "g" : x.st === "done" ? "x" : "r", x.why)}</span></div>`).join("") || '<div class="empty">Nothing to check.</div>'}</div>` : ""}</div>
<div class="mf"><span class="btn gh" data-act="close">Cancel</span>${B ? `<span class="btn gh" data-act="apcheck">${ic("refresh")}Check again</span><span class="btn ${ok ? "" : "dis"}" data-act="apasteok">${ic("check")}Link ${plural(ok, "trainee")}</span>` : `<span class="btn" data-act="apcheck">${ic("search")}Check the list</span>`}</div>`, true); }

/* ---------- Persona access requests ---------- */
/* ---------- bell: notifications ---------- */
/* ---------- Sign-in demo: temporary ID or company sign-in → persona selection with approval ---------- */
/* ================= v7 · client requirements (Admin has access to everything) =================
   ATTUID lookup on every person field · WebPhone reporting line (mocked, pending technical check) · roles assigned by the Admin or
   self-chosen at first sign-in (no approval, the Admin corrects) · several trainers per cohort + temporary assignments · mentor links ·
   certificates for any trainee · field-visit settings · reporting with drill-down and executive exports. */
const OPEN = t => `<span class="pill a" title="Open item — not decided">${t}</span>`;
const dirOf = x => { if (!x) return null; const u = S.users.find(v => v.emp === x);
  if (u) return { uid: x, name: nm(u), first: u.first, last: u.last, title: u.dirTitle || DIR_TITLE[u.role] || "Employee", site: u.site, sup: SITE_SUP[u.site] || "dr0101", user: u };
  const e = DIR_EXTRA.find(d => d[0] === x); return e ? { uid: e[0], name: e[1], first: e[1].split(" ")[0], last: e[1].split(" ").slice(1).join(" "), title: e[2], site: e[3], sup: e[4] } : null; };
function supChain(u) { const out = []; let s = u.supOv || (u.emp ? (dirOf(u.emp) || {}).sup : SITE_SUP[u.site]); while (s && out.length < 3) { const d = dirOf(s); if (!d) break; out.push(d); s = d.sup; } return out; }
/* validated ATTUID lookup — used for every person field */
function lookMsg(v, role) { if (!String(v || "").trim()) return ""; const n = normUid(v); if (n.err) return `<span class="neg">${n.err}</span>`; const d = dirOf(n.uid);
  if (!d) return `<span class="neg">${uidMail(n.uid)} isn't in the company directory (WebPhone)</span>`;
  const extra = role ? (d.user ? (personasOf(d.user).includes(role) ? "" : ` · <b>${roleL(role)} role will be added</b>`) : ` · not in the portal yet — <b>added as ${roleL(role)}</b>`) : (d.user ? " · already in the portal" : "");
  return `<span class="pos">✓</span> <b>${esc(d.name)}</b> · ${esc(d.title)} · ${esc(d.site)}${extra}`; }
const attLook = (id, label, role = "", val0 = "", help = "") => `<div class="fld"><label>${label}</label><div class="uidf"><input class="inp" id="${id}" data-look="${role}" value="${esc(val0)}" placeholder="ATTUID, e.g. ab1235" autocomplete="off"><span>@${COMPANY_DOMAIN}</span></div><small class="hint" id="${id}_r">${lookMsg(val0, role) || help}</small></div>`;
const sugg = (id, us) => us.length ? `<div class="chips" style="margin-top:-4px">${us.slice(0, 6).map(u => `<span class="pill x clk" style="cursor:pointer" data-act="lookfill" data-t="${id}" data-v="${u.emp}">${nm(u)}</span>`).join("")}</div>` : "";
function lookVal(id, role) { const n = normUid(val(id)); if (n.err) return { err: n.err }; const d = dirOf(n.uid); if (!d) return { err: `${uidMail(n.uid)} isn't in the company directory` }; return { d, u: d.user || null }; }
/* person from a lookup: existing user (role added if missing) or a new user created from the directory entry */
function personFrom(r, role) { let u = r.u; if (!u) { const d = r.d; u = { id: Math.max(...S.users.map(v => v.id)) + 1, first: d.first, last: d.last, email: uidMail(d.uid), emp: d.uid, role: role || "PENDING", personas: role ? [role] : [], site: d.site, status: "ACTIVE", seen: null, joined: 0, nocoh: true }; S.users.push(u); audit("Created a user from the directory", `${nm(u)} · ${u.email}${role ? " · " + roleL(role) : ""}`); }
  else if (role && !personasOf(u).includes(role)) { u.personas = [...personasOf(u), role]; if (u.role === "PENDING") u.role = role; audit("Added a role", `${nm(u)} → ${roleL(role)}`); } return u; }
const RGROUPS = [["Classroom", ["TRAINEE", "INSTRUCTOR"]], ["Field", ["MENTOR"]], ["System", ["ADMINISTRATOR", "SUPER_USER"]]];
const roleChips = (sel, dis) => RGROUPS.map(([g, rs]) => `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:4px 0"><span class="m small" style="width:70px">${g}</span>${rs.map(r => `<span class="pill ${sel.includes(r) ? "g" : "x"} ${dis ? "" : "clk"}" style="cursor:${dis ? "default" : "pointer"}" ${dis ? "" : `data-act="rtog" data-v="${r}"`}>${sel.includes(r) ? "✓ " : "+ "}${roleL(r)}</span>`).join("")}</div>`).join("");
const noRole = () => S.users.filter(u => u.status === "ACTIVE" && !personasOf(u).length);
const toReview = () => (S.rchoices || []).filter(r => !r.ok);
const dirMismatch = r => { const u = U(r.uid), d = u.emp ? dirOf(u.emp) : null; if (!d) return ""; const expect = d.title.includes("new hire") ? "TRAINEE" : d.title.includes("Instructor") ? "INSTRUCTOR" : d.title.includes("Senior") ? "MENTOR" : ""; return expect && expect !== r.role ? `WebPhone title is “${d.title}”` : ""; };

/* ---------- trainers ---------- */
const covers = c => c.covers || [];
const activeCov = c => covers(c).filter(v => iso(TODAY) <= v.to);
const coverNow = c => covers(c).some(v => iso(TODAY) >= v.from && iso(TODAY) <= v.to);
const trainersOf = c => [{ u: U(c.lead), kind: "Lead" }, ...(c.co || []).map(id => ({ u: U(id), kind: "Co-trainer" })), ...activeCov(c).map(v => ({ u: U(v.who), kind: "Temporary", v }))];
const cohortsOfTrainer = u => S.cohorts.filter(c => c.stage < 5 && (c.lead === u.id || (c.co || []).includes(u.id) || activeCov(c).some(v => v.who === u.id)));

/* ---------- field visits ---------- */
const visitsOf = u => S.visits.filter(v => v.tid === u.id);
const fvSum = us => { const vs = us.flatMap(visitsOf), need = vs.length * S.fvset.obs; return { vs: vs.length, obs: vs.reduce((a, v) => a + Math.min(v.obs, S.fvset.obs), 0), need, sv: vs.filter(v => v.survey).length, full: vs.filter(v => v.obs >= S.fvset.obs && v.survey).length }; };
const mentorOf = u => { const l = S.mlinks.find(x => x.tid === u.id); return l ? U(l.mid) : null; };

function seedV7() {
  const byName = n => S.users.find(u => nm(u) === n);
  S.cohorts.forEach(c => { c.co = c.co || []; c.covers = c.cover ? [c.cover] : (c.covers || []); delete c.cover; c.extra = c.extra || []; });
  S.cohorts[2].co = [byName("Ben Fox").id];
  S.cohorts[4].covers.push({ who: byName("Tomás Nguyen").id, from: "2026-11-16", to: "2026-11-18" });
  S.users.forEach(u => { delete u.mgr; });
  S.fvset = { obs: 3, types: { ride: true, disp: true }, attRec: "trainee" };
  const trs = S.users.filter(u => u.role === "TRAINEE" && u.status === "ACTIVE");
  S.rchoices = CHOICE0.map(([who, role, ago, via], i) => ({ id: i + 1, uid: (who[0] === "@" ? trs[+who.slice(1)] : byName(who)).id, role, ago, via, ok: false }));
  const mentors = S.users.filter(u => u.role === "MENTOR" && u.status === "ACTIVE" && u.seen < 90).map(u => u.id);
  S.visits = []; S.mlinks = [];
  S.users.filter(u => u.coh && u.role === "TRAINEE").forEach((u, i) => { const ob = S.obs.filter(o => o.uid === u.id), mid = ob.length ? ob[0].mentor : mentors[i % mentors.length];
    if (u.fv || ob.length) S.mlinks.push({ tid: u.id, mid, since: iso(addWd(TODAY, -(10 + i % 9))), src: "Mentor (self)" });
    for (let k = 0; k < u.fv; k++) { const last = k === u.fv - 1, done = !last || (u.id + k) % 4 ? S.fvset.obs : 1 + (u.id % 2);
      S.visits.push({ id: "V" + u.id + "-" + k, tid: u.id, mid, date: iso(addWd(TODAY, -(2 + (u.fv - k) * 2))), obs: done, survey: !last || (u.id % 3 !== 0), rating: 3 + ((u.id + k) % 3) }); } });
  const lk = S.mlinks.filter(l => isOn(U(l.tid)));
  S.mreqs = MREQ0.map(([i, want, why, ago], n) => { const l = lk[i % lk.length], w = want ? byName(want) : null; return { id: n + 1, tid: l.tid, from: l.mid, want: w && w.id !== l.mid ? w.id : null, why, ago, status: "PENDING" }; });
  S.mlhist = [];
}

/* ---------- Mentor links ---------- */
function vMentors() { const C = S.ui.mlc || "all", k = (S.ui.mlq || "").toLowerCase(), rq = S.mreqs.filter(r => r.status === "PENDING");
  const tr = S.users.filter(u => u.role === "TRAINEE" && u.coh && isOn(u) && (C === "all" || u.coh === C) && (!k || (nm(u) + " " + nm(mentorOf(u) || { first: "", last: "" })).toLowerCase().includes(k)));
  const due = tr.filter(u => !mentorOf(u) && COH(u.coh).stage >= 2), linked = tr.filter(mentorOf);
  return hd("Mentor links", "Mentors register themselves and link to their own trainee — there is no approval step. You can see every link, correct a wrong one, and change a trainee's mentor when they ask.", btn(ic("dl") + "Export", "mlexp", "", "gh"), "Training · Mentor links") +
`<div class="c">${ct("refresh", `Mentor change requests from trainees · ${rq.length}`)}<p class="sub" style="margin:-6px 0 6px">A trainee who wants a different mentor asks from their dashboard. Change the mentor here, or keep the current one with a short note. Everyone involved gets an email.</p>
${rq.map(r => { const u = U(r.tid); return `<div class="row">${av(nm(u))}<div class="rm"><b>${nm(u)} · ${esc(nm(U(r.from)))} → ${r.want ? esc(nm(U(r.want))) : "any mentor"}</b><span>${esc(COH(u.coh).name)} · “${esc(r.why)}” · ${r.ago ? r.ago + " d ago" : "today"}</span></div>${pill("a", "Waiting")}${btn("Change mentor", "mlfix", `data-id="${u.id}" data-r="${r.id}"`, "xs")}${btn("Keep current", "mrkeep", `data-r="${r.id}"`, "xs gh")}</div>`; }).join("") || '<div class="empty">No requests waiting.</div>'}
${S.mlhist.length ? `<div class="lbl" style="margin-top:10px">Recent changes</div>${S.mlhist.slice(0, 5).map(h => `<div class="lrow"><i class="ldot g"></i><span class="lt">${esc(nm(U(h.tid)))}: ${esc(nm(U(h.from)))} → ${esc(nm(U(h.to)))}<small>${fdy(D(h.on))} · ${esc(h.why)} · by ${esc(h.by)}</small></span></div>`).join("")}` : ""}</div>
<div class="kgrid k4">${kcard("users", "Linked trainees", linked.length, `${new Set(linked.map(u => mentorOf(u).id)).size} mentors`)}${kcard("warn", "In field training, no mentor yet", due.length, "Waiting for a mentor to link", due.length ? "alert" : "")}${kcard("refresh", "Corrected by Admin", S.mlinks.filter(l => l.src !== "Mentor (self)").length, "Every change is in the audit log")}${kcard("clip", "Observation forms per visit", S.fvset.obs, "Set in Program settings", 'data-act="go" data-to="#/settings"')}</div>
<div class="c" style="padding:14px 16px"><div class="ctool" style="margin-bottom:6px"><div class="cinput">${ic("search")}<input id="mlq" placeholder="Trainee or mentor" value="${esc(S.ui.mlq || "")}"></div><select class="rsel" id="mlc"><option value="all">All cohorts</option>${S.cohorts.map(c => `<option value="${c.id}" ${C === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select><span style="margin-left:auto" class="m small">${plural(tr.length, "trainee")}</span></div>
<div class="tlist">${tr.sort((a, b) => !!mentorOf(a) - !!mentorOf(b)).map(u => { const m = mentorOf(u), l = S.mlinks.find(x => x.tid === u.id); return `<div class="arow">${av(nm(u), 30)}<div class="rm"><b>${nm(u)}</b><span>${esc(COH(u.coh).name)} · ${STAGES[COH(u.coh).stage]}</span></div><div class="rm"><b>${m ? nm(m) : '<span class="m">No mentor yet</span>'}</b><span>${l ? `${l.src} · since ${fdy(D(l.since))}` : "Mentors link themselves from the field app"}</span></div><div class="acts">${S.mreqs.some(r => r.tid === u.id && r.status === "PENDING") ? pill("a", "Change asked") : ""}${btn(m ? "Change mentor" : "Link mentor", "mlfix", `data-id="${u.id}"`, "xs gh")}${m ? `<span class="ib s" data-act="mlrm" data-id="${u.id}" title="Remove link">${ic("trash")}</span>` : ""}</div></div>`; }).join("") || '<div class="empty">No trainees match.</div>'}</div></div>`; }

/* ---------- Certificates ---------- */
function vCerts() { const C = S.ui.ctc || "all", F = S.ui.ctf || "all", k = (S.ui.ctq || "").toLowerCase();
  const all = S.users.filter(u => u.role === "TRAINEE" && u.coh), st = u => u.cert ? "issued" : isEligible(u) && u.ts !== "EXIT" ? "eligible" : "not";
  const L = all.filter(u => (C === "all" || u.coh === C) && (F === "all" || st(u) === F) && (!k || nm(u).toLowerCase().includes(k)));
  return hd("Certificates", "View, generate and print a certificate for any trainee. Generating for someone who hasn't met every graduation rule shows a warning first.", btn(ic("file") + "Print all issued", "certall", "", "gh"), "Training · Certificates") +
`<div class="c" style="padding:14px 16px"><div class="ctool" style="margin-bottom:6px">${seg("ctf", F, [["all", "All"], ["issued", "Issued"], ["eligible", "Eligible"], ["not", "Not eligible yet"]])}<div class="cinput">${ic("search")}<input id="ctq" placeholder="Trainee" value="${esc(S.ui.ctq || "")}"></div><select class="rsel" id="ctc"><option value="all">All cohorts</option>${S.cohorts.map(c => `<option value="${c.id}" ${C === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select><span style="margin-left:auto" class="m small">${plural(L.length, "trainee")}</span></div>
<div class="tlist">${L.map(u => { const s = st(u), left = eligible(u).filter(x => !x[1]).length; return `<div class="arow">${av(nm(u), 30)}<div class="rm"><b>${nm(u)}</b><span>${esc(COH(u.coh).name)} · ${TSL[u.ts][1]}${u.cert ? ` · ${u.cert} · issued ${fdy(D(u.gradOn || u.certOn || iso(TODAY)))}` : ""}</span></div><div class="ast">${s === "issued" ? pill("g", "Issued") : s === "eligible" ? pill("x", "Eligible") : pill("a", `${left} rule${left > 1 ? "s" : ""} left`)}</div><div class="acts">${u.cert ? btn("View", "cocert", `data-id="${u.id}"`, "xs gh") + btn(ic("file") + "Print", "certprint", `data-id="${u.id}"`, "xs") : btn("Generate", "certgen", `data-id="${u.id}"`, "xs" + (s === "eligible" ? "" : " gh"))}</div></div>`; }).join("") || '<div class="empty">Nobody here.</div>'}</div></div>`; }
const certHTML = us => `<!doctype html><meta charset="utf-8"><title>Certificates</title><style>body{font-family:Arial,sans-serif;margin:0}.cert{width:9.4in;height:6.6in;margin:.3in auto;border:6px double #374151;padding:.5in;box-sizing:border-box;text-align:center;page-break-after:always}h1{font-size:30px;margin:10px 0 4px;letter-spacing:.04em}h2{font-size:34px;margin:18px 0}p{color:#374151;font-size:16px;margin:6px 0}.f{display:flex;justify-content:space-between;margin-top:46px;font-size:13px;color:#555}.f span{border-top:1px solid #999;padding-top:6px;width:38%}</style>${us.map(u => { const c = COH(u.coh); return `<div class="cert"><p>FIBER ACADEMY</p><h1>Certificate of Completion</h1><p>This certifies that</p><h2>${esc(nm(u))}</h2><p>has completed the <b>${esc(tplOf(c).name)}</b> program</p><p>${esc(c.name)} · ${esc(c.site)}, ${siteOf(c.site)[3]}</p><div class="f"><span>Program Administrator</span><span>Certificate ${u.cert} · ${fdy(D(u.gradOn || u.certOn || iso(TODAY)))}</span></div></div>`; }).join("")}<script>window.onload=()=>setTimeout(()=>window.print(),300)<\/script>`;
function printCerts(us) { const w = window.open("", "_blank"); if (w) { w.document.write(certHTML(us)); w.document.close(); } else dl(certHTML(us), "certificates.html", "text/html"); }

/* ---------- Program settings (field visits, cohort mapping, open items) ---------- */
const srow = (t, d, input) => `<div class="row"><div class="rm"><b>${t}</b><span>${d}</span></div><div style="min-width:120px;display:flex;justify-content:flex-end">${input}</div></div>`;
function vSettings() { const f = S.fvset, pub = S.tpls.filter(t => t.version || t.draft);
  return hd("Program settings", "Settings that apply to every cohort. Changes save on their own and go to the audit log.", "", "System · Program settings") +
`<div class="g g2" style="align-items:start"><div class="c">${ct("clip", "Field visits")}
${srow("Mentor observation forms per visit", "Each mentor fills this many forms per field visit (client asked for 3)", `<div style="display:flex;gap:6px;align-items:center"><div class="fld" style="width:80px"><input type="number" min="1" max="6" value="${f.obs}" data-fvobs="1"></div><span class="m small">forms</span></div>`)}
${srow("Trainee survey per visit", "One overall survey from the trainee after each visit", `<span class="m small"><b>1</b> per visit</span>`)}
${srow("Counts as a field visit · Mentor ride", "Template days of this type are field visits", sw(f.types.ride, "fvtype", 'data-k="ride"'))}
${srow("Counts as a field visit · Field dispatch", "Template days of this type are field visits", sw(f.types.disp, "fvtype", 'data-k="disp"'))}
${srow("Field attendance recording", "Who records attendance on field days — today the trainee records it", OPEN("Pending client confirmation"))}</div>
<div class="c">${ct("warn", "Open items with the client")}<p class="sub" style="margin:-6px 0 6px">Shown in the prototype, not decided.</p>
${srow("One-off closures (cancel a training day)", "Kept minimal on each cohort's Schedule", OPEN("Needed? To confirm"))}${srow("Holiday list", "Kept on hold for launch", OPEN("May not be needed"))}${srow("Field attendance recording", "See Field visits", OPEN("Pending confirmation"))}${srow("Reporting line from WebPhone", "Mocked from the company directory; the Admin can override", OPEN("Pending technical check"))}</div></div>
<div class="c">${ct("plan", "Field-visit mapping by template")}<div class="tw2" style="max-height:none"><table><tr><th>Template</th>${Array.from({ length: 9 }, (_, i) => `<th>W${i + 1}</th>`).join("")}<th>Target</th></tr>
${pub.map(t => { const ws = W(t); return `<tr><td><b>${esc(t.name)}</b><br><span class="m small">${t.version ? "v" + t.version : "draft"}</span></td>${Array.from({ length: 9 }, (_, i) => { const w = ws[i]; if (!w) return '<td class="m">—</td>'; const n = w.days.filter(d => f.types[d.type]).length; return `<td>${n ? `<b>${n}</b> <span class="m small">field</span>` : '<span class="m">·</span>'}</td>`; }).join("")}<td><div style="display:flex;gap:10px;align-items:center"><b>${tFv(t)}</b>${btn(ic("edit") + "Edit", "go", `data-to="#/templates" data-t="${t.id}"`, "xs gh")}</div></td></tr>`; }).join("")}</table></div></div>
<div class="c">${ct("layers", "Cohort mapping")}<div class="tw2" style="max-height:none"><table><tr><th>Cohort</th><th>Template</th><th>Field weeks (dates)</th><th>Trainers</th><th>Mentor links</th><th></th></tr>
${S.cohorts.map(c => { const ws = liveWeeks(tplOf(c)), fw = ws.map((w, i) => w.days.some(d => f.types[d.type]) ? i + 1 : 0).filter(Boolean), m = members(c).filter(u => isOn(u));
  return `<tr><td><b>${esc(c.name)}</b></td><td>${esc(tplOf(c).name)}</td><td>${fw.length ? `W${fw[0]}–W${fw[fw.length - 1]} · ${fdy(dateOfDay(c, (fw[0] - 1) * 5 + 1)).replace(/, \d+$/, "")} → ${fdy(dateOfDay(c, fw[fw.length - 1] * 5))}` : "—"}</td><td>${trainersOf(c).length}</td><td>${m.filter(mentorOf).length} of ${m.length}</td><td>${btn("Open", "goco", `data-c="${c.id}" data-tab="setup"`, "xs gh")}</td></tr>`; }).join("")}</table></div></div>`; }

/* ---------- Reports (highest priority): scope, drill-down, progress, completion, checks & surveys, field visits, exports ---------- */
const RTABS = [["over", "Overview & drill-down"], ["prog", "Trainee progress"], ["week", "Completion by week"], ["kc", "Checks & surveys"], ["fv", "Field visits"], ["exp", "Exports"]];
const scopeCoh = () => rpRows();
const scopeTr = () => scopeCoh().flatMap(members).filter(u => !cday(COH(u.coh)).pre);
const wkPct = (u, w) => { const c = COH(u.coh), n = liveWeeks(tplOf(c)).length, x = u.prog / 100 * n; return Math.max(0, Math.min(100, Math.round((x - (w - 1)) * 100))); };
const heat = v => v == null ? '<td class="m">—</td>' : `<td style="background:${v >= 95 ? "#dcf3e3" : v >= 60 ? "#eef6f0" : v > 0 ? "#fdf3dc" : "#f6f7f8"};font-weight:700">${v}%</td>`;
const kcStats = cs => S.cps.map(cp => { const v = cs.flatMap(members).map(u => u.sc[cp.id]).filter(x => x != null); return { cp, n: v.length, avg: avgOf(v), pass: pct(v.filter(x => x >= cp.pass).length, v.length) }; });
function vReports2() { const tabs = RTABS, sts = [...new Set(SITES.map(s => s[3]))], regs = [...new Set(SITES.filter(s => S.ui.rstate === "ALL" || s[3] === S.ui.rstate).map(s => s[2]))]; if (S.ui.rreg !== "ALL" && !regs.includes(S.ui.rreg)) S.ui.rreg = "ALL";
  const scope = `<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">${seg("rstate", S.ui.rstate || "ALL", [["ALL", "All states"], ...sts.map(x => [x, STATE_NAMES[x] || x])])}${seg("rreg", S.ui.rreg, [["ALL", "All regions"], ...regs.map(r => [r, r])])}<span style="margin-left:auto"></span>${btn(ic("dl") + "Export this view", "rpexp2", "", "gh")}</div>`;
  return hd("Reports", "Every location and the whole program — drill into a location, a cohort and a trainee. Everything exports for executive readouts.", btn(ic("dl") + "Executive workbook", "rpxls", "") , "Overview · Reports") + seg("rptab", RTABS.some(t => t[0] === S.ui.rptab) ? S.ui.rptab : "over", tabs) + scope + ({ over: rpOver, prog: rpProg, week: rpWeek, kc: rpKc, fv: rpFv, exp: rpExp }[S.ui.rptab] || rpOver)(); }
function rpOver() { const dl = S.ui.dl || {}, cs = scopeCoh(), sites = [...new Set(cs.map(c => c.site))];
  const bc = crumbs([[dl.site ? "_dl0" : null, "All locations"], ...(dl.site ? [[dl.coh ? "_dl1" : null, esc(dl.site)]] : []), ...(dl.coh ? [[dl.tid ? "_dl2" : null, esc(COH(dl.coh).name)]] : []), ...(dl.tid ? [[null, esc(nm(U(dl.tid)))]] : [])]).replace(/data-act="go" data-to="_dl(\d)"/g, 'data-act="dl" data-v="$1"');
  const agg = us => { const st = us.filter(u => !cday(COH(u.coh)).pre), f = fvSum(st); return { n: us.filter(isOn).length, att: st.length ? avgOf(st.map(u => u.att)) + "%" : "—", comp: st.length ? avgOf(st.map(u => u.prog)) + "%" : "—", sc: avgOf(st.flatMap(u => Object.values(u.sc))) || "—", beh: st.filter(behind).length, gr: us.filter(u => u.ts === "GRAD").length, fv: f.vs ? pct(f.obs + f.sv, f.need + f.vs) + "%" : "—" }; };
  const tbl = (head, rows) => `<div class="tw2" style="max-height:none"><table><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>${rows.join("") || `<tr><td colspan="${head.length}" class="m">Nothing in this scope.</td></tr>`}</table></div>`;
  const H = ["In training", "Completion", "Attendance", "Avg score", "Behind", "Graduated", "Field-visit forms"], cells = a => [a.n, a.comp, a.att, a.sc === "—" ? "—" : a.sc + "%", a.beh || "—", a.gr || "—", a.fv].map(v => `<td>${v}</td>`).join("");
  const all = cs.flatMap(members), A0 = agg(all);
  const k = `<div class="kgrid">${kcard("users", "In training", A0.n, `${cs.length} cohorts · ${sites.length} locations`)}${kcard("chart", "Average completion", A0.comp, "of the program, started cohorts")}${kcard("clock", "Average attendance", A0.att, `Target ${S.rules.att}%`)}${kcard("okc", "Graduated", A0.gr, `${all.filter(u => u.ts === "EXIT").length} exits`)}</div>`;
  let body;
  if (dl.tid) { const u = U(dl.tid), c = COH(u.coh), n = liveWeeks(tplOf(c)).length, f = fvSum([u]);
    body = `<div class="c">${ct("users", nm(u), `${btn("Open record", "corec", `data-id="${u.id}"`, "xs gh")}${u.cert ? btn(ic("file") + "Certificate", "certprint", `data-id="${u.id}"`, "xs gh") : ""}`)}<div class="mini">${sbox("Where they are", cday(c).done ? "Complete" : `W${cday(c).wk} · D${cday(c).d}`, esc(c.name))}${sbox("Completion", u.prog + "%", "expected " + expPct(c) + "%", behind(u) ? "neg" : "")}${sbox("Attendance", u.att + "%", "target " + S.rules.att + "%", u.att < S.rules.att ? "neg" : "")}${sbox("Field visits", `${f.vs} / ${fvTarget(c)}`, `${f.obs}/${f.need} forms · ${f.sv}/${f.vs} surveys`)}</div>
<div class="lbl" style="margin-top:12px">Completion by week</div>${tbl(Array.from({ length: n }, (_, i) => "W" + (i + 1)), [`<tr>${Array.from({ length: n }, (_, i) => heat(wkPct(u, i + 1))).join("")}</tr>`])}
<div class="lbl" style="margin-top:12px">Checkpoints</div>${tbl(["Checkpoint", "Score", "Pass mark", "Result"], S.cps.map(cp => { const v = u.sc[cp.id]; return `<tr><td>${esc(cp.name)}</td><td>${v == null ? "—" : v + "%"}</td><td>${cp.pass}%</td><td>${v == null ? '<span class="m">Not taken</span>' : v >= cp.pass ? '<span class="pos">Passed</span>' : '<span class="neg">Not yet</span>'}</td></tr>`; }))}
<div class="lbl" style="margin-top:12px">Field visits</div>${tbl(["Date", "Mentor", "Observation forms", "Trainee survey"], visitsOf(u).map(v => `<tr><td>${fdy(D(v.date))}</td><td>${esc(nm(U(v.mid)))}</td><td class="${v.obs < S.fvset.obs ? "neg" : ""}">${Math.min(v.obs, S.fvset.obs)} of ${S.fvset.obs}</td><td>${v.survey ? `Done · ${v.rating}/5` : '<span class="neg">Not done</span>'}</td></tr>`))}</div>`; }
  else if (dl.coh) { const c = COH(dl.coh); body = `<div class="c">${ct("layers", `${esc(c.name)} · trainees`, btn("Open cohort", "go", `data-to="#/cohorts/${c.id}"`, "xs gh"))}${tbl(["Trainee", "Where", "Completion", "Attendance", "Avg score", "Field-visit forms", "Status"], members(c).map(u => { const f = fvSum([u]); return `<tr class="clk" style="cursor:pointer" data-act="dl" data-v="t" data-id="${u.id}"><td><b>${nm(u)}</b></td><td>${cday(c).pre ? "Not started" : cday(c).done ? "Complete" : `W${cday(c).wk} · D${cday(c).d}`}</td><td class="${behind(u) ? "neg" : ""}">${u.prog}%</td><td>${u.att}%</td><td>${avgOf(Object.values(u.sc)) || "—"}${Object.values(u.sc).length ? "%" : ""}</td><td>${f.vs ? pct(f.obs + f.sv, f.need + f.vs) + "%" : "—"}</td><td>${TSL[u.ts][1]}${behind(u) ? " · " + pill("r", "Behind") : ""}</td></tr>`; }))}</div>`; }
  else if (dl.site) body = `<div class="c">${ct("layers", `${esc(dl.site)} · cohorts`)}${tbl(["Cohort", "Stage", ...H], cs.filter(c => c.site === dl.site).map(c => `<tr class="clk" style="cursor:pointer" data-act="dl" data-v="c" data-id="${c.id}"><td><b>${esc(c.name)}</b></td><td>${STAGES[c.stage]}</td>${cells(agg(members(c)))}</tr>`))}</div>`;
  else body = `<div class="c">${ct("layers", "By location", '<span class="m small">Click a row to drill down</span>')}${tbl(["Location", "Region · state", "Cohorts", ...H], sites.map(s => `<tr class="clk" style="cursor:pointer" data-act="dl" data-v="s" data-id="${esc(s)}"><td><b>${esc(s)}</b></td><td>${siteOf(s)[2]} · ${siteOf(s)[3]}</td><td>${cs.filter(c => c.site === s).length}</td>${cells(agg(cs.filter(c => c.site === s).flatMap(members)))}</tr>`))}</div>`;
  return k + `<div style="margin:2px 0">${bc}</div>` + body; }
function rpProg() { const C = S.ui.rpc || "all", us = scopeTr().filter(u => C === "all" || u.coh === C).sort((a, b) => behind(b) - behind(a) || a.prog - b.prog);
  return `<div class="c" style="padding:14px"><div class="fbar"><select class="rsel" id="rpc"><option value="all">All cohorts in scope</option>${scopeCoh().map(c => `<option value="${c.id}" ${C === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select><span class="m small">${plural(us.length, "trainee")} · where each trainee is in the program</span></div>
<div class="tw2" style="margin-top:12px;max-height:520px"><table><tr><th>Trainee</th><th>Cohort</th><th>Where they are</th><th>Completion vs expected</th><th>Attendance</th><th>Status</th></tr>${us.map(u => { const c = COH(u.coh), d = cday(c); return `<tr class="clk" style="cursor:pointer" data-act="dl" data-v="t" data-id="${u.id}" data-go="over"><td><b style="white-space:nowrap">${nm(u)}</b></td><td>${esc(c.name)}</td><td>${d.done ? "Complete" : `Week ${d.wk} · Day ${d.d}`}</td><td style="min-width:180px">${bar(u.prog, u.prog < expPct(c) - 8 ? "r" : "")}<span class="m small">${u.prog}% · expected ${expPct(c)}%</span></td><td class="${u.att < S.rules.att ? "neg" : ""}">${u.att}%</td><td>${TSL[u.ts][1]}${behind(u) ? " " + pill("r", "Behind") : ""}</td></tr>`; }).join("")}</table></div></div>`; }
function rpWeek() { const C = S.ui.rpc || "all", n = 9, cs = scopeCoh().filter(c => !cday(c).pre);
  const rows = C === "all" ? cs.map(c => `<tr><td><b>${esc(c.name)}</b></td>${Array.from({ length: n }, (_, i) => i < liveWeeks(tplOf(c)).length ? heat(avgOf(members(c).filter(u => u.ts !== "EXIT").map(u => wkPct(u, i + 1)))) : '<td class="m">—</td>').join("")}</tr>`)
    : members(COH(C)).filter(u => u.ts !== "EXIT").map(u => `<tr><td><b style="white-space:nowrap">${nm(u)}</b></td>${Array.from({ length: n }, (_, i) => i < liveWeeks(tplOf(COH(C))).length ? heat(wkPct(u, i + 1)) : '<td class="m">—</td>').join("")}</tr>`);
  return `<div class="c" style="padding:14px"><div class="fbar"><select class="rsel" id="rpc"><option value="all">Every cohort (average)</option>${cs.map(c => `<option value="${c.id}" ${C === c.id ? "selected" : ""}>${esc(c.name)} · by trainee</option>`).join("")}</select><span class="m small">Share of each week's lessons and trainings completed</span></div>
<div class="tw2" style="margin-top:12px;max-height:none"><table><tr><th>${C === "all" ? "Cohort" : "Trainee"}</th>${Array.from({ length: n }, (_, i) => `<th>W${i + 1}</th>`).join("")}</tr>${rows.join("") || '<tr><td colspan="10" class="m">No started cohorts in scope.</td></tr>'}</table></div>
<div class="lg" style="margin-top:10px"><span><i style="background:#dcf3e3"></i>95%+</span><span><i style="background:#eef6f0"></i>60–94%</span><span><i style="background:#fdf3dc"></i>Started</span><span><i style="background:#f6f7f8"></i>Not yet</span></div></div>`; }
function rpKc() { const cs = scopeCoh(), st = kcStats(cs), vs = cs.flatMap(members).flatMap(visitsOf), sv = vs.filter(v => v.survey);
  return `<div class="g g2" style="align-items:start"><div class="c">${ct("chart", "Knowledge checks & exams")}<div class="tw2" style="max-height:none"><table><tr><th>Checkpoint</th><th>Type</th><th>Scored</th><th>Average</th><th>Pass rate</th></tr>${st.map(x => `<tr><td><b>${esc(x.cp.name)}</b></td><td>${x.cp.type}</td><td>${x.n}</td><td>${x.n ? x.avg + "%" : "—"}</td><td class="${x.n && x.pass < 85 ? "neg" : ""}">${x.n ? x.pass + "%" : "—"}</td></tr>`).join("")}</table></div></div>
<div class="c">${ct("clip", "Surveys")}<div class="mini" style="grid-template-columns:repeat(3,1fr)">${sbox("Field-visit surveys", `${sv.length}/${vs.length}`, pct(sv.length, vs.length) + "% completed")}${sbox("Average rating", sv.length ? (sv.reduce((a, v) => a + v.rating, 0) / sv.length).toFixed(1) + " / 5" : "—", "overall visit survey")}${sbox("Missing", vs.length - sv.length, "visits with no survey", vs.length - sv.length ? "neg" : "")}</div>
<div class="lbl" style="margin-top:12px">By cohort</div><div class="tw2" style="max-height:none"><table><tr><th>Cohort</th><th>Surveys done</th><th>Avg rating</th></tr>${cs.map(c => { const v = members(c).flatMap(visitsOf), s = v.filter(x => x.survey); return `<tr><td>${esc(c.name)}</td><td>${v.length ? `${s.length}/${v.length} · ${pct(s.length, v.length)}%` : "—"}</td><td>${s.length ? (s.reduce((a, x) => a + x.rating, 0) / s.length).toFixed(1) : "—"}</td></tr>`; }).join("")}</table></div></div></div>`; }
function rpFv() { const cs = scopeCoh(), C = S.ui.rpc || "all";
  const head = `<tr><th>${C === "all" ? "Cohort" : "Trainee"}</th><th>Visits</th><th>Observation forms (${S.fvset.obs} per visit)</th><th>Trainee surveys (1 per visit)</th><th>Visits fully complete</th></tr>`;
  const line = (lbl, us, attrs = "") => { const f = fvSum(us); return `<tr ${attrs}><td><b>${lbl}</b></td><td>${f.vs}</td><td class="${f.obs < f.need ? "neg" : ""}">${f.obs}/${f.need} · ${pct(f.obs, f.need)}%</td><td class="${f.sv < f.vs ? "neg" : ""}">${f.sv}/${f.vs} · ${pct(f.sv, f.vs)}%</td><td>${f.full}/${f.vs}</td></tr>`; };
  const rows = C === "all" ? cs.map(c => line(esc(c.name), members(c), `class="clk" style="cursor:pointer" data-act="rpcset" data-v="${c.id}"`)) : members(COH(C)).filter(u => visitsOf(u).length).map(u => line(nm(u), [u]));
  const open = cs.flatMap(members).flatMap(visitsOf).filter(v => v.obs < S.fvset.obs || !v.survey).filter(v => C === "all" || U(v.tid).coh === C);
  return `<div class="c" style="padding:14px"><div class="fbar"><select class="rsel" id="rpc"><option value="all">Every cohort</option>${cs.map(c => `<option value="${c.id}" ${C === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select><span class="m small">Completion status for the mentor's observation forms and the trainee's survey, per visit</span></div>
<div class="tw2" style="margin-top:12px;max-height:none"><table>${head}${rows.join("") || '<tr><td colspan="5" class="m">No field visits yet.</td></tr>'}</table></div></div>
<div class="c">${ct("warn", `Visits still incomplete · ${open.length}`)}<div class="tw2"><table><tr><th>Trainee</th><th>Date</th><th>Mentor</th><th>Observation forms</th><th>Trainee survey</th></tr>${open.map(v => `<tr><td><b>${nm(U(v.tid))}</b></td><td>${fdy(D(v.date))}</td><td>${esc(nm(U(v.mid)))}</td><td class="${v.obs < S.fvset.obs ? "neg" : ""}">${Math.min(v.obs, S.fvset.obs)} of ${S.fvset.obs}</td><td>${v.survey ? "Done" : '<span class="neg">Not done</span>'}</td></tr>`).join("") || '<tr><td colspan="5" class="m">Every visit is complete.</td></tr>'}</table></div></div>`; }
function rpExp() { return `<div class="g g3">${[["Executive workbook (Excel)", "One workbook with a sheet per report: locations, cohorts, trainee progress, completion by week, checks & surveys, field visits.", "rpxls", ic("dl") + "Download .xls"], ["Executive summary (one page)", "Headline figures and the cohorts that need attention — print or save as PDF for a readout.", "rpsum", ic("file") + "Open summary"], ["Current view (CSV)", "Whatever report tab and scope you're looking at, as a CSV file.", "rpexp2", ic("dl") + "Download .csv"]].map(([t, d, a, b]) => `<div class="c"><div class="h2" style="font-size:16px">${t}</div><p class="sub">${d}</p><div style="margin-top:12px">${btn(b, a)}</div></div>`).join("")}</div><div class="note">Exports use the state and region you've selected above. Every export is written to the audit log.</div>`; }
function rpSheets() { const cs = scopeCoh(), tr = scopeTr(), kc = kcStats(cs);
  return [["Locations", ["Location", "Region", "State", "Cohorts", "In training", "Avg completion %", "Avg attendance %", "Graduated"], [...new Set(cs.map(c => c.site))].map(s => { const us = cs.filter(c => c.site === s).flatMap(members), st = us.filter(u => !cday(COH(u.coh)).pre); return [s, siteOf(s)[2], siteOf(s)[3], cs.filter(c => c.site === s).length, us.filter(isOn).length, st.length ? avgOf(st.map(u => u.prog)) : "", st.length ? avgOf(st.map(u => u.att)) : "", us.filter(u => u.ts === "GRAD").length]; })],
    ["Cohorts", ["Cohort", "Location", "Template", "Stage", "Start", "Graduation", "Trainers", "In training", "Behind"], cs.map(c => [c.name, c.site, tplOf(c).name, STAGES[c.stage], c.start, iso(gradDate(c)), trainersOf(c).map(x => nm(x.u) + " (" + x.kind + ")").join("; "), inTraining(c).length, inTraining(c).filter(behind).length])],
    ["Trainee progress", ["Trainee", "Cohort", "Week", "Day", "Completion %", "Expected %", "Attendance %", "Status", "Behind"], tr.map(u => { const c = COH(u.coh), d = cday(c); return [nm(u), c.name, d.wk, d.d, u.prog, expPct(c), u.att, TSL[u.ts][1], behind(u) ? "Yes" : "No"]; })],
    ["Completion by week", ["Trainee", "Cohort", ...Array.from({ length: 9 }, (_, i) => "W" + (i + 1))], tr.map(u => [nm(u), COH(u.coh).name, ...Array.from({ length: 9 }, (_, i) => i < liveWeeks(tplOf(COH(u.coh))).length ? wkPct(u, i + 1) : "")])],
    ["Checks & surveys", ["Checkpoint", "Type", "Pass mark %", "Scored", "Average %", "Pass rate %"], kc.map(x => [x.cp.name, x.cp.type, x.cp.pass, x.n, x.avg, x.pass])],
    ["Field visits", ["Trainee", "Cohort", "Date", "Mentor", "Observation forms done", "Required", "Trainee survey", "Rating"], tr.flatMap(u => visitsOf(u).map(v => [nm(u), COH(u.coh).name, v.date, nm(U(v.mid)), Math.min(v.obs, S.fvset.obs), S.fvset.obs, v.survey ? "Done" : "Not done", v.survey ? v.rating : ""]))]]; }
function xlsXML(sheets) { const x = v => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;"), cell = v => typeof v === "number" ? `<Cell><Data ss:Type="Number">${v}</Data></Cell>` : `<Cell><Data ss:Type="String">${x(v)}</Data></Cell>`;
  return `<?xml version="1.0"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Styles><Style ss:ID="h"><Font ss:Bold="1"/><Interior ss:Color="#E5E7EB" ss:Pattern="Solid"/></Style></Styles>${sheets.map(([n, h, rows]) => `<Worksheet ss:Name="${x(n)}"><Table><Row>${h.map(v => `<Cell ss:StyleID="h"><Data ss:Type="String">${x(v)}</Data></Cell>`).join("")}</Row>${rows.map(r => `<Row>${r.map(cell).join("")}</Row>`).join("")}</Table></Worksheet>`).join("")}</Workbook>`; }
function summaryHTML() { const cs = scopeCoh(), tr = scopeTr(), f = fvSum(tr), att = cs.filter(c => cHealth(c).length);
  return `<!doctype html><meta charset="utf-8"><title>Executive summary</title><style>body{font-family:Arial,sans-serif;margin:32px;color:#111827}h1{margin:0}p.s{color:#6b7280}.k{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:18px 0}.k div{border:1px solid #e5e7eb;border-radius:10px;padding:12px}.k b{display:block;font-size:26px}table{border-collapse:collapse;width:100%;font-size:13px}th,td{border-bottom:1px solid #e5e7eb;padding:6px;text-align:left}th{background:#f3f4f6}</style>
<h1>Fiber Academy · executive summary</h1><p class="s">${fdy(TODAY)} · ${S.ui.rstate === "ALL" ? "All states" : STATE_NAMES[S.ui.rstate]} · ${S.ui.rreg === "ALL" ? "all regions" : S.ui.rreg}</p>
<div class="k"><div><b>${tr.filter(isOn).length}</b>in training</div><div><b>${avgOf(tr.map(u => u.prog))}%</b>average completion</div><div><b>${avgOf(tr.map(u => u.att))}%</b>average attendance</div><div><b>${pct(f.obs + f.sv, f.need + f.vs)}%</b>field-visit forms complete</div></div>
<h3>Cohorts</h3><table><tr><th>Cohort</th><th>Stage</th><th>In training</th><th>Completion</th><th>Behind</th><th>Needs attention</th></tr>${cs.map(c => `<tr><td>${esc(c.name)}</td><td>${STAGES[c.stage]}</td><td>${inTraining(c).length}</td><td>${inTraining(c).length ? avgOf(inTraining(c).map(u => u.prog)) + "%" : "—"}</td><td>${inTraining(c).filter(behind).length}</td><td>${cHealth(c).join(", ") || "—"}</td></tr>`).join("")}</table>
<p class="s">${att.length} cohort${att.length === 1 ? "" : "s"} need attention.</p><script>window.onload=()=>setTimeout(()=>window.print(),300)<\/script>`; }

/* ---------- Roles: recent self-chosen roles to review ---------- */
function choicesCard() { const xs = (S.rchoices || []).slice().sort((a, b) => a.ok - b.ok || a.ago - b.ago);
  return `<div class="c">${ct("users", `Roles picked at first sign-in · ${toReview().length} to review`)}<p class="sub" style="margin:-6px 0 6px">People choose their role from a dropdown when they first sign in and get it straight away — no approval. Check it and correct anyone who picked the wrong one.</p>
${xs.map(r => { const u = U(r.uid), mm = dirMismatch(r); return `<div class="row">${av(nm(u))}<div class="rm"><b>${nm(u)} → ${roleL(r.role)}</b><span>${idOf(u)} · ${r.via} · ${r.ago === 0 ? "today" : r.ago + " d ago"}${mm ? ` · <span class="neg">${esc(mm)}</span>` : ""}</span></div>${r.ok ? pill("g", "Checked") : mm ? pill("a", "Check this") : pill("x", "To review")}${r.ok ? "" : btn("Looks right", "rcok", `data-r="${r.id}"`, "xs gh")}${btn("Correct", "uedit", `data-id="${u.id}"`, "xs" + (mm ? "" : " gh"))}</div>`; }).join("") || '<div class="empty">Nobody new.</div>'}
${noRole().length ? `<div class="note" style="margin-top:10px">${plural(noRole().length, "person")} with no role yet: ${noRole().map(nm).join(", ")}. Assign one, or they pick at first sign-in. ${btn("Assign roles", "go", 'data-to="#/users" data-u="NOROLE"', "xs gh")}</div>` : ""}</div>`; }
function bellPanel() { const nr = noRole(), rv = toReview(), lk = lockedOut(), other = attention().length;
  const it = (i, t, s, to) => `<div class="dd-item" data-act="go" data-to="${to}"><span class="ico">${ic(i)}</span><div style="flex:1;min-width:0"><b>${t}</b><span>${s}</span></div></div>`;
  return `<div class="dd-panel"><div class="hdr">Notifications</div>${nr.length ? it("shield", `${plural(nr.length, "user")} with no role yet`, nr.slice(0, 3).map(nm).join(", "), "#/roles") : ""}${rv.length ? it("users", `${rv.length} self-chosen role${rv.length > 1 ? "s" : ""} to review`, rv.slice(0, 3).map(r => `${nm(U(r.uid))} → ${roleL(r.role)}`).join(", "), "#/roles") : ""}${S.mreqs.some(r => r.status === "PENDING") ? it("refresh", `${plural(S.mreqs.filter(r => r.status === "PENDING").length, "trainee")} asked to change mentor`, S.mreqs.filter(r => r.status === "PENDING").map(r => nm(U(r.tid))).join(", "), "#/mentors") : ""}${lk.length ? it("lock", `${plural(lk.length, "trainee")} locked out`, lk.map(nm).join(", "), "#/signin") : ""}${it("warn", `${plural(other, "item")} need a decision`, "On your Dashboard", "#/dashboard")}</div>`; }

/* ---------- Sign-in demo: choose your own role at first sign-in (no approval) ---------- */
let LG = { v: "start" };
const PIC = { TRAINEE: "cap", INSTRUCTOR: "users", MENTOR: "clip", ADMINISTRATOR: "gear", SUPER_USER: "chart" };
const SELF = ["TRAINEE", "INSTRUCTOR", "MENTOR"];
function vLogin() {
  const box = b => `<div class="lgcard">${b}</div>`, back = `<span class="lnk" data-act="lg" data-v="start" style="align-self:center;margin-top:8px">${ic("chevl", 12)} Back to sign-in</span>`, u = LG.uid ? U(LG.uid) : null;
  const err = LG.err ? `<div class="notice r">${ic("warn")}<span>${LG.err}</span></div>` : ""; let b = "";
  if (LG.v === "start") b = box(`<div class="lgh">${GLOBE}<div><b>Fiber Academy</b><span>Sign in</span></div></div>${btn(ic("badge") + "Sign in with company account", "lg", 'data-v="sso"', "wide")}<div class="or"><span>New hire without a company account?</span></div>
<div class="fld"><label>Temporary ID</label><input class="inp" id="lgid" placeholder="TMP-DAL-00000" value="${esc(LG.id || "")}"></div><div class="fld"><label>Password</label><input class="inp" id="lgpw" type="password" placeholder="One-time or your own password" value="${esc(LG.pw || "")}"></div>${err}${btn("Sign in", "lgtmp", "", "wide")}<span class="lnk" data-act="lg" data-v="forgot" style="align-self:center">Forgot password?</span>`);
  if (LG.v === "forgot") b = box(`<h3>Forgot your password?</h3><p class="sub">Ask your instructor or Admin. They reset it and you get a new one-time password. Your temporary ID stays the same.</p>${back}`);
  if (LG.v === "setpw") b = box(`<h3>Welcome, ${esc(u.first)}</h3><p class="sub">That one-time password works only once. Create your own password to finish signing in.</p><div class="fld"><label>New password</label><input class="inp" id="np1" type="password"></div><div class="fld"><label>Confirm password</label><input class="inp" id="np2" type="password"></div><small class="hint">At least 8 characters, with a letter and a number.</small>${err}${btn("Save password", "lgsetpw", "", "wide")}`);
  if (LG.v === "sso") b = box(`<h3>Company sign-in</h3><p class="sub">Demo: choose who is signing in.</p><div class="rows">${S.users.filter(x => ["Nia Brooks", "Test Three", "Ben Fox", "Lara Quinn", "Jane Doe"].includes(nm(x))).map(x => `<div class="row clk" data-act="lgsso" data-id="${x.id}">${av(nm(x), 30)}<div class="rm"><b>${nm(x)} · ${esc(x.email)}</b><span>${personasOf(x).length ? personasOf(x).map(roleL).join(" + ") : "First sign-in · no role yet"}</span></div>${ic("chev")}</div>`).join("")}</div>${back}`);
  if (LG.v === "role") b = box(`<h3>Hi ${esc(u.first)} — what's your role?</h3><p class="sub">Pick the role that fits your job. You get it straight away; Admin corrects it if it's wrong.</p><div class="fld"><label>Your role</label><select class="inp" id="lgrole">${SELF.map(r => `<option value="${r}">${roleL(r)} — ${r === "MENTOR" ? "field" : "classroom"}</option>`).join("")}</select></div><small class="hint">Administrator and Super User are given by an Administrator.</small>${btn("Continue", "lgroleok", "", "wide")}`);
  if (LG.v === "portal") b = lgPortal(u);
  const fi = S.users.find(x => x.tmp && ["sent", "slip", "nocontact"].includes(x.acct.status)), ti = S.users.find(x => x.tmp && x.acct.status === "in"), lk = S.users.find(x => x.tmp && x.acct.status === "locked");
  const demo = `<div class="lgdemo"><b>Try it</b>${fi ? `<span class="lnk" data-act="lgfill" data-id="${fi.id}">New hire · first sign-in (${esc(nm(fi))})</span>` : ""}${ti ? `<span class="lnk" data-act="lgfill" data-id="${ti.id}">Trainee on a temporary ID (${esc(nm(ti))})</span>` : ""}<span class="lnk" data-act="lg" data-v="sso">Company sign-in (no role yet, several roles)</span>${lk ? `<span class="lnk" data-act="lgfill" data-id="${lk.id}">Locked-out trainee</span>` : ""}<span class="lnk" data-act="go" data-to="#/roles">Admin view: review roles</span></div>`;
  return `<div class="lgpage"><div class="lgside"><div class="lgt">How people get in</div>${[["New hire without a company account", "The instructor or Admin issues a temporary ID + one-time password. They set their own password."], ["Choose a role", "At first sign-in, anyone with no role yet picks one from a dropdown and gets it straight away. Admin reviews and corrects."], ["Several roles", "A person can hold more than one role (e.g. an instructor also enrolled as a trainee) and switches between them. Only roles they hold are offered."], ["Company account arrives later", "Linked by the trainee, the instructor or Admin. History stays with the person."]].map(([x, t]) => `<div class="lgi"><b>${x}</b><span>${t}</span></div>`).join("")}${demo}</div><div class="lgmain">${b}</div></div>`; }
function lgPortal(u) { const ps = personasOf(u), p = ps.includes(LG.p) ? LG.p : ps[0], c = u.coh ? COH(u.coh) : null, d = c ? cday(c) : null;
  const sw = ps.length > 1 ? `<div class="psw" style="margin:0 0 12px">${ps.map(x => `<span class="${x === p ? "on" : ""}" data-act="lgsw" data-v="${x}">${ic(PIC[x], 14)}<em>${roleL(x)}</em></span>`).join("")}</div>` : "";
  const body = p === "TRAINEE" ? `<div class="eyebrow">Trainee dashboard</div><h3>Good morning, ${esc(u.first)}</h3>${c ? `<div class="mini" style="grid-template-columns:repeat(3,1fr);margin-top:10px">${sbox("Cohort", c.site, esc(c.name))}${sbox("Today", d.pre ? "Not started" : d.done ? "Complete" : `W${d.wk} · D${d.d}`, STAGES[c.stage])}${sbox("Progress", (u.prog || 0) + "%", "attendance " + (u.att || 100) + "%")}</div>${bar(u.prog || 0)}` : `<p class="sub">Your instructor adds you to your cohort — you'll see it here as soon as they do.</p>`}${mentorOf(u) ? (() => { const mq = S.mreqs.find(x => x.tid === u.id && x.status === "PENDING"); return `<div class="row" style="margin-top:10px">${av(nm(mentorOf(u)), 28)}<div class="rm"><span>Your mentor</span><b>${esc(nm(mentorOf(u)))}</b></div>${mq ? pill("a", "Change requested") : `<span class="lnk small" data-act="lgmr">Ask to change my mentor</span>`}</div>${LG.mr && !mq ? `<div class="fld"><label>Why would you like a different mentor?</label><input class="inp" id="lgmw" placeholder="e.g. Our schedules never line up"></div>${LG.err ? `<div class="notice r">${ic("warn")}<span>${LG.err}</span></div>` : ""}${btn(ic("send") + "Send to Admin", "lgmreq", "", "wide")}` : ""}`; })() : ""}`
    : `<div class="eyebrow">${roleL(p)} dashboard</div><h3>${roleL(p)}</h3><p class="sub">${p === "INSTRUCTOR" && cohortsOfTrainer(u).length ? "Your cohorts: " + cohortsOfTrainer(u).map(c => esc(c.name)).join(", ") + ". " : ""}In the live portal this opens the ${roleL(p)} dashboard with that role's permissions.</p>`;
  return `<div class="lgcard" style="max-width:520px">${sw}${body}<div class="m small" style="margin-top:12px">Signed in as ${esc(nm(u))} · ${prov(u) ? u.tmp : esc(u.email)} · roles: ${ps.map(roleL).join(", ")}</div><span class="lnk" data-act="lg" data-v="start" style="align-self:center;margin-top:8px">Sign out</span></div>`; }

function coTrainees(c) {
  const xs = members(c), st = c.stage;
  const rows = xs.map(u => { const [pc, pl] = TSL[u.ts] || TSL.ACTIVE, el = eligible(u), left = el.filter(x => !x[1]).length, m = mentorOf(u);
    return `<div class="row">${av(nm(u))}<div class="rm"><b>${nm(u)}</b><span>${prov(u) ? `<span class="tid">${u.tmp}</span>` : esc(u.email)} · mentor ${m ? esc(nm(m)) : '<span class="m">not linked</span>'}${personasOf(u).length > 1 ? " · also " + personasOf(u).filter(p => p !== "TRAINEE").map(roleL).join(", ") : ""}</span></div>
<div class="chips">${pill(pc, pl + (u.ts === "EXT" ? ` +${u.ext} wk` : ""))}${isOn(u) && st >= 3 ? (left ? pill("a", left + " rule" + (left > 1 ? "s" : "") + " left") : pill("g", "Eligible")) : ""}</div>
<div style="display:flex;gap:6px;flex-wrap:wrap">${isOn(u) ? btn("Graduate", "cograd", `data-id="${u.id}"`, "xs" + (left ? " gh" : "")) + btn("Move or extend", "comove", `data-id="${u.id}"`, "xs gh") + btn("Record exit", "coexit", `data-id="${u.id}"`, "xs gh dng") : ""}${btn(ic("dl") + "Record", "corec", `data-id="${u.id}"`, "xs gh")}${u.cert ? btn(ic("file") + "Certificate", "cocert", `data-id="${u.id}"`, "xs gh") : btn(ic("file") + "Certificate", "certgen", `data-id="${u.id}"`, "xs gh")}</div></div>`; }).join("");
  return `<div class="c">${ct("users", `Trainees · ${xs.length}`, btn(ic("plus") + "Add trainees", "coadd", `data-c="${c.id}"`, "xs"))}${rows || '<div class="empty">No trainees yet. Add trainees to get this cohort ready.</div>'}</div>`;
}
function coField(c) {
  const xs = inTraining(c).concat(members(c).filter(u => u.ts === "GRAD")), tg = fvTarget(c), ids = xs.map(u => u.id), N = S.fvset.obs;
  const ob = S.obs.filter(o => ids.includes(o.uid)).sort((a, b) => !!a.fb - !!b.fb || b.date.localeCompare(a.date)), f = fvSum(xs);
  return `<div class="c">${ct("cal", `Field visits · target ${tg} per trainee`, `<span class="m small">${N} observation forms + 1 trainee survey per visit · ${lnk("#/settings", "Settings")}</span>`)}
<div class="mini" style="margin-bottom:10px">${sbox("Visits", f.vs, `${plural(xs.length, "trainee")}`)}${sbox("Observation forms", `${f.obs}/${f.need}`, pct(f.obs, f.need) + "% done", f.obs < f.need ? "neg" : "")}${sbox("Trainee surveys", `${f.sv}/${f.vs}`, pct(f.sv, f.vs) + "% done", f.sv < f.vs ? "neg" : "")}${sbox("Field attendance", "Trainee", "records it · " + "pending confirmation")}</div>
<div class="tw2" style="max-height:none"><table><tr><th>Trainee</th><th>Mentor</th><th>Visits</th><th>Observation forms</th><th>Surveys</th><th></th></tr>${xs.map(u => { const g = fvSum([u]), m = mentorOf(u); return `<tr><td><b style="white-space:nowrap">${nm(u)}</b></td><td>${m ? esc(nm(m)) : '<span class="m">Not linked</span>'} <span class="lnk small" data-act="mlfix" data-id="${u.id}">${m ? "Correct" : "Link"}</span></td><td>${g.vs} / ${tg}</td><td class="${g.obs < g.need ? "neg" : ""}">${g.obs}/${g.need}</td><td class="${g.sv < g.vs ? "neg" : ""}">${g.sv}/${g.vs}</td><td><span class="lnk small" data-act="dl" data-v="t" data-id="${u.id}" data-go="over">Report</span></td></tr>`; }).join("") || '<tr><td colspan="6" class="m">No trainees yet.</td></tr>'}</table></div></div>
<div class="c">${ct("clip", "Observation forms · feedback", ob.filter(o => !o.fb).length ? pill("a", ob.filter(o => !o.fb).length + " need feedback") : pill("g", "All answered"))}<p class="sub" style="margin:-6px 0 6px">Coaching notes from mentors — no pass or fail. Your feedback is emailed to the mentor.</p>
${ob.map(o => `<div class="row">${av(nm(U(o.uid)))}<div class="rm"><b>${nm(U(o.uid))}</b><span>${esc(nm(U(o.mentor)))} · ${fdy(D(o.date))} · average ${o.avg} of 5</span><span style="display:block;color:var(--navy);margin-top:3px">${esc(o.note)}</span>
${o.fb ? `<span style="display:block;margin-top:6px;background:#f6f7f8;border-radius:10px;padding:7px 10px"><b style="display:inline;font-size:12px">Feedback from ${esc(o.fb.by)}:</b> ${esc(o.fb.text)}</span>` : ""}</div>${o.fb ? "" : btn("Give feedback", "cofb", `data-id="${o.id}"`, "xs")}</div>`).join("") || '<div class="empty">No observation forms yet — they arrive once field visits start.</div>'}</div>`;
}
function coSetup(c) {
  const t = tplOf(c), cl = c.closures.slice().sort((a, b) => a.date.localeCompare(b.date)), tr = trainersOf(c);
  return `<div class="g g2" style="align-items:start">
<div class="c">${ct("plan", "Program template")}<div class="row" style="border-top:none"><span class="ico">${ic("plan")}</span><div class="rm"><b>${esc(t.name)}${t.version ? " · v" + t.version : ""}</b><span>${liveWeeks(t).length} weeks · 5 days a week · ${t.fv || 0} field visits</span></div></div>${btn("Change template for this cohort", "cotpl", `data-c="${c.id}"`, "xs gh")}</div>
<div class="c">${ct("users", `Trainers · ${tr.length}`)}${tr.map(x => `<div class="row">${av(nm(x.u))}<div class="rm"><b>${nm(x.u)}</b><span>${esc(x.u.email)}${x.v ? ` · ${fdy(D(x.v.from))} – ${fdy(D(x.v.to))} · keeps ${cohortsOfTrainer(x.u).filter(y => y.id !== c.id).map(y => esc(y.name)).join(", ") || "their other access"}` : ""}</span></div>${pill(x.kind === "Lead" ? "g" : x.kind === "Temporary" ? "a" : "x", x.kind)}${x.kind === "Co-trainer" ? btn("Make lead", "cotrlead", `data-c="${c.id}" data-id="${x.u.id}"`, "xs gh") + `<span class="ib s" data-act="cotrrm" data-c="${c.id}" data-id="${x.u.id}" title="Remove">${ic("trash")}</span>` : x.kind === "Temporary" ? btn("End", "cotmpend", `data-c="${c.id}" data-id="${x.u.id}" data-f="${x.v.from}"`, "xs gh dng") : ""}</div>`).join("")}
<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">${btn(ic("plus") + "Add trainer", "cotrn", `data-c="${c.id}"`, "xs")}${btn(ic("clock") + "Assign temporarily", "cotmp", `data-c="${c.id}"`, "xs gh")}</div></div>
<div class="c">${ct("layers", `Trainings added to this cohort · ${c.extra.length}`)}<p class="sub" style="margin:-6px 0 6px">On top of the template — only this cohort gets them.</p>${c.extra.map((x, i) => `<div class="row"><span class="ico">${ic("layers")}</span><div class="rm"><b>${esc((MOD(x.mod) || {}).name || x.mod)}</b><span>Week ${x.wk} · Day ${x.d} · ${esc((CRS((MOD(x.mod) || {}).courseId) || {}).name || "")}</span></div><span class="ib s" data-act="cotrnrm" data-c="${c.id}" data-i="${i}" title="Remove">${ic("trash")}</span></div>`).join("")}
<div style="margin-top:10px">${btn(ic("plus") + "Add training", "coxtra", `data-c="${c.id}"`, "xs gh")}</div></div>
<div class="c">${ct("cal", "One-off closures", OPEN("Needed? To confirm"))}<p class="sub" style="margin:-6px 0 6px">Cancels a training day (weather, site access). The client hasn't confirmed this is needed, so it's kept minimal.</p>${cl.map(x => `<div class="row"><span class="ico red">${ic("warn")}</span><div class="rm"><b>${fd(D(x.date))}</b><span>${esc(x.why)}</span></div><span class="ib s" data-act="cocloserm" data-c="${c.id}" data-d="${x.date}" title="Remove">${ic("trash")}</span></div>`).join("")}
<div style="margin-top:10px">${btn(ic("plus") + "Add a closure", "coclose", `data-c="${c.id}"`, "xs gh")}</div></div></div>`;
}
function userModal(u) { const n = !u; u = u || { first: "", last: "", email: "", emp: "", role: "PENDING", personas: [], site: "Dallas", status: "ACTIVE" }; const self = u.id === 1, pv = prov(u);
  S.ui.urs = n ? (S.ui.urs || []) : (S.ui._uid === u.id ? S.ui.urs : personasOf(u).slice()); S.ui._uid = u.id || null; const mode = S.ui.umode || "ATT";
  const sub = n ? "Look up the person by ATTUID — name, title and site come from the company directory. New hires without one get a temporary ID." : `${pv ? u.tmp + " · temporary ID" : u.email}${u.status === "ACTIVE" && u.seen != null ? " · last sign-in " + (u.seen ? u.seen + (u.seen === 1 ? " day ago" : " days ago") : "today") : u.status === "ACTIVE" ? " · not signed in yet" : ""}`;
  const chain = n ? [] : supChain(u), trn = n ? [] : cohortsOfTrainer(u);
  modal(mh(pv ? "lock" : "users", n ? "New user" : nm(u), sub) + `<div class="mb">
${n ? `<div class="seg" style="align-self:flex-start"><span class="${mode === "ATT" ? "on" : ""}" data-act="umode" data-v="ATT">Has an ATTUID</span><span class="${mode === "TMP" ? "on" : ""}" data-act="umode" data-v="TMP">No ATTUID yet · temporary ID</span></div>` : ""}
${n && mode === "ATT" ? attLook("uuid", "ATTUID", "", "", "Name, title and site fill in from WebPhone") : ""}
${n && mode === "TMP" ? `<div class="g g2"><div class="fld"><label>First name</label><input id="uf"></div><div class="fld"><label>Last name</label><input id="ul"></div></div><div id="nures"></div><div class="g g2"><div class="fld"><label>Site</label><select id="usite">${SITES.map(s => `<option>${s[0]}</option>`).join("")}</select></div><div class="fld"><label>Personal email or mobile (optional)</label><input id="ucontact" placeholder="For the one-time password"></div></div><div class="note">No ATTUID means no directory record, so the name is typed here. A temporary ID and one-time password are issued; link the ATTUID later and nothing is lost.</div>` : ""}
${!n ? (pv ? `<div class="g g2"><div class="fld"><label>First name</label><input id="uf" value="${esc(u.first)}"></div><div class="fld"><label>Last name</label><input id="ul" value="${esc(u.last)}"></div></div>` + idBox(u) : `<div class="mini" style="grid-template-columns:repeat(3,1fr)">${sbox("ATTUID", esc(u.emp), esc(u.email))}${sbox("Name", esc(nm(u)), "from WebPhone")}${sbox("Title", esc((dirOf(u.emp) || {}).title || "—"), esc(u.site))}</div>`) : ""}
${u.fromTmp ? `<div class="lrow"><i class="ldot g"></i><span class="lt">Started on temporary ID <span class="tid">${u.fromTmp}</span><small>Linked to ${esc(u.email)} by ${esc(u.linkedBy)} ${u.linkedAgo ? u.linkedAgo + " days ago" : "today"} · all progress carried over</small></span></div>` : ""}
<div class="fld"><label>Roles${n ? " (optional — leave empty and they pick at first sign-in)" : ""}</label><div id="urbox">${roleChips(S.ui.urs, self)}</div><small class="hint">A person can hold several roles. ${self ? "You can't change your own roles." : "Administrator and Super User need a reason."}</small></div>
${!self ? `<div class="fld"><label>Reason (needed for Administrator or Super User)</label><input id="ureason" placeholder="e.g. Moved to the program office"></div>` : ""}
${!n ? `<div class="fld"><label>Reporting line · from WebPhone ${OPEN("Pending technical check")}</label>${chain.map((d, i) => `<div class="lrow"><i class="ldot ${i ? "t" : "g"}"></i><span class="lt">${esc(d.name)}<small>${esc(d.title)} · ${d.uid}@${COMPANY_DOMAIN}${!i && u.supOv ? " · set by Admin" : ""}</small></span></div>`).join("") || '<span class="m small">No directory record yet.</span>'}<span class="lnk small" data-act="supov" data-id="${u.id}">${u.supOv ? "Change override" : "Override"}</span>${u.supOv ? ` · <span class="lnk small" data-act="supclr" data-id="${u.id}">Use WebPhone again</span>` : ""}</div>` : ""}
${trn.length ? `<div class="note">Trainer on ${trn.map(c => esc(c.name)).join(", ")} — temporary assignments never remove access to their own cohorts.</div>` : ""}
${!n && u.coh ? `<div class="note">Trainee in ${esc(COH(u.coh).name)} · ${TSL[u.ts][1]} ${lnk("#/cohorts/" + u.coh, "Open cohort")}</div>` : ""}</div>
<div class="mf">${!n && !self ? (u.status === "ACTIVE" ? btn("Deactivate", "uoff", `data-id="${u.id}"`, "gh dng") : btn("Reactivate", "uon", `data-id="${u.id}"`, "gh")) : ""}${!n && personasOf(u).includes("TRAINEE") ? btn("Open trainee view", "asuser", `data-id="${u.id}"`, "gh") : ""}<span style="margin-right:auto"></span><span class="btn gh" data-act="close">Cancel</span>${btn(n ? (mode === "TMP" ? "Create and issue temporary ID" : "Create") : "Save", "usave", `data-id="${u.id || ""}"`)}</div>`);
  if (n) setTimeout(() => { const i = document.getElementById(mode === "TMP" ? "uf" : "uuid"); if (i) i.focus(); }, 0); }
function nuResults() { const k = (val("uf") + " " + val("ul")).trim().toLowerCase(); if (k.length < 3) return "";
  const xs = S.users.filter(u => prov(u) && nm(u).toLowerCase().includes(k)).slice(0, 3);
  return xs.length ? `<div class="notice t" style="align-items:flex-start">${ic("lock")}<span style="flex:1"><b>Already has a temporary ID.</b> No need for another one.${xs.map(u => `<span style="display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap">${av(nm(u), 26)}<b>${nm(u)}</b><span class="tid">${u.tmp}</span><span class="m small">${u.coh ? esc(COH(u.coh).name) : ""} · issued by ${esc(u.tmpBy)}</span><span class="lnk" data-act="uedit" data-id="${u.id}">Open</span></span>`).join("")}</span></div>` : ""; }
function idBox(u) { const a = u.acct, c = u.coh ? COH(u.coh) : null;
  return `<div class="idbox"><div class="idh"><span class="ico">${ic("lock")}</span><div class="rm"><span>Temporary ID</span><b class="tid big">${u.tmp}</b></div>${pill(AST[a.status][0], AST[a.status][1])}</div>
<div class="mini" style="grid-template-columns:repeat(3,1fr)">${sbox("Issued by", esc(u.tmpBy || "Instructor"), u.tmpOn || "")}${sbox("Cohort", c ? esc(c.site) : "—", c ? esc(c.name) : "Not in a cohort")}${sbox("ATTUID", "Not linked yet", "link it when it arrives")}</div>
<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">${u.status === "ACTIVE" ? btn(ic("badge") + "Link ATTUID", "alink", `data-id="${u.id}"`, "xs") + btn(ic("file") + "Print slip", "slip1", `data-id="${u.id}"`, "xs gh") + btn(ic("refresh") + "Reset password", "areset", `data-id="${u.id}"`, "xs gh") : ""}</div></div>`; }

/* ================= review comments (same as the other prototypes) ================= */
const FB = {
  on: false, KEY: "fa-admin-feedback-v1",
  list() { try { return JSON.parse(localStorage.getItem(this.KEY)) || []; } catch (e) { return []; } }, store(a) { try { localStorage.setItem(this.KEY, JSON.stringify(a)); } catch (e) {} },
  path(el) { const w = document.getElementById("wrap"), p = []; while (el && el !== w) { const par = el.parentElement; if (!par) return null; p.unshift([...par.children].indexOf(el)); el = par; } return el === w ? p.join(".") : null; },
  find(p) { let el = document.getElementById("wrap"); if (!el) return null; if (p === "") return el; for (const i of p.split(".")) el = el && el.children[+i]; return el || null; },
  pins() { document.querySelectorAll(".fbpin").forEach(x => x.remove()); const sc = document.getElementById("sc"); if (!sc) return; const sr = sc.getBoundingClientRect();
    this.list().forEach((f, i) => { if (f.route !== location.hash) return; const el = this.find(f.path); if (!el) return; const r = el.getBoundingClientRect(), d = document.createElement("div");
      d.className = "fbpin" + (f.resolved ? " res" : ""); d.textContent = i + 1; d.title = f.text; d.style.left = (r.left - sr.left + Math.min(r.width - 14, f.rx * r.width) - 6) + "px"; d.style.top = (r.top - sr.top + sc.scrollTop + Math.min(r.height - 14, f.ry * r.height) - 20) + "px"; sc.appendChild(d); }); },
  pop(h, x, y) { this.closePop(); const d = document.createElement("div"); d.className = "fbpop"; d.id = "fbpop"; d.innerHTML = h; d.style.left = Math.max(10, Math.min(innerWidth - 340, x + 10)) + "px"; d.style.top = Math.max(10, Math.min(innerHeight - 300, y + 10)) + "px"; document.body.appendChild(d); const t = d.querySelector("textarea"); if (t) t.focus(); },
  closePop() { const p = document.getElementById("fbpop"); if (p) p.remove(); },
  add(el, e) { const p = this.path(el); if (p === null) return; const r = el.getBoundingClientRect(); this._p = { path: p, rx: (e.clientX - r.left) / r.width, ry: (e.clientY - r.top) / r.height, label: (el.innerText || "").trim().replace(/\s+/g, " ").slice(0, 70) };
    this.pop(`<b>Add feedback</b><div class="m">On: “${esc(this._p.label)}”</div><textarea id="fbtxt" placeholder="What should change here?"></textarea><input id="fbname" placeholder="Your name" value="${esc(localStorage.getItem("fa-fb-name") || "")}"><div style="display:flex;gap:8px;margin-top:10px;justify-content:flex-end"><span class="btn xs gh" data-fb="cancel">Cancel</span><span class="btn xs" data-fb="save">Save comment</span></div>`, e.clientX, e.clientY); },
  panel(refresh) { const ex = document.getElementById("fbpanel"); if (ex) { ex.remove(); if (!refresh) return; } else if (refresh) return;
    const a = this.list(), d = document.createElement("div"); d.className = "fbpanel"; d.id = "fbpanel";
    d.innerHTML = `<div class="h">${ic("msg")}<b>Comments</b><span class="m small">${a.filter(f => !f.resolved).length} open · ${a.length} total</span><span class="ib s" style="margin-left:auto" data-fb="close">${ic("x")}</span></div>
<div class="bd">${a.map((f, i) => `<div class="fbi ${f.resolved ? "res" : ""}"><div class="top3"><span class="n">${i + 1}</span><b style="color:var(--navy)">${esc(f.name)}</b><span>· ${esc(f.route)}</span></div><p>${esc(f.text)}</p><div style="display:flex;gap:6px;margin-top:8px"><span class="btn xs gh" data-fb="goto" data-id="${f.id}">Show</span><span class="btn xs gh" data-fb="res" data-id="${f.id}">${f.resolved ? "Reopen" : "Resolve"}</span><span class="btn xs gh" data-fb="del" data-id="${f.id}">Delete</span></div></div>`).join("") || '<div class="empty">Turn on <b>Feedback mode</b> and click anything.</div>'}</div>
<div class="fbshare"><div class="lbl" style="margin:0 0 4px">${ic("send")}Share comments</div><p class="m small">Download your comments and send the file; others click <b>Import</b>. Comments are merged.</p><div class="fbsh-b"><span class="btn xs" data-fb="export">${ic("dl")}Download comments (${a.length})</span><span class="btn xs gh" data-fb="import">${ic("up")}Import comments</span></div></div>`;
    document.body.appendChild(d); },
  handle(t) { const k = t.dataset.fb, id = t.dataset.id, a = this.list();
    if (k === "cancel") return this.closePop(); if (k === "close") return this.panel();
    if (k === "save") { const x = document.getElementById("fbtxt").value.trim(), n = document.getElementById("fbname").value.trim() || "Reviewer"; if (!x) return toast("Write a comment first", "warn"); localStorage.setItem("fa-fb-name", n);
      a.push(Object.assign({ id: "fba" + Date.now(), app: "admin", route: location.hash, text: x, name: n, ts: new Date().toISOString(), resolved: false }, this._p)); this.store(a); this.closePop(); render(); return toast("Comment saved", "msg"); }
    if (k === "res") { const f = a.find(z => z.id === id); f.resolved = !f.resolved; f.updatedAt = new Date().toISOString(); this.store(a); render(); return this.panel(true); }
    if (k === "del") { if (!confirm("Delete this comment?")) return; this.store(a.filter(f => f.id !== id)); render(); return this.panel(true); }
    if (k === "goto") { location.hash = a.find(z => z.id === id).route; return; }
    if (k === "export") { dl(JSON.stringify({ app: "fiber-academy-admin-prototype", exportedAt: new Date().toISOString(), comments: a }, null, 2), "fiber-admin-feedback.json", "application/json"); return toast("Comments downloaded", "dl"); }
    if (k === "import") { const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".json"; inp.multiple = true; inp.onchange = () => Promise.all([...inp.files].map(f => f.text())).then(ts => { const m = new Map(this.list().map(x => [x.id, x])); let n = 0;
      ts.forEach(tx => { try { const j = JSON.parse(tx); (Array.isArray(j) ? j : j.comments || []).forEach(c => { if (c && c.id && c.text && c.route) { const cur = m.get(c.id); if (!cur || (c.updatedAt || c.ts) > (cur.updatedAt || cur.ts)) { m.set(c.id, c); n++; } } }); } catch (e) {} }); this.store([...m.values()]); render(); this.panel(true); toast(`Imported ${n} comment${n === 1 ? "" : "s"}`); }); inp.click(); } }
};

/* ================= render ================= */
const VIEWS = { dashboard: vDashboard, cohorts: a => vCohorts(a), signin: vSignin, mentors: vMentors, certs: vCerts, settings: vSettings, reports: vReports2, catalog: vCatalog, templates: a => vTemplates(a), holidays: vHolidays, forms: vForms, resources: vResources, users: vUsers, roles: vRoles, rules: vRules, audit: vAudit };
let lastKey = "";
function render() {
  const { r, a } = parse(), v = VIEWS[r] || vDashboard, old = document.getElementById("sc"), keep = location.hash === lastKey && old ? old.scrollTop : 0, fbn = FB.list().filter(f => !f.resolved).length;
  document.getElementById("root").innerHTML = (r === "login" ? vLogin() : shell(r, v(a))) + `<div class="pbar"><span class="tag">ADMINISTRATOR PROTOTYPE</span><span>Today: <b>${fd(TODAY)}</b></span><span style="margin-left:auto"></span><span class="pb-btn fb ${FB.on ? "on" : ""}" data-act="fbmode">${ic("msg")}${FB.on ? "Feedback mode ON" : "Feedback mode"}</span><span class="pb-btn" data-act="fbpanel">${ic("clip")}Comments${fbn ? " · " + fbn : ""}</span><span class="pb-btn" data-act="go" data-to="#/login">${ic("lock")}Sign-in demo</span>${r === "login" ? `<span class="pb-btn" data-act="go" data-to="#/requests">${ic("badge")}Back to Admin</span>` : ""}<span class="pb-btn" data-act="reset">${ic("refresh")}Reset</span></div>`;
  const sc = document.getElementById("sc"); if (sc) sc.scrollTop = keep; lastKey = location.hash;
  if (q) { const i = document.getElementById("gq"); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }
  save(); FB.pins();
}
function modal(h, wide) { closeModal(); const d = document.createElement("div"); d.className = "ovl"; d.id = "ovl"; d.innerHTML = `<div class="modal ${wide ? "wide" : ""}">${h}</div>`; d.onclick = e => { if (e.target === d) closeModal(); }; document.body.appendChild(d); }
function closeModal() { const o = document.getElementById("ovl"); if (o) o.remove(); }
const mh = (i, t, s) => `<div class="mh"><span class="ico">${ic(i, 20)}</span><div><h3>${t}</h3><p>${s || ""}</p></div><span class="ib s x" data-act="close">${ic("x")}</span></div>`;
function toast(m, i = "check") { let t = document.getElementById("toasts"); if (!t) { t = document.createElement("div"); t.id = "toasts"; t.className = "toasts"; document.body.appendChild(t); } const e = document.createElement("div"); e.className = "toast"; e.innerHTML = ic(i) + `<span>${m}</span>`; t.appendChild(e); setTimeout(() => e.remove(), 3400); }
const dl = (txt, name, type) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], { type })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); };
const toCSV = rows => rows.map(r => r.map(v => `"${String(v == null ? "" : v).replace(/"/g, '""')}"`).join(",")).join("\r\n");
const val = id => (document.getElementById(id) || {}).value || "";
const repaint = html => { const m = document.querySelector("#ovl .modal"); if (m) m.innerHTML = html; };
const emailOk = e => /^[^@\s]+@att\.com$/.test(e);

/* ---------- actions ---------- */
function moveLesson(lid, mid) { const l = L(lid), old = MOD(l.mod); if (old) { old.lessons = old.lessons.filter(x => x !== lid); touch(old.id); } l.mod = mid || ""; const m = MOD(mid); if (m && !m.lessons.includes(lid)) { m.lessons.push(lid); touch(mid); } }
function assignRole(u, r) { u.role = r; audit("Assigned a role", `${nm(u)} → ${roleL(r)}`); }
const A = {
  go: d => { closeModal(); q = ""; if (d.f) S.ui.form = d.f; if (d.c) { S.ui.csel = d.c; S.ui.cpage = 1; } if (d.t) S.ui.tpl = d.t; if (d.cal) { S.ui.cal = d.cal; S.ui.yr = +d.yr || S.ui.yr; } if (d.u) { S.ui.utab = d.u; S.ui.urole = ""; S.ui.uidf = ""; S.ui.upage = 1; } if (d.r) { S.ui.rrole = d.r; S.ui.rmpage = 1; } if (d.tf) S.ui.tf = d.tf; if (d.rp) S.ui.rptab = d.rp; if (d.arf) S.ui.arf = d.arf; S.ui.bell = false; nav(d.to); },
  close: closeModal,
  reset: () => { if (confirm("Reset all demo data?")) { localStorage.removeItem(KEY); fresh(); render(); toast("Demo data reset"); } },
  fbmode: () => { FB.on = !FB.on; document.body.classList.toggle("fbmode", FB.on); FB.closePop(); render(); }, fbpanel: () => FB.panel(),
  /* catalog */
  csel: d => { S.ui.csel = d.v; S.ui.cpage = 1; nav("#/catalog"); }, cpg: d => { S.ui.cpage = Math.max(1, +d.v); render(); },
  crsnew: () => modal(mh("layers", "New course", "Add modules and lessons after it's created") + `<div class="mb"><div class="g g2"><div class="fld"><label>Course name</label><input id="cn" placeholder="e.g. Advanced Splicing"></div><div class="fld"><label>Code</label><input id="cc" placeholder="e.g. SPL-210"></div></div><div class="fld"><label>Description</label><input id="cdsc" placeholder="One line about what it covers"></div></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span>${btn("Create course", "crsnewok")}</div>`),
  crsnewok: () => { const n = val("cn").trim(), code = val("cc").trim().toUpperCase(); if (!n) return toast("Course name is needed", "warn"); if (S.courses.some(c => c.name.toLowerCase() === n.toLowerCase())) return toast("A course with this name exists", "warn"); if (code && S.courses.some(c => c.code === code)) return toast("That code is already used", "warn");
    const id = "c" + Date.now(); S.courses.push({ id, name: n, code: code || "NEW-" + (S.courses.length + 1), desc: val("cdsc").trim() }); S.modules.push({ id: "M" + Date.now(), courseId: id, name: "Module 1", lessons: [] }); S.ui.csel = id; audit("Created a course", n); closeModal(); render(); toast("Course created — add lessons to its first module"); },
  crsdel: d => { const c = CRS(d.c); if (!confirm(`Delete course "${c.name}"?`)) return; S.courses = S.courses.filter(x => x.id !== d.c); S.tpls.forEach(t => W(t).forEach(w => { if (w.course === d.c) w.course = ""; })); S.ui.csel = S.courses[0].id; audit("Deleted a course", c.name); render(); },
  madd: d => { S.modules.push({ id: "M" + Date.now(), courseId: d.c, name: "New module", lessons: [] }); audit("Added a module", `${CRS(d.c).name} › New module`); render(); toast("Module added — name it and add lessons"); },
  mup: d => { const m = MOD(d.m), sib = courseMods(m.courseId), i = sib.indexOf(m); if (i < 1) return; const a = S.modules.indexOf(sib[i - 1]), b = S.modules.indexOf(m); [S.modules[a], S.modules[b]] = [S.modules[b], S.modules[a]]; render(); },
  mdel: d => { const m = MOD(d.m), u = modUses(m.id); if (!confirm(`Delete module "${m.name}"?${m.lessons.length ? `\n${m.lessons.length} lessons go to “Not in a course”.` : ""}${u.length ? `\nIt's removed from ${u.length} template day${u.length > 1 ? "s" : ""} (as a draft you publish).` : ""}`)) return;
    m.lessons.forEach(id => { const l = L(id); if (l) l.mod = ""; }); S.tpls.forEach(t => { if (W(t).some(w => w.days.some(x => x.mods.includes(m.id)))) ensureDraft(t).forEach(w => w.days.forEach(x => { x.mods = x.mods.filter(y => y !== m.id); })); });
    S.modules = S.modules.filter(x => x !== m); audit("Deleted a module", m.name); render(); toast("Module deleted"); },
  lup: d => { const a = MOD(d.m).lessons, i = +d.i; if (i) [a[i - 1], a[i]] = [a[i], a[i - 1]]; touch(d.m); render(); },
  lrem: d => { const m = MOD(d.m), id = m.lessons.splice(+d.i, 1)[0], l = L(id); if (l) l.mod = ""; touch(m.id); audit("Removed a lesson from a module", `${l ? l.title : id} · ${m.name}`); render(); toast("Removed — it's in “Not in a course”"); },
  lnew: d => lessonModal(null, d.m), ledit: d => { q = ""; render(); lessonModal(L(d.id)); },
  lsave: d => { const t = val("lt").trim(), min = Math.round(+val("lmin")), code = val("lcode").trim(), mod = val("lmod");
    if (!t) return toast("A lesson needs a title", "warn"); if (!(min >= 5 && min <= 600)) return toast("Minutes must be between 5 and 600", "warn");
    if (code && S.lessons.some(x => x.code === code && x.id !== d.id)) return toast(`Course number ${code} is already used by “${S.lessons.find(x => x.code === code).title}”`, "warn");
    let l = d.id ? L(d.id) : null; if (!l) { l = { id: "L" + Date.now(), mod: "" }; S.lessons.push(l); }
    Object.assign(l, { title: t, type: val("lty"), min, code, region: val("lreg"), link: val("llink").trim() }); if (l.mod !== mod) moveLesson(l.id, mod); else touch(l.mod);
    audit(d.id ? "Updated a lesson" : "Created a lesson", `${t}${mod ? " · " + MOD(mod).name : ""}`); closeModal(); render(); toast(d.id ? "Saved" : "Lesson created"); },
  ldel: d => { const l = L(d.id), u = l.mod ? modUses(l.mod) : []; if (!confirm(`Delete “${l.title}”?${u.length ? "\nIt's removed from its module; templates using it are marked for republishing." : ""}`)) return; moveLesson(l.id, ""); S.lessons = S.lessons.filter(x => x !== l); audit("Deleted a lesson", l.title); closeModal(); render(); toast("Lesson deleted"); },
  lpick: d => { S.ui.psel = {}; S.ui.pq = ""; S.ui.pm = d.m; modal(lessonPicker(d.m), true); },
  psel: d => { S.ui.psel[d.id] = !S.ui.psel[d.id]; repaint(lessonPicker(S.ui.pm)); },
  lpickok: d => { const ids = Object.keys(S.ui.psel).filter(k => S.ui.psel[k]); if (!ids.length) return toast("Pick at least one lesson", "warn"); ids.forEach(id => moveLesson(id, d.m)); S.ui.psel = {}; audit("Added lessons to a module", `${ids.length} → ${MOD(d.m).name}`); closeModal(); render(); toast(`${ids.length} added`); },
  limport: () => lessonImport(1),
  lcheck: () => { const mods = S.modules; LIMP = val("lcsv").split(/\r?\n/).slice(1).filter(Boolean).map(l => { const p = l.split(","), [title, type, min, code] = p.map(x => (x || "").trim()), modName = p.slice(4).join(",").trim(), m = mods.find(x => x.name.toLowerCase() === modName.toLowerCase());
    const r = { title, type: (type || "").toLowerCase(), min: +min || 0, code, modName: m ? m.name : "", mid: m ? m.id : "" };
    if (!title) r.err = "Missing title"; else if (!TYL[r.type]) r.err = "Type must be el, lab or act"; else if (!(r.min >= 5 && r.min <= 600)) r.err = "Minutes 5–600"; r.dup = code && S.lessons.find(x => x.code === code); return r; }); lessonImport(2); },
  limpok: () => { let n = 0, up = 0; LIMP.filter(r => !r.err).forEach(r => { let l = r.dup; if (l) up++; else { l = { id: "L" + Date.now() + n, mod: "", region: "", link: "" }; S.lessons.push(l); n++; } Object.assign(l, { title: r.title, type: r.type, min: r.min, code: r.code }); if (r.mid) moveLesson(l.id, r.mid); });
    audit("Imported lessons", `${n} created, ${up} updated, ${LIMP.filter(r => r.err).length} skipped`); closeModal(); render(); toast(`${n} created · ${up} updated`); },
  /* templates */
  tplsel: d => { S.ui.tpl = d.v; S.ui.wk = 1; S.ui.day = 1; render(); },
  tnew: () => modal(mh("copy", "New program template", "Starts as a copy you can change; cohorts can use it once published") + `<div class="mb"><div class="fld"><label>Name</label><input id="tn" placeholder="e.g. Repair Technician Track"></div><div class="fld"><label>Who it's for</label><input id="td" placeholder="e.g. 6 weeks · repair technicians"></div><div class="fld"><label>Start from</label><select id="tb">${S.tpls.map(t => `<option value="${t.id}">${esc(t.name)}</option>`).join("")}<option value="">Blank (1 week)</option></select></div></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span>${btn("Create draft", "tnewok")}</div>`),
  tnewok: () => { const n = val("tn").trim(); if (!n) return toast("Name is needed", "warn"); if (S.tpls.some(t => t.name.toLowerCase() === n.toLowerCase())) return toast("A template with this name exists", "warn"); const base = S.tpls.find(t => t.id === val("tb"));
    const weeks = base ? clone(W(base)) : [{ n: 1, title: "Week 1", theme: "", course: "", days: [1, 2, 3, 4, 5].map(i => ({ n: i, type: "train", title: "Day " + i, tbc: true, mods: [] })) }];
    const t = { id: "T" + Date.now(), fv: base ? base.fv || 0 : 0, name: n, desc: val("td").trim(), version: 0, published: "", by: "", weeks: [], draft: { weeks }, changed: false, inUse: 0 }; S.tpls.push(t); S.ui.tpl = t.id; S.ui.wk = 1; S.ui.day = 1; audit("Created a program template", n); closeModal(); render(); toast("Draft template created"); },
  pwk: d => { S.ui.wk = +d.v; S.ui.day = 1; nav("#/templates"); }, pday: d => { S.ui.day = +d.v; render(); },
  pedit: () => { ensureDraft(); render(); toast("Draft created — changes save as you go"); },
  pdiscard: () => { const t = TPL(); if (!confirm(t.version ? "Discard all draft changes?" : "Delete this unpublished template?")) return; if (!t.version) { S.tpls = S.tpls.filter(x => x !== t); S.ui.tpl = S.tpls[0].id; } else t.draft = null; audit("Discarded a template draft", t.name); render(); },
  gatet: () => { S.rules.gating = S.rules.gating === "DAY" ? "PREREQ" : "DAY"; audit("Updated a rule", "Sequential gating " + (S.rules.gating === "DAY" ? "off" : "on")); render(); toast("Saved · applies from tomorrow"); },
  ptbc: () => { pmut((w, d) => d.tbc = !d.tbc); render(); },
  wup: d => { const ws = ensureDraft(), i = +d.v - 1; if (i < 1) return; [ws[i - 1], ws[i]] = [ws[i], ws[i - 1]]; ws.forEach((w, k) => w.n = k + 1); S.ui.wk = i; render(); },
  wadd: () => { const ws = ensureDraft(); ws.push({ n: ws.length + 1, title: "New week", theme: "", course: "", days: [1, 2, 3, 4, 5].map(i => ({ n: i, type: "train", title: "Day " + i, tbc: true, mods: [] })) }); S.ui.wk = ws.length; S.ui.day = 1; render(); },
  wdel: () => { const ws = ensureDraft(); if (!confirm(`Remove Week ${S.ui.wk} from this template?`)) return; ws.splice(S.ui.wk - 1, 1); ws.forEach((w, k) => w.n = k + 1); S.ui.wk = Math.min(S.ui.wk, ws.length); S.ui.day = 1; render(); },
  dmup: d => { pmut((w, x) => { const i = +d.i; if (i) [x.mods[i - 1], x.mods[i]] = [x.mods[i], x.mods[i - 1]]; }); render(); },
  dmdel: d => { pmut((w, x) => x.mods.splice(+d.i, 1)); render(); },
  mpick: () => { S.ui.psel = {}; S.ui.pq = ""; modal(modPicker(), true); },
  msel: d => { S.ui.psel[d.id] = !S.ui.psel[d.id]; repaint(modPicker()); },
  mpickok: () => { const ids = Object.keys(S.ui.psel).filter(k => S.ui.psel[k]); if (!ids.length) return toast("Pick at least one module", "warn"); pmut((w, x) => { ids.forEach(id => { if (!x.mods.includes(id)) x.mods.push(id); }); x.type = "train"; x.tbc = false; if (!w.course) w.course = MOD(ids[0]).courseId; });
    S.ui.psel = {}; audit("Placed modules on a day", `${ids.length} → ${TPL().name} W${S.ui.wk}·D${S.ui.day}`); closeModal(); render(); toast(`${ids.length} module${ids.length > 1 ? "s" : ""} added`); },
  pcopy: () => modal(mh("copy", `Copy Week ${S.ui.wk} · Day ${S.ui.day} to…`, "The target day's modules are replaced") + `<div class="mb"><div class="g g2"><div class="fld"><label>Week</label><select id="cpw">${W().map(w => `<option value="${w.n}">Week ${w.n}</option>`).join("")}</select></div><div class="fld"><label>Day</label><select id="cpd">${[1, 2, 3, 4, 5].map(x => `<option>${x}</option>`).join("")}</select></div></div></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span>${btn("Copy", "pcopyok")}</div>`),
  pcopyok: () => { const ws = ensureDraft(), src = ws[S.ui.wk - 1].days[S.ui.day - 1], tw = +val("cpw"), td = +val("cpd"), t = ws[tw - 1].days[td - 1]; t.mods = src.mods.slice(); t.type = src.type; t.tbc = false; S.ui.wk = tw; S.ui.day = td; closeModal(); render(); toast(`Copied to Week ${tw} · Day ${td}`); },
  pexport: () => { const t = TPL(), rows = [["Week", "Week title", "Course", "Day", "Day type", "Day title", "Module", "Lesson", "Course no.", "Type", "Minutes"]];
    W(t).forEach(w => w.days.forEach(d => { const cn = w.course && CRS(w.course) ? CRS(w.course).name : "", ms = d.mods.map(MOD).filter(Boolean); if (!ms.length) rows.push([w.n, w.title, cn, d.n, DT[d.type][0], d.title, "", "", "", "", ""]); ms.forEach(m => m.lessons.forEach(id => { const c = L(id); rows.push([w.n, w.title, cn, d.n, DT[d.type][0], d.title, m.name, c.title, c.code, TYL[c.type], c.min]); })); }));
    dl(toCSV(rows), `${t.name.replace(/\W+/g, "-").toLowerCase()}-v${t.version}${t.draft ? "-draft" : ""}.csv`, "text/csv"); toast("Exported", "dl"); },
  prepub: () => { const t = TPL(); t.version++; t.published = "Nov 10, 2026"; t.by = ME.name; t.changed = false; audit("Republished a template", `${t.name} v${t.version} · updated course content`); render(); toast(`v${t.version} is live · new cohorts get the updated lessons`, "send"); },
  ppublish: () => { const t = TPL(), df = diff(t.weeks, t.draft.weeks), fvc = t.version && tFv(t) !== (t.fv || 0); if (fvc) { df.other++; df.total++; }
    modal(mh("send", `Publish ${esc(t.name)} v${t.version + 1}`, "What changes, and who gets it") + `<div class="mb"><div class="mini" style="grid-template-columns:repeat(3,1fr)"><div><span>Modules placed</span><b class="pos">${df.add.length}</b></div><div><span>Modules removed</span><b class="neg">${df.rem.length}</b></div><div><span>Other edits</span><b>${df.other}</b></div></div>
${df.add.slice(0, 4).map(x => { const [w, d, id] = x.split("-"); return `<div class="lrow"><i class="ldot g"></i><span class="lt">${esc((MOD(id) || {}).name || id)}<small>Week ${w} · Day ${d}</small></span></div>`; }).join("")}${df.rem.slice(0, 4).map(x => { const [w, d, id] = x.split("-"); return `<div class="lrow"><i class="ldot r"></i><span class="lt">${esc((MOD(id) || {}).name || id)}<small>removed · Week ${w} · Day ${d}</small></span></div>`; }).join("")}${fvc ? `<div class="lrow"><i class="ldot a"></i><span class="lt">Field-visit target ${t.fv || 0} → ${tFv(t)}<small>Used for graduation</small></span></div>` : ""}
${t.version ? `<div class="fld"><label>Who gets v${t.version + 1}</label></div><label class="opt2"><input type="radio" name="pm" value="new" checked> New cohorts only (recommended) — ${inUse(t)} running cohorts finish on v${t.version}</label><label class="opt2"><input type="radio" name="pm" value="future"> Also future weeks of running cohorts — finished days keep their history</label>` : `<div class="note">Once published, you and instructors can choose this template when creating a cohort.</div>`}
<div class="fld"><label>Note for instructors</label><input id="pnote" placeholder="e.g. Week 4 install lessons updated"></div></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span>${btn(ic("send") + "Publish", "ppubok")}</div>`, true); },
  ppubok: () => { const t = TPL(), m = (document.querySelector("input[name=pm]:checked") || {}).value; const fv0 = t.fv || 0; Object.assign(t, { version: t.version + 1, published: "Nov 10, 2026", by: ME.name, weeks: t.draft.weeks, fv: tFv(t), draft: null, changed: false }); if (fv0 !== t.fv) audit("Published a field-visit target", `${t.name} · ${fv0} → ${t.fv} visits`); audit("Published a program template", `${t.name} v${t.version} · ${m === "future" ? "including future weeks of running cohorts" : "new cohorts"}${val("pnote") ? " · " + val("pnote") : ""}`); closeModal(); render(); toast(`v${t.version} is live`, "send"); },
  /* holidays */
  hcal: d => { S.ui.cal = d.v; render(); }, hyr: d => { S.ui.yr = +d.v; render(); },
  suggest: d => { const c = cal(d.cal), y = +c.through.slice(0, 4) + (c.through.endsWith("12-31") ? 1 : 0), have = holSet(c.code), add = suggestUS(y).filter(h => !have[h[0]]);
    if (!add.length) return toast("Nothing to add", "warn"); S._load = true; confirmHol(c.code, add, [], `Add ${y} dates · review before saving`, y + "-12-31"); },
  hadd: () => modal(mh("cal", "Add a holiday", "Added once; every calendar that inherits it gets it") + `<div class="mb"><div class="g g2"><div class="fld"><label>Date</label><input type="date" id="hd" min="2026-01-01" max="2028-12-31"></div><div class="fld"><label>Name</label><input id="hn" placeholder="e.g. Site closure"></div></div><div class="fld"><label>Calendar</label><select id="hc">${S.cals.map(c => `<option value="${c.code}" ${c.code === S.ui.cal ? "selected" : ""}>${c.name}</option>`).join("")}</select></div></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span>${btn("Continue", "haddok")}</div>`),
  haddok: () => { const d = val("hd"), n = val("hn").trim(), c = val("hc"); if (!d || !n) return toast("Date and name are needed", "warn"); if (holSet(c)[d]) return toast("That date is already a holiday here", "warn"); if (!(D(d).getDay() % 6)) return toast("That's a weekend — there's no training anyway", "warn"); S._load = false; confirmHol(c, [[d, n]], [], "Add holiday"); },
  hdel: d => { S._load = false; confirmHol(S.ui.cal, [], [d.d], "Remove holiday"); },
  hok: () => { const h = S._h, c = cal(h.code); h.add.forEach(x => { if (!c.hol.some(y => y[0] === x[0])) c.hol.push(x); }); c.hol = c.hol.filter(x => !h.rem.includes(x[0])); if (h.through && h.through > c.through) c.through = h.through;
    const n = inheritors(h.code).length; audit(h.add.length ? (h.add.length > 1 ? "Added holidays" : "Added a holiday") : "Removed a holiday", `${c.name} · ${[...h.add.map(x => x[0] + " " + x[1]), ...h.rem].join(", ")}`); closeModal(); render(); toast(`Saved · ${c.name}${n ? ` and ${n} inheriting calendar${n > 1 ? "s" : ""}` : ""}`); },
  hrepeat: () => { const c = cal(S.ui.cal), add = c.hol.filter(h => h[0].startsWith("2026")).map(([d, n]) => { let x = D("2027" + d.slice(4)); while (!(x.getDay() % 6)) x = new Date(x.getFullYear(), x.getMonth(), x.getDate() + 1); return [iso(x), n]; }); S._load = false; confirmHol(c.code, add, [], "Repeat site closures in 2027"); },
  hpaste: () => modal(mh("up", "Paste holiday dates", "One per line: YYYY-MM-DD, name") + `<div class="mb"><div class="fld"><label>Calendar</label><select id="hc">${S.cals.map(c => `<option value="${c.code}" ${c.code === S.ui.cal ? "selected" : ""}>${c.name}</option>`).join("")}</select></div><textarea class="ta" id="hp" style="min-height:140px;font-family:ui-monospace,monospace;font-size:12px">2027-03-15, Facility inspection
2027-08-20, Site closure</textarea></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span>${btn("Continue", "hpasteok")}</div>`),
  hpasteok: () => { const c = val("hc"), add = [], bad = []; val("hp").split(/\r?\n/).forEach(l => { const [d, ...r] = l.split(","), dd = (d || "").trim(), n = r.join(",").trim(); if (/^\d{4}-\d{2}-\d{2}$/.test(dd) && n && D(dd).getDay() % 6) add.push([dd, n]); else if (l.trim()) bad.push(l); }); if (!add.length) return toast("No valid lines — use YYYY-MM-DD, name", "warn"); if (bad.length) toast(`${bad.length} line${bad.length > 1 ? "s" : ""} skipped (format or weekend)`, "warn"); S._load = false; confirmHol(c, add, [], `Add ${add.length} holidays`); },
  hnew: () => modal(mh("cal", "New calendar", "For a new site or region") + `<div class="mb"><div class="fld"><label>Name</label><input id="cn" placeholder="e.g. Fort Worth Training Center"></div><div class="g g2"><div class="fld"><label>Inherits from</label><select id="cp">${S.cals.filter(c => c.type !== "Site").map(c => `<option value="${c.code}">${c.name}</option>`).join("")}</select></div><div class="fld"><label>Time zone</label><select id="ctz"><option>America/Chicago</option><option>America/New_York</option><option>America/Denver</option><option>America/Los_Angeles</option></select></div></div></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span>${btn("Create", "hnewok")}</div>`),
  hnewok: () => { const n = val("cn").trim(); if (!n) return toast("Name is needed", "warn"); const code = n.toUpperCase().replace(/[^A-Z]+/g, "_").slice(0, 20); if (cal(code)) return toast("A calendar with this name exists", "warn"); S.cals.push({ code, name: n, type: "Site", parent: val("cp"), tz: val("ctz"), through: "2027-12-31", hol: [] }); S.ui.cal = code; audit("Created a calendar", n); closeModal(); render(); toast("Created — it already has the national and regional holidays"); },
  /* forms */
  fsel: d => { S.ui.form = d.v; render(); }, ffedit: () => { const f = S.forms.find(x => x.id === S.ui.form); f.draft = { scale: f.scale, pass: f.pass, fields: f.fields.slice() }; render(); },
  ffdiscard: () => { S.forms.find(x => x.id === S.ui.form).draft = null; render(); }, ffadd: () => { S.forms.find(x => x.id === S.ui.form).draft.fields.push("New parameter"); render(); },
  ffdel: d => { const f = S.forms.find(x => x.id === S.ui.form).draft; if (f.fields.length < 2) return toast("A form needs at least one parameter", "warn"); f.fields.splice(+d.i, 1); render(); },
  ffup: d => { const a = S.forms.find(x => x.id === S.ui.form).draft.fields, i = +d.i; if (i) [a[i - 1], a[i]] = [a[i], a[i - 1]]; render(); },
  ffpub: () => { const f = S.forms.find(x => x.id === S.ui.form), dr = f.draft; if (dr.fields.some(x => !x.trim())) return toast("Every parameter needs a name", "warn"); if (new Set(dr.fields.map(x => x.toLowerCase())).size !== dr.fields.length) return toast("Two parameters have the same name", "warn");
    Object.assign(f, { scale: +dr.scale, pass: dr.pass, fields: dr.fields, version: f.version + 1, draft: null }); audit("Published a form", `${f.name} v${f.version}`); render(); toast(`v${f.version} is live · results already given keep v${f.version - 1}`, "send"); },
  /* resources */
  rsel: d => { S.ui.rsel = d.v; render(); },
  rnew: () => resModal(null), redit: d => resModal(S.res.find(r => r.id === +d.id)),
  rsave: d => { const t = val("rt").trim(), aud = [...document.querySelectorAll("[data-aud]:checked")].map(x => x.dataset.aud); if (!t) return toast("Title is needed", "warn"); if (!aud.length) return toast("Choose who sees it", "warn");
    if (S.res.some(r => r.id !== +d.id && r.title.toLowerCase() === t.toLowerCase() && r.status === "Active")) return toast("An active resource has this title", "warn");
    const url = val("rurl").trim(); if (!/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(url)) return toast("Paste a full link that starts with https://", "warn");
    const o = { title: t, type: val("rty"), aud, scope: val("rs"), url }; if (d.id) Object.assign(S.res.find(r => r.id === +d.id), o); else S.res.push(Object.assign({ id: Date.now(), status: "Active", opens: 0 }, o)); audit(d.id ? "Updated a resource" : "Added a resource", t); closeModal(); render(); toast("Saved"); },
  rarch: d => { const r = S.res.find(x => x.id === +d.id); r.status = r.status === "Active" ? "Archived" : "Active"; audit(r.status === "Active" ? "Restored a resource" : "Archived a resource", r.title); closeModal(); render(); },
  /* users */
  uclr: () => { Object.assign(S.ui, { urole: "", uidf: "", uq: "", upage: 1 }); render(); },
  rsel2: d => { S.ui.rrole = d.v; S.ui.rmq = ""; S.ui.rmpage = 1; render(); }, rmpg: d => { S.ui.rmpage = Math.max(1, +d.v); render(); },
  raddpick: () => { S.ui.rpsel = {}; S.ui.rpq = ""; S.ui.rpreason = ""; modal(rolePicker(), true); },
  rpsel: d => { const r = document.getElementById("rpreason"); if (r) S.ui.rpreason = r.value; S.ui.rpsel[d.id] = !S.ui.rpsel[d.id]; repaint(rolePicker()); },
  raddok: () => { const r = S.ui.rrole, ids = Object.keys(S.ui.rpsel).filter(k => S.ui.rpsel[k]).map(Number), reason = val("rpreason").trim();
    if (!ids.length) return toast("Pick at least one person", "warn"); if (PROTECTED.includes(r) && !reason) return toast("Add a reason for a protected role", "warn");
    const admins = activeOf("ADMINISTRATOR").filter(u => !ids.includes(u.id)); if (r !== "ADMINISTRATOR" && ids.some(i => U(i).role === "ADMINISTRATOR") && !admins.length) return toast("You can't remove the last administrator", "warn");
    ids.forEach(i => { const v = U(i); v.personas = [...new Set([...personasOf(v), r])]; if (v.role === "PENDING") v.role = r; }); audit("Granted a persona", `${ids.length} → ${roleL(r)}${reason ? " · " + reason : ""}`); S.ui.rpsel = {}; closeModal(); render(); toast(`${roleL(r)} granted to ${ids.length}`); emailed(`${ids.length} person${ids.length > 1 ? "s" : ""}`.replace("persons", "people")); },
  utab: d => { S.ui.utab = d.v; S.ui.upage = 1; S.ui.usel = {}; if (location.hash !== "#/users") nav("#/users"); else render(); }, upg: d => { S.ui.upage = Math.max(1, +d.v); render(); },
  usel: d => { S.ui.usel[d.id] = !S.ui.usel[d.id]; render(); }, uclear: () => { S.ui.usel = {}; render(); },
  uselall: () => { staleStaff().forEach(u => S.ui.usel[u.id] = true); render(); },
  uoff: d => { const u = U(+d.id), im = impactOfUser(u); if (u.role === "ADMINISTRATOR" && activeOf("ADMINISTRATOR").length < 2) return toast("You can't deactivate the last administrator", "warn");
    modal(mh("warn", `Deactivate ${nm(u)}?`, "They lose access straight away. Records are kept.") + `<div class="mb"><div class="lbl">What happens next</div>${im.map(x => `<div class="lrow"><i class="ldot a"></i><span class="lt">${x}</span></div>`).join("") || '<div class="m small">Nothing depends on this user.</div>'}</div><div class="mf"><span class="btn gh" data-act="close">Cancel</span>${btn("Deactivate", "uoffok", `data-id="${u.id}"`, "danger")}</div>`); },
  uoffok: d => { const u = U(+d.id); u.status = "INACTIVE"; u.note = "Deactivated by you"; audit("Deactivated a user", nm(u)); closeModal(); render(); toast(nm(u) + " deactivated"); },
  uon: d => { const u = U(+d.id); u.status = "ACTIVE"; u.seen = 0; delete u.note; audit("Reactivated a user", nm(u)); closeModal(); render(); toast(nm(u) + " reactivated"); },
  bulkrole: () => modal(mh("users", "Change role", Object.keys(S.ui.usel).filter(k => S.ui.usel[k]).length + " users") + `<div class="mb"><div class="fld"><label>New role</label><select id="br">${ROLES.map(r => `<option value="${r[0]}">${r[1]}</option>`).join("")}</select></div><div class="fld"><label>Reason</label><input id="breason"></div></div><div class="mf"><span class="btn gh" data-act="close">Cancel</span>${btn("Apply", "bulkok")}</div>`),
  bulkok: () => { const r = val("br"), reason = val("breason").trim(); if (PROTECTED.includes(r) && !reason) return toast("Add a reason for a protected role", "warn"); const ids = Object.keys(S.ui.usel).filter(k => S.ui.usel[k]).map(Number).filter(i => i !== 1); ids.forEach(i => setRole(U(i), r)); audit("Changed roles", `${ids.length} users → ${roleL(r)}${reason ? " · " + reason : ""}`); S.ui.usel = {}; closeModal(); render(); toast(`${ids.length} updated`); emailed(`${ids.length} person${ids.length > 1 ? "s" : ""}`.replace("persons", "people")); },
  bulkoff: () => { const ids = Object.keys(S.ui.usel).filter(k => S.ui.usel[k]).map(Number).filter(i => i !== 1); if (ids.some(i => U(i).role === "ADMINISTRATOR") && activeOf("ADMINISTRATOR").filter(u => !ids.includes(u.id)).length < 1) return toast("You can't deactivate every administrator", "warn"); if (!confirm(`Deactivate ${ids.length} users? Records are kept.`)) return; ids.forEach(i => { U(i).status = "INACTIVE"; U(i).note = "Deactivated by you"; }); audit("Deactivated users", ids.map(i => nm(U(i))).join(", ")); S.ui.usel = {}; render(); toast(`${ids.length} deactivated`); },
  uimport: () => importModal(1),
  ucheck: () => { IMP = val("ucsv").split(/\r?\n/).slice(1).filter(Boolean).map(l => { const [first, last, idv, site] = l.split(",").map(x => (x || "").trim()), r = { first, last, site: site || "Dallas" }, n = idv ? normUid(idv) : null, enr = S.users.find(u => prov(u) && nm(u).toLowerCase() === (first + " " + last).toLowerCase());
    if (n && n.uid) r.uid = n.uid; if (enr) r.enr = enr.tmp;
    if (!first || !last) r.err = "Missing name"; else if (!idv) r.err = enr ? `Already enrolled · ${enr.tmp} — link it in Trainee sign-in` : "No company user ID — the instructor enrolls new hires"; else if (n.err) r.err = n.err; else if (!SITES.some(s => s[0] === r.site)) r.err = "Unknown site";
    if (!r.err) r.dup = S.users.find(u => u.emp === r.uid); return r; }); importModal(2); },
  uimpok: () => { let n = 0, up = 0; IMP.filter(r => !r.err).forEach(r => { if (r.dup) { Object.assign(r.dup, { site: r.site }); up++; return; }
      S.users.push({ id: Math.max(...S.users.map(x => x.id)) + 1, first: r.first, last: r.last, email: uidMail(r.uid), emp: r.uid, role: "TRAINEE", personas: ["TRAINEE"], site: r.site, status: "ACTIVE", seen: null, joined: 0, nocoh: true }); n++; });
    audit("Bulk imported users", `${n} created, ${up} updated, ${IMP.filter(r => r.err).length} skipped`); closeModal(); render(); toast(`${n} created · ${up} updated`); },
  /* system */
  arange: d => { S.ui.arange = d.v; render(); },
  audexp: () => { dl(toCSV([["When", "Who", "Action", "Detail"], ...S.audit.map(a => [new Date(a.at).toISOString(), a.who, a.what, a.detail])]), "audit-log.csv", "text/csv"); toast("Exported", "dl"); }
};
/* ---------- actions · training, reports, profile ---------- */
const mf = (act, label, attrs = "", note = "", cls = "") => `<div class="mf">${note ? notifyLine(note) : ""}<span class="btn gh" data-act="close">Cancel</span>${btn(label, act, attrs, cls)}</div>`;
const parseRows = txt => txt.split(/\r?\n/).map(l => l.split(",").map(x => x.trim())).filter(p => p[0]);

Object.assign(A, {
  cotab: d => { S.ui.cotab = d.v; if (location.hash.indexOf("#/cohorts") !== 0) nav("#/cohorts/" + S.ui.coh); else render(); },
  cowk: d => { S.ui.cowk = +d.v; S.ui.coday = 0; render(); }, coday: d => { const c = COH(S.ui.coh), x = cday(c); S.ui.cowk = S.ui.cowk || x.wk || 1; S.ui.coday = +d.v; render(); },
  goco: d => { S.ui.coh = d.c; S.ui.cotab = d.tab; S.ui.cowk = 0; S.ui.coday = 0; closeModal(); nav("#/cohorts/" + d.c); },
  /* create cohort */
  cpick: d => { S.ui.psel[d.id] = !S.ui.psel[d.id]; const el = document.querySelector(`#ovl [data-act="cpick"][data-id="${d.id}"] .chk`); if (el) el.outerHTML = chk(S.ui.psel[d.id]); },
  costage: d => { const c = COH(d.c), nx = STAGES[c.stage + 1];
    modal(mh("send", `Move ${esc(c.name)} to ${nx}?`, "Everyone still in training moves with the cohort") + `<div class="mb"><div class="mini" style="grid-template-columns:1fr 1fr"><div><span>Now</span><b>${STAGES[c.stage]}</b></div><div><span>Next</span><b>${nx}</b></div></div></div>${mf("costageok", "Move to " + nx, `data-c="${c.id}"`, "trainees")}`); },
  costageok: d => { const c = COH(d.c); c.stage++; audit("Moved a cohort to the next stage", `${c.name} → ${STAGES[c.stage]}`); closeModal(); render(); emailed("trainees"); },
  /* trainees */
  comove: d => { const u = U(+d.id), others = S.cohorts.filter(c => c.id !== u.coh && c.stage < 5);
    modal(mh("refresh", `Move or extend ${nm(u)}`, esc(COH(u.coh).name)) + `<div class="mb"><div class="seg" style="align-self:flex-start"><span class="${S.ui.mv !== "move" ? "on" : ""}" data-act="mvk" data-v="ext">Extend in this cohort</span><span class="${S.ui.mv === "move" ? "on" : ""}" data-act="mvk" data-v="move">Move to another cohort</span></div>
<div id="mvExt" style="${S.ui.mv === "move" ? "display:none" : ""}"><div class="fld"><label>Extra weeks</label><select id="mvw">${[1, 2, 3, 4].map(w => `<option value="${w}">${w} week${w > 1 ? "s" : ""}</option>`).join("")}</select></div></div>
<div id="mvMove" style="${S.ui.mv === "move" ? "" : "display:none"}"><div class="fld"><label>Cohort</label><select id="mvc">${others.map(c => `<option value="${c.id}">${esc(c.name)} · ${STAGES[c.stage]}</option>`).join("")}</select></div></div>
<div class="fld"><label>Reason</label><input id="mvr" placeholder="e.g. Missed two weeks on medical leave"></div></div>${mf("comoveok", "Save change", `data-id="${u.id}"`, nm(u))}`); },
  mvk: d => { S.ui.mv = d.v; document.querySelectorAll('#ovl [data-act="mvk"]').forEach(x => x.classList.toggle("on", x.dataset.v === d.v)); document.getElementById("mvExt").style.display = d.v === "move" ? "none" : ""; document.getElementById("mvMove").style.display = d.v === "move" ? "" : "none"; },
  comoveok: d => { const u = U(+d.id), why = val("mvr").trim(); if (!why) return toast("Add a reason", "warn");
    if (S.ui.mv === "move") { const to = COH(val("mvc")), from = COH(u.coh); if (!to) return toast("No other cohort to move to", "warn"); u.coh = to.id; u.site = to.site; audit("Moved a trainee", `${nm(u)} · ${from.name} → ${to.name} · ${why}`); }
    else { const w = +val("mvw"); u.ext += w; u.ts = "EXT"; audit("Extended a trainee", `${nm(u)} · +${w} week${w > 1 ? "s" : ""} · ${why}`); }
    closeModal(); render(); emailed(nm(u)); },
  cograd: d => { const u = U(+d.id), el = eligible(u), ok = el.every(x => x[1]);
    modal(mh("okc", `Graduate ${nm(u)}`, ok ? "Every graduation rule is met — the certificate is issued straight away" : "Some graduation rules aren't met yet") + `<div class="mb">${el.map(([l, g, v]) => `<div class="lrow"><i class="ldot ${g ? "g" : "r"}"></i><span class="lt">${l}</span><b class="${g ? "pos" : "neg"}" style="font-size:12.5px">${v}</b></div>`).join("")}
${ok ? "" : `<div class="fld"><label>Reason for graduating anyway</label><input id="grr" placeholder="Needed — goes to the audit log"></div>`}<div class="note">Rules are set in ${lnk("#/rules", "Progression rules")}.</div></div>${mf("cogradok", ok ? "Graduate and issue certificate" : "Graduate anyway", `data-id="${u.id}"`, nm(u))}`); },
  cogradok: d => { const u = U(+d.id), ok = isEligible(u), why = val("grr").trim(); if (!ok && !why) return toast("Add a reason, or fix the open rules first", "warn");
    Object.assign(u, { ts: "GRAD", cert: "FA-" + (24100 + u.id), gradOn: iso(TODAY) }); audit("Graduated a trainee", `${nm(u)} · certificate ${u.cert}${ok ? "" : " · override: " + why}`); closeModal(); render(); toast(`${nm(u)} graduated · certificate ${u.cert}`); emailed(nm(u)); },
  coexit: d => { const u = U(+d.id);
    modal(mh("warn", `Record an exit for ${nm(u)}`, "Their portal access is switched off on the exit date. Records are kept.") + `<div class="mb"><div class="g g2"><div class="fld"><label>Exit date</label><input id="exd" type="date" value="${iso(TODAY)}"></div><div class="fld"><label>Reason</label><select id="exr">${["Resigned", "Performance", "Attendance", "Conduct", "Moved to another role", "Other"].map(x => `<option>${x}</option>`).join("")}</select></div></div>
<div class="fld"><label>Notes</label><input id="exn" placeholder="Optional"></div></div>${mf("coexitok", "Record exit", `data-id="${u.id}"`, "administrators", "danger")}`); },
  coexitok: d => { const u = U(+d.id), dt = val("exd"); Object.assign(u, { ts: "EXIT", status: "INACTIVE", note: `Exited · ${MON[D(dt).getMonth()]} ${D(dt).getDate()}`, exitWhy: val("exr") });
    audit("Recorded an exit", `${nm(u)} · ${val("exr")} · access off ${fdy(D(dt))}`); closeModal(); render(); toast("Exit recorded · access switched off"); emailed("administrators"); },
  corec: d => { const u = U(+d.id), c = COH(u.coh);
    modal(mh("file", `Learning record · ${nm(u)}`, `${esc(c.name)} · ${esc(tplOf(c).name)}`) + `<div class="mb"><div class="mini"><div><span>Progress</span><b>${u.prog}%</b></div><div><span>Attendance</span><b>${u.att}%</b></div><div><span>Field visits</span><b>${u.fv} / ${fvTarget(c)}</b></div><div><span>Status</span><b style="font-size:13px">${TSL[u.ts][1]}</b></div></div>
<div class="tw2"><table><tr><th>Checkpoint</th><th>Score</th><th>Pass mark</th><th>Result</th></tr>${S.cps.map(cp => { const v = u.sc[cp.id]; return `<tr><td>${esc(cp.name)}</td><td>${v == null ? "—" : v + "%"}</td><td>${cp.pass}%</td><td>${v == null ? '<span class="m">Not taken</span>' : v >= cp.pass ? '<span class="pos">Passed</span>' : '<span class="neg">Not yet</span>'}</td></tr>`; }).join("")}</table></div></div>
<div class="mf"><span class="btn gh" data-act="close">Close</span>${btn(ic("dl") + "Download learning record", "corecdl", `data-id="${u.id}"`)}</div>`, true); },
  corecdl: d => { const u = U(+d.id), c = COH(u.coh); dl(toCSV([["Fiber Academy · learning record"], ["Trainee", nm(u)], ["Cohort", c.name], ["Template", tplOf(c).name], ["Status", TSL[u.ts][1]], ["Progress", u.prog + "%"], ["Attendance", u.att + "%"], ["Field visits", u.fv + " of " + fvTarget(c)], [], ["Checkpoint", "Score", "Pass mark"], ...S.cps.map(cp => [cp.name, u.sc[cp.id] == null ? "" : u.sc[cp.id] + "%", cp.pass + "%"])]), `learning-record-${(u.first + "-" + u.last).toLowerCase()}.csv`, "text/csv"); toast("Learning record downloaded", "dl"); },
  cocert: d => { const u = U(+d.id), c = COH(u.coh);
    modal(mh("okc", "Certificate", `${u.cert} · issued ${fdy(D(u.gradOn))}`) + `<div class="mb"><div class="slip" style="grid-template-columns:1fr;text-align:center;padding:26px"><div><span>Fiber Academy certifies that</span><b style="font-size:22px">${nm(u)}</b></div><div><span>has completed</span><b>${esc(tplOf(c).name)}</b></div><div><span>${esc(c.name)} · ${esc(c.site)}, ${siteOf(c.site)[3]}</span><b class="tid">${u.cert}</b></div></div></div>
<div class="mf"><span class="btn gh" data-act="close">Close</span>${btn(ic("dl") + "Download certificate", "cocertdl", `data-id="${u.id}"`)}</div>`); },
  attset: d => { const c = COH(S.ui.coh), dr = attDraft(c); document.querySelectorAll("[data-attn]").forEach(i => dr[i.dataset.attn][1] = i.value); dr[d.id][0] = d.v; render(); },
  attall: () => { const c = COH(S.ui.coh), dr = attDraft(c); document.querySelectorAll("[data-attn]").forEach(i => dr[i.dataset.attn][1] = i.value); Object.keys(dr).forEach(k => { if (k !== "_k") dr[k][0] = "P"; }); render(); },
  attsave: d => { const c = COH(d.c), dr = attDraft(c); document.querySelectorAll("[data-attn]").forEach(i => dr[i.dataset.attn][1] = i.value.trim());
    const miss = inTraining(c).filter(u => dr[u.id][0] !== "P" && !dr[u.id][1]); if (miss.length) return toast(`Add a note for ${miss.map(nm).join(", ")}`, "warn");
    const rec = {}; inTraining(c).forEach(u => rec[u.id] = dr[u.id].slice()); S.att[c.id + "|" + S.ui.attd] = rec; const l = Object.values(rec).filter(x => x[0] === "L").length, a = Object.values(rec).filter(x => x[0] === "A").length;
    audit("Took attendance", `${c.name} · ${fdy(D(S.ui.attd))} · ${l} late, ${a} absent`); render(); toast(`Attendance saved · ${l} late, ${a} absent`); },
  cofu: d => { const u = U(+d.id); modal(mh("users", `Follow up with ${nm(u)}`, `Progress ${u.prog}% · attendance ${u.att}%`) + `<div class="mb"><div class="fld"><label>What happened</label><select id="fuk">${["Talked in person", "Called", "Agreed a catch-up plan", "Spoke to their supervisor", "Paired with a mentor"].map(x => `<option>${x}</option>`).join("")}</select></div><div class="fld"><label>Notes</label><input id="fun" placeholder="e.g. Staying late Tue and Thu for install practice"></div></div>${mf("cofuok", "Save follow-up", `data-id="${u.id}"`)}`); },
  cofuok: d => { const u = U(+d.id), note = val("fuk") + (val("fun").trim() ? " — " + val("fun").trim() : ""); (S.fu[u.id] = S.fu[u.id] || []).unshift({ d: iso(TODAY), note }); audit("Logged a follow-up", `${nm(u)} · ${note}`); closeModal(); render(); toast("Follow-up saved"); },
  /* scores */
  kcauto: d => { const c = COH(d.c); c.kcAuto = !c.kcAuto; audit("Changed knowledge-check release", `${c.name} · automatic release ${c.kcAuto ? "on" : "off"}`); render(); },
  coscore: d => { const u = U(+d.id), cp = S.cps.find(x => x.id === d.cp), v = u.sc[cp.id];
    modal(mh("chart", `${esc(cp.name)} · ${nm(u)}`, `${cp.type} · pass mark ${cp.pass}%${cp.form ? " · " + esc((S.forms.find(f => f.id === cp.form) || {}).name || "") : ""}`) + `<div class="mb"><div class="fld"><label>Score (%)</label><input id="scv" type="number" min="0" max="100" value="${v == null ? "" : v}"></div>${u.retake && u.retake[cp.id] ? '<div class="note">This is the retake — the new score replaces the earlier one.</div>' : ""}</div>${mf("coscoreok", "Save score", `data-id="${u.id}" data-cp="${cp.id}"`)}`); },
  coscoreok: d => { const u = U(+d.id), cp = S.cps.find(x => x.id === d.cp), raw = val("scv"), v = +raw; if (raw === "" || !(v >= 0 && v <= 100)) return toast("Enter a score from 0 to 100", "warn");
    u.sc[cp.id] = Math.round(v); if (u.retake) delete u.retake[cp.id]; audit("Scored a checkpoint", `${nm(u)} · ${cp.name} · ${Math.round(v)}%`); closeModal(); render(); toast("Score saved"); },
  coup: d => { const c = COH(d.c), ex = S.cps.filter(x => x.type === "Exam");
    modal(mh("up", "Upload exam scores", `${esc(c.name)} · paste from the exam export: email or temporary ID, score`) + `<div class="mb"><div class="fld"><label>Exam</label><select id="upx">${ex.map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join("")}</select></div>
<textarea class="ta" id="upt" style="min-height:160px;font-family:ui-monospace,monospace;font-size:12px">${inTraining(c).map((u, i) => `${idOf(u)}, ${70 + (u.id * 7 + i) % 29}`).join("\n")}</textarea><div class="note">Rows that don't match a trainee in this cohort are skipped. Nothing is released until you choose Release.</div></div>${mf("coupok", "Upload scores", `data-c="${c.id}"`)}`, true); },
  coupok: d => { const c = COH(d.c), cp = S.cps.find(x => x.id === val("upx")); let n = 0, bad = 0;
    parseRows(val("upt")).forEach(([k, s]) => { const u = inTraining(c).find(x => [idOf(x), x.emp || ""].map(v => v.toLowerCase()).includes(k.toLowerCase())), v = +s; if (!u || s === "" || !(v >= 0 && v <= 100)) { bad++; return; } u.sc[cp.id] = Math.round(v); n++; });
    if (!n) return toast("No rows matched a trainee in this cohort", "warn"); audit("Uploaded exam scores", `${c.name} · ${cp.name} · ${n} scores${bad ? `, ${bad} skipped` : ""}`); closeModal(); render(); toast(`${n} scores uploaded${bad ? ` · ${bad} skipped` : ""}`); },
  corel: d => { const c = COH(d.c), cp = S.cps.find(x => x.id === d.cp), n = members(c).filter(u => u.sc[cp.id] != null).length;
    modal(mh("send", `Release ${esc(cp.name)} results?`, esc(c.name)) + `<div class="mb"><p class="sub" style="margin:0">${n} trainee${n === 1 ? "" : "s"} will see their score and whether they passed.</p></div>${mf("corelok", "Release results", `data-c="${c.id}" data-cp="${cp.id}"`, "trainees")}`); },
  corelok: d => { const c = COH(d.c), cp = S.cps.find(x => x.id === d.cp); c.rel[cp.id] = true; audit("Released results", `${c.name} · ${cp.name}`); closeModal(); render(); emailed("trainees"); },
  coretake: d => { const u = U(+d.id), cp = S.cps.find(x => x.id === d.cp);
    modal(mh("refresh", `Allow a retake for ${nm(u)}?`, `${esc(cp.name)} · scored ${u.sc[cp.id]}%, pass mark ${cp.pass}%`) + `<div class="mb"><div class="fld"><label>Retake by</label><input id="rtb" type="date" value="${iso(addWd(TODAY, S.rules.retake + 4))}"></div><div class="note">The retake opens ${S.rules.retake} working day${S.rules.retake === 1 ? "" : "s"} after a Not yet (set in Progression rules).</div></div>${mf("coretakeok", "Allow retake", `data-id="${u.id}" data-cp="${cp.id}"`, nm(u))}`); },
  coretakeok: d => { const u = U(+d.id), cp = S.cps.find(x => x.id === d.cp); (u.retake = u.retake || {})[cp.id] = val("rtb"); audit("Allowed a retake", `${nm(u)} · ${cp.name} by ${fdy(D(val("rtb")))}`); closeModal(); render(); emailed(nm(u)); },
  /* field visits */
  cofb: d => { const o = S.obs.find(x => x.id === d.id), u = U(o.uid), m = U(o.mentor);
    modal(mh("clip", `Feedback on ${nm(u)}'s observation`, `${esc(nm(m))} · ${fdy(D(o.date))} · average ${o.avg} of 5`) + `<div class="mb"><div class="note">“${esc(o.note)}”</div><div class="fld"><label>Your feedback</label><textarea class="ta" id="fbt" placeholder="e.g. Agreed. Next visit, let them lead the terminal work."></textarea></div></div>${mf("cofbok", "Send feedback", `data-id="${o.id}"`, nm(m))}`); },
  cofbok: d => { const o = S.obs.find(x => x.id === d.id), t = val("fbt").trim(); if (!t) return toast("Write some feedback first", "warn"); o.fb = { by: ME.name, text: t, date: iso(TODAY) }; audit("Gave feedback on an observation form", `${nm(U(o.uid))} · mentor ${nm(U(o.mentor))}`); closeModal(); render(); emailed(nm(U(o.mentor))); },
  /* cohort setup */
  cotpl: d => { const c = COH(d.c);
    modal(mh("plan", "Change template for this cohort", `${esc(c.name)} · only this cohort changes`) + `<div class="mb"><div class="fld"><label>Template</label><select id="ctpl">${S.tpls.map(t => `<option value="${t.id}" ${t.id === c.tpl ? "selected" : ""} ${t.version ? "" : "disabled"}>${esc(t.name)}${t.version ? " · v" + t.version : " · not published yet"}</option>`).join("")}</select></div><div class="note">The schedule is rebuilt from the new template from tomorrow. Finished days, scores and attendance stay as they are.</div></div>${mf("cotplok", "Change template", `data-c="${c.id}"`, nm(U(c.lead)) + " (lead instructor)")}`); },
  cotplok: d => { const c = COH(d.c), t = val("ctpl"); if (t === c.tpl) return toast("That's already this cohort's template", "warn"); const was = tplOf(c).name; c.tpl = t; audit("Changed a cohort's template", `${c.name} · ${was} → ${tplOf(c).name}`); closeModal(); render(); emailed(nm(U(c.lead))); },
  coclose: d => { const c = COH(d.c);
    modal(mh("cal", "Add a one-off closure", `${esc(c.name)} · the day is skipped`) + `<div class="mb"><div class="g g2"><div class="fld"><label>Date</label><input id="cld2" type="date" value="${iso(addWd(TODAY, 1))}"></div><div class="fld"><label>Reason</label><select id="clr">${["Severe weather", "Site access unavailable", "Facility maintenance", "Other"].map(x => `<option>${x}</option>`).join("")}</select></div></div>
<div class="fld"><label>Message to trainees</label><input id="clm" placeholder="Optional, e.g. Ice storm expected — stay home"></div></div>${mf("cocloseok", "Add closure", `data-c="${c.id}"`, "trainees in this cohort")}`); },
  cocloseok: d => { const c = COH(d.c), dt = val("cld2"); if (!dt) return toast("Pick a date", "warn"); if (!(D(dt).getDay() % 6)) return toast("That's a weekend", "warn"); if (c.closures.some(x => x.date === dt)) return toast("There's already a closure that day", "warn");
    c.closures.push({ date: dt, why: val("clr") + (val("clm").trim() ? " · " + val("clm").trim() : "") }); audit("Added a closure", `${c.name} · ${fdy(D(dt))} · ${val("clr")}`); closeModal(); render(); emailed("trainees"); },
  cocloserm: d => { const c = COH(d.c); c.closures = c.closures.filter(x => x.date !== d.d); audit("Removed a closure", `${c.name} · ${fdy(D(d.d))}`); render(); emailed("trainees"); },
  /* reports */
  rptab: d => { S.ui.rptab = d.v; render(); }, rreg: d => { S.ui.rreg = d.v; render(); }, rstate: d => { S.ui.rstate = d.v; S.ui.rreg = "ALL"; render(); }, rtype: d => { S.ui.rtype = d.v; render(); },
  profile: () => profileModal(),
  profok: () => { const me = U(1), f = val("pf").trim(), l = val("pl").trim(); if (!f || !l) return toast("First and last name are needed", "warn");
    Object.assign(me, { first: f, last: l, phone: val("pph").trim(), site: val("ps") }); S.profile = { name: f + " " + l }; ME.name = f + " " + l; ME.ini = (f[0] + l[0]).toUpperCase(); audit("Updated own profile", ME.name); closeModal(); render(); toast("Profile saved"); },
  gradt: d => { S.grad[d.k] = !S.grad[d.k]; audit("Updated a graduation rule", `${{ cps: "Every checkpoint passed", fv: "Field-visit target met", coc: "Code of Conduct confirmed" }[d.k]} → ${S.grad[d.k] ? "required" : "not required"}`); render(); },
  _noop: () => {}
});
document.addEventListener("change", e => { const t = e.target, ds = t.dataset;
  if (ds.attdate) { S.ui.attd = t.value || iso(TODAY); S.ui.attDraft = null; return render(); }
  if (ds.rp2) { S.ui[ds.rp2] = t.value; return render(); }
  if (ds.cpp) { const cp = S.cps.find(x => x.id === ds.cpp); cp.pass = Math.max(0, Math.min(100, +t.value || 0)); audit("Changed a pass mark", `${cp.name} → ${cp.pass}%`); render(); return toast("Saved"); }
  if (ds.gobs) { S.grad.obs = Math.max(0, Math.min(10, +t.value || 0)); audit("Updated a graduation rule", `Observation forms needed → ${S.grad.obs}`); render(); return toast("Saved"); }
  if (ds.tfv) { const tp = TPL(); ensureDraft(tp); tp.draft.fv = Math.max(0, Math.min(40, +t.value || 0)); audit("Changed a field-visit target in a draft", `${tp.name} → ${tp.draft.fv} visits`); render(); return toast("Saved to the draft"); }
});
Object.assign(A, {
  cpnew: () => modal(mh("chart", "Add checkpoint", "Appears on every cohort's Scores & results tab") + `<div class="mb"><div class="g g2"><div class="fld"><label>Name</label><input id="cpn" placeholder="e.g. Splicing practical"></div><div class="fld"><label>Type</label><select id="cpt">${["Knowledge check", "Exam", "Practical"].map(x => `<option>${x}</option>`).join("")}</select></div></div>
<div class="g g3"><div class="fld"><label>Week</label><select id="cpw">${Array.from({ length: 9 }, (_, i) => `<option>${i + 1}</option>`).join("")}</select></div><div class="fld"><label>Day</label><select id="cpd">${[1, 2, 3, 4, 5].map(i => `<option>${i}</option>`).join("")}</select></div><div class="fld"><label>Pass mark (%)</label><input id="cpp" type="number" min="0" max="100" value="80"></div></div>
<div class="fld"><label>Scored with (optional)</label><select id="cpf"><option value="">No evaluation form</option>${S.forms.map(f => `<option value="${f.id}">${esc(f.name)}</option>`).join("")}</select></div>
<div class="note">Week and day are on the 9-week template; shorter templates scale them. Trainees see results only once they're released.</div></div>${mf("cpnewok", "Add checkpoint")}`),
  cpnewok: () => { const name = val("cpn").trim(), pass = +val("cpp"); if (!name) return toast("Give the checkpoint a name", "warn"); if (S.cps.some(c => c.name.toLowerCase() === name.toLowerCase())) return toast("A checkpoint with this name already exists", "warn");
    if (val("cpp") === "" || !(pass >= 0 && pass <= 100)) return toast("Pass mark must be 0–100", "warn");
    S.cps.push({ id: "cp" + Date.now(), name, type: val("cpt"), wk: +val("cpw"), d: +val("cpd"), pass, form: val("cpf") }); audit("Added a checkpoint", `${name} · ${val("cpt")} · Week ${val("cpw")}, Day ${val("cpd")} · pass ${pass}%`); closeModal(); render(); toast("Checkpoint added"); },
  cprm: d => { const cp = S.cps.find(x => x.id === d.cp); if (S.users.some(u => u.sc && u.sc[cp.id] != null)) return toast("This checkpoint has scores, so it can't be removed", "warn");
    if (!confirm(`Remove “${cp.name}”?`)) return; S.cps = S.cps.filter(x => x !== cp); S.cohorts.forEach(c => delete c.rel[cp.id]); audit("Removed a checkpoint", cp.name); render(); toast("Checkpoint removed"); }
});
/* ---------- actions · v6 ---------- */
Object.assign(A, {
  /* All cohorts */
  cfl: d => { S.ui.cfl = S.ui.cfl === d.v ? "all" : d.v; render(); },
  /* Trainee sign-in */
  acf: d => { S.ui.acf = S.ui.acf === d.v ? "all" : d.v; render(); },
  slip1: d => slipModal2([+d.id]),
  slipall: () => slipModal2(siRows().filter(r => ["nocontact", "slip"].includes(r.st)).map(r => r.u.id)),
  slipdl2: () => { dl(`<!doctype html><meta charset="utf-8"><title>Sign-in slips</title><style>body{font-family:Arial;margin:20px}.islip{border:1px dashed #555;padding:14px;margin:0 0 14px;page-break-inside:avoid;width:380px}.sl2{display:flex;justify-content:space-between;margin:6px 0}code{font-size:16px;font-weight:bold}</style>${S.ui._slip || ""}`, "sign-in-slips.html", "text/html"); toast("Slips downloaded — print and hand them over", "dl"); },
  resend: d => { const u = U(+d.id); u.acct.otp = genOtp(); u.acct.sent = fdy(TODAY); audit("Resent sign-in details", `${nm(u)} · ${u.tmp}`); render(); toast(`New one-time password sent to ${nm(u)} · the earlier one stops working`, "send"); },
  areset: d => { const u = U(+d.id), c = u.acct.status !== "nocontact";
    modal(mh("refresh", `Reset the password for ${esc(nm(u))}?`, `${u.tmp} stays the same`) + `<div class="mb"><p class="sub" style="margin:0">They get a new one-time password${c ? " by email or text" : " on a printed slip"} and set their own again. ${u.acct.status === "locked" ? "This also unlocks the account." : ""}</p></div>${mf("aresetok", "Reset password", `data-id="${u.id}"`, c ? nm(u) : "")}`); },
  aresetok: d => { const u = U(+d.id), c = u.acct.status !== "nocontact"; Object.assign(u.acct, { otp: genOtp(), tries: 0, pw: null, status: c ? "sent" : "slip", sent: c ? fdy(TODAY) : null }); audit("Reset a temporary-ID password", `${nm(u)} · ${u.tmp}`); closeModal(); if (!c) return slipModal2([u.id]); render(); toast(`Password reset · new one-time password sent to ${nm(u)}`, "refresh"); },
  alink: d => linkModal(U(+d.id)),
  alinkok: d => { const u = U(+d.id), inp = document.getElementById("lkuid"), n = normUid(inp.value), er = document.getElementById("lkerr");
    const bad = n.err || (uidTaken(n.uid, u) ? `${uidMail(n.uid)} is already linked to someone else` : ""); if (bad) { er.textContent = bad; inp.classList.add("bad"); inp.focus(); return; }
    linkTmp(u, n.uid); closeModal(); render(); toast(`${u.first} linked to ${uidMail(n.uid)} · history kept · company sign-in from now on`); emailed(nm(u)); },
  apaste: () => { S.ui._bulk = null; bulkModal(); },
  apcheck: () => { const t = document.getElementById("aptxt").value; S.ui._bulk = bulkParse(t); bulkModal(t); },
  apdl: () => { dl(toCSV([["Temporary ID", "Name", "Cohort", "Company user ID or email"], ...S.users.filter(u => u.tmp).map(u => [u.tmp, nm(u), u.coh ? COH(u.coh).name : "", ""])]), "temporary-ids-to-link.csv", "text/csv"); toast("List downloaded — fill in the last column, then paste it back", "dl"); },
  apasteok: () => { const ok = (S.ui._bulk || []).filter(x => x.st === "ok"); ok.forEach(x => linkTmp(U(x.id), x.uid)); const sk = (S.ui._bulk || []).length - ok.length; S.ui._bulk = null; closeModal(); render(); toast(`${plural(ok.length, "trainee")} linked${sk ? ` · ${sk} line${sk > 1 ? "s" : ""} skipped` : ""}`); },
  /* Access requests */
  bell: () => { S.ui.bell = !S.ui.bell; render(); },
  /* Sign-in demo */
  lg: d => { LG = Object.assign({}, LG, { v: d.v, err: "" }); if (d.v === "start") LG = { v: "start" }; render(); },
  lgfill: d => { const u = U(+d.id); LG = { v: "start", id: u.tmp, pw: u.acct.otp || "Password1" }; render(); },
});
/* first successful sign-in: Trainee is the default persona */
function signedIn(u) { if (!personasOf(u).length) { u.personas = ["TRAINEE"]; if (u.role === "PENDING") u.role = "TRAINEE"; } u.seen = 0; }
document.addEventListener("input", e => { const id = e.target.id;
  if (id === "lkuid") { const n = normUid(e.target.value), p = document.getElementById("lkprev"), er = document.getElementById("lkerr"); e.target.classList.remove("bad"); er.textContent = ""; p.innerHTML = `Their sign-in will be <b>${n.uid ? uidMail(n.uid) : "…@" + COMPANY_DOMAIN}</b>`; return; }
  if (id === "uuid") { const n = normUid(e.target.value), p = document.getElementById("uuprev"); if (p) p.innerHTML = n.uid ? `Signs in as <b>${uidMail(n.uid)}</b>` : `<span class="neg">${e.target.value.trim() ? n.err : ""}</span>`; return; }
  if (id === "nuq" || id === "uf" || id === "ul") { const box = document.getElementById("nures"); if (box) box.innerHTML = nuResults(); return; }
  if (["coq", "acq", "arq"].includes(id)) { S.ui[id] = e.target.value; const p = e.target.selectionStart; render(); const i = document.getElementById(id); if (i) { i.focus(); i.setSelectionRange(p, p); } }
});
document.addEventListener("change", e => { const id = e.target.id;
  if (id === "cloc") { S.ui.cloc = e.target.value; render(); } if (id === "csort") { S.ui.csort = e.target.value; render(); }
  if (id === "acc") { S.ui.acc = e.target.value; render(); } if (id === "arp") { S.ui.arp = e.target.value; render(); } });
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "lkuid") A.alinkok({ id: e.target.dataset.id }); if (e.key === "Enter" && (e.target.id === "lgpw" || e.target.id === "lgid")) A.lgtmp(); });
document.addEventListener("click", e => { if (S.ui.bell && !e.target.closest(".dd-panel") && !e.target.closest('[data-act="bell"]')) { S.ui.bell = false; render(); } });

let LGLAST = ""; window.addEventListener("hashchange", () => { const r = parse().r; if (r === "login" && LGLAST !== "login") { LG = { v: "start" }; render(); } LGLAST = r; if (S.ui.bell) { S.ui.bell = false; render(); } });
/* ---------- actions · v7 ---------- */
const placeTrainee = (u, c) => { Object.assign(u, { coh: c.id, site: c.site, ts: "ACTIVE", ext: u.ext || 0, coc: !!u.coc, sc: u.sc || {}, retake: u.retake || {}, att: u.att || 100, prog: u.prog || 0, fv: u.fv || 0 }); if (!personasOf(u).includes("TRAINEE")) u.personas = [...personasOf(u), "TRAINEE"]; if (u.role === "PENDING") u.role = "TRAINEE"; delete u.nocoh; };
function issueTmp(first, last, site, contact, c) { const used = new Set(S.users.map(u => u.tmp || u.fromTmp).filter(Boolean)); let n = 600; while (used.has(`TMP-${SITE_CODE[site]}-${String(n).padStart(5, "0")}`)) n++;
  const u = { id: Math.max(...S.users.map(v => v.id)) + 1, first, last, email: "", emp: "", role: c ? "TRAINEE" : "PENDING", personas: c ? ["TRAINEE"] : [], site, status: "ACTIVE", seen: null, joined: 0, nocoh: !c,
    tmp: `TMP-${SITE_CODE[site]}-${String(n).padStart(5, "0")}`, tmpBy: ME.name, tmpOn: `${MON[TODAY.getMonth()]} ${TODAY.getDate()}`, acct: { status: contact ? "sent" : "nocontact", otp: genOtp(), sent: contact ? fdy(TODAY) : null, tries: 0 } };
  S.users.push(u); if (c) placeTrainee(u, c); audit("Issued a temporary ID", `${first} ${last} · ${u.tmp}${c ? " · " + c.name : ""}`); return u; }
/* trainees by ATTUID (one per line or comma) + new hires without one ("First Last" per line) */
function addPeople(c, attTxt, newTxt) { const out = { n: 0, err: [], tmp: [] };
  (attTxt || "").split(/[\s,;]+/).map(x => x.trim()).filter(Boolean).forEach(x => { const n = normUid(x); if (n.err) return out.err.push(`${x}: ${n.err}`); const d = dirOf(n.uid); if (!d) return out.err.push(`${x}: not in the directory`);
    if (d.user && d.user.coh && isOn(d.user) && d.user.coh !== c.id) return out.err.push(`${d.name}: already in ${COH(d.user.coh).name} — use Move`); const u = personFrom({ d, u: d.user }, "TRAINEE"); placeTrainee(u, c); out.n++; });
  (newTxt || "").split(/\n+/).map(l => l.trim()).filter(Boolean).forEach(l => { const p = l.split(/[\s,]+/), f = p[0], la = p.slice(1).join(" "); if (!f || !la) return out.err.push(`${l}: first and last name needed`); out.tmp.push(issueTmp(f, la, c.site, "", c).id); out.n++; });
  return out; }
const peopleFields = c => `${sugg("catt", [])}<div class="fld"><label>Trainees by ATTUID</label><textarea class="ta" id="catt" placeholder="ab1235, cn5103 — one per line or separated by commas"></textarea><small class="hint" id="catt_r">Each ATTUID is checked against the company directory; names fill in from WebPhone.</small></div>
<div class="fld"><label>New hires without an ATTUID</label><textarea class="ta" id="cnew2" placeholder="First Last — one per line. A temporary ID is issued for each."></textarea></div>`;
Object.assign(A, {
  lookfill: d => { const i = document.getElementById(d.t); if (!i) return; i.value = d.v; const r = document.getElementById(d.t + "_r"); if (r) r.innerHTML = lookMsg(d.v, i.dataset.look); },
  umode: d => { S.ui.umode = d.v; userModal(null); },
  rtog: d => { const a = S.ui.urs || []; S.ui.urs = a.includes(d.v) ? a.filter(x => x !== d.v) : [...a, d.v]; const b = document.getElementById("urbox"); if (b) b.innerHTML = roleChips(S.ui.urs, false); },
  unew: () => { S.ui.urs = []; S.ui._uid = null; S.ui.umode = "ATT"; userModal(null); },
  uedit: d => { S.ui._uid = null; userModal(U(+d.id)); },
  usave: d => { const u = d.id ? U(+d.id) : null, self = u && u.id === 1, rs = (S.ui.urs || []).slice(), reason = val("ureason").trim(), had = u ? personasOf(u) : [];
    const prot = rs.filter(r => PROTECTED.includes(r) && !had.includes(r)); if (!self && prot.length && !reason) return toast(`Add a reason for ${prot.map(roleL).join(" / ")}`, "warn");
    if (u && had.includes("ADMINISTRATOR") && !rs.includes("ADMINISTRATOR") && activeOf("ADMINISTRATOR").length < 2) return toast("You can't remove the last administrator", "warn");
    const setR = t => { t.personas = rs; t.role = rs.includes(t.role) ? t.role : (rs[0] || "PENDING"); };
    if (!u) { if ((S.ui.umode || "ATT") === "ATT") { const r = lookVal("uuid"); if (r.err) return toast(r.err, "warn"); if (r.u) return toast(`${nm(r.u)} is already in the portal — opening their record`, "warn") || userModal(r.u);
        const t = personFrom(r, ""); setR(t); closeModal(); render(); toast(`${nm(t)} added from the directory${rs.length ? " · " + rs.map(roleL).join(", ") : " · no role yet"}`); return; }
      const f = val("uf").trim(), l = val("ul").trim(), site = val("usite"), ct_ = val("ucontact").trim(); if (!f || !l) return toast("First and last name are needed", "warn");
      const enr = S.users.find(v => prov(v) && nm(v).toLowerCase() === (f + " " + l).toLowerCase()); if (enr && !S.ui.nuok) { S.ui.nuok = 1; document.getElementById("nures").innerHTML = nuResults(); return toast(`${nm(enr)} already has ${enr.tmp} — open it, or press Create again for a different person`, "warn"); } S.ui.nuok = 0;
      const t = issueTmp(f, l, site, ct_, null); setR(t); closeModal(); render(); if (!ct_) return slipModal2([t.id]); toast(`${t.tmp} issued · one-time password sent to ${ct_}`, "send"); return; }
    if (prov(u)) { const f = val("uf").trim(), l = val("ul").trim(); if (!f || !l) return toast("First and last name are needed", "warn"); Object.assign(u, { first: f, last: l }); }
    const ch = !self && rs.join() !== had.join(); if (ch) { setR(u); (S.rchoices || []).filter(r => r.uid === u.id).forEach(r => r.ok = true); }
    audit(ch ? "Changed roles" : "Updated a user", `${nm(u)} · ${idOf(u)}${ch ? ` · ${had.map(roleL).join(", ") || "no role"} → ${rs.map(roleL).join(", ") || "no role"}` : ""}${reason ? " · " + reason : ""}`);
    closeModal(); render(); toast("Saved"); if (ch) emailed(nm(u)); },
  supov: d => { const u = U(+d.id); modal(mh("users", "Override reporting line", `${esc(nm(u))} · WebPhone says ${esc((supChain(u)[0] || {}).name || "nothing")}`) + `<div class="mb">${attLook("supuid", "Supervisor's ATTUID", "", u.supOv || "")}<div class="note">Use this only when WebPhone is wrong. The override stays until you switch back.</div></div>${mf("supok", "Save override", `data-id="${u.id}"`)}`); },
  supok: d => { const u = U(+d.id), r = lookVal("supuid"); if (r.err) return toast(r.err, "warn"); u.supOv = r.d.uid; audit("Overrode a reporting line", `${nm(u)} → ${r.d.name}`); closeModal(); render(); toast("Reporting line updated"); },
  supclr: d => { const u = U(+d.id); delete u.supOv; audit("Cleared a reporting-line override", nm(u)); userModal(u); },
  asuser: d => { closeModal(); LG = { v: "portal", uid: +d.id, p: "TRAINEE" }; LGLAST = "login"; nav("#/login"); },
  rcok: d => { const r = S.rchoices.find(x => x.id === +d.r); r.ok = true; audit("Checked a self-chosen role", `${nm(U(r.uid))} → ${roleL(r.role)}`); render(); },
  /* mentor links */
  mlfix: d => { const u = U(+d.id), m = mentorOf(u), rq = d.r ? S.mreqs.find(x => x.id === +d.r) : S.mreqs.find(x => x.tid === u.id && x.status === "PENDING"), pre = rq && rq.want ? U(rq.want).emp : "";
    modal(mh("refresh", `${m ? "Change" : "Link"} mentor · ${esc(nm(u))}`, `${esc(COH(u.coh).name)}${m ? " · current mentor " + esc(nm(m)) : ""}`) + `<div class="mb">${rq ? `<div class="notice t">${ic("msg")}<span><b>${esc(u.first)} asked for this ${rq.ago ? rq.ago + " d ago" : "today"}:</b> “${esc(rq.why)}”${rq.want ? ` · would like ${esc(nm(U(rq.want)))}` : ""}</span></div>` : ""}
${attLook("mluid", "New mentor's ATTUID", "MENTOR", pre)}${sugg("mluid", activeOf("MENTOR").filter(x => x.emp && (!m || x.id !== m.id)))}
${m ? `<div class="fld"><label>Reason</label><select id="mlwhy">${["Trainee asked to change", "Schedules don't match", "Wrong link", "Mentor unavailable", "Other"].map(x => `<option ${rq && x === "Trainee asked to change" ? "selected" : ""}>${x}</option>`).join("")}</select></div>` : ""}
<div class="note">${m ? `Past observation forms stay on ${esc(u.first)}'s record with ${esc(nm(m))}'s name. From now on the new mentor fills the forms for each visit.` : "Mentors normally link themselves. Link one here only if it's missing."}</div></div>${mf("mlfixok", m ? "Change mentor" : "Save link", `data-id="${u.id}" data-r="${rq ? rq.id : ""}"`, m ? `${esc(u.first)}, ${esc(nm(m))} and the new mentor` : "the mentor and trainee")}`); },
  mlfixok: d => { const u = U(+d.id), r = lookVal("mluid"), old = mentorOf(u); if (r.err) return toast(r.err, "warn"); const m = personFrom(r, "MENTOR"); if (old && old.id === m.id) return toast(`${nm(m)} is already the mentor`, "warn");
    const why = old ? val("mlwhy") : "New link"; S.mlinks = S.mlinks.filter(x => x.tid !== u.id); S.mlinks.push({ tid: u.id, mid: m.id, since: iso(TODAY), src: "Admin correction" });
    if (old) S.mlhist.unshift({ tid: u.id, from: old.id, to: m.id, on: iso(TODAY), why, by: ME.name });
    S.mreqs.filter(x => x.tid === u.id && x.status === "PENDING").forEach(x => Object.assign(x, { status: "DONE", to: m.id }));
    audit(old ? "Changed a trainee's mentor" : "Linked a mentor", `${nm(u)} · ${old ? nm(old) + " → " : ""}${nm(m)} · ${why}`); closeModal(); render(); emailed(old ? `${u.first}, ${nm(old)} and ${nm(m)}` : `${nm(m)} and ${nm(u)}`); },
  mrkeep: d => { const r = S.mreqs.find(x => x.id === +d.r), u = U(r.tid); modal(mh("users", `Keep ${esc(nm(U(r.from)))} as ${esc(u.first)}'s mentor?`, `“${esc(r.why)}”`) + `<div class="mb"><div class="fld"><label>Note to ${esc(u.first)}</label><input id="mkw" placeholder="e.g. Talked to both — schedules now line up"></div></div>${mf("mrkeepok", "Keep current mentor", `data-r="${r.id}"`, u.first)}`); },
  mrkeepok: d => { const r = S.mreqs.find(x => x.id === +d.r), w = val("mkw").trim(); if (!w) return toast("Add a short note for the trainee", "warn"); Object.assign(r, { status: "KEPT", note: w }); audit("Kept a trainee's mentor", `${nm(U(r.tid))} · ${nm(U(r.from))} · ${w}`); closeModal(); render(); emailed(U(r.tid).first); },
  lgmreq: () => { const u = U(LG.uid), w = val("lgmw").trim(); if (!w) { LG.err = "Tell us why, so Admin can find the right mentor."; return render(); } S.mreqs.push({ id: Math.max(0, ...S.mreqs.map(x => x.id)) + 1, tid: u.id, from: mentorOf(u).id, want: null, why: w, ago: 0, status: "PENDING" });
    S.audit.unshift({ id: Date.now() + Math.random(), who: nm(u), what: "Asked to change mentor", detail: `${nm(mentorOf(u))} · ${w}`, at: Date.now() }); LG.err = ""; LG.mr = false; render(); toast("Request sent to Admin", "send"); },
  lgmr: () => { LG.mr = !LG.mr; LG.err = ""; render(); },
  mlrm: d => { const u = U(+d.id), m = mentorOf(u); S.mlinks = S.mlinks.filter(x => x.tid !== u.id); audit("Removed a mentor link", `${nm(u)} · ${nm(m)}`); render(); toast("Link removed"); },
  mlexp: () => { dl(toCSV([["Trainee", "Cohort", "Mentor", "Mentor ATTUID", "Since", "Source"], ...S.mlinks.map(l => [nm(U(l.tid)), COH(U(l.tid).coh).name, nm(U(l.mid)), U(l.mid).emp, l.since, l.src])]), "mentor-links.csv", "text/csv"); toast("Exported", "dl"); },
  /* certificates */
  certgen: d => { const u = U(+d.id), el = eligible(u), ok = el.every(x => x[1]);
    modal(mh("file", `Generate certificate · ${esc(nm(u))}`, ok ? "Every graduation rule is met" : "Not every graduation rule is met yet") + `<div class="mb">${el.map(([l, g, v]) => `<div class="lrow"><i class="ldot ${g ? "g" : "r"}"></i><span class="lt">${l}</span><b class="${g ? "pos" : "neg"}" style="font-size:12.5px">${v}</b></span></div>`).join("")}${ok ? "" : `<div class="notice a">${ic("warn")}<span>You can still generate it. Add a reason — it goes to the audit log.</span></div><div class="fld"><label>Reason</label><input id="cgr" placeholder="e.g. Completed at another site"></div>`}</div>${mf("certgenok", "Generate", `data-id="${u.id}"`)}`); },
  certgenok: d => { const u = U(+d.id), ok = isEligible(u), why = val("cgr").trim(); if (!ok && !why) return toast("Add a reason", "warn"); u.cert = "FA-" + (24100 + u.id); u.certOn = iso(TODAY); if (!u.gradOn) u.gradOn = iso(TODAY);
    audit("Generated a certificate", `${nm(u)} · ${u.cert}${ok ? "" : " · " + why}`); closeModal(); render(); toast(`Certificate ${u.cert} generated`); },
  certprint: d => { const u = U(+d.id); printCerts([u]); audit("Printed a certificate", `${nm(u)} · ${u.cert}`); save(); },
  certall: () => { const us = S.users.filter(u => u.cert && (S.ui.ctc === "all" || !S.ui.ctc || u.coh === S.ui.ctc)); if (!us.length) return toast("No issued certificates here", "warn"); printCerts(us); audit("Printed certificates", plural(us.length, "certificate")); save(); },
  ctf: d => { S.ui.ctf = d.v; render(); },
  cocertdl: d => A.certprint(d),
  /* settings */
  fvtype: d => { S.fvset.types[d.k] = !S.fvset.types[d.k]; audit("Changed field-visit mapping", `${d.k === "ride" ? "Mentor ride" : "Field dispatch"} days ${S.fvset.types[d.k] ? "count" : "don't count"} as field visits`); render(); },
  /* trainers */
  cotrn: d => { const c = COH(d.c); modal(mh("users", "Add trainer", esc(c.name)) + `<div class="mb">${attLook("trnuid", "Trainer's ATTUID", "INSTRUCTOR")}${sugg("trnuid", activeOf("INSTRUCTOR").filter(u => u.emp && !trainersOf(c).some(x => x.u.id === u.id)))}<div class="seg" style="align-self:flex-start"><span class="${S.ui.trk !== "LEAD" ? "on" : ""}" data-act="trk" data-v="CO">Co-trainer</span><span class="${S.ui.trk === "LEAD" ? "on" : ""}" data-act="trk" data-v="LEAD">Lead</span></div><div class="note">A cohort can have several trainers. Making someone lead moves the current lead to co-trainer.</div></div>${mf("cotrnok", "Add trainer", `data-c="${c.id}"`, "the trainer")}`); },
  trk: d => { S.ui.trk = d.v; document.querySelectorAll('#ovl [data-act="trk"]').forEach(x => x.classList.toggle("on", x.dataset.v === d.v)); },
  cotrnok: d => { const c = COH(d.c), r = lookVal("trnuid"); if (r.err) return toast(r.err, "warn"); const u = personFrom(r, "INSTRUCTOR"); if (trainersOf(c).some(x => x.u.id === u.id && x.kind !== "Temporary")) return toast(`${nm(u)} already trains this cohort`, "warn");
    if (S.ui.trk === "LEAD") { c.co = [...c.co.filter(x => x !== u.id), c.lead]; c.lead = u.id; } else c.co.push(u.id); audit("Added a trainer", `${c.name} · ${nm(u)} (${S.ui.trk === "LEAD" ? "lead" : "co-trainer"})`); S.ui.trk = "CO"; closeModal(); render(); emailed(nm(u)); },
  cotrlead: d => { const c = COH(d.c), id = +d.id; c.co = [...c.co.filter(x => x !== id), c.lead]; c.lead = id; audit("Changed the lead trainer", `${c.name} → ${nm(U(id))}`); render(); emailed(nm(U(id))); },
  cotrrm: d => { const c = COH(d.c), id = +d.id; c.co = c.co.filter(x => x !== id); audit("Removed a trainer", `${c.name} · ${nm(U(id))}`); render(); emailed(nm(U(id))); },
  cotmp: d => { const c = COH(d.c); modal(mh("clock", "Assign a trainer temporarily", `${esc(c.name)} · they keep access to their own cohorts`) + `<div class="mb">${attLook("tmpuid", "Trainer's ATTUID", "INSTRUCTOR")}${sugg("tmpuid", activeOf("INSTRUCTOR").filter(u => u.emp && u.id !== c.lead))}<div class="g g2"><div class="fld"><label>From</label><input id="cvf" type="date" value="${iso(TODAY)}"></div><div class="fld"><label>To</label><input id="cvt" type="date" value="${iso(addWd(TODAY, 4))}"></div></div></div>${mf("cotmpok", "Assign", `data-c="${c.id}"`, "the trainer and the lead")}`); },
  cotmpok: d => { const c = COH(d.c), r = lookVal("tmpuid"), f = val("cvf"), t = val("cvt"); if (r.err) return toast(r.err, "warn"); if (!f || !t || t < f) return toast("Check the dates", "warn"); const u = personFrom(r, "INSTRUCTOR");
    c.covers.push({ who: u.id, from: f, to: t }); audit("Assigned a trainer temporarily", `${c.name} · ${nm(u)} ${fdy(D(f))}–${fdy(D(t))} · keeps ${cohortsOfTrainer(u).filter(x => x.id !== c.id).map(x => x.name).join(", ") || "existing access"}`); closeModal(); render(); emailed(`${nm(u)} and ${nm(U(c.lead))}`); },
  cotmpend: d => { const c = COH(d.c), v = c.covers.find(x => x.who === +d.id && x.from === d.f); c.covers = c.covers.filter(x => x !== v); audit("Ended a temporary assignment", `${c.name} · ${nm(U(v.who))}`); render(); emailed(nm(U(v.who))); },
  /* trainings added to a cohort */
  coxtra: d => { const c = COH(d.c), ws = liveWeeks(tplOf(c)), k0 = S.courses[0];
    modal(mh("layers", "Add training to this cohort", `${esc(c.name)} · on top of the template`) + `<div class="mb"><div class="g g2"><div class="fld"><label>Course</label><select id="coxc">${S.courses.map(k => `<option value="${k.id}">${esc(k.name)}</option>`).join("")}</select></div><div class="fld"><label>Module</label><select id="coxm">${S.modules.filter(m => m.courseId === k0.id).map(m => `<option value="${m.id}">${esc(m.name)}</option>`).join("")}</select></div></div>
<div class="g g2"><div class="fld"><label>Week</label><select id="coxw">${ws.map((w, i) => `<option value="${i + 1}">Week ${i + 1} · ${esc(w.title)}</option>`).join("")}</select></div><div class="fld"><label>Day</label><select id="coxd">${[1, 2, 3, 4, 5].map(i => `<option>${i}</option>`).join("")}</select></div></div><div class="note">Only this cohort gets it. The template and other cohorts don't change.</div></div>${mf("coxtraok", "Add training", `data-c="${c.id}"`, "the trainers")}`); },
  coxtraok: d => { const c = COH(d.c), m = val("coxm"); if (!m) return toast("Pick a module", "warn"); c.extra.push({ mod: m, wk: +val("coxw"), d: +val("coxd") }); audit("Added a training to a cohort", `${c.name} · ${(MOD(m) || {}).name} · W${val("coxw")} D${val("coxd")}`); closeModal(); render(); emailed("the trainers"); },
  cotrnrm: d => { const c = COH(d.c), x = c.extra.splice(+d.i, 1)[0]; audit("Removed an added training", `${c.name} · ${(MOD(x.mod) || {}).name}`); render(); },
  /* cohorts: create and add people by ATTUID */
  conew: () => { const pool = S.users.filter(u => u.role === "TRAINEE" && u.status === "ACTIVE" && !u.coh), pub = S.tpls.filter(t => t.version); S.ui.psel = {};
    modal(mh("users", "New cohort", "Pick a published template, the trainers and the trainees") + `<div class="mb"><div class="g g2"><div class="fld"><label>Cohort name</label><input id="cnm" placeholder="e.g. Dallas · NH-27-01"></div><div class="fld"><label>Start date (a Monday)</label><input id="cst" type="date" value="2027-01-11"></div></div>
<div class="g g2"><div class="fld"><label>Site</label><select id="csi">${SITES.map(s => `<option>${s[0]}</option>`).join("")}</select></div><div class="fld"><label>Program template</label><select id="ctp">${pub.map(t => `<option value="${t.id}">${esc(t.name)} · v${t.version}</option>`).join("")}</select></div></div>
${attLook("cld", "Lead trainer's ATTUID", "INSTRUCTOR")}${sugg("cld", activeOf("INSTRUCTOR").filter(u => u.emp))}
${pool.length ? `<div class="lbl" style="margin:4px 0 0">Trainees not in a cohort · ${pool.length}</div><div class="plist">${pool.map(u => `<div class="row clk" data-act="cpick" data-id="${u.id}">${chk(false)}<div class="rm"><b>${nm(u)}</b><span>${idOf(u)} · ${u.site}</span></div></div>`).join("")}</div>` : ""}${peopleFields()}</div>${mf("conewok", "Create cohort", "", "trainees and trainers")}`, true); },
  conewok: () => { const name = val("cnm").trim(), start = val("cst"); if (!name) return toast("Give the cohort a name", "warn"); if (!start) return toast("Pick a start date", "warn"); if (S.cohorts.some(c => c.name.toLowerCase() === name.toLowerCase())) return toast("A cohort with this name already exists", "warn");
    const r = lookVal("cld"); if (r.err) return toast("Lead trainer: " + r.err, "warn"); const lead = personFrom(r, "INSTRUCTOR");
    const c = { id: "C" + Date.now(), name, site: val("csi"), tpl: val("ctp"), start, lead: lead.id, co: [], covers: [], extra: [], stage: 0, closures: [], kcAuto: true, rel: {}, sent: null }; S.cohorts.push(c);
    let n = 0; Object.keys(S.ui.psel).filter(k => S.ui.psel[k]).forEach(id => { placeTrainee(U(+id), c); n++; }); S.ui.psel = {}; const o = addPeople(c, val("catt"), val("cnew2")); n += o.n;
    audit("Created a cohort", `${name} · ${tplOf(c).name} · ${plural(n, "trainee")} · lead ${nm(lead)}`); closeModal(); S.ui.cotab = "trainees"; nav("#/cohorts/" + c.id); toast("Cohort created"); emailed(`${plural(n, "trainee")} and ${nm(lead)}`); if (o.err.length) toast(`${o.err.length} skipped: ${o.err.slice(0, 2).join("; ")}`, "warn"); if (o.tmp.length) slipModal2(o.tmp); },
  coadd: d => { const c = COH(d.c), pool = S.users.filter(u => u.role === "TRAINEE" && u.status === "ACTIVE" && !u.coh); S.ui.psel = {};
    modal(mh("users", "Add trainees", esc(c.name)) + `<div class="mb">${pool.length ? `<div class="plist">${pool.map(u => `<div class="row clk" data-act="cpick" data-id="${u.id}">${chk(false)}<div class="rm"><b>${nm(u)}</b><span>${idOf(u)} · ${u.site}</span></div></div>`).join("")}</div>` : ""}${peopleFields()}</div>${mf("coaddok", "Add trainees", `data-c="${c.id}"`, "each new trainee")}`, true); },
  coaddok: d => { const c = COH(d.c); let n = 0; Object.keys(S.ui.psel).filter(k => S.ui.psel[k]).forEach(id => { placeTrainee(U(+id), c); n++; }); S.ui.psel = {}; const o = addPeople(c, val("catt"), val("cnew2")); n += o.n;
    if (!n) return toast(o.err.length ? o.err.slice(0, 2).join("; ") : "Pick or enter at least one trainee", "warn"); audit("Added trainees to a cohort", `${n} → ${c.name}`); closeModal(); render(); emailed(plural(n, "trainee")); if (o.err.length) toast(`${o.err.length} skipped: ${o.err.slice(0, 2).join("; ")}`, "warn"); if (o.tmp.length) slipModal2(o.tmp); },
  /* reports */
  dl: d => { const x = S.ui.dl || {}; if (d.v === "0") S.ui.dl = {}; else if (d.v === "1") S.ui.dl = { site: x.site }; else if (d.v === "2") S.ui.dl = { site: x.site, coh: x.coh };
    else if (d.v === "s") S.ui.dl = { site: d.id }; else if (d.v === "c") S.ui.dl = { site: COH(d.id).site, coh: d.id }; else if (d.v === "t") { const u = U(+d.id); S.ui.dl = { site: COH(u.coh).site, coh: u.coh, tid: u.id }; }
    if (d.go) S.ui.rptab = d.go; if (location.hash.indexOf("#/reports") !== 0) { closeModal(); nav("#/reports"); } else render(); },
  rpcset: d => { S.ui.rpc = d.v; render(); },
  rpxls: () => { dl(xlsXML(rpSheets()), "fiber-academy-executive-readout.xls", "application/vnd.ms-excel"); audit("Exported the executive workbook", `${S.ui.rstate === "ALL" ? "All states" : STATE_NAMES[S.ui.rstate]} · ${S.ui.rreg === "ALL" ? "all regions" : S.ui.rreg}`); save(); toast("Workbook downloaded · opens in Excel", "dl"); },
  rpsum: () => { const w = window.open("", "_blank"); if (w) { w.document.write(summaryHTML()); w.document.close(); } else dl(summaryHTML(), "executive-summary.html", "text/html"); audit("Opened the executive summary", ""); save(); },
  rpexp2: () => { const map = { over: 0, prog: 2, week: 3, kc: 4, fv: 5 }, sh = rpSheets()[map[S.ui.rptab] ?? 1]; dl(toCSV([sh[1], ...sh[2]]), `fiber-academy-${sh[0].toLowerCase().replace(/\W+/g, "-")}.csv`, "text/csv"); audit("Exported a report", sh[0]); save(); toast("Exported", "dl"); },
  /* sign-in demo */
  lgtmp: () => { const id = val("lgid").trim().toUpperCase(), pw = document.getElementById("lgpw").value, u = S.users.find(x => x.tmp === id), was = S.users.find(x => x.fromTmp === id); LG = { v: "start", id, pw: "" };
    if (was) { LG.err = `This temporary ID is now linked to ${was.email}. Use Sign in with company account.`; return render(); } if (!u) { LG.err = "We don't recognise that temporary ID."; return render(); } const a = u.acct;
    if (u.status !== "ACTIVE") { LG.err = "This account is switched off."; return render(); } if (a.status === "locked") { LG.err = "Too many wrong passwords — this account is locked. Ask your instructor or Admin to reset it."; return render(); }
    const first_ = ["sent", "slip", "nocontact"].includes(a.status), okPw = first_ ? pw === a.otp : (a.pw ? pw === a.pw : pw.length >= 8);
    if (!okPw) { a.tries = (a.tries || 0) + 1; if (a.tries >= 5) a.status = "locked"; LG.err = a.status === "locked" ? "Account locked after 5 tries. Ask your instructor or Admin to reset it." : `Wrong password · ${5 - a.tries} tries left.`; render(); return save(); }
    a.tries = 0; if (first_) { LG = { v: "setpw", uid: u.id }; return render(); } afterIn(u); },
  lgsetpw: () => { const p1 = document.getElementById("np1").value, p2 = document.getElementById("np2").value; if (p1.length < 8 || !/[A-Za-z]/.test(p1) || !/\d/.test(p1)) { LG.err = "Use at least 8 characters with a letter and a number."; return render(); } if (p1 !== p2) { LG.err = "The passwords don't match."; return render(); }
    const u = U(LG.uid); Object.assign(u.acct, { status: "in", pw: p1, otp: null }); afterIn(u); },
  lgsso: d => afterIn(U(+d.id)),
  lgroleok: () => { const u = U(LG.uid), r = val("lgrole"); if (!SELF.includes(r)) return; u.personas = [r]; u.role = r; S.rchoices.push({ id: Math.max(0, ...S.rchoices.map(x => x.id)) + 1, uid: u.id, role: r, ago: 0, via: prov(u) ? "Temporary ID sign-in" : "Company sign-in", ok: false });
    S.audit.unshift({ id: Date.now() + Math.random(), who: nm(u), what: "Chose a role at first sign-in", detail: `${roleL(r)} · ${idOf(u)} · Admin can correct it`, at: Date.now() }); LG = { v: "portal", uid: u.id, p: r }; render(); toast(`You're set up as ${roleL(r)}`); },
  lgsw: d => { const u = U(LG.uid); if (!personasOf(u).includes(d.v)) { LG.err = "You don't have that role."; return render(); } LG = { v: "portal", uid: u.id, p: d.v }; render(); }
});
function afterIn(u) { u.seen = 0; LG = personasOf(u).length ? { v: "portal", uid: u.id, p: personasOf(u)[0] } : { v: "role", uid: u.id }; render(); }
document.addEventListener("input", e => { const t = e.target;
  if (t.dataset && t.dataset.look !== undefined && t.id) { const r = document.getElementById(t.id + "_r"); if (r) r.innerHTML = lookMsg(t.value, t.dataset.look); }
  if (t.id === "catt") { const xs = t.value.split(/[\s,;]+/).filter(Boolean), r = document.getElementById("catt_r"); if (r) r.innerHTML = xs.length ? xs.slice(0, 6).map(x => lookMsg(x, "TRAINEE")).join("<br>") + (xs.length > 6 ? `<br>…and ${xs.length - 6} more` : "") : "Each ATTUID is checked against the company directory; names fill in from WebPhone."; }
  if (["mlq", "ctq"].includes(t.id)) { S.ui[t.id] = t.value; const p = t.selectionStart; render(); const i = document.getElementById(t.id); if (i) { i.focus(); i.setSelectionRange(p, p); } } });
document.addEventListener("change", e => { const t = e.target;
  if (["mlc", "ctc", "rpc"].includes(t.id)) { S.ui[t.id] = t.value; render(); }
  if (t.id === "coxc") { const m = document.getElementById("coxm"); m.innerHTML = S.modules.filter(x => x.courseId === t.value).map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join(""); }
  if (t.dataset && t.dataset.fvobs) { S.fvset.obs = Math.max(1, Math.min(6, +t.value || 3)); audit("Changed observation forms per visit", `${S.fvset.obs} per visit`); render(); toast("Saved"); } });

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const f = e.target.closest("[data-fb]"); if (f) { e.preventDefault(); return FB.handle(f); }
  if (FB.on && e.target.closest("#wrap") && !e.target.closest(".fbpin") && !e.target.closest("#ovl")) { e.preventDefault(); e.stopPropagation(); return FB.add(e.target, e); }
  if (e.target.matches("input,select,textarea") && !e.target.closest("[data-act]")) return;
  if (e.target.matches("input,select,textarea")) return;
  const t = e.target.closest("[data-act]"); if (!t) { if (q && !e.target.closest(".srch")) { q = ""; render(); } return; }
  if (t.classList.contains("dis")) return; if (!(t.tagName === "LABEL" && e.target.matches("input"))) e.preventDefault(); e.stopPropagation();
  const fn = A[t.dataset.act]; if (fn) fn(t.dataset);
}, true);
document.addEventListener("change", e => { const t = e.target, ds = t.dataset;
  if (ds.uf) { S.ui[ds.uf] = t.value; S.ui.upage = 1; S.ui.usel = {}; return render(); }
  if (ds.cf) { const c = CRS(ds.c), v = t.value.trim(); if (ds.cf === "name" && !v) { render(); return toast("A course needs a name", "warn"); } if (ds.cf === "name" && S.courses.some(x => x !== c && x.name.toLowerCase() === v.toLowerCase())) { render(); return toast("Another course has this name", "warn"); } c[ds.cf] = v; audit("Updated a course", `${c.name} · ${ds.cf}`); render(); return toast("Saved"); }
  if (ds.mf) { const m = MOD(ds.m), v = t.value.trim(); if (!v) { render(); return toast("A module needs a name", "warn"); } if (courseMods(m.courseId).some(x => x !== m && x.name.toLowerCase() === v.toLowerCase())) { render(); return toast("This course already has a module with that name", "warn"); } m.name = v; touch(m.id); audit("Renamed a module", v); render(); return toast("Saved"); }
  if (ds.addto !== undefined) { if (!t.value) return; moveLesson(ds.addto, t.value); audit("Added a lesson to a module", `${L(ds.addto).title} → ${MOD(t.value).name}`); render(); return toast(`Added to ${MOD(t.value).name}`); }
  if (ds.pf) { pmut((w, d) => { const v = t.value; ({ wtitle: () => w.title = v || "Week " + w.n, wcourse: () => w.course = v, dtitle: () => d.title = v, dtype: () => d.type = v })[ds.pf](); }); return render(); }
  if (ds.rule) { S.rules[ds.rule] = t.type === "number" ? Math.max(+t.min, Math.min(+t.max, +t.value || 0)) : t.value; audit("Updated a rule", `${ds.rule} → ${S.rules[ds.rule]}`); render(); return toast("Saved · applies from tomorrow"); }
  if (ds.ff) { S.forms.find(x => x.id === S.ui.form).draft[ds.ff] = t.value; return render(); }
  if (ds.ffl) { S.forms.find(x => x.id === S.ui.form).draft.fields[+ds.ffl] = t.value; return save(); }
});
let inT; document.addEventListener("input", e => { const id = e.target.id; if (!["gq", "uq", "cq", "rq", "aq", "pq", "rmq", "tq", "rpq"].includes(id)) return; clearTimeout(inT);
  inT = setTimeout(() => { const v = e.target.value; if (id === "gq") q = v; else S.ui[id] = v;
    if (id === "rpq") { const r = document.getElementById("rpreason"); if (r) S.ui.rpreason = r.value; repaint(rolePicker()); const i = document.getElementById("rpq"); i.focus(); i.setSelectionRange(v.length, v.length); return; }
    if (id === "rmq") S.ui.rmpage = 1;
    if (id === "pq") { repaint(document.querySelector("#ovl [data-act=lpickok]") ? lessonPicker(S.ui.pm) : modPicker()); const i = document.getElementById("pq"); i.focus(); i.setSelectionRange(v.length, v.length); return; }
    if (id === "uq") S.ui.upage = 1; if (id === "cq") S.ui.cpage = 1; const p = e.target.selectionStart; render(); const i = document.getElementById(id); if (i) { i.focus(); i.setSelectionRange(p, p); } }, 160); });
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal(); FB.closePop(); if (FB.on) A.fbmode(); if (q) { q = ""; render(); } } });
window.addEventListener("hashchange", () => { q = ""; FB.closePop(); closeModal(); render(); const sc = document.getElementById("sc"); if (sc) sc.scrollTop = 0; });
window.addEventListener("resize", () => FB.pins());
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
if (!S || !S.lessons || !S.ui || !S.cohorts || !S.visits || !S.mreqs) fresh();
S.ui.bell = false;
if (S.profile) { ME.name = S.profile.name; ME.ini = S.profile.name.split(" ").map(x => x[0]).join("").slice(0, 2).toUpperCase(); }
if (!location.hash) location.hash = "#/dashboard";
render();
})();
