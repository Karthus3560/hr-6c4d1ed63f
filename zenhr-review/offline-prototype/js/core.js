/* ZenHR offline demo — core: helpers, people, state, approval engine, router, shell.
   Modules (requests, approvals, payroll, ...) plug in through the register* functions below.
   Classic scripts on purpose: ES modules don't load from file:// (double-click). */
"use strict";

/* ===================================================================== */
/* Icons                                                                  */
/* ===================================================================== */
const I = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICON = {
  home: I('<path d="M3 10.5 12 3l9 7.5V21H3z"/><path d="M9 21v-6h6v6"/>'),
  approvals: I('<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'),
  employees: I('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'),
  payroll: I('<rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="12" cy="12.5" r="2.5"/><path d="M7 6V4h10v2"/>'),
  time: I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  tasks: I('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="m9 12 2 2 4-4"/>'),
  docs: I('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
  perf: I('<circle cx="12" cy="12" r="9"/><path d="M12 12 16 8"/><path d="M12 3v3M21 12h-3"/>'),
  workflows: I('<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/><path d="M10 6.5h4a3 3 0 0 1 3 3V14"/>'),
  reports: I('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 16v-3M12 16V9M16 16v-5"/>'),
  integrations: I('<path d="M9 7V3M15 7V3"/><rect x="5" y="7" width="14" height="7" rx="2"/><path d="M12 14v7"/>'),
  ai: I('<path d="m12 3 1.8 4.8L19 9.5l-4.4 2.9L16 18l-4-3-4 3 1.4-5.6L5 9.5l5.2-1.7z"/>'),
  help: I('<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1 1-1 1.7"/><path d="M12 17h.01"/>'),
  settings: I('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>'),
  search: I('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  bell: I('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>'),
  grid: I('<circle cx="5" cy="5" r="1.5"/><circle cx="12" cy="5" r="1.5"/><circle cx="19" cy="5" r="1.5"/><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/><circle cx="5" cy="19" r="1.5"/><circle cx="12" cy="19" r="1.5"/><circle cx="19" cy="19" r="1.5"/>'),
  check: I('<path d="m5 12 5 5 9-10"/>'),
  x: I('<path d="M6 6l12 12M18 6 6 18"/>'),
  plus: I('<path d="M12 5v14M5 12h14"/>'),
  chev: I('<path d="m6 9 6 6 6-6"/>'),
  up: I('<path d="m18 15-6-6-6 6"/>'),
  down: I('<path d="m6 9 6 6 6-6"/>'),
  trash: I('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
  upload: I('<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>'),
  print: I('<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>'),
  export: I('<path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 15v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/>'),
  sidebar: I('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>'),
  send: I('<path d="m4 12 16-8-6 16-2-7z"/>'),
  calendar: I('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>'),
  box: I('<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M8 7V5h8v2"/>'),
  warn: I('<path d="M12 3 2 20h20z"/><path d="M12 9v5M12 17h.01"/>'),
  info: I('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>'),
  file: I('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>'),
  lock: I('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  globe: I('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
};
const LOGO_MARK = `<svg class="mark" viewBox="0 0 32 32"><path d="M6 9c4-5 14-6 20-1" stroke="#18c4c4" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M26 23c-4 5-14 6-20 1" stroke="#1d2027" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
const ic = (name, size = 16, extra = "") => (ICON[name] || "").replace("<svg", `<svg width="${size}" height="${size}" ${extra}`);

/* ===================================================================== */
/* Helpers                                                                */
/* ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const DAY = 86400000;
const pad = (n) => String(n).padStart(2, "0");
const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseDate = (s) => { const [y, m, d] = String(s).slice(0, 10).split("-").map(Number); return new Date(y, m - 1, d); };
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const toDate = (d) => (typeof d === "string" ? (d.length === 10 ? parseDate(d) : new Date(d)) : new Date(d));
const fmtDate = (d) => { if (!d) return "—"; d = toDate(d); return `${MON[d.getMonth()]} ${pad(d.getDate())}, ${d.getFullYear()}`; };
const fmtDateTime = (d) => { if (!d) return "—"; d = new Date(d); let h = d.getHours(); const ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12; return `${fmtDate(d)} ${pad(h)}:${pad(d.getMinutes())} ${ap}`; };
const money = (n, cur = "EGP") => `${Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${cur}`;
const num3 = (n) => Number(n || 0).toFixed(3);
const addDays = (iso, n) => isoDate(new Date(parseDate(iso).getTime() + n * DAY));
const daysBetween = (a, b) => Math.round((parseDate(b) - parseDate(a)) / DAY);
const uid = (p = "x") => p + Math.random().toString(36).slice(2, 9);
const downloadFile = (name, text, type = "text/csv") => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([type === "text/csv" ? "﻿" + text : text], { type })); a.download = name; a.click(); };
const toCsv = (rows) => rows.map((r) => r.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");

/* ===================================================================== */
/* Language (English / Arabic)                                            */
/* ===================================================================== */
// AR dictionary lives in js/i18n.js. Any missing string falls back to English.
const t = (s) => (S && S.lang === "ar" && window.AR && AR[s]) || s;

/* ===================================================================== */
/* People (sample data, not real)                                         */
/* ===================================================================== */
const USERS = {
  magdy:  { name: "Mohammad Magdy", ar: "محمد مجدي", no: "01", title: "Chief Executive Officer", dept: "Management", section: "Management Section", dm: null, color: "#2a303b", roles: ["super", "hr"], login: true, label: "Super Admin & Approvals Manager", email: "employee1@egyptdemo.com", basic: 60000, housing: 6000, transport: 2000, joined: "2018-01-01", nationality: "Egyptian", gender: "Male" },
  ruba:   { name: "Ruba El Sayed", ar: "ربى السيد", no: "02", title: "VP of Sales", dept: "Sales", section: "Sales Section", dm: "magdy", color: "#b25d8c", roles: [], login: true, label: "Employee #2 (manager of Sales)", email: "employee3@egyptdemo.com", basic: 40000, housing: 4000, transport: 1500, joined: "2019-03-10", nationality: "Egyptian", gender: "Female" },
  abdel:  { name: "Abdel Galeel Gamal", ar: "عبد الجليل جمال", no: "03", title: "VP of Customer Success", dept: "Customer Success", section: "Customer Success Section", dm: "magdy", color: "#0f7c7b", roles: [], login: true, label: "Employee #1", email: "employee2@egyptdemo.com", basic: 38000, housing: 3800, transport: 1500, joined: "2020-06-01", nationality: "Egyptian", gender: "Male" },
  rua:    { name: "Ru'a Ramadan", ar: "رؤى رمضان", no: "04", title: "VP of Operations", dept: "Operations", section: "Operations Section", dm: "magdy", color: "#6a4bbf", roles: [], login: false, email: "rua@egyptdemo.com", basic: 39000, housing: 3900, transport: 1500, joined: "2019-09-15", nationality: "Jordanian", gender: "Female" },
  bahgat: { name: "Bahgat Medhat", ar: "بهجت مدحت", no: "05", title: "Finance Manager", dept: "Finance", section: "Finance Section", dm: "magdy", color: "#4169b2", roles: ["finance"], login: true, label: "Financial Officer (named approver)", email: "bahgat@egyptdemo.com", basic: 35000, housing: 3500, transport: 1500, joined: "2020-01-20", nationality: "Egyptian", gender: "Male" },
  amgad:  { name: "Amgad El Sayed", ar: "أمجد السيد", no: "06", title: "Solution Delivery Manager", dept: "Operations", section: "Solution Delivery", dm: "rua", color: "#7a8b99", roles: [], login: false, email: "amgad@egyptdemo.com", basic: 26000, housing: 2600, transport: 1000, joined: "2021-02-01", nationality: "Egyptian", gender: "Male" },
  salim:  { name: "Salim Al Harbi", ar: "سالم الحربي", no: "07", title: "Head of HR", dept: "Human Resources", section: "Human Resource", dm: "magdy", color: "#a2650a", roles: ["hr", "officer"], login: true, label: "HR Admin & Approvals Officer", email: "salim@egyptdemo.com", basic: 32000, housing: 3200, transport: 1200, joined: "2019-05-05", nationality: "Saudi", gender: "Male" },
  feryal: { name: "Feryal Helmy", ar: "فريال حلمي", no: "08", title: "Senior Account Executive", dept: "Sales", section: "Sales Section", dm: "ruba", color: "#c2577a", roles: [], login: false, email: "feryal@egyptdemo.com", basic: 18000, housing: 1800, transport: 800, joined: "2022-04-10", nationality: "Egyptian", gender: "Female" },
  sayed:  { name: "Sayed Ezzat", ar: "سيد عزت", no: "09", title: "Account Executive", dept: "Sales", section: "Sales Section", dm: "ruba", color: "#3f8f6b", roles: [], login: false, email: "sayed@egyptdemo.com", basic: 14000, housing: 1400, transport: 800, joined: "2023-08-01", nationality: "Egyptian", gender: "Male" },
  // Saudi branch (SAR)
  faisal: { name: "Faisal Al Qahtani", ar: "فيصل القحطاني", no: "21", title: "Nursing Manager", dept: "Nursing", section: "Riyadh Clinic", dm: "magdy", color: "#006c35", roles: [], login: true, label: "KSA branch manager (Saudi)", email: "faisal@ksademo.com", basic: 18000, housing: 4500, transport: 1000, joined: "2016-02-01", nationality: "Saudi", gender: "Male", branch: "SA" },
  joseph: { name: "Joseph Mathew", ar: "جوزيف ماثيو", no: "22", title: "Staff Nurse", dept: "Nursing", section: "Riyadh Clinic", dm: "faisal", color: "#5b7fa6", roles: [], login: false, email: "joseph@ksademo.com", basic: 7000, housing: 1750, transport: 500, joined: "2021-09-12", nationality: "Indian", gender: "Male", branch: "SA", iqama: "2xxxxxxxx1", iqamaExpiry: null },
  // Iraq branch (IQD)
  haider: { name: "Haider Al Saadi", ar: "حيدر الساعدي", no: "31", title: "Medical Director", dept: "Medical", section: "Baghdad Hospital", dm: "magdy", color: "#8f2a20", roles: [], login: true, label: "Iraq branch manager (Iraqi)", email: "haider@iraqdemo.com", basic: 3500000, housing: 500000, transport: 150000, joined: "2017-05-01", nationality: "Iraqi", gender: "Male", branch: "IQ", married: true },
  zainab: { name: "Zainab Kareem", ar: "زينب كريم", no: "32", title: "Pharmacist", dept: "Pharmacy", section: "Baghdad Hospital", dm: "haider", color: "#b06d1a", roles: [], login: true, label: "Iraq branch employee", email: "zainab@iraqdemo.com", basic: 1500000, housing: 250000, transport: 100000, joined: "2022-01-09", nationality: "Iraqi", gender: "Female", branch: "IQ" },
  ali:    { name: "Ali Hussein", ar: "علي حسين", no: "33", title: "Staff Nurse", dept: "Nursing", section: "Baghdad Hospital", dm: "haider", color: "#4a6b3a", roles: [], login: false, email: "ali@iraqdemo.com", basic: 1100000, housing: 200000, transport: 100000, joined: "2023-11-01", nationality: "Iraqi", gender: "Male", branch: "IQ" },
};
const userName = (u) => (S?.lang === "ar" ? USERS[u]?.ar : USERS[u]?.name) || USERS[u]?.name || u;
const initials = (u) => (USERS[u]?.name || "?").split(" ").map((p) => p[0]).slice(0, 2).join("");
const avatar = (u, cls = "") => `<span class="avatar ${cls}" style="background:${USERS[u]?.color || "#8a97ad"}">${esc(initials(u))}</span>`;
const branchName = (u) => { const b = typeof branchOf === "function" ? branchOf(u) : null; return b ? (S?.lang === "ar" ? b.ar : b.name) : t("Egypt Branch"); };
const empCell = (u) => `<div class="emp">${avatar(u, "sm")}<div><b>${esc(userName(u))}</b><small>#${USERS[u].no} • ${esc(branchName(u))}</small></div></div>`;
// Includes people added through onboarding (stored in S.extraUsers).
const allPeople = () => Object.keys(USERS).filter((u) => (S.employment?.[u]?.status || "Active") !== "Terminated" || true);
const activePeople = () => Object.keys(USERS).filter((u) => (S.employment?.[u]?.status || "Active") === "Active");

/* ===================================================================== */
/* State                                                                  */
/* ===================================================================== */
const STORE_KEY = "zenhr-offline-demo-v2";
let S = null;
const SEEDS = [];               // module seeders: fn(helpers) called on reset
const registerSeed = (fn) => SEEDS.push(fn);
const now = () => Date.now() + (S?.offsetDays || 0) * DAY;
const today = () => { const d = new Date(now()); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const todayIso = () => isoDate(today());
const relIso = (n) => isoDate(new Date(today().getTime() + n * DAY));

// Salaries as defined above; approved salary adjustments are stored in S.salaryOverrides and re-applied on load.
const BASE_SALARY = Object.fromEntries(Object.entries(USERS).map(([k, u]) => [k, { basic: u.basic, housing: u.housing, transport: u.transport }]));
function applySalaryOverrides() {
  for (const [k, base] of Object.entries(BASE_SALARY)) if (USERS[k]) Object.assign(USERS[k], base);
  for (const [k, o] of Object.entries(S?.salaryOverrides || {})) if (USERS[k]) Object.assign(USERS[k], o);
}
function seedAll() {
  for (const [k, base] of Object.entries(BASE_SALARY)) if (USERS[k]) Object.assign(USERS[k], base);
  S = { me: "magdy", lang: "en", offsetDays: 0, seq: 1000000667700, requests: [], notifications: [], templates: {}, extraUsers: {}, employment: {} };
  for (const fn of SEEDS) fn();
  S.notifications = [];
  save();
}
function load() {
  try { S = JSON.parse(localStorage.getItem(STORE_KEY)); } catch { S = null; }
  if (!S || !S.requests) seedAll();
  Object.assign(USERS, S.extraUsers || {});
  applySalaryOverrides();
}
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { console.warn("save failed", e); } }

/* ===================================================================== */
/* Approval engine                                                        */
/* ===================================================================== */
// Approver "slots" used in approval templates.
const SLOT = {
  dm: (req) => USERS[req.empId]?.dm,
  dm2: (req) => USERS[USERS[req.empId]?.dm]?.dm,
  // Follow role assignments (System Preferences → Users & roles); fall back to the demo's default people.
  finance: () => roleHolder("finance", "bahgat"),
  officer: () => roleHolder("officer", "salim"),
  hradmin: () => roleHolder("hr", "salim", ["super"]),
  admin: () => "magdy",
};
// First active person holding a role (excluding people who also hold any of `skip` roles).
function roleHolder(role, fallback, skip = []) {
  const active = (u) => (S?.employment?.[u]?.status || "Active") === "Active";
  if (USERS[fallback]?.roles?.includes(role) && active(fallback)) return fallback;
  return Object.keys(USERS).find((u) => USERS[u].roles?.includes(role) && !skip.some((r) => USERS[u].roles.includes(r)) && active(u)) || fallback;
}
const SLOT_LABEL = { dm: "Direct Manager", dm2: "Direct Manager L2", finance: "Financial Officer", officer: "Approvals Officer", hradmin: "HR Admin", admin: "Named admin (Mohammad Magdy)" };

const TYPES = {};          // request types, registered by js/requests.js and others
const TYPE_SIDEBAR = [];   // order in the Approvals sidebar
function registerRequestType(key, def) { TYPES[key] = { key, chain: ["dm"], addable: true, ...def }; if (!TYPE_SIDEBAR.includes(key)) TYPE_SIDEBAR.push(key); }
const chainFor = (type) => S.templates[type]?.chain || TYPES[type].chain;
const skipFor = (type) => (S.templates[type] && "skipDays" in S.templates[type] ? S.templates[type].skipDays : TYPES[type].skipDays || 0);
const typeLabel = (type) => t(TYPES[type]?.label || type);
const typeSingular = (type) => t(TYPES[type]?.singular || TYPES[type]?.label || type);

function buildSteps(req, at) {
  const ids = [];
  for (const slot of chainFor(req.type)) {
    const u = SLOT[slot] ? SLOT[slot](req) : USERS[slot] ? slot : null; // a slot can also be a named person
    if (!u || u === req.empId) continue;           // no manager / can't approve own request
    if (ids.some((x) => x.u === u)) continue;      // same person twice is merged (seen live on loans)
    ids.push({ u, slot });
  }
  const steps = ids.map((x, i) => ({ userId: x.u, slot: x.slot, status: i === 0 ? "Pending" : "Waiting / Draft", receivedAt: i === 0 ? at : null, actionAt: null, note: "" }));
  if (steps[0]) routePending(req, steps[0], steps, at);
  return steps;
}

/* ---- Delegation ----
   S.ooo[user] = { to, from, until, note, setAt }: out-of-office delegation. While it is active, any step that
   becomes Pending for `user` is created for `to` instead (step.oooFrom keeps the original approver).
   Manual delegation (delegateStep) marks the current step "Delegated" and inserts a Pending step for the
   delegate right after it (step.delegatedBy). */
function oooActive(u, at = now()) {
  const o = S?.ooo?.[u], d = isoDate(new Date(at));
  return !!(o && o.to && USERS[o.to] && d >= o.from && d <= o.until && (S.employment?.[o.to]?.status || "Active") === "Active");
}
// Final out-of-office target for u (follows a short chain A→B→C; stops on loops). null = no delegation.
function oooTarget(u, at = now()) {
  let cur = u; const seen = new Set([u]);
  for (let i = 0; i < 5 && oooActive(cur, at) && !seen.has(S.ooo[cur].to); i++) { cur = S.ooo[cur].to; seen.add(cur); }
  return cur === u ? null : cur;
}
// Same person twice in a chain is merged (as buildSteps does): drop their later, not-yet-reached steps.
function mergeLaterDuplicates(steps, step) {
  const i = steps.indexOf(step);
  for (let j = steps.length - 1; j > i; j--) if (steps[j].userId === step.userId && steps[j].status === "Waiting / Draft") steps.splice(j, 1);
}
// Called whenever a step becomes Pending: apply the approver's out-of-office delegation, if any.
function routePending(req, step, steps, at = now()) {
  const to = oooTarget(step.userId, at);
  if (!to || to === req.empId) return step; // nobody approves their own request
  step.oooFrom = step.oooFrom || step.userId; step.userId = to;
  mergeLaterDuplicates(steps, step);
  return step;
}
// Manual delegation from the request drawer.
function delegateStep(req, by, to, note = "", at = now()) {
  const cyc = cycleOf(req), step = currentStep(req);
  if (!step || step.userId !== by || !USERS[to] || to === by || to === req.empId) return null;
  step.status = "Delegated"; step.actionAt = at; step.note = note || ""; step.delegatedTo = to;
  const ns = { userId: to, slot: step.slot, delegatedBy: by, status: "Pending", receivedAt: at, actionAt: null, note: "" };
  cyc.steps.splice(cyc.steps.indexOf(step) + 1, 0, ns);
  routePending(req, ns, cyc.steps, at);
  mergeLaterDuplicates(cyc.steps, ns);
  notify(ns.userId, `${userName(by)} ${t("delegated")} ${typeSingular(req.type)} (${req.serial}) ${t("of")} ${userName(req.empId)} ${t("to you for approval.")}${note ? ` “${note}”` : ""}`, req.id);
  return ns;
}

function newRequest(type, empId, fields, notes = "", at = now(), by = null) {
  const req = {
    id: uid("r"), type, empId, by: by || (S ? S.me : empId), fields, notes, createdAt: at,
    serial: `${TYPES[type].prefix} - ${S.seq++}`, status: "Pending", cycles: [], comments: [], attachments: fields.attachments || [],
  };
  req.cycles.push({ kind: "approval", steps: buildSteps(req, at) });
  S.requests.unshift(req);
  if (!req.cycles[0].steps.length) { req.status = "Approved"; TYPES[type].apply?.(req); }
  else notify(req.cycles[0].steps[0].userId, `${userName(empId)} — ${typeSingular(type)} (${req.serial}) ${t("is waiting for your approval.")}`, req.id);
  return req;
}

const cycleOf = (req) => req.cycles[req.cycles.length - 1];
const currentStep = (req) => cycleOf(req).steps.find((s) => s.status === "Pending");
const isOpen = (req) => ["Pending", "Request to Cancel"].includes(req.status);

function actOn(req, userId, action, note, at = now(), override = false) {
  const cyc = cycleOf(req);
  const step = currentStep(req) || (override ? cyc.steps.find((s) => s.status === "Was skipped" || s.status === "Waiting / Draft") : null);
  if (!step) return;
  const isCancel = cyc.kind === "cancellation";
  step.actionAt = at; step.note = note || "";
  if (override && step.userId !== userId) step.overrideBy = userId;
  if (action === "reject") {
    step.status = "Rejected";
    req.status = isCancel ? "Approved" : "Rejected";
    if (!isCancel) TYPES[req.type].onReject?.(req);
    notify(req.empId, isCancel ? `${t("Your cancellation request was rejected; the request stays approved.")} (${req.serial})` : `${req.serial} ${t("was rejected")}${note ? `: “${note}”` : ` (${t("no reason given")})`}.`, req.id);
    return;
  }
  step.status = "Approved";
  const next = cyc.steps.find((s) => s.status === "Waiting / Draft");
  if (next && !override) {
    next.status = "Pending"; next.receivedAt = at;
    routePending(req, next, cyc.steps, at);
    notify(next.userId, `${userName(req.empId)} — ${typeSingular(req.type)} (${req.serial}) ${t("is waiting for your approval.")}`, req.id);
    return;
  }
  if (override) cyc.steps.forEach((s) => { if (["Waiting / Draft", "Pending", "Was skipped"].includes(s.status)) { s.status = "Approved"; s.actionAt = at; s.overrideBy = userId; } });
  if (isCancel) { req.status = "Cancelled"; TYPES[req.type].reverse?.(req); notify(req.empId, `${req.serial} ${t("was cancelled as you asked.")}`, req.id); }
  else { req.status = TYPES[req.type].approvedStatus || "Approved"; TYPES[req.type].apply?.(req); notify(req.empId, `${req.serial} ${t("was approved.")}`, req.id); }
}
function approveAll(req, at) { let g = 10; while (currentStep(req) && g--) actOn(req, currentStep(req).userId, "approve", "", at); }
function withdraw(req) { req.status = "Withdrawn"; cycleOf(req).steps.forEach((s) => { if (["Pending", "Waiting / Draft"].includes(s.status)) s.status = "Withdrawn"; }); TYPES[req.type].onReject?.(req); }
function requestCancel(req) {
  req.status = "Request to Cancel";
  req.cycles.push({ kind: "cancellation", steps: buildSteps(req, now()) });
  const first = cycleOf(req).steps[0];
  if (!first) { req.status = "Cancelled"; TYPES[req.type].reverse?.(req); return; }
  notify(first.userId, `${userName(req.empId)} ${t("asked to cancel")} ${req.serial}.`, req.id);
}
function runAutoSkip() {
  for (const req of S.requests) {
    const days = skipFor(req.type);
    if (!days || !isOpen(req)) continue;
    const step = currentStep(req);
    if (!step || now() - step.receivedAt < days * DAY) continue;
    step.status = "Was skipped"; step.actionAt = now();
    const next = cycleOf(req).steps.find((s) => s.status === "Waiting / Draft");
    if (next) { next.status = "Pending"; next.receivedAt = now(); routePending(req, next, cycleOf(req).steps, now()); notify(next.userId, `${req.serial}: ${t("passed to you after the previous approver was skipped.")}`, req.id); }
    else notify("magdy", `${req.serial}: ${t("the approver was skipped; it now needs an override.")}`, req.id);
  }
}
function notify(to, text, reqId = null, link = null) { if (to) S.notifications.unshift({ to, text, reqId, link, at: now(), read: false }); }

/* ===================================================================== */
/* Permissions                                                            */
/* ===================================================================== */
const me = () => S.me;
const hasRole = (r, u = me()) => (USERS[u]?.roles || []).includes(r);
const isSuper = (u = me()) => hasRole("super", u);
const isHR = (u = me()) => hasRole("super", u) || hasRole("hr", u);
const isFinance = (u = me()) => hasRole("super", u) || hasRole("finance", u);
const reportsOf = (u) => Object.keys(USERS).filter((k) => USERS[k].dm === u && (S.employment?.[k]?.status || "Active") !== "Terminated");
const canRequestFor = (u = me()) => (isHR(u) ? activePeople() : [u, ...reportsOf(u)]);
const roleLabel = (u) => USERS[u].label || USERS[u].title;

/* ===================================================================== */
/* UI state, pages, actions                                               */
/* ===================================================================== */
const ui = { tab: "approvals", type: null, search: "", statusFilter: "Pending", typesOpen: true, sel: new Set(), menu: null, open: null };
const PAGES = {};
function registerPage(key, def) { PAGES[key] = { key, nav: true, order: 50, ...def }; }
const ACTIONS = {};
function registerActions(map) { Object.assign(ACTIONS, map); }
let route = { page: "dashboard", q: {} };
function parseRoute() { const [p, qs] = (location.hash.slice(2) || "dashboard").split("?"); route = { page: p || "dashboard", q: Object.fromEntries(new URLSearchParams(qs || "")) }; }
function go(page, q = {}) { const qs = new URLSearchParams(q).toString(); const h = `#/${page}${qs ? "?" + qs : ""}`; if (location.hash === h) render(); else location.hash = h; }

function render() {
  parseRoute();
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === "ar" ? "rtl" : "ltr";
  const page = PAGES[route.page] || PAGES.placeholder;
  renderRail(); renderTopbar(page); renderDemoBar();
  try { $("#view").innerHTML = page.render(route.q); }
  catch (e) { console.error(e); $("#view").innerHTML = `<section class="glass placeholder"><h2>Something went wrong</h2><p>${esc(e.message)}</p></section>`; }
  page.after?.(route.q);
}

// Sub-menus shown under a rail item when the rail is open (like ZenHR's expandable menu groups).
// [href, label, visible?]
const SUBMENUS = {
  employees: [["#/employees", "Employee Management"], ["#/employees?tab=boardings", "Onboarding & Offboarding"], ["#/orgchart", "Org Chart & Directory"],
    ["#/pending", "Pending Employees", () => isHR()], ["#/massactions", "Mass Actions", () => isHR()], ["#/disciplinary", "Disciplinary Actions"],
    ["#/gosi?b=SA", "GOSI Management (KSA)", () => isHR() || isFinance()], ["#/muqeem?b=SA", "Muqeem Management (KSA)", () => isHR() || isFinance()]],
  recruitment: [["#/recruitment", "Recruitment"], ["#/jobboard", "Internal Job Board"], ["#/succession", "Succession Planning", () => isHR()]],
  payroll: [["#/payroll", "Manage Salaries"], ["#/costcenters", "Cost Centers", () => isHR() || isFinance()], ["#/provisions", "Monthly Provisions", () => isHR() || isFinance()],
    ["#/advbatches?b=SA", "In-Advance Salary Batches (KSA)", () => isHR() || isFinance()], ["#/timesheets", "Timesheets", () => isHR() || isFinance()]],
  time: [["#/time", "Attendance"], ["#/balances", "Balance Corrections", () => isHR()], ["#/balances?tab=adjust", "Adjustments", () => isHR()], ["#/geolocations", "Geolocations", () => isHR()], ["#/geolocations?tab=punches", "All Punches"]],
  performance: [["#/performance", "Evaluations"], ["#/feedback360", "360 Feedback (beta)"]],
  dashboard: [["#/dashboard", "Home Page"], ["#/commandcenters", "Command Centers", () => isHR()]],
};
const subPagesOf = (key) => (SUBMENUS[key] || []).map(([h]) => h.slice(2).split("?")[0]);

function renderRail() {
  const items = Object.values(PAGES).filter((p) => p.nav && (!p.visible || p.visible())).sort((a, b) => a.order - b.order)
    .map((p) => {
      const on = route.page === p.key || (p.match && p.match.includes(route.page)) || subPagesOf(p.key).includes(route.page);
      const subs = (SUBMENUS[p.key] || []).filter(([, , vis]) => !vis || vis()).filter(([h]) => PAGES[h.slice(2).split("?")[0]]);
      const here = location.hash || "#/dashboard";
      return `<a class="item ${on ? "active" : ""} ${p.dot ? "dot" : ""}" href="#/${p.key}" title="${esc(t(p.label))}">${ICON[p.icon] || ICON.box}<span>${esc(t(p.label))}</span></a>${subs.length > 1 ? `<div class="sub">${subs.map(([h, l]) => `<a class="${here === h ? "on" : ""}" href="${h}">${esc(t(l))}</a>`).join("")}</div>` : ""}`;
    }).join("");
  $("#rail").innerHTML = `<div class="logo">${LOGO_MARK}<span class="word">zen<b>HR</b></span></div>${items}<div class="spacer"></div>
    <a class="item" href="#/support" title="${t("Support")}">${ICON.help}<span>${t("Support")}</span></a>
    <a class="item ${route.page === "settings" ? "active" : ""}" href="#/settings" title="${t("System Preferences")}">${ICON.settings}<span>${t("System Preferences")}</span></a>`;
}

function renderTopbar(page) {
  const title = typeof page.title === "function" ? page.title(route.q) : t(page.title || page.label || "ZenHR");
  const unread = S.notifications.filter((n) => n.to === me() && !n.read).length;
  $("#topbar").innerHTML = `<h1>${esc(title)}</h1>
    <button class="search-btn" data-act="search-open" title="${t("Search")} (Ctrl+K)">${ic("search")} <span class="search-ph">${t("Search")}</span> <span class="kbd">Ctrl</span><span class="kbd">K</span></button>
    <button class="lang-btn" data-act="lang" title="Language">${S.lang === "ar" ? "English" : "العربية"}</button>
    <span class="rel"><button class="branch" data-act="branchmenu" title="${t("Branch")}"><span class="flag" style="background:${curBranch().flag}"></span>${esc(S.lang === "ar" ? curBranch().ar : curBranch().name)} ${ic("chev", 14)}</button>${ui.menu === "branch" ? `<div class="user-menu" style="width:260px"><h4>${t("Branch")}</h4>${Object.values(BRANCHES).map((b) => `<button class="${b.code === curBranch().code ? "on" : ""}" data-act="setbranch" data-code="${b.code}"><span class="flag" style="width:34px;height:22px;border-radius:12px;background:${b.flag}"></span><span><b>${esc(S.lang === "ar" ? b.ar : b.name)}</b><small>${b.country} · ${b.currency}${b.secondCurrency ? " + " + b.secondCurrency : ""}</small></span></button>`).join("")}</div>` : ""}</span>
    <span class="rel"><button class="icon-btn" data-act="bell" title="${t("Notifications")}">${ICON.bell}${unread ? '<span class="red"></span>' : ""}</button>${ui.menu === "bell" ? bellMenu() : ""}</span>
    <span class="rel"><button class="icon-btn" data-act="usermenu" title="${t("Switch user")}" style="width:auto">${avatar(me())}</button>${ui.menu === "user" ? userMenu() : ""}</span>
    <span class="rel"><button class="icon-btn" data-act="apps" title="${t("Apps")}">${ICON.grid}</button>${ui.menu === "apps" ? appsMenu() : ""}</span>`;
}
function userMenu() {
  return `<div class="user-menu"><h4>${t("Sign in as (offline demo)")}</h4>${Object.keys(USERS).filter((u) => USERS[u].login && (S.employment?.[u]?.status || "Active") !== "Terminated").map((u) =>
    `<button class="${u === me() ? "on" : ""}" data-act="switch" data-user="${u}">${avatar(u, "sm")}<span><b>${esc(userName(u))}</b><small>${esc(t(roleLabel(u)))}</small></span></button>`).join("")}
    <hr><button data-act="ooo">${ic("send", 18)} <span><b>${t("Out of office delegation")}</b><small>${oooSummary(me())}</small></span></button>
    <hr><button data-act="reset">↺ <span><b>${t("Reset demo data")}</b><small>${t("Start again with the sample data")}</small></span></button></div>`;
}
function bellMenu() {
  const list = S.notifications.filter((n) => n.to === me()).slice(0, 15);
  return `<div class="user-menu" style="width:340px"><h4>${t("Notifications")}</h4>${list.length ? list.map((n) =>
    `<button data-act="open-notif" data-id="${n.reqId || ""}" data-link="${esc(n.link || "")}" style="${n.read ? "" : "background:#f3f8ff"}"><span><b style="font-weight:500">${esc(n.text)}</b><small>${fmtDateTime(n.at)}</small></span></button>`).join("") : `<div class="empty-state">${t("No notifications yet")}</div>`}</div>`;
}
function renderDemoBar() {
  $("#demoBar").innerHTML = `<span>${t("Offline demo")} · <b>${esc(userName(me()))}</b> (${esc(t(roleLabel(me())))}) · ${fmtDate(today())}</span>
    <button data-act="usermenu-open">${t("Switch user")}</button><button data-act="plusday" title="${t("Move the demo clock forward one day")}">+1 ${t("day")}</button><button data-act="guide">${t("Guide")}</button><button data-act="reset">${t("Reset")}</button>`;
}

/* ===================================================================== */
/* Shared UI parts                                                        */
/* ===================================================================== */
const STATUS_CLASS = {
  "Pending": "s-pending", "Waiting / Draft": "s-waiting", "Draft": "s-waiting", "Approved": "s-approved", "Approved Non Deduct": "s-approved", "Sent To Employee": "s-approved",
  "Completed": "s-approved", "Active": "s-approved", "Paid": "s-approved", "Confirmed": "s-approved", "Seen": "s-info", "Sent": "s-info", "In Progress": "s-pending", "Unpaid": "s-waiting",
  "Rejected": "s-rejected", "Terminated": "s-rejected", "Overdue": "s-rejected", "Withdrawn": "s-withdrawn", "Cancelled": "s-cancelled", "Request to Cancel": "s-reqcancel", "Was skipped": "s-skipped", "Delegated": "s-delegated",
  "Not Started": "s-waiting", "Suspended": "s-reqcancel", "Late": "s-pending", "Absent": "s-rejected", "On Leave": "s-info", "Present": "s-approved", "Day Off": "s-waiting", "Missing Punch": "s-pending",
};
const chip = (s) => `<span class="chip ${STATUS_CLASS[s] || "s-waiting"}">${esc(t(s))}</span>`;

let toastTimer;
function toast(text, err = false) {
  $(".toast")?.remove();
  const el = document.createElement("div"); el.className = `toast ${err ? "err" : ""}`; el.textContent = text; document.body.appendChild(el);
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.remove(), 3400);
}
function openLayer(html) { $("#layer").innerHTML = html; }
function closeLayer() { ui.open = null; ui.layer = null; $("#layer").innerHTML = ""; }
// Right-side drawer, like ZenHR's request panels.
function drawer({ title, chipHtml = "", body, footer = "", id = "" }) {
  return `<div class="scrim" data-act="close"></div><aside class="drawer" id="${id || "printArea"}"><header><h2>${title}</h2>${chipHtml}<button class="x" data-act="close">×</button></header>
    <div class="body">${body}</div>${footer ? `<footer>${footer}</footer>` : ""}</aside>`;
}
function confirmModal({ title, text, body = "", okLabel, okClass = "primary", onOk, wide = false }) {
  const el = document.createElement("div");
  el.innerHTML = `<div class="scrim modal-scrim" data-modal-close></div><div class="modal ${wide ? "wide" : ""}"><h3>${title}</h3>${text ? `<p>${text}</p>` : ""}${body}<div class="actions"><button class="btn" data-modal-close>${t("Cancel")}</button><button class="btn ${okClass}" data-modal-ok>${okLabel}</button></div></div>`;
  document.body.appendChild(el);
  el.addEventListener("click", (e) => {
    if (e.target.closest("[data-modal-close]")) el.remove();
    if (e.target.closest("[data-modal-ok]")) { const ok = onOk(el); if (ok !== false) el.remove(); }
  });
  setTimeout(() => el.querySelector("textarea, input, select")?.focus(), 0);
  return el;
}
// Older ZenHR pages (payroll, disciplinary, employees) are white cards with underline tabs.
function classicCard({ title = "", tabs = null, actions = "", body, intro = "" }) {
  const tabHtml = tabs ? `<div class="ctabs">${tabs.map((x) => `<a class="${x.on ? "on" : ""}" href="${x.href}">${esc(t(x.label))}${x.count != null ? ` <span class="cnt">${x.count}</span>` : ""}</a>`).join("")}</div>` : "";
  return `<section class="classic">${title || actions ? `<div class="classic-head"><h2>${esc(t(title))}</h2><span class="grow"></span>${actions}</div>` : ""}${intro}${tabHtml}${body}</section>`;
}
function dataTable(headers, rows, empty = "No records found") {
  return `<div class="dt-wrap"><table class="dt"><thead><tr>${headers.map((h) => `<th>${esc(t(h))}</th>`).join("")}</tr></thead><tbody>${rows.length ? rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("") : `<tr><td colspan="${headers.length}" class="no-rows">${t(empty)}</td></tr>`}</tbody></table></div>
    <div class="pager"><span>${t("Showing")} ${rows.length ? 1 : 0} - ${rows.length} ${t("of")} ${rows.length} ${t("results")}</span><span class="pg">1</span></div>`;
}
// Simple form helpers for module forms.
const field = (label, input, required = false, hint = "") => `<div class="field"><label>${esc(t(label))}${required ? "<i>*</i>" : ""}</label>${input}${hint ? `<div class="note">${hint}</div>` : ""}</div>`;
const opts = (list, sel = "", blank = true) => (blank ? `<option value="">${t("Select")}</option>` : "") + list.map((o) => { const [v, l] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}" ${String(v) === String(sel) ? "selected" : ""}>${esc(t(l))}</option>`; }).join("");
const empOptions = (list, sel = "") => opts(list.map((u) => [u, `${userName(u)} (#${USERS[u].no})`]), sel);
function formErrors(form) {
  $$(".err", form).forEach((e) => e.remove()); $$(".invalid", form).forEach((e) => e.classList.remove("invalid"));
  const errors = [];
  const v = (n) => (form.elements[n]?.value || "").trim();
  const bad = (name, msg) => { errors.push(msg); const el = form.elements[name]; if (el) { (el.length && !el.tagName ? el[0] : el).classList?.add("invalid"); (el.closest ? el : el[0])?.closest(".field")?.insertAdjacentHTML("beforeend", `<div class="err">${esc(msg)}</div>`); } };
  const need = (name, label) => { if (!v(name)) bad(name, `${t(label)} ${t("is required")}`); };
  return { v, bad, need, errors };
}

/* ===================================================================== */
/* Event dispatch                                                         */
/* ===================================================================== */
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!el) { if (ui.menu && !e.target.closest(".user-menu,.menu")) { ui.menu = null; render(); } return; }
  const fn = ACTIONS[el.dataset.act];
  if (!fn) return;
  const req = el.dataset.id ? S.requests.find((r) => r.id === el.dataset.id) : null;
  fn(el, e, req);
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const m = $(".modal"); if (m) m.parentElement.remove(); else closeLayer();
});
window.addEventListener("hashchange", () => { ui.menu = null; render(); });

registerActions({
  usermenu: () => { ui.menu = ui.menu === "user" ? null : "user"; renderTopbar(PAGES[route.page] || PAGES.placeholder); },
  "usermenu-open": () => { ui.menu = "user"; window.scrollTo(0, 0); renderTopbar(PAGES[route.page] || PAGES.placeholder); },
  bell: () => { ui.menu = ui.menu === "bell" ? null : "bell"; S.notifications.filter((n) => n.to === me()).forEach((n) => (n.read = true)); save(); renderTopbar(PAGES[route.page] || PAGES.placeholder); },
  "open-notif": (el) => { ui.menu = null; if (el.dataset.link) { location.hash = el.dataset.link; return; } if (el.dataset.id) { go("approvals", { tab: "mine" }); setTimeout(() => window.openRequest?.(el.dataset.id), 0); } else render(); },
  switch: (el) => { S.me = el.dataset.user; S.branch = isHR(S.me) ? S.branch : (USERS[S.me].branch || "EG"); Object.assign(ui, { menu: null, tab: "approvals", type: null, sel: new Set(), statusFilter: "Pending", search: "" }); save(); closeLayer();
    // Like ZenHR: someone with an open onboarding lands on the onboarding screen first.
    const onb = typeof pplOpenOf === "function" ? pplOpenOf(S.me, "Onboarding") : null;
    if (onb) go("welcome", { b: onb.id }); else go("dashboard");
    toast(`${t("Signed in as")} ${userName(S.me)}`); },
  reset: () => confirmModal({ title: t("Reset demo data?"), text: t("Everything done in this demo is removed and the sample data comes back."), okLabel: t("Reset"), okClass: "danger",
    onOk: () => { localStorage.removeItem(STORE_KEY); for (const k of Object.keys(USERS)) if (!BASE_USERS.includes(k)) delete USERS[k]; seedAll(); ui.menu = null; closeLayer(); go("dashboard"); toast(t("Demo data reset")); } }),
  plusday: () => { S.offsetDays++; runAutoSkip(); for (const fn of DAY_HOOKS) fn(); save(); render(); toast(`${t("Demo date is now")} ${fmtDate(today())}`); },
  lang: () => { S.lang = S.lang === "ar" ? "en" : "ar"; save(); render(); },
  branchmenu: () => { ui.menu = ui.menu === "branch" ? null : "branch"; renderTopbar(PAGES[route.page] || PAGES.placeholder); },
  setbranch: (el) => { S.branch = el.dataset.code; ui.menu = null; save(); render(); toast(`${t("Branch")}: ${curBranch().name}`); },
  goto: (el) => go(el.dataset.page, el.dataset.q ? Object.fromEntries(new URLSearchParams(el.dataset.q)) : {}),
  close: () => closeLayer(),
  print: () => window.print(),
});
// Branch selected in the top bar (HR views and payroll default to it). Employees default to their own branch.
const curBranch = () => BRANCHES[S?.branch || USERS[S?.me]?.branch || "EG"];
const DAY_HOOKS = []; // modules that react when the demo clock moves (+1 day)
// Dashboard "My Tasks": modules add providers returning [{ label, link }] for a user.
const TASK_PROVIDERS = [];
const registerTaskProvider = (fn) => TASK_PROVIDERS.push(fn);
const myTasks = (u) => TASK_PROVIDERS.flatMap((fn) => { try { return fn(u) || []; } catch (e) { console.warn(e); return []; } });
const BASE_USERS = Object.keys(USERS);

/* ===================================================================== */
/* Start                                                                  */
/* ===================================================================== */
window.addEventListener("DOMContentLoaded", () => { load(); render(); if (!localStorage.getItem("zenhr-guide-seen")) { localStorage.setItem("zenhr-guide-seen", "1"); ACTIONS.guide?.(); } });

/* ===================================================================== */
/* Out-of-office delegation (user menu)                                   */
/* ===================================================================== */
function oooSummary(u) {
  const o = S.ooo?.[u];
  if (!o || o.until < todayIso()) return t("Delegate all my approvals while I'm away");
  return `${t(oooActive(u) ? "On" : "Scheduled")}: ${t("to")} ${userName(o.to)} · ${fmtDate(o.from)} – ${fmtDate(o.until)}`;
}
function oooModal() {
  ui.menu = null; renderTopbar(PAGES[route.page] || PAGES.placeholder);
  const u = me(), o = S.ooo?.[u];
  const people = activePeople().filter((x) => x !== u);
  const cur = o && o.until >= todayIso() ? `<div class="banner info" style="margin-bottom:12px">${ic("info")} <span>${esc(oooSummary(u))}</span> <span class="grow"></span><button class="btn text danger" data-act="ooo-off">${t("Turn off")}</button></div>` : "";
  confirmModal({
    title: t("Out of office delegation"), okLabel: t("Save"),
    text: t("While it is active, every approval that reaches you goes to the person you choose instead, with a note on the request."),
    body: `${cur}<div class="form">${field("Delegate my approvals to", `<select id="oooTo">${empOptions(people, o?.to || "")}</select>`, true)}
      <div class="row2">${field("From", `<input type="date" id="oooFrom" value="${esc(o?.from || todayIso())}">`, true)}${field("To", `<input type="date" id="oooUntil" value="${esc(o?.until || relIso(7))}">`, true)}</div>
      ${field("Note", `<input id="oooNote" value="${esc(o?.note || "")}" placeholder="${t("optional")}">`)}
      <label class="cb-line"><input type="checkbox" id="oooMove" checked> ${t("Also move approvals already waiting for me")}</label></div>`,
    onOk: (el) => {
      const to = $("#oooTo", el).value, from = $("#oooFrom", el).value, until = $("#oooUntil", el).value;
      if (!to || !from || !until) { toast(t("Choose a person and both dates"), true); return false; }
      if (until < from) { toast(t("The end date must be on or after the start date"), true); return false; }
      (S.ooo ||= {})[u] = { to, from, until, note: $("#oooNote", el).value.trim(), setAt: now() };
      let moved = 0;
      if ($("#oooMove", el).checked && oooActive(u)) for (const r of S.requests) {
        const s = currentStep(r);
        if (s && s.userId === u) { routePending(r, s, cycleOf(r).steps); if (s.userId !== u) { moved++; notify(s.userId, `${userName(r.empId)} — ${typeSingular(r.type)} (${r.serial}) ${t("is waiting for your approval.")} (${t("Out-of-office delegation from")} ${userName(u)})`, r.id); } }
      }
      notify(to, `${userName(u)} ${t("delegated their approvals to you from")} ${fmtDate(from)} ${t("to")} ${fmtDate(until)}.`, null, "#/approvals");
      save(); render(); toast(`${t("Out of office delegation saved")}${moved ? ` · ${moved} ${t("requests moved")}` : ""}`);
    },
  });
}
registerActions({
  ooo: () => oooModal(),
  "ooo-off": (el) => { if (S.ooo) delete S.ooo[me()]; save(); el.closest(".modal")?.parentElement.remove(); render(); toast(t("Out of office delegation turned off")); },
});

/* ===================================================================== */
/* Apps menu (top-bar grid icon), like ZenHR's app switcher               */
/* ===================================================================== */
const APPS = [
  ["zenhr", "ZenHR", "HR, payroll, time & approvals", "#2a303b", "Z"],
  ["zenats", "ZenATS", "Recruitment & applicant tracking", "#008483", "A"],
  ["academy", "ZenAcademy", "Help center & training", "#6a4bbf", "?"],
  ["mobile", "Mobile app", "ZenHR for iOS and Android", "#4169b2", "M"],
];
function appsMenu() {
  return `<div class="user-menu apps-menu"><h4>${t("Apps")}</h4>${APPS.map(([k, n, d, c, l]) => `<button data-act="app-open" data-app="${k}" class="${k === "zenhr" ? "on" : ""}"><span class="app-ic" style="background:${c}">${l}</span><span><b>${esc(t(n))}</b><small>${esc(t(d))}</small></span></button>`).join("")}</div>`;
}
registerActions({
  apps: () => { ui.menu = ui.menu === "apps" ? null : "apps"; renderTopbar(PAGES[route.page] || PAGES.placeholder); },
  "app-open": (el) => {
    const k = el.dataset.app; ui.menu = null;
    if (k === "zenhr") return go("dashboard");
    if (k === "zenats") return go("recruitment");
    if (k === "academy") return go("support");
    renderTopbar(PAGES[route.page] || PAGES.placeholder);
    confirmModal({ title: t("ZenHR mobile app"), okLabel: t("Got it"),
      text: t("Test the mobile app live with ZenHR — see scene M in the walkthrough script."),
      body: `<div class="store-row"><span class="store-btn">${t("App Store")}<small>${t("Offline placeholder — no link")}</small></span><span class="store-btn">${t("Google Play")}<small>${t("Offline placeholder — no link")}</small></span></div>
        <p class="note">${t("This offline demo has no mobile app. Employees use the real ZenHR app for leave requests, clocking with geolocation, payslips and approvals.")}</p>`,
      onOk: () => {} });
  },
});

/* ===================================================================== */
/* Global search (Ctrl+K / Cmd+K): people, requests, pages and actions    */
/* ===================================================================== */
// Who the signed-in user may see: HR everyone; managers their (indirect) reports; everyone themselves.
function teamOf(u) { const out = new Set(), walk = (m) => reportsOf(m).forEach((r) => { if (!out.has(r)) { out.add(r); walk(r); } }); walk(u); return out; }
const canSeePerson = (p, u = me()) => p === u || isHR(u) || teamOf(u).has(p);
const canSeeRequest = (r, u = me()) => !(TYPES[r.type]?.hideFromEmployee && r.empId === u && r.by !== u) && (isHR(u) || r.empId === u || r.by === u || teamOf(u).has(r.empId) || r.cycles.some((c) => c.steps.some((s) => s.userId === u || s.delegatedBy === u || s.oooFrom === u)));
const canAddType = (k) => (typeof canAdd === "function" ? canAdd(k) : !!TYPES[k]);
const pal = { q: "", i: 0, items: [] };
const palMatch = (hay, q) => q.split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
function palItems(q) {
  q = q.trim().toLowerCase();
  const out = [], u = me();
  const add = (group, max, list) => out.push(...list.slice(0, max).map((x) => ({ group, ...x })));
  // Actions
  const acts = [];
  if (canAddType("timeoff")) acts.push({ label: t("Request a leave"), en: "request a leave time off vacation", icon: "calendar", run: () => ACTIONS.new({ dataset: { type: "timeoff" } }) });
  if (isHR()) acts.push({ label: t("Add new employee"), en: "add new employee hire", icon: "employees", run: () => (ACTIONS["ppl-new"] ? ACTIONS["ppl-new"]() : go("employees", { tab: "new" })) });
  if (isHR()) acts.push({ label: t("Post an announcement"), en: "post an announcement", icon: "send", run: () => { go("dashboard"); setTimeout(() => ACTIONS["ann-new"]?.(), 0); } });
  if (isHR()) acts.push({ label: t("Add a calendar event"), en: "add a calendar event", icon: "calendar", run: () => { go("dashboard"); setTimeout(() => ACTIONS["ev-new"]?.(), 0); } });
  acts.push({ label: t("Out of office delegation"), en: "out of office delegation delegate", icon: "send", run: () => oooModal() });
  acts.push({ label: S.lang === "ar" ? "Switch to English" : "التبديل إلى العربية", en: "language arabic english", icon: "globe", run: () => ACTIONS.lang() });
  acts.push({ label: t("Open the demo guide"), en: "open the demo guide help", icon: "help", run: () => ACTIONS.guide?.() });
  Object.keys(TYPES).filter((k) => k !== "timeoff" && canAddType(k)).forEach((k) => acts.push({ label: `${t("Add Request")}: ${typeSingular(k)}`, en: `add new request ${TYPES[k].singular || TYPES[k].label}`, icon: "plus", run: () => ACTIONS.new({ dataset: { type: k } }) }));
  const actHits = acts.filter((a) => !q || palMatch(`${a.label} ${a.en || ""}`.toLowerCase(), q));
  // People (only those this user may see)
  const people = !q ? [] : Object.keys(USERS).filter((p) => canSeePerson(p, u)).filter((p) => { const x = USERS[p]; return palMatch(`${x.name} ${x.ar} #${x.no} ${x.title} ${t(x.title)} ${x.dept} ${x.email}`.toLowerCase(), q); })
    .map((p) => ({ label: userName(p), sub: `#${USERS[p].no} · ${t(USERS[p].title)} · ${branchName(p)}`, av: p, run: () => go("employees", { id: p }) }));
  // Requests (only those this user may see)
  const reqs = !q ? [] : S.requests.filter((r) => TYPES[r.type] && USERS[r.empId] && canSeeRequest(r, u)).filter((r) => palMatch(`${r.serial} ${r.serial.replace(/\s/g, "")} ${TYPES[r.type].label} ${typeLabel(r.type)} ${typeSingular(r.type)} ${USERS[r.empId].name} ${USERS[r.empId].ar} ${r.status} ${t(r.status)}`.toLowerCase(), q))
    .map((r) => ({ label: `${r.serial} · ${typeSingular(r.type)}`, sub: `${userName(r.empId)} · ${t(r.status)} · ${fmtDate(r.createdAt)}`, icon: "approvals", run: () => { go("approvals", { tab: r.empId === u || r.by === u ? "mine" : "approvals" }); setTimeout(() => window.openRequest?.(r.id), 0); } }));
  // Pages and menu items
  const seen = new Set(), pages = [];
  const pushPage = (href, label, icon) => { if (seen.has(href)) return; seen.add(href); pages.push({ label: t(label), en: label, sub: href.replace("#/", ""), icon: icon || "box", run: () => { location.hash = href; } }); };
  Object.values(PAGES).filter((p) => p.nav && p.label && (!p.visible || p.visible())).sort((a, b) => a.order - b.order).forEach((p) => {
    pushPage(`#/${p.key}`, p.label, p.icon);
    (SUBMENUS[p.key] || []).filter(([h, , vis]) => (!vis || vis()) && PAGES[h.slice(2).split("?")[0]]).forEach(([h, l]) => pushPage(h, l, p.icon));
  });
  pushPage("#/settings", "System Preferences", "settings"); pushPage("#/support", "Support", "help");
  const pageHits = pages.filter((p) => !q || palMatch(`${p.label} ${p.en} ${p.sub}`.toLowerCase(), q));
  if (q) { add("People", 6, people); add("Requests", 6, reqs); add("Pages", 8, pageHits); add("Actions", 6, actHits); }
  else { add("Actions", 5, actHits); add("Pages", 8, pageHits); }
  return out;
}
function palRender() {
  const box = $("#palette"); if (!box) return;
  pal.items = palItems(pal.q); pal.i = Math.min(pal.i, Math.max(0, pal.items.length - 1));
  let g = null;
  $(".cp-list", box).innerHTML = pal.items.length ? pal.items.map((x, i) => `${x.group !== g ? `<div class="cp-group">${t((g = x.group))}</div>` : ""}<div class="cp-item ${i === pal.i ? "on" : ""}" data-cp="${i}">${x.av ? avatar(x.av, "sm") : `<span class="cp-ic">${ic(x.icon || "box", 16)}</span>`}<span class="cp-txt"><b>${esc(x.label)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ""}</span><span class="cp-enter">↵</span></div>`).join("")
    : `<div class="cp-empty">${t("No results for")} “${esc(pal.q)}”</div>`;
  $(".cp-item.on", box)?.scrollIntoView({ block: "nearest" });
}
function openPalette() {
  if ($("#palette")) return;
  if (ui.menu) { ui.menu = null; renderTopbar(PAGES[route.page] || PAGES.placeholder); }
  pal.q = ""; pal.i = 0;
  const el = document.createElement("div"); el.id = "palette";
  el.innerHTML = `<div class="scrim cp-scrim" data-cp-close></div><div class="cp" role="dialog" aria-label="${t("Search")}"><div class="cp-input">${ic("search", 18)}<input id="cpInput" autocomplete="off" placeholder="${t("Search people, requests, pages and actions…")}"><span class="kbd">Esc</span></div><div class="cp-list"></div>
    <div class="cp-foot"><span><span class="kbd">↑</span><span class="kbd">↓</span> ${t("to move")}</span><span><span class="kbd">↵</span> ${t("to open")}</span><span><span class="kbd">Esc</span> ${t("to close")}</span></div></div>`;
  document.body.appendChild(el);
  el.addEventListener("click", (e) => { if (e.target.closest("[data-cp-close]")) return closePalette(); const it = e.target.closest("[data-cp]"); if (it) palRun(+it.dataset.cp); });
  el.addEventListener("mousemove", (e) => { const it = e.target.closest("[data-cp]"); if (it && +it.dataset.cp !== pal.i) { pal.i = +it.dataset.cp; $$(".cp-item", el).forEach((n) => n.classList.toggle("on", +n.dataset.cp === pal.i)); } });
  $("#cpInput").addEventListener("input", (e) => { pal.q = e.target.value; pal.i = 0; palRender(); });
  palRender(); $("#cpInput").focus();
}
function closePalette() { $("#palette")?.remove(); }
function palRun(i) { const x = pal.items[i]; if (!x) return; closePalette(); x.run(); }
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key === "k" || e.key === "K" || e.code === "KeyK")) { e.preventDefault(); e.stopPropagation(); if ($("#palette")) closePalette(); else openPalette(); return; }
  if (!$("#palette")) return;
  if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closePalette(); }
  else if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); const n = pal.items.length; if (n) { pal.i = (pal.i + (e.key === "ArrowDown" ? 1 : n - 1)) % n; palRender(); } }
  else if (e.key === "Enter") { e.preventDefault(); palRun(pal.i); }
}, true);
registerActions({ "search-open": () => openPalette() });
