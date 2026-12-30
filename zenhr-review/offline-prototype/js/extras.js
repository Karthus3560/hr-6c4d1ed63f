/* Extras: Leave Balance Corrections (+ year-end carry-over), Geolocations & All Punches, 360 Feedback (Beta),
   Integrations, ZenAI Tools & Skills (simulated), Notification Templates (settings section).
   Offline only: nothing in this file sends data anywhere. Secrets typed into integration forms are never saved.
   State: S.balanceCorrections, S.extCarry, S.geolocations, S.feedback360, S.integrations, S.apiKeys, S.webhooks,
   S.notifTemplates. */
"use strict";

/* AR strings are at the end of the file (EXT_AR) and merged into AR there. */

/* ===================================================================== */
/* Shared helpers                                                         */
/* ===================================================================== */
const EXT_MAIN_LT = "Annual Vacations - Regular";
const EXT_360_MIN = 3; // anonymised summary appears only with at least this many responses
const extPeople = () => Object.keys(USERS).filter((u) => (S.employment?.[u]?.status || "Active") !== "Terminated");
const extSign = (n) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${num3(Math.abs(n))}`;
const extChip = (cls, text) => `<span class="chip ${cls}">${esc(t(text))}</span>`;
const extCrumb = (page, label) => `<div class="ext-crumb"><a href="#/${page}">${esc(t(label))}</a><span>›</span></div>`;
// Leave types that can carry a balance for this person (branch list, no unpaid, gender-specific only when it applies).
const extLtFor = (u) => (u && USERS[u] ? leavesFor(u).filter((k) => !LEAVES[k].unlimited && (!LEAVES[k].gender || LEAVES[k].gender === USERS[u].gender)) : []);
const extBrName = (code) => (S.lang === "ar" ? BRANCHES[code]?.ar : BRANCHES[code]?.name) || code;
function extRand(bytes) {
  const a = new Uint8Array(bytes);
  if (window.crypto?.getRandomValues) crypto.getRandomValues(a); else for (let i = 0; i < bytes; i++) a[i] = Math.floor(Math.random() * 256);
  return [...a].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function extNoAccess(text = "This page is for HR admins. Ask your HR team if something needs to change.") {
  return `<section class="glass placeholder ext-noaccess"><h2>${ic("lock", 28)}<br>${t("You don't have access to this page")}</h2>
    <p>${esc(t(text))}</p><button class="btn primary" data-act="goto" data-page="dashboard">${t("Back to Dashboard")}</button></section>`;
}
// Sub-pages highlight their parent in the rail (the rail reads PAGES[parent].match).
function extMatch(parent, keys) { const p = PAGES[parent]; if (p) p.match = [...new Set([...(p.match || []), ...keys])]; }
extMatch("time", ["balances", "geolocations"]);
extMatch("performance", ["feedback360"]);
window.addEventListener("DOMContentLoaded", () => { extMatch("time", ["balances", "geolocations"]); extMatch("performance", ["feedback360"]); });

/* ===================================================================== */
/* State: created on first load / reset, and added to older saved demos   */
/* ===================================================================== */
const EXT_COMP = [
  { k: "comm", name: "Communication", q: "Shares information clearly and listens to others." },
  { k: "team", name: "Teamwork", q: "Works well with colleagues across departments and branches." },
  { k: "focus", name: "Patient & customer focus", q: "Puts patients and customers first in daily decisions." },
  { k: "own", name: "Ownership", q: "Follows through on commitments and owns mistakes." },
  { k: "lead", name: "Leadership & growth", q: "Develops others and drives improvement." },
];
function extSeedGeo() {
  const by = (code) => Object.keys(USERS).filter((u) => branchOf(u).code === code);
  return [
    { id: "geo-bgh", name: "Baghdad Hospital", branch: "IQ", lat: 33.3128, lng: 44.3615, radius: 150, wifi: "BGH-Staff, BGH-Clinical", ip: "10.31.0.0/16", qr: true, bio: true, employees: by("IQ") },
    { id: "geo-ruh", name: "Riyadh Clinic", branch: "SA", lat: 24.7136, lng: 46.6753, radius: 100, wifi: "RC-Staff", ip: "10.21.4.0/24", qr: true, bio: false, employees: by("SA") },
    { id: "geo-cai", name: "Cairo Head Office", branch: "EG", lat: 30.0444, lng: 31.2357, radius: 200, wifi: "", ip: "196.219.10.0/24", qr: false, bio: false, employees: by("EG") },
  ];
}
function extSeed360() {
  const qs = EXT_COMP.map((c) => ({ ...c }));
  const sub = (u, rel, ago, sc, cm) => ({ u, rel, status: "Submitted", at: now() - ago * DAY,
    scores: Object.fromEntries(qs.map((c, i) => [c.k, sc[i]])), comments: Object.fromEntries(qs.map((c, i) => [c.k, cm[i] || ""])) });
  return [{ id: "f360-abdel", emp: "abdel", status: "In Progress", by: "salim", at: now() - 6 * DAY, deadline: relIso(7), questions: qs, reviewers: [
    sub("magdy", "Manager", 4, [4, 5, 5, 4, 3], ["Clear weekly updates to the board.", "", "Customers trust him; renewals went up this year.", "", "Could delegate more so the team grows."]),
    sub("ruba", "Peer", 2, [5, 4, 4, 5, 4], ["", "Always helps Sales with smooth handovers.", "", "Owns escalations end to end.", ""]),
    { u: "bahgat", rel: "Peer", status: "Pending" },
  ] }];
}
function extEnsure() {
  if (!S) return;
  let changed = false;
  const init = (k, fn) => { if (S[k] == null) { S[k] = fn(); changed = true; } };
  init("balanceCorrections", () => []);
  init("extCarry", () => ({ max: 5, applied: {} }));
  init("geolocations", extSeedGeo);
  init("feedback360", extSeed360);
  init("integrations", () => ({ gosi: { connected: true, at: now() - 40 * DAY, by: "salim", settings: { est: "7-001234567" } } }));
  init("apiKeys", () => [{ id: "key-pbi", name: "Power BI reporting (read only)", prefix: "zhr_demo_4f1c", last4: "9a2e", scopes: ["employees:read", "payroll:read"], expires: relIso(60), at: now() - 30 * DAY, by: "salim", revoked: null }]);
  init("webhooks", () => [{ id: "wh-1", url: "https://hooks.hospital-group.example/zenhr", events: ["employee.created", "leave.approved"], active: true, at: now() - 20 * DAY, by: "salim", deliveries: [] }]);
  init("notifTemplates", () => ({}));
  if (changed) save();
}
registerSeed(() => extEnsure());

/* ===================================================================== */
/* 1. Leave Balance Corrections + Adjustments (carry-over)                */
/* ===================================================================== */
registerPage("balances", {
  label: "Balance Corrections", icon: "time", nav: false,
  title: () => t("Leave Balance Corrections"),
  render: (q) => {
    extEnsure();
    if (!isHR()) return extNoAccess();
    const tab = q.tab === "adjust" ? "adjust" : "corr";
    const tabs = [{ label: "Balance Corrections", href: "#/balances", on: tab === "corr", count: S.balanceCorrections.filter((c) => c.kind === "Correction").length },
      { label: "Adjustments", href: "#/balances?tab=adjust", on: tab === "adjust" }];
    return extCrumb("time", "Time Management") + (tab === "adjust" ? extCarryView(q, tabs) : extCorrView(q, tabs));
  },
  after: (q) => { if (isHR() && q.tab !== "adjust") extBcBind(); extFilterBind(); },
});

function extBalBox(u) {
  if (!u) return `<div class="empty-state">${t("Select an employee to see their balances.")}</div>`;
  const rows = extLtFor(u).map((k) => { const b = balanceOf(u, k); return [`${LEAVES[k].icon} ${esc(t(k))}`, `<b>${num3(b.available)}</b>`, num3(b.eoy)]; });
  return `${empCell(u)}<div class="ext-gap">${dataTable(["Leave type", "Available Balance", "Up to End of Year"], rows)}</div>`;
}
function extCorrView(q, tabs) {
  const people = extPeople(), u = people.includes(q.emp) ? q.emp : "";
  const form = `<form class="form" id="extBcForm" autocomplete="off" onsubmit="return false">
    ${field("Employee", `<select name="emp">${empOptions(people, u)}</select>`, true)}
    ${field("Leave type", `<select name="lt">${u ? opts(extLtFor(u)) : `<option value="">${t("Select an employee first")}</option>`}</select>`, true)}
    <div class="row2">${field("Correction", `<select name="op">${opts([["add", "Add days"], ["sub", "Subtract days"]], "add", false)}</select>`, true)}${field("Days", `<input type="number" name="days" min="0.5" max="365" step="0.5" placeholder="0">`, true)}</div>
    ${field("Effective date", `<input type="date" name="effective" value="${todayIso()}">`, true, t("A future date is applied automatically on that day."))}
    ${field("Reason", `<textarea name="reason" placeholder="${esc(t("Why is this balance being corrected? It is kept in the audit log."))}"></textarea>`, true)}
    <div class="row2"><div class="field calc"><span>${t("Current balance")}</span><b data-ext-cur>—</b></div><div class="field calc"><span>${t("New balance")}</span><b data-ext-new>—</b></div></div>
    <button type="button" class="btn primary" data-act="ext-bc-save">${ic("check")} ${t("Apply correction")}</button></form>`;
  const log = S.balanceCorrections.filter((c) => !q.f || c.u === q.f);
  const stChip = (c) => c.status === "Applied" ? extChip("s-approved", "Applied") : c.status === "Scheduled" ? extChip("s-pending", "Scheduled") : extChip("s-cancelled", c.status);
  const rows = log.map((c) => [fmtDateTime(c.at), empCell(c.u), esc(t(c.lt)), `<b class="${c.delta < 0 ? "ext-neg" : "ext-pos"}">${extSign(c.delta)}</b>`,
    c.before == null ? "—" : num3(c.before), c.after == null ? "—" : num3(c.after), fmtDate(c.effective), esc(t(c.kind)), `<span class="ext-reason">${esc(c.reason)}</span>`, esc(userName(c.by)), stChip(c),
    c.status === "Scheduled" ? `<a data-act="ext-bc-cancel" data-cid="${c.id}">${t("Cancel")}</a>` : "—"]);
  const filter = `<div class="filters"><label class="fchip">${t("Employee")}: <select data-ext-filter="f"><option value="">${t("All")}</option>${opts(extPeople().map((p) => [p, userName(p)]), q.f || "", false)}</select></label>
    <span class="grow"></span><button class="btn" data-act="ext-bc-csv">${ic("export")} ${t("Export CSV")}</button></div>`;
  return classicCard({ title: "Leave Balance Corrections", tabs,
    intro: `<div class="banner info">${ic("info")}<span>${t("A correction changes an employee's available balance directly, outside the leave request flow. Every change is logged (who, when, before, after, why) and the employee is notified.")}</span></div>`,
    body: `<div class="ext-bc-grid"><div class="tile ext-card">${form}</div><div class="tile ext-card"><div class="section-title ext-mt0">${t("Current balances")}</div><div data-ext-bals>${extBalBox(u)}</div></div></div>
      <div class="section-title">${t("Audit log")}</div>${filter}
      ${dataTable(["Date", "Employee", "Leave type", "Change", "Before", "After", "Effective date", "Type", "Reason", "By", "Status", "Actions"], rows, "No corrections yet")}` });
}
function extBcBind() {
  const f = $("#extBcForm"); if (!f) return;
  const upd = (e) => {
    const emp = f.elements.emp.value;
    if (e && e.target === f.elements.emp) {
      f.elements.lt.innerHTML = emp ? opts(extLtFor(emp)) : `<option value="">${t("Select an employee first")}</option>`;
      const box = $("[data-ext-bals]"); if (box) box.innerHTML = extBalBox(emp);
    }
    const lt = f.elements.lt.value, d = +f.elements.days.value || 0;
    const cur = $("[data-ext-cur]", f), nw = $("[data-ext-new]", f);
    if (emp && lt) {
      const b = balanceOf(emp, lt).available;
      cur.textContent = `${num3(b)} ${t("Days")}`;
      nw.textContent = d > 0 ? `${num3(b + (f.elements.op.value === "sub" ? -d : d))} ${t("Days")}` : "—";
    } else { cur.textContent = "—"; nw.textContent = "—"; }
  };
  f.addEventListener("change", upd); f.addEventListener("input", (e) => { if (e.target !== f.elements.emp) upd(e); }); upd();
}
// Filter selects/date inputs on my pages: <select data-ext-filter="key"> rewrites the query string.
function extFilterBind() {
  $$("[data-ext-filter]").forEach((el) => el.addEventListener("change", () => {
    const q = { ...route.q, [el.dataset.extFilter]: el.value };
    if (!el.value) delete q[el.dataset.extFilter];
    go(route.page, q);
  }));
}
function extBcApply(c) {
  const b = balanceOf(c.u, c.lt);
  c.before = b.available;
  b.available = Math.max(0, +(b.available + c.delta).toFixed(3)); // never below zero (a scheduled subtraction is capped)
  c.after = b.available; c.status = "Applied"; c.appliedAt = now();
  notify(c.u, `${t("Your leave balance was corrected")}: ${t(c.lt)} ${num3(c.before)} → ${num3(c.after)} ${t("days")} (${extSign(c.delta)}). ${t("Reason")}: ${c.reason}`, null, "#/dashboard");
}
DAY_HOOKS.push(() => { (S.balanceCorrections || []).filter((c) => c.status === "Scheduled" && c.effective <= todayIso()).forEach(extBcApply); });

/* Year-end carry-over (simulated) */
// Reads and validates "maximum days to carry over"; stores it and returns it, or null when invalid.
function extCoReadMax() {
  const f = $("#extCoForm"); if (!f) return null;
  const h = formErrors(f);
  h.need("n", "Maximum days to carry over");
  const n = +h.v("n");
  if (h.v("n") && (!Number.isInteger(n) || n < 0 || n > 60)) h.bad("n", t("Enter a whole number from 0 to 60"));
  if (h.errors.length) return null;
  S.extCarry.max = n; save();
  return n;
}
function extCarryRows(max) {
  return extPeople().filter((u) => leavesFor(u).includes(EXT_MAIN_LT)).map((u) => {
    const rem = Math.max(0, balanceOf(u, EXT_MAIN_LT).available), carry = Math.min(rem, max), ent = entitlement(u, EXT_MAIN_LT);
    return { u, rem, carry: +carry.toFixed(3), lost: +(rem - carry).toFixed(3), ent, open: +(ent + carry).toFixed(3) };
  });
}
function extCarryView(q, tabs) {
  const y = today().getFullYear(), done = S.extCarry.applied[y];
  const max = done ? done.max : S.extCarry.max;
  const rows = done ? done.rows : extCarryRows(max);
  const sum = (k) => num3(rows.reduce((a, r) => a + r[k], 0));
  const table = dataTable(["Employee", "Branch", "Remaining this year", "Carried over", "Forfeited", "Next year entitlement", "Opening balance next year"],
    rows.map((r) => [empCell(r.u), esc(branchName(r.u)), num3(r.rem), `<b class="ext-pos">${num3(r.carry)}</b>`, r.lost ? `<span class="ext-neg">${num3(r.lost)}</span>` : num3(0), num3(r.ent), `<b>${num3(r.open)}</b>`]));
  const controls = done
    ? `<div class="banner info">${ic("check")}<span>${t("Carry-over applied on")} ${fmtDateTime(done.at)} ${t("by")} ${esc(userName(done.by))} (${t("up to")} ${done.max} ${t("days")}).</span><span class="grow"></span><button class="btn" data-act="ext-co-undo">${t("Undo (demo)")}</button></div>`
    : `<form class="form ext-co-form" id="extCoForm" onsubmit="return false">${field("Maximum days to carry over", `<input type="number" name="n" min="0" max="60" step="1" value="${max}">`, true, t("Days above this limit are forfeited."))}
        <button type="button" class="btn" data-act="ext-co-preview">${t("Update preview")}</button><button type="button" class="btn primary" data-act="ext-co-apply">${t("Apply carry-over (simulated)")}</button></form>`;
  return classicCard({ title: "Adjustments", tabs,
    intro: `<div class="banner warn">${ic("warn")}<span><b>${t("Simulated.")}</b> ${t("In ZenHR, carry-over runs at year end from the leave policy (carry-over limit and expiry of carried days). This screen shows how the numbers move for")} ${esc(t(EXT_MAIN_LT))}, ${y} → ${y + 1}.</span></div>`,
    body: `${controls}<div class="kpis ext-gap"><div class="kpi"><small>${t("Employees")}</small><b>${rows.length}</b></div><div class="kpi"><small>${t("Days carried over")}</small><b>${sum("carry")}</b></div><div class="kpi"><small>${t("Days forfeited")}</small><b>${sum("lost")}</b></div></div>${table}` });
}

registerActions({
  "ext-bc-save": () => {
    if (!isHR()) return toast(t("Only HR can do this"), true);
    const f = $("#extBcForm"); if (!f) return;
    const h = formErrors(f);
    h.need("emp", "Employee"); h.need("lt", "Leave type"); h.need("days", "Days"); h.need("effective", "Effective date"); h.need("reason", "Reason");
    const emp = h.v("emp"), lt = h.v("lt"), d = +h.v("days"), sign = h.v("op") === "sub" ? -1 : 1;
    if (h.v("days") && (!(d > 0) || d > 365)) h.bad("days", t("Days must be between 0.5 and 365"));
    else if (h.v("days") && Math.round(d * 2) !== d * 2) h.bad("days", t("Use whole or half days"));
    if (h.v("reason") && h.v("reason").length < 10) h.bad("reason", t("Please give a clearer reason (at least 10 characters)"));
    if (emp && lt && !extLtFor(emp).includes(lt)) h.bad("lt", t("This leave type isn't available in this employee's branch"));
    if (h.v("effective") && h.v("effective") < addDays(todayIso(), -365)) h.bad("effective", t("The effective date can't be more than a year ago"));
    if (emp && lt && d > 0 && sign < 0 && balanceOf(emp, lt).available - d < 0) h.bad("days", `${t("The balance can't go below zero")}: ${num3(balanceOf(emp, lt).available)} ${t("days available")}`);
    if (h.errors.length) return;
    const c = { id: uid("bc"), kind: "Correction", u: emp, lt, delta: sign * d, reason: h.v("reason"), effective: h.v("effective"), by: me(), at: now(), status: "Scheduled", before: null, after: null };
    S.balanceCorrections.unshift(c);
    if (c.effective <= todayIso()) extBcApply(c);
    save(); go("balances", { emp });
    toast(c.status === "Applied" ? `${t("Balance corrected")}: ${num3(c.before)} → ${num3(c.after)} ${t("days")}` : `${t("Correction scheduled for")} ${fmtDate(c.effective)}`);
  },
  "ext-bc-cancel": (el) => {
    if (!isHR()) return;
    const c = S.balanceCorrections.find((x) => x.id === el.dataset.cid);
    if (!c || c.status !== "Scheduled") return;
    confirmModal({ title: t("Cancel this scheduled correction?"), text: `${esc(userName(c.u))} · ${esc(t(c.lt))} · ${extSign(c.delta)}`, okLabel: t("Cancel correction"), okClass: "danger",
      onOk: () => { c.status = "Cancelled"; save(); render(); toast(t("Correction cancelled")); } });
  },
  "ext-bc-csv": () => {
    if (!isHR()) return;
    const rows = S.balanceCorrections.filter((c) => !route.q.f || c.u === route.q.f).map((c) => [new Date(c.at).toISOString(), USERS[c.u]?.name, USERS[c.u]?.no, c.lt, c.delta, c.before ?? "", c.after ?? "", c.effective, c.kind, c.reason, USERS[c.by]?.name, c.status]);
    downloadFile(`balance-corrections-${todayIso()}.csv`, toCsv([["Date", "Employee", "Employee No.", "Leave type", "Change (days)", "Before", "After", "Effective date", "Type", "Reason", "By", "Status"], ...rows]));
  },
  "ext-co-preview": () => {
    if (!isHR() || extCoReadMax() == null) return;
    render(); toast(t("Preview updated"));
  },
  "ext-co-apply": () => {
    if (!isHR() || extCoReadMax() == null) return;
    render();
    const y = today().getFullYear(), rows = extCarryRows(S.extCarry.max);
    confirmModal({ title: t("Apply year-end carry-over?"), okLabel: t("Apply"),
      text: `${t("Simulated.")} ${rows.length} ${t("employees")}: ${t("up to")} ${S.extCarry.max} ${t("days")} ${t("of")} ${esc(t(EXT_MAIN_LT))} ${t("move into next year; the rest is forfeited. Each change is logged and the employee is notified.")}`,
      onOk: () => {
        const batch = uid("co");
        rows.forEach((r) => {
          const b = balanceOf(r.u, EXT_MAIN_LT), before = b.available;
          b.available = r.open; b.eoy = r.ent;
          S.balanceCorrections.unshift({ id: uid("bc"), kind: "Carry-over", batch, u: r.u, lt: EXT_MAIN_LT, delta: +(r.open - before).toFixed(3), before, after: r.open, effective: `${y + 1}-01-01`,
            reason: `${t("Year-end carry-over")} ${y} → ${y + 1}: ${num3(r.carry)} ${t("carried")}, ${num3(r.lost)} ${t("forfeited")} (${t("simulated")})`, by: me(), at: now(), status: "Applied" });
          notify(r.u, `${t("Year-end carry-over (simulated)")}: ${num3(r.carry)} ${t("days carried into")} ${y + 1}. ${t("Opening balance")}: ${num3(r.open)} ${t("days")}.`, null, "#/dashboard");
        });
        S.extCarry.applied[y] = { at: now(), by: me(), max: S.extCarry.max, batch, rows };
        save(); render(); toast(t("Carry-over applied (simulated)"));
      } });
  },
  "ext-co-undo": () => {
    if (!isHR()) return;
    const y = today().getFullYear(), done = S.extCarry.applied[y];
    if (!done) return;
    confirmModal({ title: t("Undo the carry-over?"), text: t("Balances go back to what they were before the carry-over. The log keeps the entries, marked Reverted."), okLabel: t("Undo"), okClass: "danger",
      onOk: () => {
        S.balanceCorrections.filter((c) => c.batch === done.batch && c.status === "Applied").forEach((c) => { const b = balanceOf(c.u, c.lt); b.available = c.before; c.status = "Reverted"; });
        delete S.extCarry.applied[y]; save(); render(); toast(t("Carry-over undone"));
      } });
  },
});

/* ===================================================================== */
/* 2. Geolocations + All Punches                                          */
/* ===================================================================== */
registerPage("geolocations", {
  label: "Geolocations", icon: "time", nav: false,
  title: (q) => t(isHR() && q.tab !== "punches" ? "Geolocations" : isHR() ? "All Punches" : "My Punches"),
  render: (q) => {
    extEnsure();
    const hr = isHR(), tab = !hr || q.tab === "punches" ? "punches" : "locs";
    const tabs = hr ? [{ label: "Geolocations", href: "#/geolocations", on: tab === "locs", count: S.geolocations.length }, { label: "All Punches", href: "#/geolocations?tab=punches", on: tab === "punches" }]
      : [{ label: "My Punches", href: "#/geolocations?tab=punches", on: true }];
    const note = !hr && q.tab !== "punches" ? `<div class="banner info">${ic("lock")}<span>${t("Geolocation settings are for HR admins. Below are your own punches.")}</span></div>` : "";
    return extCrumb("time", "Time Management") + note + (tab === "locs" ? extGeoView(tabs) : extPunchView(q, tabs, hr));
  },
  after: () => extFilterBind(),
});

function extGeoView(tabs) {
  const rows = S.geolocations.map((g) => [
    `<b>${esc(g.name)}</b>`, esc(extBrName(g.branch)), `<span class="ext-mono">${g.lat.toFixed(4)}, ${g.lng.toFixed(4)}</span>`, `${g.radius} ${t("m")}`,
    g.wifi ? esc(g.wifi) : `<span class="muted">${t("Any network")}</span>`, g.ip ? `<span class="ext-mono">${esc(g.ip)}</span>` : `<span class="muted">${t("Any IP")}</span>`,
    g.qr ? extChip("s-approved", "On") : extChip("s-waiting", "Off"),
    `<span class="ext-avs">${g.employees.filter((u) => USERS[u]).slice(0, 5).map((u) => avatar(u, "sm")).join("")}</span> ${g.employees.filter((u) => USERS[u]).length}`,
    `<a data-act="ext-geo-edit" data-gid="${g.id}">${t("Edit")}</a> · <a class="ext-danger-link" data-act="ext-geo-del" data-gid="${g.id}">${t("Delete")}</a>`]);
  return classicCard({ title: "Geolocations", tabs, actions: `<button class="btn primary" data-act="ext-geo-edit">${ic("plus")} ${t("Add Location")}</button>`,
    intro: `<div class="banner info">${ic("info")}<span>${t("Informational: the ZenHR mobile app does the actual geofenced clocking — an employee can clock in only inside the radius, optionally only on the listed Wi-Fi / IP or by scanning the location's QR code. We tested this live with ZenHR. Here the settings are only stored on this computer so you can see what would be configured.")}</span></div>`,
    body: dataTable(["Location", "Branch", "Coordinates", "Radius", "Wi-Fi networks", "IP restriction", "QR clocking", "Assigned employees", "Actions"], rows, "No locations yet") });
}
function extGeoDrawer(id) {
  const g = S.geolocations.find((x) => x.id === id) || { name: "", branch: curBranch().code, lat: "", lng: "", radius: 150, wifi: "", ip: "", qr: false, bio: false, employees: [] };
  const people = extPeople().sort((a, b) => branchOf(a).code.localeCompare(branchOf(b).code) || userName(a).localeCompare(userName(b)));
  const body = `<form class="form" id="extGeoForm" onsubmit="return false" data-gid="${esc(id || "")}">
    ${field("Location name", `<input name="name" value="${esc(g.name)}" placeholder="${esc(t("e.g. Basra Clinic"))}">`, true)}
    ${field("Branch", `<select name="branch">${opts(Object.values(BRANCHES).map((b) => [b.code, b.name]), g.branch, false)}</select>`, true)}
    <div class="row2">${field("Latitude", `<input name="lat" inputmode="decimal" value="${g.lat}" placeholder="33.3128">`, true)}${field("Longitude", `<input name="lng" inputmode="decimal" value="${g.lng}" placeholder="44.3615">`, true)}</div>
    ${field("Radius (meters)", `<input type="number" name="radius" min="25" max="5000" step="5" value="${g.radius}">`, true, t("Between 25 and 5,000 meters. Hospitals with several buildings usually need 150–300 m."))}
    ${field("Allowed Wi-Fi networks (SSID)", `<input name="wifi" value="${esc(g.wifi)}" placeholder="${esc(t("Comma separated, empty = any network"))}">`)}
    ${field("Allowed IP addresses / ranges", `<input name="ip" value="${esc(g.ip)}" placeholder="10.31.0.0/16, 196.219.10.5">`, false, t("Comma separated IPv4 addresses or CIDR ranges. Empty = any IP."))}
    <label class="ext-check"><input type="checkbox" name="qr" ${g.qr ? "checked" : ""}> ${t("QR code clocking at this location")}</label>
    <label class="ext-check"><input type="checkbox" name="bio" ${g.bio ? "checked" : ""}> ${t("Require Face ID / fingerprint on the phone")}</label>
    <div class="field ext-gap"><label>${t("Assigned employees")}</label><div class="ext-checklist">${people.map((u) => `<label class="ext-check"><input type="checkbox" name="emps" value="${u}" ${g.employees.includes(u) ? "checked" : ""}> ${esc(userName(u))} <small>· ${esc(branchName(u))}</small></label>`).join("")}</div></div></form>`;
  openLayer(drawer({ title: esc(t(id ? "Edit Location" : "Add Location")), body,
    footer: `<button class="btn" data-act="close">${t("Cancel")}</button><span class="grow"></span><button class="btn primary" data-act="ext-geo-save">${t("Save")}</button>` }));
}
function extIpOk(s) {
  const m = s.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})(?:\/(\d{1,2}))?$/);
  return !!m && m.slice(1, 5).every((o) => +o <= 255) && (m[5] == null || +m[5] <= 32);
}
function extPunchRows(q, hr) {
  return Object.entries(S.clock || {}).map(([k, r]) => { const i = k.lastIndexOf("|"); return { u: k.slice(0, i), iso: k.slice(i + 1), ...r }; })
    .filter((p) => USERS[p.u] && (hr || p.u === me()))
    .filter((p) => (!q.emp || p.u === q.emp) && (!q.m || (p.method || "") === q.m) && (!q.from || p.iso >= q.from) && (!q.to || p.iso <= q.to) && (!q.br || branchOf(p.u).code === q.br))
    .sort((a, b) => b.iso.localeCompare(a.iso) || USERS[a.u].no.localeCompare(USERS[b.u].no));
}
// Location shown for a punch: the employee's assigned geolocation when the method is tied to a place.
function extPunchLoc(p) {
  if (!["Mobile (Geolocation)", "QR Code", "ZK Machine"].includes(p.method)) return "—";
  const g = (S.geolocations || []).find((x) => x.employees.includes(p.u)) || (S.geolocations || []).find((x) => x.branch === branchOf(p.u).code);
  return g ? `${p.method === "ZK Machine" ? `${t("ZK device")} · ` : ""}${g.name}` : "—";
}
function extPunchView(q, tabs, hr) {
  const all = extPunchRows(q, hr), shown = all.slice(0, 200);
  const methods = TM_METHODS_SAFE();
  const filters = `<div class="filters">
    ${hr ? `<label class="fchip">${t("Employee")}: <select data-ext-filter="emp"><option value="">${t("All")}</option>${opts(extPeople().map((u) => [u, userName(u)]), q.emp || "", false)}</select></label>
      <label class="fchip">${t("Branch")}: <select data-ext-filter="br"><option value="">${t("All")}</option>${opts(Object.values(BRANCHES).map((b) => [b.code, b.name]), q.br || "", false)}</select></label>` : ""}
    <label class="fchip">${t("Method")}: <select data-ext-filter="m"><option value="">${t("All")}</option>${opts(methods, q.m || "", false)}</select></label>
    <label class="fchip">${t("From")}: <input type="date" data-ext-filter="from" value="${esc(q.from || "")}"></label>
    <label class="fchip">${t("To")}: <input type="date" data-ext-filter="to" value="${esc(q.to || "")}"></label>
    ${["emp", "br", "m", "from", "to"].some((k) => q[k]) ? `<a data-act="goto" data-page="geolocations" data-q="tab=punches">${t("Clear filters")}</a>` : ""}
    <span class="grow"></span><button class="btn" data-act="ext-punch-csv">${ic("export")} ${t("Export CSV")}</button></div>`;
  const count = (m) => all.filter((p) => p.method === m).length;
  const kpis = `<div class="kpis"><div class="kpi"><small>${t("Punch records")}</small><b>${all.length}</b></div>${methods.map((m) => `<div class="kpi"><small>${esc(t(m))}</small><b>${count(m)}</b></div>`).join("")}</div>`;
  const rows = shown.map((p) => [empCell(p.u), USERS[p.u].no, fmtDate(p.iso), p.in || "—", p.out || "—", p.method ? `<span class="ext-method">${esc(t(p.method))}</span>` : "—", esc(extPunchLoc(p))]);
  return classicCard({ title: hr ? "All Punches" : "My Punches", tabs,
    intro: `<p class="muted ext-intro">${t(hr ? "Raw clock-in / clock-out records from every method (machines, mobile app, QR code, web), before attendance rules are applied." : "Your own raw clock-in / clock-out records. Only you and HR can see them.")}</p>`,
    body: `${kpis}${filters}${dataTable(["Employee", "Employment No.", "Date", "Clock-In", "Clock-Out", "Method", "Location"], rows, "No punches match these filters")}
      ${all.length > shown.length ? `<div class="note">${t("Showing the latest 200 records. Export CSV to get all of them.")}</div>` : ""}` });
}
const TM_METHODS_SAFE = () => (typeof TM_METHODS !== "undefined" ? TM_METHODS : ["ZK Machine", "Mobile (Geolocation)", "QR Code", "Web"]);

registerActions({
  "ext-geo-edit": (el) => { if (!isHR()) return toast(t("Only HR can do this"), true); extGeoDrawer(el.dataset.gid || ""); },
  "ext-geo-save": () => {
    if (!isHR()) return;
    const f = $("#extGeoForm"), h = formErrors(f), id = f.dataset.gid;
    h.need("name", "Location name"); h.need("branch", "Branch"); h.need("lat", "Latitude"); h.need("lng", "Longitude"); h.need("radius", "Radius (meters)");
    const lat = +h.v("lat"), lng = +h.v("lng"), radius = +h.v("radius");
    if (h.v("name") && S.geolocations.some((g) => g.id !== id && g.name.toLowerCase() === h.v("name").toLowerCase())) h.bad("name", t("A location with this name already exists"));
    if (h.v("lat") && !(Number.isFinite(lat) && lat >= -90 && lat <= 90)) h.bad("lat", t("Latitude must be between -90 and 90"));
    if (h.v("lng") && !(Number.isFinite(lng) && lng >= -180 && lng <= 180)) h.bad("lng", t("Longitude must be between -180 and 180"));
    if (h.v("radius") && !(Number.isInteger(radius) && radius >= 25 && radius <= 5000)) h.bad("radius", t("Radius must be a whole number between 25 and 5,000"));
    const ips = h.v("ip").split(",").map((s) => s.trim()).filter(Boolean);
    const badIp = ips.find((s) => !extIpOk(s));
    if (badIp) h.bad("ip", `${t("Not a valid IPv4 address or range")}: ${badIp}`);
    const emps = $$("input[name=emps]:checked", f).map((x) => x.value);
    if (!emps.length) h.bad("emps", t("Assign at least one employee"));
    if (h.errors.length) return;
    const data = { name: h.v("name"), branch: h.v("branch"), lat, lng, radius, wifi: h.v("wifi").split(",").map((s) => s.trim()).filter(Boolean).join(", "), ip: ips.join(", "), qr: f.elements.qr.checked, bio: f.elements.bio.checked, employees: emps };
    const g = S.geolocations.find((x) => x.id === id);
    if (g) Object.assign(g, data); else S.geolocations.push({ id: uid("geo"), ...data });
    save(); closeLayer(); render(); toast(t("Location saved"));
  },
  "ext-geo-del": (el) => {
    if (!isHR()) return;
    const g = S.geolocations.find((x) => x.id === el.dataset.gid); if (!g) return;
    confirmModal({ title: t("Delete this location?"), text: `<b>${esc(g.name)}</b> — ${t("its employees can no longer clock in there from the mobile app.")}`, okLabel: t("Delete"), okClass: "danger",
      onOk: () => { S.geolocations = S.geolocations.filter((x) => x !== g); save(); render(); toast(t("Location deleted")); } });
  },
  "ext-punch-csv": () => {
    const rows = extPunchRows(route.q, isHR()).map((p) => [USERS[p.u].name, USERS[p.u].no, BRANCHES[branchOf(p.u).code].name, p.iso, p.in || "", p.out || "", p.method || "", extPunchLoc(p).replace("—", "")]);
    downloadFile(`punches-${todayIso()}.csv`, toCsv([["Employee", "Employment No.", "Branch", "Date", "Clock-In", "Clock-Out", "Method", "Location"], ...rows]));
  },
});

/* ===================================================================== */
/* 3. 360 Feedback (Beta in ZenHR)                                        */
/* ===================================================================== */
const extDone = (r) => r.reviewers.filter((x) => x.status === "Submitted");
const extAvg = (r, k) => { const d = extDone(r); return d.length ? d.reduce((a, x) => a + (x.scores[k] || 0), 0) / d.length : 0; };
const extBar = (v) => `<span class="ext-bar"><i style="inline-size:${Math.round((v / 5) * 100)}%"></i></span><b class="ext-score">${v.toFixed(1)}</b>`;
const extRevChip = (s) => s === "Submitted" ? extChip("s-approved", "Submitted") : s === "Pending" ? chip("Pending") : extChip("s-withdrawn", "Not submitted");

registerPage("feedback360", {
  label: "360 Feedback", icon: "perf", nav: false,
  title: () => t("360 Feedback"),
  render: (q) => {
    extEnsure();
    const u = me(), hr = isHR();
    const head = `${extCrumb("performance", "Performance")}<div class="ext-head"><h2>${t("360 Feedback")}</h2><span class="ext-beta">${t("Beta")}</span>
      <span class="note">${t("ZenHR marks 360 Feedback as Beta (feature flag evaluation_360). Confirm it is included in your contract.")}</span></div>`;
    const mine = S.feedback360.filter((r) => r.reviewers.some((x) => x.u === u));
    const toGive = mine.length ? `<section class="glass"><div class="panel-head"><h3>${t("Feedback requested from you")}</h3></div>${mine.map((r) => {
      const x = r.reviewers.find((y) => y.u === u), open = r.status === "In Progress" && x.status === "Pending";
      return `<div class="tile ext-row">${avatar(r.emp, "sm")}<div class="grow"><b>${esc(userName(r.emp))}</b><small>${esc(t(x.rel))} · ${t("Deadline")} ${fmtDate(r.deadline)}</small></div>
        ${extRevChip(x.status)}${open ? `<button class="btn primary" data-act="ext-fb-give" data-rid="${r.id}">${t("Give feedback")}</button>` : ""}</div>`; }).join("")}</section>` : "";
    const about = S.feedback360.filter((r) => r.emp === u);
    const myView = about.length ? `<section class="glass"><div class="panel-head"><h3>${t("My 360 feedback")}</h3></div>${about.map((r) => extFbEmployeeView(r)).join("")}</section>` : "";
    const hrView = hr ? extFbHrList() : "";
    const empty = !toGive && !myView && !hr ? `<section class="glass"><div class="tile empty-state">${ic("perf", 34)}<b>${t("No 360 feedback for you right now.")}</b>${t("When HR asks you to review a colleague, it shows up here and in My Tasks.")}</div></section>` : "";
    return `${head}<div class="ext-stack">${toGive}${myView}${hrView}${empty}</div>`;
  },
  after: (q) => {
    if (!q.give) return;
    history.replaceState(null, "", "#/feedback360"); // open the drawer once, not on every re-render
    route.q = {};
    setTimeout(() => extFbGiveDrawer(q.give), 0);
  },
});

function extFbEmployeeView(r) {
  const n = extDone(r).length;
  if (n < EXT_360_MIN) return `<div class="tile"><b>${t("Round started")} ${fmtDate(r.at)}</b><div class="note">${n} ${t("of")} ${r.reviewers.length} ${t("responses received. Your anonymised summary appears once at least 3 people have answered, so no one can be identified.")}</div><div class="progress ext-gap"><i style="inline-size:${Math.round((n / r.reviewers.length) * 100)}%"></i></div></div>`;
  return `<div class="tile">${extFbSummary(r)}</div>`;
}
// Anonymised summary: averages and comments, never names or individual scores.
function extFbSummary(r) {
  const d = extDone(r), overall = r.questions.reduce((a, c) => a + extAvg(r, c.k), 0) / r.questions.length;
  const comments = r.questions.map((c) => {
    const list = d.map((x) => x.comments?.[c.k]).filter(Boolean).sort((a, b) => a.localeCompare(b)); // sorted, so order doesn't reveal who wrote what
    return list.length ? `<div class="ext-cm"><b>${esc(t(c.name))}</b>${list.map((s) => `<p>“${esc(s)}”</p>`).join("")}</div>` : "";
  }).join("");
  return `<div class="kpis"><div class="kpi"><small>${t("Overall average")}</small><b>${overall.toFixed(1)} / 5</b></div><div class="kpi"><small>${t("Responses")}</small><b>${d.length} / ${r.reviewers.length}</b></div></div>
    <div class="ext-avgs">${r.questions.map((c) => `<div class="ext-avg"><span>${esc(t(c.name))}</span>${extBar(extAvg(r, c.k))}</div>`).join("")}</div>
    <div class="section-title">${t("Comments")}</div>${comments || `<div class="note">${t("No written comments.")}</div>`}
    <div class="note">${ic("lock", 12)} ${t("Anonymised: names and individual scores are hidden.")}</div>`;
}
function extFbHrList() {
  const rows = S.feedback360.map((r) => {
    const n = extDone(r).length;
    return [empCell(r.emp), fmtDate(r.at), fmtDate(r.deadline) + (r.status === "In Progress" && r.deadline < todayIso() ? ` ${chip("Overdue")}` : ""), r.reviewers.length,
      `<div class="ext-resp"><span>${n} / ${r.reviewers.length}</span><div class="progress"><i style="inline-size:${Math.round((n / r.reviewers.length) * 100)}%"></i></div></div>`, chip(r.status),
      `<a data-act="ext-fb-view" data-rid="${r.id}">${t("View")}</a>${r.status === "In Progress" ? ` · <a data-act="ext-fb-remind" data-rid="${r.id}">${t("Remind")}</a> · <a data-act="ext-fb-close" data-rid="${r.id}">${t("Close round")}</a>` : ""}`];
  });
  return classicCard({ title: "360 Rounds", actions: `<button class="btn primary" data-act="ext-fb-launch">${ic("plus")} ${t("Launch 360 round")}</button>`,
    intro: `<p class="muted ext-intro">${t("HR view: you see each reviewer's answers. The employee only sees an anonymised summary once at least 3 people have answered.")}</p>`,
    body: dataTable(["Employee", "Launched", "Deadline", "Reviewers", "Responses", "Status", "Actions"], rows, "No 360 rounds yet") });
}
function extFbReviewersHtml(emp) {
  if (!emp || !USERS[emp]) return `<div class="note">${t("Select an employee to choose reviewers.")}</div>`;
  const dm = USERS[emp].dm, others = extPeople().filter((u) => u !== emp && u !== dm), reps = reportsOf(emp);
  return `${dm ? `<label class="ext-check"><input type="checkbox" name="mgr" value="${dm}" checked> ${t("Manager")}: <b>${esc(userName(dm))}</b></label>` : `<div class="note">${t("No manager on record.")}</div>`}
    <div class="row2">${field("Peer 1", `<select name="peer1">${empOptions(others)}</select>`, true)}${field("Peer 2", `<select name="peer2">${empOptions(others)}</select>`, true)}</div>
    <div class="field"><label>${t("Direct reports")}</label>${reps.length ? reps.map((u) => `<label class="ext-check"><input type="checkbox" name="reps" value="${u}" checked> ${esc(userName(u))}</label>`).join("") : `<div class="note">${t("No direct reports.")}</div>`}</div>`;
}
function extFbGiveDrawer(id) {
  const r = S.feedback360.find((x) => x.id === id), x = r?.reviewers.find((y) => y.u === me());
  if (!r || !x) return toast(t("This feedback request isn't assigned to you"), true);
  if (r.status !== "In Progress" || x.status !== "Pending") return toast(t("This feedback was already submitted or the round is closed"), true);
  const body = `<div class="emp-card">${avatar(r.emp)}<div><b>${esc(userName(r.emp))}</b><small>${esc(t(USERS[r.emp].title))} · ${t("Deadline")} ${fmtDate(r.deadline)}</small></div></div>
    <div class="banner info ext-gap">${ic("lock")}<span>${t("Your name is not shown to the employee. They see averages and comments only, once at least 3 people have answered. HR can see who wrote what.")}</span></div>
    <form class="form" id="extFbForm" onsubmit="return false" data-rid="${r.id}">${r.questions.map((c) => `<div class="ext-q"><div class="field"><label>${esc(t(c.name))}<i>*</i></label><div class="note ext-mt0">${esc(t(c.q))}</div>
      <div class="ext-scale">${[1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="s_${c.k}" value="${n}"><span>${n}</span></label>`).join("")}<small>${t("1 = needs improvement · 5 = excellent")}</small></div></div>
      ${field("Comment", `<textarea name="c_${c.k}" placeholder="${esc(t("Optional — an example helps"))}"></textarea>`)}</div>`).join("")}</form>`;
  openLayer(drawer({ title: `${esc(t("Give feedback"))}`, chipHtml: `<span class="ext-beta">${t("Beta")}</span>`, body,
    footer: `<button class="btn" data-act="close">${t("Cancel")}</button><span class="grow"></span><button class="btn primary" data-act="ext-fb-submit">${t("Submit feedback")}</button>` }));
}

registerActions({
  "ext-fb-give": (el) => extFbGiveDrawer(el.dataset.rid),
  "ext-fb-submit": () => {
    const f = $("#extFbForm"); if (!f) return;
    const r = S.feedback360.find((x) => x.id === f.dataset.rid), x = r?.reviewers.find((y) => y.u === me());
    if (!r || !x || x.status !== "Pending" || r.status !== "In Progress") return toast(t("This feedback was already submitted or the round is closed"), true);
    const h = formErrors(f);
    r.questions.forEach((c) => { if (!h.v(`s_${c.k}`)) h.bad(`s_${c.k}`, t("Choose a score from 1 to 5")); });
    r.questions.forEach((c) => { if (h.v(`c_${c.k}`).length > 600) h.bad(`c_${c.k}`, t("Keep comments under 600 characters")); });
    if (h.errors.length) return toast(t("Please score every competency"), true);
    Object.assign(x, { status: "Submitted", at: now(), scores: Object.fromEntries(r.questions.map((c) => [c.k, +h.v(`s_${c.k}`)])), comments: Object.fromEntries(r.questions.map((c) => [c.k, h.v(`c_${c.k}`)])) });
    const n = extDone(r).length;
    notify(r.by, `${t("360 feedback for")} ${userName(r.emp)}: ${n} ${t("of")} ${r.reviewers.length} ${t("responses received")}.`, null, "#/feedback360");
    if (n === EXT_360_MIN) notify(r.emp, t("Your anonymised 360 feedback summary is ready."), null, "#/feedback360");
    if (r.reviewers.every((y) => y.status === "Submitted")) r.status = "Completed";
    save(); closeLayer(); render(); toast(t("Thank you — your feedback was submitted"));
  },
  "ext-fb-launch": () => {
    if (!isHR()) return toast(t("Only HR can do this"), true);
    const busy = S.feedback360.filter((r) => r.status === "In Progress").map((r) => r.emp);
    const body = `<form class="form" id="extFbLaunch" onsubmit="return false">
      ${field("Employee", `<select name="emp">${empOptions(extPeople().filter((u) => !busy.includes(u)))}</select>`, true, t("Employees with a round in progress aren't listed."))}
      <div class="section-title">${t("Reviewers")}</div><div data-ext-revs>${extFbReviewersHtml("")}</div>
      ${field("Deadline", `<input type="date" name="deadline" min="${relIso(1)}" value="${relIso(14)}">`, true)}
      <div class="section-title">${t("Questions (score 1–5 + comment)")}</div>
      ${EXT_COMP.map((c) => field(c.name, `<input name="q_${c.k}" value="${esc(t(c.q))}">`, true)).join("")}</form>`;
    openLayer(drawer({ title: esc(t("Launch 360 round")), chipHtml: `<span class="ext-beta">${t("Beta")}</span>`, body,
      footer: `<button class="btn" data-act="close">${t("Cancel")}</button><span class="grow"></span><button class="btn primary" data-act="ext-fb-launch-save">${t("Launch and notify reviewers")}</button>` }));
    const f = $("#extFbLaunch");
    f.elements.emp.addEventListener("change", () => { $("[data-ext-revs]", f).innerHTML = extFbReviewersHtml(f.elements.emp.value); });
  },
  "ext-fb-launch-save": () => {
    if (!isHR()) return;
    const f = $("#extFbLaunch"), h = formErrors(f);
    h.need("emp", "Employee"); h.need("deadline", "Deadline");
    const emp = h.v("emp");
    if (emp) { h.need("peer1", "Peer 1"); h.need("peer2", "Peer 2"); }
    if (h.v("peer1") && h.v("peer1") === h.v("peer2")) h.bad("peer2", t("Choose two different peers"));
    if (h.v("deadline") && h.v("deadline") <= todayIso()) h.bad("deadline", t("The deadline must be after today"));
    EXT_COMP.forEach((c) => { if (!h.v(`q_${c.k}`)) h.bad(`q_${c.k}`, `${t(c.name)} ${t("is required")}`); });
    if (emp && S.feedback360.some((r) => r.emp === emp && r.status === "In Progress")) h.bad("emp", t("This employee already has a round in progress"));
    const revs = [];
    if (emp) {
      const mgr = f.elements.mgr?.checked ? f.elements.mgr.value : null;
      if (mgr) revs.push({ u: mgr, rel: "Manager", status: "Pending" });
      [h.v("peer1"), h.v("peer2")].filter(Boolean).forEach((u) => { if (!revs.some((x) => x.u === u)) revs.push({ u, rel: "Peer", status: "Pending" }); });
      $$("input[name=reps]:checked", f).forEach((x) => { if (!revs.some((y) => y.u === x.value)) revs.push({ u: x.value, rel: "Direct report", status: "Pending" }); });
      if (revs.length < EXT_360_MIN && !h.errors.length) h.bad("peer2", t("At least 3 reviewers are needed to keep answers anonymous"));
    }
    if (h.errors.length) return;
    const r = { id: uid("f360"), emp, status: "In Progress", by: me(), at: now(), deadline: h.v("deadline"), reviewers: revs,
      questions: EXT_COMP.map((c) => ({ k: c.k, name: c.name, q: h.v(`q_${c.k}`) })) };
    S.feedback360.unshift(r);
    revs.forEach((x) => notify(x.u, `${t("You were asked for 360 feedback on")} ${userName(emp)} (${t("deadline")} ${fmtDate(r.deadline)}).`, null, `#/feedback360?give=${r.id}`));
    notify(emp, t("A 360 feedback round was started for you. You'll see an anonymised summary once at least 3 people have answered."), null, "#/feedback360");
    save(); closeLayer(); render(); toast(`${t("360 round launched")} · ${revs.length} ${t("reviewers notified")}`);
  },
  "ext-fb-view": (el) => {
    if (!isHR()) return toast(t("Only HR can do this"), true);
    const r = S.feedback360.find((x) => x.id === el.dataset.rid); if (!r) return;
    const per = r.reviewers.map((x) => `<div class="box ext-rev"><div class="ext-row">${avatar(x.u, "sm")}<div class="grow"><b>${esc(userName(x.u))}</b><small>${esc(t(x.rel))}${x.at ? ` · ${fmtDateTime(x.at)}` : ""}</small></div>${extRevChip(x.status)}</div>
      ${x.status === "Submitted" ? `<table class="schedule ext-gap">${r.questions.map((c) => `<tr><td>${esc(t(c.name))}</td><td><b>${x.scores[c.k]}</b> / 5</td><td>${x.comments?.[c.k] ? esc(x.comments[c.k]) : `<span class="muted">—</span>`}</td></tr>`).join("")}</table>` : ""}</div>`).join("");
    openLayer(drawer({ title: `${esc(t("360 Feedback"))} · ${esc(userName(r.emp))}`, chipHtml: chip(r.status),
      body: `<div class="banner warn">${ic("lock")}<span>${t("HR only: reviewer names are visible here. Never share this view with the employee.")}</span></div>
        ${extDone(r).length ? `<div class="section-title">${t("Averages")}</div><div class="ext-avgs">${r.questions.map((c) => `<div class="ext-avg"><span>${esc(t(c.name))}</span>${extBar(extAvg(r, c.k))}</div>`).join("")}</div>` : ""}
        <div class="section-title">${t("Per reviewer")}</div><div class="ext-stack">${per}</div>
        <div class="note">${extDone(r).length >= EXT_360_MIN ? t("The employee can see the anonymised summary.") : t("The employee can't see a summary yet (fewer than 3 responses).")}</div>`,
      footer: `<button class="btn" data-act="close">${t("Close")}</button>` }));
  },
  "ext-fb-remind": (el) => {
    if (!isHR()) return;
    const r = S.feedback360.find((x) => x.id === el.dataset.rid); if (!r) return;
    const pend = r.reviewers.filter((x) => x.status === "Pending");
    if (!pend.length) return toast(t("Everyone has already answered"));
    pend.forEach((x) => notify(x.u, `${t("Reminder: 360 feedback on")} ${userName(r.emp)} ${t("is due")} ${fmtDate(r.deadline)}.`, null, `#/feedback360?give=${r.id}`));
    save(); toast(`${t("Reminder sent to")} ${pend.length} ${t("reviewers")}`);
  },
  "ext-fb-close": (el) => {
    if (!isHR()) return;
    const r = S.feedback360.find((x) => x.id === el.dataset.rid); if (!r) return;
    confirmModal({ title: t("Close this 360 round?"), text: t("Reviewers who haven't answered can no longer respond."), okLabel: t("Close round"),
      onOk: () => { r.status = "Completed"; r.reviewers.forEach((x) => { if (x.status === "Pending") x.status = "Not submitted"; }); save(); render(); toast(t("Round closed")); } });
  },
});
registerTaskProvider((u) => {
  extEnsure();
  return (S.feedback360 || []).filter((r) => r.status === "In Progress" && r.reviewers.some((x) => x.u === u && x.status === "Pending"))
    .map((r) => ({ label: `${t("Give 360 feedback for")} ${userName(r.emp)}`, link: `#/feedback360?give=${r.id}` }));
});

/* ===================================================================== */
/* 4. Integrations                                                        */
/* ===================================================================== */
// Field: [key, label, type, placeholder?, options?]; types: text, url, email, number, ip, select, check, secret, oauth.
const EXT_INT = [
  { k: "netsuite", name: "NetSuite", cat: "Accounting", logo: "NS", color: "#1f4e79", desc: "Post payroll journal entries to Oracle NetSuite, mapped by subsidiary and cost center.",
    fields: [["account", "Account ID", "text", "1234567"], ["sub", "Subsidiary", "text", "Iraq Hospitals"], ["ckey", "Consumer key", "secret"], ["csecret", "Consumer secret", "secret"], ["tid", "Token ID", "secret"], ["tsecret", "Token secret", "secret"]] },
  { k: "odoo", name: "Odoo", cat: "Accounting", logo: "Od", color: "#714b67", desc: "Send salary journal entries and employee cost centers to Odoo Accounting.",
    fields: [["url", "Odoo URL", "url", "https://yourcompany.odoo.com"], ["db", "Database", "text"], ["user", "Username (email)", "email"], ["key", "API key", "secret"]] },
  { k: "quickbooks", name: "QuickBooks", cat: "Accounting", logo: "QB", color: "#2ca01c", desc: "Export payroll journals to QuickBooks Online.",
    fields: [["auth", "Intuit", "oauth"], ["realm", "Company ID (Realm ID)", "text"]] },
  { k: "sapb1", name: "SAP Business One", cat: "Accounting", logo: "B1", color: "#0a6ed1", desc: "Journal entries through the SAP B1 Service Layer.",
    fields: [["url", "Service Layer URL", "url", "https://sap-b1.example:50000/b1s/v1"], ["db", "Company database", "text"], ["user", "User name", "text"], ["pass", "Password", "secret"]] },
  { k: "s4hana", name: "SAP S/4HANA", cat: "Accounting", logo: "S4", color: "#0854a0", desc: "Post payroll results and cost center allocations to SAP S/4HANA.",
    fields: [["url", "API base URL", "url", "https://my-s4.example/sap/opu/odata"], ["cc", "Company code", "text"], ["client", "Client ID", "text"], ["secret", "Client secret", "secret"]] },
  { k: "xero", name: "Xero", cat: "Accounting", logo: "X", color: "#13b5ea", desc: "Export payroll journals to Xero.",
    fields: [["auth", "Xero", "oauth"], ["org", "Organisation", "text"]] },
  { k: "dynamics", name: "Microsoft Dynamics", cat: "Accounting", logo: "D", color: "#002050", desc: "Journal entries to Dynamics 365 Finance / Business Central.",
    fields: [["url", "Environment URL", "url", "https://yourorg.operations.dynamics.com"], ["tenant", "Tenant ID", "text"], ["client", "Application (client) ID", "text"], ["secret", "Client secret", "secret"]] },
  { k: "zk", name: "ZK attendance machines", cat: "Attendance", logo: "ZK", color: "#444", desc: "Fingerprint / face / card machines push punches into ZenHR (All Punches).",
    fields: [["ip", "Device IP address", "ip", "192.168.1.201"], ["port", "Port", "number", "4370"], ["serial", "Serial number", "text"], ["loc", "Location", "select", "", "geo"], ["freq", "Sync frequency", "select", "", ["Every 5 minutes", "Every 15 minutes", "Hourly"]], ["commkey", "Comm key (device password)", "secret"]] },
  { k: "classera", name: "Classera", cat: "Learning", logo: "Cl", color: "#e94e1b", desc: "Sync employees to Classera courses and bring training records back.",
    fields: [["url", "Classera URL", "url", "https://yourorg.classera.com"], ["key", "API key", "secret"]] },
  { k: "slack", name: "Slack", cat: "Collaboration", logo: "S", color: "#4a154b", desc: "Approval notifications and HR announcements in Slack.",
    fields: [["auth", "Slack", "oauth"], ["channel", "Default channel for HR announcements", "text", "#hr-announcements"]] },
  { k: "sso", name: "Single sign-on (SSO)", cat: "Identity", logo: "SSO", color: "#2a303b", desc: "Sign in with Microsoft Entra ID or Google Workspace.",
    fields: [["provider", "Provider", "select", "", ["Microsoft Entra ID", "Google Workspace"]], ["domain", "Email domain", "text", "hospital-group.example"], ["tenant", "Tenant ID / Customer ID", "text"], ["client", "Client ID", "text"], ["secret", "Client secret", "secret"], ["enforce", "Require SSO for all employees", "check"]] },
  { k: "apikeys", name: "API keys", cat: "Developer", logo: "API", color: "#008483", desc: "Keys for your own systems to read or write ZenHR data through the REST API.", tab: "keys" },
  { k: "webhooks", name: "Webhooks", cat: "Developer", logo: "WH", color: "#006362", desc: "ZenHR calls your URL when something happens (new employee, approved leave...).", tab: "hooks" },
  { k: "mcp", name: "MCP connector", cat: "Developer", logo: "MCP", color: "#6a4bbf", desc: "Lets AI assistants query ZenHR with a user's permissions (Model Context Protocol).", page: "zenai" },
  { k: "gosi", name: "GOSI", cat: "KSA government", logo: "GO", color: "#006c35", branch: "SA", desc: "Sync salaries, register and terminate employees on GOSI (via Masdr).",
    fields: [["est", "GOSI establishment number", "text", "7-001234567"], ["auth", "Masdr", "oauth"]] },
  { k: "mudad", name: "Mudad (WPS)", cat: "KSA government", logo: "Mu", color: "#00843d", branch: "SA", desc: "Send the WPS payroll file to banks and follow payment status.",
    fields: [["cr", "Commercial registration (CR) number", "text"], ["est", "Mudad establishment ID", "text"], ["bank", "Paying bank", "select", "", ["Al Rajhi Bank", "Saudi National Bank", "Riyad Bank"]], ["auth", "Mudad", "oauth"]] },
  { k: "muqeem", name: "Muqeem", cat: "KSA government", logo: "Mq", color: "#0b6e4f", branch: "SA", desc: "Iqamas, exit / re-entry and final exit visas, passports.",
    fields: [["acct", "Muqeem account number", "text"], ["user", "Muqeem user ID", "text"], ["pass", "Password", "secret"]] },
  { k: "almatar", name: "almatar", cat: "Travel", logo: "al", color: "#ff5a5f", desc: "Book business travel and air tickets against ZenHR travel policies.",
    fields: [["email", "Corporate account email", "email", "travel@hospital-group.example"], ["policy", "Travel policy", "select", "", ["Economy only", "Business class for directors"]]] },
];
const EXT_CATS = ["Accounting", "Attendance", "Learning", "Collaboration", "Identity", "Developer", "KSA government", "Travel"];
const EXT_SCOPES = ["employees:read", "employees:write", "attendance:read", "attendance:write", "leaves:read", "leaves:write", "payroll:read", "webhooks:manage"];
const EXT_EVENTS = ["employee.created", "employee.updated", "employee.terminated", "leave.requested", "leave.approved", "leave.rejected", "attendance.punch", "payroll.batch_approved"];
const extKeyStatus = (k) => (k.revoked ? "Revoked" : k.expires && k.expires < todayIso() ? "Expired" : "Active");
const EXT_OFFLINE = () => `<div class="banner warn ext-offline">${ic("globe")}<span><b>${t("Offline demo — nothing is sent anywhere.")}</b> ${t("Connecting here only sets a 'connected' flag on this computer. Secret fields are masked and never saved. Don't paste real credentials.")}</span></div>`;

registerPage("integrations", {
  label: "Integrations", icon: "integrations", order: 11, visible: () => isHR(),
  render: (q) => {
    extEnsure();
    if (!isHR()) return extNoAccess("Integrations are managed by HR and system admins.");
    const tab = ["keys", "hooks"].includes(q.tab) ? q.tab : "cat";
    const pills = `<div class="pills">${[["cat", "Catalogue"], ["keys", "API keys"], ["hooks", "Webhooks"]].map(([k, l]) => `<a class="pill ${tab === k ? "on" : ""}" href="#/integrations${k === "cat" ? "" : `?tab=${k}`}">${t(l)}</a>`).join("")}</div>`;
    return `${pills}${EXT_OFFLINE()}${tab === "keys" ? extKeysView() : tab === "hooks" ? extHooksView() : extCatalogue()}`;
  },
});

function extIntCard(x) {
  const st = S.integrations[x.k], on = !!st?.connected;
  let status, act;
  if (x.tab === "keys") { const n = S.apiKeys.filter((k) => extKeyStatus(k) === "Active").length; status = n ? `<span class="chip s-approved">${n} ${t("active")}</span>` : extChip("s-waiting", "None"); act = `<button class="btn" data-act="goto" data-page="integrations" data-q="tab=keys">${t("Manage")}</button>`; }
  else if (x.tab === "hooks") { const n = S.webhooks.filter((w) => w.active).length; status = n ? `<span class="chip s-approved">${n} ${t("active")}</span>` : extChip("s-waiting", "None"); act = `<button class="btn" data-act="goto" data-page="integrations" data-q="tab=hooks">${t("Manage")}</button>`; }
  else if (x.page) { status = extChip("s-info", "Info"); act = `<button class="btn" data-act="goto" data-page="${x.page}">${t("Learn more")}</button>`; }
  else {
    status = on ? extChip("s-approved", "Connected") : extChip("s-waiting", "Not connected");
    if (x.branch && curBranch().code !== x.branch) act = `<span class="note ext-mt0">${t("Active only for the KSA Branch.")}</span><button class="btn text" data-act="ext-int-branch" data-code="${x.branch}">${t("Switch to KSA Branch")}</button>`;
    else act = `<button class="btn ${on ? "" : "primary"}" data-act="ext-int-open" data-k="${x.k}">${t(on ? "Manage" : "Connect")}</button>`;
  }
  return `<div class="tile ext-int"><div class="ext-int-top"><span class="ext-logo" style="background:${x.color}">${esc(x.logo)}</span><div class="grow"><b>${esc(t(x.name))}</b><small>${esc(t(x.cat))}</small></div>${status}</div>
    <p>${esc(t(x.desc))}</p>${on && st.at ? `<div class="note ext-mt0">${t("Connected on")} ${fmtDate(st.at)} ${t("by")} ${esc(userName(st.by))}</div>` : ""}<div class="ext-int-act">${act}</div></div>`;
}
function extCatalogue() {
  const on = EXT_INT.filter((x) => S.integrations[x.k]?.connected).length;
  return `<div class="kpis"><div class="kpi"><small>${t("Connected")}</small><b>${on}</b></div><div class="kpi"><small>${t("Available integrations")}</small><b>${EXT_INT.filter((x) => x.fields).length}</b></div><div class="kpi"><small>${t("Active API keys")}</small><b>${S.apiKeys.filter((k) => extKeyStatus(k) === "Active").length}</b></div></div>
    ${EXT_CATS.map((c) => `<section class="glass ext-cat"><div class="panel-head"><h3>${esc(t(c))}</h3>${c === "KSA government" ? `<span class="note ext-mt0">${t("Saudi governmental platforms — only in the KSA Branch")}</span>` : ""}</div>
      <div class="ext-int-grid">${EXT_INT.filter((x) => x.cat === c).map(extIntCard).join("")}</div></section>`).join("")}`;
}
function extIntDrawer(k) {
  const x = EXT_INT.find((y) => y.k === k); if (!x?.fields) return;
  const st = S.integrations[k] || {}, on = !!st.connected, set = st.settings || {};
  const fld = ([key, label, type, ph = "", options]) => {
    if (type === "secret") return field(label, `<input type="password" name="${key}" autocomplete="new-password" spellcheck="false" placeholder="${esc(t(/api key/i.test(label) ? "Paste API key (demo — not stored securely)" : "Paste value (demo — not stored securely)"))}">`, !on, t(on ? "Leave empty to keep the current connection. Masked and never saved." : "Masked and never saved: only the 'connected' flag is kept."));
    if (type === "oauth") return `<div class="field"><label>${t("Authorisation")}${on ? "" : "<i>*</i>"}</label><label class="ext-check"><input type="checkbox" name="${key}" ${on ? "checked" : ""}> ${t("I signed in and allowed access in the")} ${esc(label)} ${t("window (simulated — no window opens offline)")}</label></div>`;
    if (type === "check") return `<label class="ext-check"><input type="checkbox" name="${key}" ${set[key] ? "checked" : ""}> ${esc(t(label))}</label>`;
    if (type === "select") { const list = options === "geo" ? (S.geolocations || []).map((g) => g.name) : options; return field(label, `<select name="${key}">${opts(list, set[key] || "")}</select>`, true); }
    const it = type === "number" ? "number" : type === "email" ? "email" : type === "url" ? "url" : "text";
    return field(label, `<input type="${it}" name="${key}" value="${esc(set[key] ?? (type === "number" ? ph : ""))}" placeholder="${esc(ph)}" spellcheck="false">`, true);
  };
  openLayer(drawer({ title: `${esc(t(on ? "Manage" : "Connect"))} ${esc(t(x.name))}`, chipHtml: on ? extChip("s-approved", "Connected") : extChip("s-waiting", "Not connected"),
    body: `${EXT_OFFLINE()}<p class="muted">${esc(t(x.desc))}</p><form class="form" id="extIntForm" onsubmit="return false" data-k="${k}" autocomplete="off">${x.fields.map(fld).join("")}</form>
      <div class="note">${t("These are the fields ZenHR asks for when you connect; the exact list can differ per account.")}</div>`,
    footer: on ? `<button class="btn text danger" data-act="ext-int-disc" data-k="${k}">${t("Disconnect")}</button><span class="grow"></span><button class="btn" data-act="ext-int-test" data-k="${k}">${t("Test connection")}</button><button class="btn primary" data-act="ext-int-save">${t("Save")}</button>`
      : `<button class="btn" data-act="close">${t("Cancel")}</button><span class="grow"></span><button class="btn primary" data-act="ext-int-save">${t("Connect (simulated)")}</button>` }));
}
function extKeysView() {
  const rows = S.apiKeys.map((k) => { const s = extKeyStatus(k);
    return [`<b>${esc(k.name)}</b>`, `<code class="ext-code">${esc(k.prefix)}…${esc(k.last4)}</code>`, k.scopes.map((x) => `<span class="ext-scope">${esc(x)}</span>`).join(" "), esc(userName(k.by)), fmtDate(k.at),
      k.expires ? fmtDate(k.expires) : `<span class="ext-neg">${t("Never")}</span>`, s === "Active" ? extChip("s-approved", "Active") : extChip(s === "Revoked" ? "s-rejected" : "s-waiting", s),
      s === "Active" ? `<a class="ext-danger-link" data-act="ext-key-revoke" data-id-key="${k.id}">${t("Revoke")}</a>` : "—"]; });
  return classicCard({ title: "API keys", actions: `<button class="btn primary" data-act="ext-key-new">${ic("plus")} ${t("Create API key")}</button>`,
    intro: `<div class="banner info">${ic("lock")}<span><b>${t("Security note:")}</b> ${t("give each system its own key with only the scopes it needs and an expiry date (90 days or less). Revoke keys you no longer use. A key is shown once — store it in a password manager or secrets vault, never in email or chat.")}</span></div>`,
    body: dataTable(["Name", "Key", "Scopes", "Created by", "Created", "Expires", "Status", "Actions"], rows, "No API keys yet") });
}
function extHooksView() {
  const rows = S.webhooks.map((w) => [`<span class="ext-mono">${esc(w.url)}</span>`, w.events.map((x) => `<span class="ext-scope">${esc(x)}</span>`).join(" "), w.active ? extChip("s-approved", "Active") : extChip("s-waiting", "Disabled"), fmtDate(w.at),
    w.deliveries.length ? `${fmtDateTime(w.deliveries[0].at)}<br><small class="muted">${esc(t(w.deliveries[0].result))}</small>` : "—",
    `<a data-act="ext-hook-test" data-hid="${w.id}">${t("Send test")}</a> · <a data-act="ext-hook-toggle" data-hid="${w.id}">${t(w.active ? "Disable" : "Enable")}</a> · <a class="ext-danger-link" data-act="ext-hook-del" data-hid="${w.id}">${t("Delete")}</a>`]);
  return classicCard({ title: "Webhooks", actions: `<button class="btn primary" data-act="ext-hook-new">${ic("plus")} ${t("Add webhook")}</button>`,
    intro: `<p class="muted ext-intro">${t("ZenHR sends an HTTPS POST to your URL when one of the selected events happens. Verify the signature header on your side and use HTTPS only.")}</p>`,
    body: dataTable(["URL", "Events", "Status", "Created", "Last delivery", "Actions"], rows, "No webhooks yet") });
}

registerActions({
  "ext-int-open": (el) => { if (!isHR()) return; extIntDrawer(el.dataset.k); },
  "ext-int-branch": (el) => { S.branch = el.dataset.code; save(); render(); toast(`${t("Branch")}: ${curBranch().name}`); },
  "ext-int-save": () => {
    if (!isHR()) return;
    const f = $("#extIntForm"), k = f.dataset.k, x = EXT_INT.find((y) => y.k === k), on = !!S.integrations[k]?.connected, h = formErrors(f), settings = {};
    for (const [key, label, type] of x.fields) {
      const val = h.v(key);
      if (type === "secret") { if (!on && !val) h.bad(key, `${t(label)} ${t("is required")}`); continue; } // never stored
      if (type === "oauth") { if (!f.elements[key].checked) h.bad(key, t("Complete the sign-in step first (simulated)")); continue; }
      if (type === "check") { settings[key] = f.elements[key].checked; continue; }
      h.need(key, label);
      if (!val) continue;
      if (type === "url" && !/^https:\/\/[^\s/]+\.[^\s]+$/i.test(val)) h.bad(key, t("Enter a full https:// address"));
      if (type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) h.bad(key, t("Enter a valid email address"));
      if (type === "ip" && (!extIpOk(val) || val.includes("/"))) h.bad(key, t("Enter a valid IPv4 address"));
      if (type === "number" && !(Number.isInteger(+val) && +val >= 1 && +val <= 65535)) h.bad(key, t("Enter a port from 1 to 65535"));
      settings[key] = val;
    }
    if (h.errors.length) return;
    $$("input[type=password]", f).forEach((i) => (i.value = "")); // wipe secrets from the page right away
    S.integrations[k] = { connected: true, at: on ? S.integrations[k].at : now(), by: on ? S.integrations[k].by : me(), settings };
    save(); closeLayer(); render(); toast(on ? t("Settings saved (simulated — nothing was sent)") : `${t(x.name)}: ${t("connected (simulated — nothing was sent)")}`);
  },
  "ext-int-test": () => toast(t("Simulated test: offline demo, no request was sent.")),
  "ext-int-disc": (el) => {
    if (!isHR()) return;
    const x = EXT_INT.find((y) => y.k === el.dataset.k);
    confirmModal({ title: `${t("Disconnect")} ${esc(t(x.name))}?`, text: t("ZenHR stops exchanging data with this system."), okLabel: t("Disconnect"), okClass: "danger",
      onOk: () => { delete S.integrations[x.k]; save(); closeLayer(); render(); toast(t("Disconnected")); } });
  },
  "ext-key-new": () => {
    if (!isHR()) return;
    confirmModal({ title: t("Create API key"), okLabel: t("Create key"), wide: true,
      body: `<form class="form" id="extKeyForm" onsubmit="return false">${field("Key name", `<input name="name" placeholder="${esc(t("e.g. Hospital BI dashboard"))}">`, true)}
        <div class="field"><label>${t("Scopes")}<i>*</i></label><div class="ext-checklist ext-cols">${EXT_SCOPES.map((s) => `<label class="ext-check"><input type="checkbox" name="scopes" value="${s}"> <code>${s}</code></label>`).join("")}</div><div class="note">${t("Pick only what this system needs. Write scopes can change employee data.")}</div></div>
        ${field("Expires after", `<select name="exp">${opts([["30", "30 days"], ["90", "90 days (recommended)"], ["180", "180 days"], ["365", "1 year"], ["never", "No expiry (not recommended)"]], "90", false)}</select>`, true)}</form>`,
      onOk: (m) => {
        const f = $("#extKeyForm", m), h = formErrors(f);
        h.need("name", "Key name");
        const scopes = $$("input[name=scopes]:checked", f).map((x) => x.value);
        if (!scopes.length) h.bad("scopes", t("Choose at least one scope"));
        if (h.v("name") && S.apiKeys.some((k) => !k.revoked && k.name.toLowerCase() === h.v("name").toLowerCase())) h.bad("name", t("An active key with this name already exists"));
        if (h.errors.length) return false;
        const key = `zhr_demo_${extRand(16)}`;
        S.apiKeys.unshift({ id: uid("key"), name: h.v("name"), prefix: key.slice(0, 13), last4: key.slice(-4), scopes, expires: h.v("exp") === "never" ? null : relIso(+h.v("exp")), at: now(), by: me(), revoked: null });
        save(); render();
        // Shown once; only the prefix and last 4 characters are kept.
        setTimeout(() => confirmModal({ title: t("Copy your API key now"), okLabel: t("I stored it safely"),
          text: t("This is the only time the full key is shown. After you close this window only the first and last characters are kept."),
          body: `<div class="ext-keybox"><code id="extKeyFull">${esc(key)}</code><button class="btn" data-act="ext-copy">${t("Copy")}</button></div><div class="note">${t("Demo key: it doesn't work anywhere and nothing is sent.")}</div>`,
          onOk: () => {} }), 0);
      } });
  },
  "ext-copy": () => {
    const el = $("#extKeyFull"); if (!el) return;
    const done = () => toast(t("Copied to clipboard"));
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(el.textContent).then(done, () => { getSelection().selectAllChildren(el); toast(t("Press Ctrl+C to copy")); });
    else { getSelection().selectAllChildren(el); toast(t("Press Ctrl+C to copy")); }
  },
  "ext-key-revoke": (el) => {
    if (!isHR()) return;
    const k = S.apiKeys.find((x) => x.id === el.dataset.idKey); if (!k) return;
    confirmModal({ title: t("Revoke this API key?"), text: `<b>${esc(k.name)}</b> — ${t("systems using it stop working at once. This can't be undone.")}`, okLabel: t("Revoke"), okClass: "danger",
      onOk: () => { k.revoked = now(); save(); render(); toast(t("API key revoked")); } });
  },
  "ext-hook-new": () => {
    if (!isHR()) return;
    confirmModal({ title: t("Add webhook"), okLabel: t("Save"), wide: true,
      body: `<form class="form" id="extHookForm" onsubmit="return false">${field("Endpoint URL", `<input name="url" placeholder="https://hooks.your-system.example/zenhr">`, true, t("HTTPS only."))}
        <div class="field"><label>${t("Events")}<i>*</i></label><div class="ext-checklist ext-cols">${EXT_EVENTS.map((s) => `<label class="ext-check"><input type="checkbox" name="events" value="${s}"> <code>${s}</code></label>`).join("")}</div></div></form>`,
      onOk: (m) => {
        const f = $("#extHookForm", m), h = formErrors(f);
        h.need("url", "Endpoint URL");
        if (h.v("url") && !/^https:\/\/[^\s/]+\.[^\s]+$/i.test(h.v("url"))) h.bad("url", t("Enter a full https:// address"));
        const events = $$("input[name=events]:checked", f).map((x) => x.value);
        if (!events.length) h.bad("events", t("Choose at least one event"));
        if (h.errors.length) return false;
        S.webhooks.unshift({ id: uid("wh"), url: h.v("url"), events, active: true, at: now(), by: me(), deliveries: [] });
        save(); render(); toast(t("Webhook saved (simulated — nothing will be sent)"));
      } });
  },
  "ext-hook-test": (el) => {
    if (!isHR()) return;
    const w = S.webhooks.find((x) => x.id === el.dataset.hid); if (!w) return;
    w.deliveries.unshift({ at: now(), event: w.events[0], result: "Not sent — offline demo" });
    save(); render(); toast(t("Test logged. Nothing was sent: this is an offline demo."));
  },
  "ext-hook-toggle": (el) => {
    if (!isHR()) return;
    const w = S.webhooks.find((x) => x.id === el.dataset.hid); if (!w) return;
    w.active = !w.active; save(); render(); toast(t(w.active ? "Webhook enabled" : "Webhook disabled"));
  },
  "ext-hook-del": (el) => {
    if (!isHR()) return;
    const w = S.webhooks.find((x) => x.id === el.dataset.hid); if (!w) return;
    confirmModal({ title: t("Delete this webhook?"), text: `<span class="ext-mono">${esc(w.url)}</span>`, okLabel: t("Delete"), okClass: "danger",
      onOk: () => { S.webhooks = S.webhooks.filter((x) => x !== w); save(); render(); toast(t("Webhook deleted")); } });
  },
});

/* ===================================================================== */
/* 5. ZenAI Tools & Skills (rule-based simulation over the demo data)     */
/* ===================================================================== */
const extAi = { log: [] };
const extCanMoney = () => isHR() || isFinance();
const extNoPerm = (what) => `<p>${t("Only HR and Finance can see")} ${esc(t(what))}. ${t("ZenAI should follow the same permissions as the rest of ZenHR — confirm this with ZenHR.")}</p>`;
const extByCur = (pairs) => { const by = {}; pairs.forEach(([c, v]) => (by[c] = (by[c] || 0) + v)); return Object.entries(by).map(([c, v]) => money(v, c)).join(" · ") || "—"; };
const extMini = (headers, rows) => `<table class="schedule ext-ai-table"><tr>${headers.map((h) => `<th>${esc(t(h))}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

const EXT_AI = [
  { id: "pending", q: "Pending approvals for me", kw: ["pending", "approv", "waiting", "inbox", "موافق", "معلق"], fn: () => {
    const list = S.requests.filter((r) => currentStep(r)?.userId === me());
    if (!list.length) return `<p>${t("Nothing is waiting for your approval.")}</p>`;
    return `<p>${t("Waiting for your approval")}: <b>${list.length}</b></p>${extMini(["Serial Number", "Type", "Employee", "Received"], list.slice(0, 8).map((r) => [esc(r.serial), esc(typeSingular(r.type)), esc(userName(r.empId)), fmtDate(currentStep(r).receivedAt)]))}
      <p><a data-act="goto" data-page="approvals">${t("Open Approvals & Requests")}</a></p>`; } },
  { id: "leave", q: "Who is on leave today?", kw: ["leave today", "on leave", "off today", "away", "vacation", "who is off", "who's off", "إجازة اليوم", "في إجازة"], fn: () => {
    const d = todayIso(), list = S.requests.filter((r) => r.type === "timeoff" && r.status === "Approved" && r.fields.from <= d && r.fields.to >= d);
    if (!list.length) return `<p>${t("No one is on approved leave today.")}</p>`;
    return `<p>${t("On approved leave today")}: <b>${list.length}</b></p>${extMini(["Employee", "Branch", "Leave type", "Until"], list.map((r) => [esc(userName(r.empId)), esc(branchName(r.empId)), esc(t(r.fields.leaveType)), fmtDate(r.fields.to)]))}`; } },
  { id: "balance", q: "What is my leave balance?", kw: ["balance", "my leave", "days left", "how many days", "رصيد", "رصيدي"], fn: () =>
    `<p>${t("Your balances today:")}</p>${extMini(["Leave type", "Available Balance", "Up to End of Year"], extLtFor(me()).map((k) => [esc(t(k)), `<b>${num3(balanceOf(me(), k).available)}</b>`, num3(balanceOf(me(), k).eoy)]))}` },
  { id: "loans", q: "Loans outstanding", kw: ["loan", "outstanding", "owe", "قرض", "قروض"], fn: () => {
    const all = S.requests.filter((r) => r.type === "loan" && r.status === "Approved" && r.fields.schedule && (extCanMoney() || r.empId === me()));
    const rows = all.map((r) => { const un = r.fields.schedule.filter((p) => p.status !== "Paid"); return { r, out: un.reduce((a, p) => a + p.amount, 0), left: un.length, c: currencyOf(r.empId) }; }).filter((x) => x.out > 0);
    if (!rows.length) return `<p>${t(extCanMoney() ? "There are no approved loans with unpaid installments." : "You have no loans with unpaid installments.")}</p>`;
    return `<p>${t(extCanMoney() ? "Outstanding loans (all branches):" : "Your outstanding loans:")} <b>${extByCur(rows.map((x) => [x.c, x.out]))}</b></p>
      ${extMini(["Employee", "Loan type", "Outstanding", "Installments left"], rows.map((x) => [esc(userName(x.r.empId)), esc(t(x.r.fields.loanType)), money(x.out, x.c), x.left]))}
      ${extCanMoney() ? `<p class="note">${t("Pending loan requests aren't counted until they are approved.")}</p>` : ""}`; } },
  { id: "payroll", q: "Payroll cost this month by branch", kw: ["payroll", "salary", "salaries", "cost", "رواتب", "الرواتب", "تكلفة"], fn: () => {
    if (!extCanMoney()) return extNoPerm("payroll costs");
    const y = today().getFullYear(), m = today().getMonth();
    const rows = Object.values(BRANCHES).map((b) => {
      const ppl = activePeople().filter((u) => branchOf(u).code === b.code);
      const gross = ppl.reduce((a, u) => a + (USERS[u].basic || 0) + (USERS[u].housing || 0) + (USERS[u].transport || 0), 0);
      const er = ppl.reduce((a, u) => a + socialInsurance(u, (USERS[u].basic || 0) + (USERS[u].housing || 0)).employer, 0);
      const batch = (S.payroll?.batches || []).filter((x) => x.branch === b.code && x.year === y && x.month === m).pop();
      return [esc(extBrName(b.code)), ppl.length, money(gross, b.currency), money(er, b.currency), `<b>${money(gross + er, b.currency)}</b>`, batch ? chip(batch.status) : `<span class="muted">${t("Not calculated yet")}</span>`];
    });
    return `<p>${t("Estimated cost for")} ${t(MONTHS[m])} ${y} (${t("gross salary + employer social insurance, in each branch's currency")}):</p>${extMini(["Branch", "Employees", "Gross", "Employer SI", "Total cost", "Salary batch"], rows)}
      <p class="note">${t("Estimate from salary components; the Payroll module holds the actual salary batches.")}</p>`; } },
  { id: "late", q: "Who was late or absent yesterday?", kw: ["late", "absent", "absence", "attendance", "lateness", "تأخر", "غياب", "حضور"], fn: () => {
    if (typeof window.attendanceStatus !== "function") return `<p>${t("Attendance data isn't available in this demo.")}</p>`;
    const d = relIso(-1), scope = isHR() ? activePeople() : [me(), ...reportsOf(me())];
    const list = scope.map((u) => window.attendanceStatus(u, d)).filter((x) => x && ["Late", "Absent", "Missing Punch"].includes(x.status));
    const off = scope.map((u) => window.attendanceStatus(u, d)).filter(Boolean).every((x) => ["Day Off", "Holiday"].includes(x.status));
    if (off) return `<p>${t("Yesterday")} (${fmtDate(d)}) ${t("was not a working day.")}</p>`;
    if (!list.length) return `<p>${t("No lateness, absence or missing punches yesterday")} (${fmtDate(d)}).</p>`;
    return `<p>${fmtDate(d)} — ${t("Attendance exceptions")}: <b>${list.length}</b>${isHR() ? "" : ` (${t("you and your team only")})`}</p>${extMini(["Employee", "Status", "Clock-In", "Late (min)"], list.map((x) => [esc(userName(x.u)), chip(x.status), x.rec.in || "—", x.late || "—"]))}`; } },
  { id: "branch", q: "How many employees per branch?", kw: ["employee", "branch", "headcount", "how many", "staff", "people", "موظف", "فرع", "عدد"], fn: () => {
    const rows = Object.values(BRANCHES).map((b) => { const ppl = Object.keys(USERS).filter((u) => branchOf(u).code === b.code), st = (s) => ppl.filter((u) => (S.employment?.[u]?.status || "Active") === s).length;
      return [esc(extBrName(b.code)), `<b>${st("Active")}</b>`, st("Suspended"), st("Terminated")]; });
    return `<p>${t("Active employees:")} <b>${activePeople().length}</b></p>${extMini(["Branch", "Active", "Suspended", "Terminated"], rows)}`; } },
];
function extAiAnswer(text) {
  const s = String(text).toLowerCase().trim();
  let best = null, score = 0;
  for (const x of EXT_AI) { const n = x.kw.filter((k) => s.includes(k)).length + (s === t(x.q).toLowerCase() || s === x.q.toLowerCase() ? 10 : 0); if (n > score) { best = x; score = n; } }
  if (!best) return `<p>${t("Offline, I can only answer the questions listed above. Try one of the suggestions.")}</p>`;
  try { return best.fn(); } catch (e) { console.warn(e); return `<p>${t("Sorry, that answer isn't available in this demo.")}</p>`; }
}

registerPage("zenai", {
  label: "ZenAI Tools & Skills", icon: "ai", order: 12, dot: true,
  render: () => {
    extEnsure();
    const log = extAi.log.length ? extAi.log.map((x) => `<div class="ext-ai-q">${avatar(me(), "sm")}<span>${esc(x.q)}</span></div><div class="ext-ai-a"><span class="ext-ai-ic">${ic("ai", 16)}</span><div>${x.a}</div></div>`).join("")
      : `<div class="empty-state">${ic("ai", 30)}<b>${t("Ask ZenAI about your HR data")}</b>${t("Pick a suggestion or type a question.")}</div>`;
    const ask = `<section class="glass"><div class="panel-head"><h3>${ic("ai", 16)} ${t("Ask ZenAI")}</h3>${extAi.log.length ? `<a data-act="ext-ai-clear">${t("Clear")}</a>` : ""}</div>
      <div class="banner warn">${ic("warn")}<span><b>${t("Simulated")}</b> — ${t("the real ZenAI uses an AI model online; ask ZenHR where that data is processed. Here, fixed rules answer from this demo's data on this computer.")}</span></div>
      <div class="ext-chips">${EXT_AI.map((x) => `<button class="ext-chipbtn" data-act="ext-ai-ask" data-qid="${x.id}">${esc(t(x.q))}</button>`).join("")}</div>
      <div class="tile ext-ai-log" id="extAiLog">${log}</div>
      <form class="ext-ai-input" id="extAiForm" autocomplete="off"><input name="q" maxlength="200" placeholder="${esc(t("Ask about employees, leave, approvals, loans or payroll…"))}"><button type="submit" class="btn primary">${ic("send")} ${t("Ask")}</button></form>
      <div class="note">${t("Answers respect your role: employees see their own data; payroll and loan totals need HR or Finance.")}</div></section>`;
    const tools = `<section class="glass"><div class="panel-head"><h3>${t("ZenAI tools in ZenHR")}</h3></div><div class="tile"><ul class="ext-list">
        <li><b>${t("Payroll AI analysis")}</b> — ${t("Manage Salaries → View AI Analysis.")}</li>
        <li><b>${t("Payroll Run Error Detector")}</b> — ${t("pre-payroll checks for missing information, warnings and critical errors.")}</li>
        <li><b>${t("Attendance recommendations")}</b> — ${t("suggestions based on lateness and absence patterns.")}</li>
        <li><b>${t("Ask ZenAI")}</b> — ${t("questions in plain language about your HR data (simulated on the left).")}</li></ul></div></section>
      <section class="glass"><div class="panel-head"><h3>${t("MCP connector")}</h3><span class="ext-beta">${t("Feature flag")}</span></div><div class="tile">
        <p>${t("ZenHR offers an MCP (Model Context Protocol) connector so AI assistants such as Claude or ChatGPT can query ZenHR data on a user's behalf. The live demo showed the feature flag mcp_connector_and_skills_page.")}</p>
        <div class="section-title">${t("Ask ZenHR before switching it on")}</div><ul class="ext-list">
        <li>${t("Which data and actions are exposed — read only, or can it also change records?")}</li>
        <li>${t("Does it apply each user's role and branch scope, like the web app?")}</li>
        <li>${t("Is every AI query logged in an audit trail we can export?")}</li>
        <li>${t("Where is the data processed and stored, and is it used to train models?")}</li>
        <li>${t("Can we turn it off per branch or per role?")}</li></ul>
        ${isHR() ? `<button class="btn" data-act="goto" data-page="integrations" data-q="tab=keys">${t("Manage API keys")}</button>` : ""}</div></section>`;
    return `<div class="ext-ai-grid"><div>${ask}</div><div class="ext-stack">${tools}</div></div>`;
  },
  after: () => {
    const f = $("#extAiForm"); if (!f) return;
    f.addEventListener("submit", (e) => { e.preventDefault(); extAiAsk(f.elements.q.value); });
    const log = $("#extAiLog"); if (log) log.scrollTop = log.scrollHeight;
  },
});
function extAiAsk(text) {
  const q = String(text || "").trim();
  if (!q) return toast(t("Type a question first"), true);
  extAi.log.push({ q, a: extAiAnswer(q) });
  if (extAi.log.length > 20) extAi.log.shift();
  render();
  setTimeout(() => $("#extAiForm input")?.focus(), 0);
}
registerActions({
  "ext-ai-ask": (el) => { const x = EXT_AI.find((y) => y.id === el.dataset.qid); if (x) extAiAsk(t(x.q)); else extAiAsk($("#extAiForm input")?.value); },
  "ext-ai-clear": () => { extAi.log = []; render(); },
});

/* ===================================================================== */
/* 6. Notification templates (System Preferences section)                 */
/* ===================================================================== */
const EXT_NT = [
  { k: "submitted", name: "Request submitted", to: "Approver", ph: ["employee_name", "request_type", "serial", "approver_name", "link", "company"],
    en: { subject: "New {{request_type}} from {{employee_name}} ({{serial}})", body: "Hello {{approver_name}},\n\n{{employee_name}} submitted a {{request_type}} ({{serial}}). It is waiting for your approval.\n\nOpen it in ZenHR: {{link}}\n\n{{company}} HR" },
    ar: { subject: "طلب {{request_type}} جديد من {{employee_name}} ({{serial}})", body: "مرحباً {{approver_name}}،\n\nقدّم {{employee_name}} طلب {{request_type}} ({{serial}}) وهو بانتظار موافقتك.\n\nافتحه في ZenHR: {{link}}\n\nالموارد البشرية - {{company}}" } },
  { k: "approved", name: "Request approved", to: "Employee", ph: ["employee_name", "request_type", "serial", "approver_name", "link", "company"],
    en: { subject: "Your {{request_type}} ({{serial}}) was approved", body: "Hello {{employee_name}},\n\nGood news: your {{request_type}} ({{serial}}) was approved by {{approver_name}}.\n\nDetails: {{link}}\n\n{{company}} HR" },
    ar: { subject: "تمت الموافقة على طلب {{request_type}} ({{serial}})", body: "مرحباً {{employee_name}}،\n\nتمت الموافقة على طلب {{request_type}} ({{serial}}) من {{approver_name}}.\n\nالتفاصيل: {{link}}\n\nالموارد البشرية - {{company}}" } },
  { k: "rejected", name: "Request rejected", to: "Employee", ph: ["employee_name", "request_type", "serial", "approver_name", "reason", "link", "company"],
    en: { subject: "Your {{request_type}} ({{serial}}) was rejected", body: "Hello {{employee_name}},\n\nYour {{request_type}} ({{serial}}) was rejected by {{approver_name}}.\nReason: {{reason}}\n\nIf you have questions, reply to HR. Details: {{link}}\n\n{{company}} HR" },
    ar: { subject: "تم رفض طلب {{request_type}} ({{serial}})", body: "مرحباً {{employee_name}}،\n\nتم رفض طلب {{request_type}} ({{serial}}) من {{approver_name}}.\nالسبب: {{reason}}\n\nللاستفسار تواصل مع الموارد البشرية. التفاصيل: {{link}}\n\nالموارد البشرية - {{company}}" } },
  { k: "payslip", name: "Payslip ready", to: "Employee", ph: ["employee_name", "month", "year", "link", "company"],
    en: { subject: "Your payslip for {{month}} {{year}} is ready", body: "Hello {{employee_name}},\n\nYour payslip for {{month}} {{year}} is now available in ZenHR (My Salaries).\n\nView it: {{link}}\n\n{{company}} HR" },
    ar: { subject: "قسيمة راتب {{month}} {{year}} جاهزة", body: "مرحباً {{employee_name}}،\n\nأصبحت قسيمة راتب {{month}} {{year}} متاحة في ZenHR (رواتبي).\n\nعرضها: {{link}}\n\nالموارد البشرية - {{company}}" } },
  { k: "letter", name: "HR letter issued", to: "Employee", ph: ["employee_name", "letter_name", "link", "company"],
    en: { subject: "Your {{letter_name}} is ready", body: "Hello {{employee_name}},\n\nHR issued your {{letter_name}}. Please open it in ZenHR and confirm you received it.\n\n{{link}}\n\n{{company}} HR" },
    ar: { subject: "{{letter_name}} جاهز", body: "مرحباً {{employee_name}}،\n\nأصدرت الموارد البشرية {{letter_name}}. يرجى فتحه في ZenHR وتأكيد الاستلام.\n\n{{link}}\n\nالموارد البشرية - {{company}}" } },
  { k: "welcome", name: "Onboarding welcome", to: "New employee", ph: ["employee_name", "start_date", "manager_name", "link", "company"],
    en: { subject: "Welcome to {{company}}, {{employee_name}}!", body: "Hello {{employee_name}},\n\nWelcome to {{company}}! Your first day is {{start_date}} and your manager is {{manager_name}}.\n\nPlease complete your onboarding tasks before you start: {{link}}\n\nSee you soon,\n{{company}} HR" },
    ar: { subject: "مرحباً بك في {{company}} يا {{employee_name}}!", body: "مرحباً {{employee_name}}،\n\nأهلاً بك في {{company}}! يومك الأول هو {{start_date}} ومديرك المباشر {{manager_name}}.\n\nيرجى إكمال مهام التهيئة قبل البدء: {{link}}\n\nنراك قريباً،\nالموارد البشرية - {{company}}" } },
];
const extNtGet = (k, lang) => { const d = EXT_NT.find((x) => x.k === k); return { ...d[lang], ...(S.notifTemplates?.[k]?.[lang] || {}) }; };
function extNtVars(lang) {
  const ar = lang === "ar", nm = (u) => (ar ? USERS[u]?.ar : USERS[u]?.name) || u;
  return { employee_name: nm("abdel"), approver_name: nm("magdy"), manager_name: nm("magdy"), request_type: ar ? "إجازة" : "Time off request", serial: "LEAV - 1000000667701",
    reason: ar ? "الفترة مزدحمة، يرجى اختيار تاريخ آخر" : "Busy period, please pick other dates", month: ar ? "نوفمبر" : "November", year: String(today().getFullYear()),
    letter_name: ar ? "شهادة راتب" : "Salary Certificate", start_date: fmtDate(relIso(7)), link: "https://yourcompany.zenhr.com/…", company: ar ? "مجموعة المستشفيات" : "Hospital Group" };
}
function extNtFill(text, lang, allowed) {
  const v = extNtVars(lang);
  return esc(text).replace(/\{\{\s*(\w+)\s*\}\}/g, (m, k) => (allowed.includes(k) && v[k] != null ? `<b>${esc(v[k])}</b>` : `<span class="ext-bad">${m}</span>`)).replace(/\n/g, "<br>");
}
function extNtPreview(f) {
  const d = EXT_NT.find((x) => x.k === f.dataset.k), lang = f.dataset.lang, box = $("[data-ext-nt-prev]");
  if (!d || !box) return;
  box.innerHTML = `<div class="ext-mail" dir="${lang === "ar" ? "rtl" : "ltr"}"><div class="ext-mail-sub">${extNtFill(f.elements.subject.value, lang, d.ph)}</div><div>${extNtFill(f.elements.body.value, lang, d.ph)}</div></div>`;
}
const extNt = { last: "body" };
document.addEventListener("input", (e) => { const f = e.target.closest?.("#extNtForm"); if (f) extNtPreview(f); });
document.addEventListener("focusin", (e) => { if (e.target.closest?.("#extNtForm") && ["subject", "body"].includes(e.target.name)) extNt.last = e.target.name; });

registerSettingsSection("notiftemplates", {
  label: "Notification Templates",
  render: (q) => {
    extEnsure();
    if (!isHR()) return extNoAccess();
    const d = EXT_NT.find((x) => x.k === q.tpl) || EXT_NT[0], lang = q.tl === "ar" ? "ar" : "en", cur = extNtGet(d.k, lang), edited = !!S.notifTemplates[d.k]?.[lang];
    const link = (k, l) => `#/settings?sec=notiftemplates&tpl=${k}&tl=${l}`;
    const list = `<div class="ext-nt-list">${EXT_NT.map((x) => `<a class="${x.k === d.k ? "on" : ""}" href="${link(x.k, lang)}"><b>${esc(t(x.name))}</b><small>${t("Email to")}: ${esc(t(x.to))}${S.notifTemplates[x.k] ? ` · ${t("Edited")}` : ""}</small></a>`).join("")}</div>`;
    const editor = `<div class="pills"><a class="pill ${lang === "en" ? "on" : ""}" href="${link(d.k, "en")}">English</a><a class="pill ${lang === "ar" ? "on" : ""}" href="${link(d.k, "ar")}">العربية</a>
        ${edited ? extChip("s-info", "Edited") : extChip("s-waiting", "Default")}</div>
      <form class="form" id="extNtForm" onsubmit="return false" data-k="${d.k}" data-lang="${lang}">
        ${field("Subject", `<input name="subject" maxlength="150" dir="${lang === "ar" ? "rtl" : "ltr"}" value="${esc(cur.subject)}">`, true)}
        ${field("Body", `<textarea name="body" class="ext-nt-body" dir="${lang === "ar" ? "rtl" : "ltr"}">${esc(cur.body)}</textarea>`, true)}
        <div class="field"><label>${t("Placeholders")}</label><div class="ext-chips">${d.ph.map((p) => `<button type="button" class="ext-chipbtn" data-act="ext-nt-ph" data-ph="${p}">{{${p}}}</button>`).join("")}</div><div class="note">${t("Click to insert at the cursor. Unknown placeholders are shown in red in the preview.")}</div></div>
        <div class="ext-row"><button type="button" class="btn primary" data-act="ext-nt-save">${t("Save template")}</button>${edited ? `<button type="button" class="btn text danger" data-act="ext-nt-reset">${t("Reset to default")}</button>` : ""}</div></form>
      <div class="section-title">${t("Preview (sample data)")}</div><div data-ext-nt-prev><div class="ext-mail" dir="${lang === "ar" ? "rtl" : "ltr"}"><div class="ext-mail-sub">${extNtFill(cur.subject, lang, d.ph)}</div><div>${extNtFill(cur.body, lang, d.ph)}</div></div></div>`;
    return classicCard({ title: "Notification Templates",
      intro: `<div class="banner info">${ic("info")}<span>${t("Offline demo: no emails are sent. ZenHR's Notifications setup controls which notifications go out; whether each company can edit the email wording in English and Arabic wasn't checked in the live demo — ask ZenHR.")}</span></div>`,
      body: `<div class="ext-nt">${list}<div class="ext-nt-main">${editor}</div></div>` });
  },
});
registerActions({
  "ext-nt-ph": (el) => {
    const f = $("#extNtForm"); if (!f) return;
    const box = f.elements[extNt.last] || f.elements.body, ins = `{{${el.dataset.ph}}}`;
    const s = box.selectionStart ?? box.value.length, e = box.selectionEnd ?? box.value.length;
    box.value = box.value.slice(0, s) + ins + box.value.slice(e);
    box.focus(); box.setSelectionRange(s + ins.length, s + ins.length);
    extNtPreview(f);
  },
  "ext-nt-save": () => {
    if (!isHR()) return;
    const f = $("#extNtForm"), d = EXT_NT.find((x) => x.k === f.dataset.k), lang = f.dataset.lang, h = formErrors(f);
    h.need("subject", "Subject"); h.need("body", "Body");
    for (const n of ["subject", "body"]) {
      const unknown = [...h.v(n).matchAll(/\{\{\s*(\w+)\s*\}\}/g)].map((m) => m[1]).filter((k) => !d.ph.includes(k));
      if (unknown.length) h.bad(n, `${t("Unknown placeholder")}: ${unknown.map((k) => `{{${k}}}`).join(", ")}`);
      if ((h.v(n).match(/\{\{/g) || []).length !== (h.v(n).match(/\}\}/g) || []).length) h.bad(n, t("A placeholder is missing its opening or closing braces"));
    }
    if (h.errors.length) return;
    (S.notifTemplates[d.k] ||= {})[lang] = { subject: h.v("subject"), body: f.elements.body.value.trim() };
    save(); render(); toast(t("Template saved"));
  },
  "ext-nt-reset": () => {
    if (!isHR()) return;
    const f = $("#extNtForm"), k = f.dataset.k, lang = f.dataset.lang;
    confirmModal({ title: t("Reset to the default wording?"), text: t("Your edits for this language are removed."), okLabel: t("Reset"), okClass: "danger",
      onOk: () => { if (S.notifTemplates[k]) { delete S.notifTemplates[k][lang]; if (!Object.keys(S.notifTemplates[k]).length) delete S.notifTemplates[k]; } save(); render(); toast(t("Template reset")); } });
  },
});

/* ===================================================================== */
/* Arabic                                                                 */
/* ===================================================================== */
Object.assign(AR, {
  // shared
  "This page is for HR admins. Ask your HR team if something needs to change.": "هذه الصفحة لمسؤولي الموارد البشرية. تواصل مع فريق الموارد البشرية إذا احتجت إلى أي تعديل.",
  "Integrations are managed by HR and system admins.": "يدير التكاملاتِ فريقُ الموارد البشرية ومسؤولو النظام.",
  "by": "بواسطة", "Before": "قبل", "After": "بعد", "Change": "التغيير", "Change (days)": "التغيير (أيام)", "Undo": "تراجع", "Clear": "مسح", "Copy": "نسخ",
  // 1. balance corrections
  "Balance Corrections": "تصحيحات الأرصدة", "Leave Balance Corrections": "تصحيحات أرصدة الإجازات", "Correction": "تصحيح", "Adjustments": "التسويات",
  "Select an employee to see their balances.": "اختر موظفاً لعرض أرصدته.", "Select an employee first": "اختر موظفاً أولاً", "Add days": "إضافة أيام", "Subtract days": "خصم أيام",
  "A future date is applied automatically on that day.": "التاريخ المستقبلي يُطبَّق تلقائياً في ذلك اليوم.",
  "Why is this balance being corrected? It is kept in the audit log.": "لماذا يُصحَّح هذا الرصيد؟ يُحفظ السبب في سجل التدقيق.",
  "Current balance": "الرصيد الحالي", "New balance": "الرصيد الجديد", "Apply correction": "تطبيق التصحيح", "Current balances": "الأرصدة الحالية", "Audit log": "سجل التدقيق",
  "A correction changes an employee's available balance directly, outside the leave request flow. Every change is logged (who, when, before, after, why) and the employee is notified.": "التصحيح يغيّر الرصيد المتاح للموظف مباشرة خارج مسار طلبات الإجازة. كل تغيير يُسجَّل (من، متى، قبل، بعد، لماذا) ويُبلَّغ الموظف.",
  "No corrections yet": "لا توجد تصحيحات بعد", "Applied": "مطبّق", "Scheduled": "مجدول", "Reverted": "تم التراجع",
  "Your leave balance was corrected": "تم تصحيح رصيد إجازتك", "Days must be between 0.5 and 365": "يجب أن تكون الأيام بين 0.5 و365", "Use whole or half days": "استخدم أياماً كاملة أو أنصاف أيام",
  "Please give a clearer reason (at least 10 characters)": "يرجى كتابة سبب أوضح (10 أحرف على الأقل)", "This leave type isn't available in this employee's branch": "نوع الإجازة هذا غير متاح في فرع هذا الموظف",
  "The effective date can't be more than a year ago": "لا يمكن أن يكون تاريخ السريان قبل أكثر من سنة", "The balance can't go below zero": "لا يمكن أن يقل الرصيد عن صفر", "days available": "أيام متاحة",
  "Balance corrected": "تم تصحيح الرصيد", "Correction scheduled for": "تمت جدولة التصحيح في", "Cancel this scheduled correction?": "إلغاء هذا التصحيح المجدول؟", "Cancel correction": "إلغاء التصحيح", "Correction cancelled": "تم إلغاء التصحيح",
  "Maximum days to carry over": "الحد الأقصى للأيام المرحّلة", "Enter a whole number from 0 to 60": "أدخل رقماً صحيحاً من 0 إلى 60", "Days above this limit are forfeited.": "الأيام التي تتجاوز هذا الحد تسقط.",
  "Remaining this year": "المتبقي هذا العام", "Carried over": "المرحّل", "Forfeited": "الساقط", "Next year entitlement": "استحقاق العام القادم", "Opening balance next year": "الرصيد الافتتاحي للعام القادم",
  "Carry-over applied on": "تم تطبيق الترحيل في", "up to": "حتى", "Undo (demo)": "تراجع (للعرض)", "Update preview": "تحديث المعاينة", "Apply carry-over (simulated)": "تطبيق الترحيل (محاكاة)",
  "Simulated.": "محاكاة.", "In ZenHR, carry-over runs at year end from the leave policy (carry-over limit and expiry of carried days). This screen shows how the numbers move for": "في ZenHR يتم الترحيل في نهاية العام وفق سياسة الإجازة (حد الترحيل وانتهاء صلاحية الأيام المرحّلة). توضح هذه الشاشة كيف تتغير الأرقام لـ",
  "Days carried over": "الأيام المرحّلة", "Days forfeited": "الأيام الساقطة", "Preview updated": "تم تحديث المعاينة", "Apply year-end carry-over?": "تطبيق ترحيل نهاية العام؟",
  "move into next year; the rest is forfeited. Each change is logged and the employee is notified.": "تنتقل إلى العام القادم والباقي يسقط. كل تغيير يُسجَّل ويُبلَّغ الموظف.",
  "Carry-over": "ترحيل", "Year-end carry-over": "ترحيل نهاية العام", "Year-end carry-over (simulated)": "ترحيل نهاية العام (محاكاة)", "carried": "مرحّلة", "forfeited": "ساقطة", "simulated": "محاكاة",
  "days carried into": "أيام مرحّلة إلى", "Opening balance": "الرصيد الافتتاحي", "Carry-over applied (simulated)": "تم تطبيق الترحيل (محاكاة)", "Undo the carry-over?": "التراجع عن الترحيل؟",
  "Balances go back to what they were before the carry-over. The log keeps the entries, marked Reverted.": "تعود الأرصدة إلى ما كانت عليه قبل الترحيل. يحتفظ السجل بالقيود مع علامة «تم التراجع».", "Carry-over undone": "تم التراجع عن الترحيل",
  // 2. geolocations & punches
  "Geolocations": "المواقع الجغرافية", "All Punches": "جميع البصمات", "My Punches": "بصماتي", "Geolocation settings are for HR admins. Below are your own punches.": "إعدادات المواقع الجغرافية لمسؤولي الموارد البشرية. أدناه بصماتك فقط.",
  "Any network": "أي شبكة", "Any IP": "أي عنوان IP", "On": "مفعّل", "Off": "متوقف", "m": "م", "Add Location": "إضافة موقع", "Edit Location": "تعديل الموقع",
  "Informational: the ZenHR mobile app does the actual geofenced clocking — an employee can clock in only inside the radius, optionally only on the listed Wi-Fi / IP or by scanning the location's QR code. We tested this live with ZenHR. Here the settings are only stored on this computer so you can see what would be configured.": "للعلم: تطبيق ZenHR للجوال هو الذي يسجّل الحضور ضمن النطاق الجغرافي — لا يستطيع الموظف تسجيل الحضور إلا داخل النطاق، ويمكن اشتراط شبكة Wi-Fi أو IP محددة أو مسح رمز QR الخاص بالموقع. جرّبنا ذلك مباشرة مع ZenHR. هنا تُحفظ الإعدادات على هذا الجهاز فقط لتوضيح ما سيتم ضبطه.",
  "Coordinates": "الإحداثيات", "Radius": "النطاق", "Wi-Fi networks": "شبكات Wi-Fi", "IP restriction": "تقييد IP", "QR clocking": "الحضور برمز QR", "No locations yet": "لا توجد مواقع بعد",
  "Location name": "اسم الموقع", "e.g. Basra Clinic": "مثال: عيادة البصرة", "Latitude": "خط العرض", "Longitude": "خط الطول", "Radius (meters)": "النطاق (بالمتر)",
  "Between 25 and 5,000 meters. Hospitals with several buildings usually need 150–300 m.": "بين 25 و5,000 متر. المستشفيات متعددة المباني تحتاج عادة إلى 150–300 م.",
  "Allowed Wi-Fi networks (SSID)": "شبكات Wi-Fi المسموحة (SSID)", "Comma separated, empty = any network": "مفصولة بفواصل، فارغ = أي شبكة", "Allowed IP addresses / ranges": "عناوين / نطاقات IP المسموحة",
  "Comma separated IPv4 addresses or CIDR ranges. Empty = any IP.": "عناوين IPv4 أو نطاقات CIDR مفصولة بفواصل. فارغ = أي عنوان.", "QR code clocking at this location": "الحضور برمز QR في هذا الموقع",
  "Require Face ID / fingerprint on the phone": "اشتراط بصمة الوجه / الإصبع على الجوال", "ZK device": "جهاز ZK", "Clear filters": "مسح عوامل التصفية", "Punch records": "سجلات البصمة",
  "Raw clock-in / clock-out records from every method (machines, mobile app, QR code, web), before attendance rules are applied.": "سجلات الدخول والخروج الخام من كل الطرق (الأجهزة، تطبيق الجوال، رمز QR، الويب) قبل تطبيق قواعد الحضور.",
  "Your own raw clock-in / clock-out records. Only you and HR can see them.": "سجلات دخولك وخروجك الخام. لا يراها إلا أنت والموارد البشرية.", "No punches match these filters": "لا توجد بصمات مطابقة لعوامل التصفية",
  "Showing the latest 200 records. Export CSV to get all of them.": "يتم عرض أحدث 200 سجل. صدّر CSV للحصول عليها كلها.", "A location with this name already exists": "يوجد موقع بهذا الاسم مسبقاً",
  "Latitude must be between -90 and 90": "يجب أن يكون خط العرض بين ‎-90 و90", "Longitude must be between -180 and 180": "يجب أن يكون خط الطول بين ‎-180 و180",
  "Radius must be a whole number between 25 and 5,000": "يجب أن يكون النطاق رقماً صحيحاً بين 25 و5,000", "Not a valid IPv4 address or range": "ليس عنوان أو نطاق IPv4 صالحاً",
  "Assign at least one employee": "عيّن موظفاً واحداً على الأقل", "Location saved": "تم حفظ الموقع", "Delete this location?": "حذف هذا الموقع؟",
  "its employees can no longer clock in there from the mobile app.": "لن يتمكن موظفوه من تسجيل الحضور هناك من تطبيق الجوال.", "Location deleted": "تم حذف الموقع",
  // 3. 360 feedback
  "Communication": "التواصل", "Teamwork": "العمل الجماعي", "Patient & customer focus": "التركيز على المريض والعميل", "Ownership": "تحمّل المسؤولية", "Leadership & growth": "القيادة والتطوير",
  "Shares information clearly and listens to others.": "يشارك المعلومات بوضوح ويستمع للآخرين.", "Works well with colleagues across departments and branches.": "يتعاون جيداً مع الزملاء عبر الأقسام والفروع.",
  "Puts patients and customers first in daily decisions.": "يضع المرضى والعملاء أولاً في قراراته اليومية.", "Follows through on commitments and owns mistakes.": "يفي بالتزاماته ويتحمل أخطاءه.",
  "Develops others and drives improvement.": "يطوّر الآخرين ويدفع نحو التحسين.", "Peer": "زميل", "Direct report": "مرؤوس مباشر", "Submitted": "مُرسل", "Not submitted": "لم يُرسل",
  "ZenHR marks 360 Feedback as Beta (feature flag evaluation_360). Confirm it is included in your contract.": "يصنّف ZenHR تقييم 360 كميزة تجريبية (feature flag evaluation_360). تأكد من أنه مشمول في عقدك.",
  "Feedback requested from you": "تقييمات مطلوبة منك", "Deadline": "الموعد النهائي", "deadline": "الموعد النهائي", "Give feedback": "قدّم تقييمك", "My 360 feedback": "تقييم 360 الخاص بي",
  "No 360 feedback for you right now.": "لا يوجد تقييم 360 لك حالياً.", "When HR asks you to review a colleague, it shows up here and in My Tasks.": "عندما تطلب منك الموارد البشرية تقييم زميل، يظهر الطلب هنا وفي مهامي.",
  "Round started": "بدأت الجولة في", "responses received. Your anonymised summary appears once at least 3 people have answered, so no one can be identified.": "ردود مستلمة. يظهر ملخصك مجهول الهوية بعد أن يجيب 3 أشخاص على الأقل، حتى لا يمكن التعرف على أحد.",
  "Overall average": "المتوسط العام", "Responses": "الردود", "No written comments.": "لا توجد تعليقات مكتوبة.", "Anonymised: names and individual scores are hidden.": "مجهول الهوية: الأسماء والدرجات الفردية مخفية.",
  "Close round": "إغلاق الجولة", "360 Rounds": "جولات تقييم 360", "Launch 360 round": "إطلاق جولة 360",
  "HR view: you see each reviewer's answers. The employee only sees an anonymised summary once at least 3 people have answered.": "عرض الموارد البشرية: ترى إجابات كل مقيّم. الموظف يرى ملخصاً مجهول الهوية فقط بعد أن يجيب 3 أشخاص على الأقل.",
  "Launched": "تاريخ الإطلاق", "Reviewers": "المقيّمون", "No 360 rounds yet": "لا توجد جولات 360 بعد", "Select an employee to choose reviewers.": "اختر موظفاً لتحديد المقيّمين.",
  "No manager on record.": "لا يوجد مدير مسجل.", "Peer 1": "الزميل 1", "Peer 2": "الزميل 2", "Direct reports": "المرؤوسون المباشرون", "No direct reports.": "لا يوجد مرؤوسون مباشرون.",
  "This feedback request isn't assigned to you": "طلب التقييم هذا غير مُسند إليك", "This feedback was already submitted or the round is closed": "تم إرسال هذا التقييم مسبقاً أو أن الجولة مغلقة",
  "Your name is not shown to the employee. They see averages and comments only, once at least 3 people have answered. HR can see who wrote what.": "لا يظهر اسمك للموظف. يرى المتوسطات والتعليقات فقط بعد أن يجيب 3 أشخاص على الأقل. الموارد البشرية ترى من كتب ماذا.",
  "1 = needs improvement · 5 = excellent": "1 = يحتاج إلى تحسين · 5 = ممتاز", "Comment": "تعليق", "Optional — an example helps": "اختياري — المثال يساعد", "Submit feedback": "إرسال التقييم",
  "Choose a score from 1 to 5": "اختر درجة من 1 إلى 5", "Keep comments under 600 characters": "اجعل التعليق أقل من 600 حرف", "Please score every competency": "يرجى تقييم كل الكفاءات",
  "360 feedback for": "تقييم 360 لـ", "responses received": "ردود مستلمة", "Your anonymised 360 feedback summary is ready.": "ملخص تقييم 360 مجهول الهوية الخاص بك جاهز.",
  "Thank you — your feedback was submitted": "شكراً — تم إرسال تقييمك", "Employees with a round in progress aren't listed.": "الموظفون الذين لديهم جولة جارية لا يظهرون في القائمة.",
  "Questions (score 1–5 + comment)": "الأسئلة (درجة 1–5 + تعليق)", "Launch and notify reviewers": "إطلاق وإبلاغ المقيّمين", "Choose two different peers": "اختر زميلين مختلفين",
  "The deadline must be after today": "يجب أن يكون الموعد النهائي بعد اليوم", "This employee already has a round in progress": "لدى هذا الموظف جولة جارية بالفعل",
  "At least 3 reviewers are needed to keep answers anonymous": "يلزم 3 مقيّمين على الأقل للحفاظ على سرية الإجابات", "You were asked for 360 feedback on": "طُلب منك تقديم تقييم 360 عن",
  "A 360 feedback round was started for you. You'll see an anonymised summary once at least 3 people have answered.": "بدأت جولة تقييم 360 لك. سترى ملخصاً مجهول الهوية بعد أن يجيب 3 أشخاص على الأقل.",
  "360 round launched": "تم إطلاق جولة 360", "reviewers notified": "مقيّمين تم إبلاغهم", "HR only: reviewer names are visible here. Never share this view with the employee.": "للموارد البشرية فقط: أسماء المقيّمين ظاهرة هنا. لا تشارك هذا العرض مع الموظف.",
  "Averages": "المتوسطات", "Per reviewer": "حسب المقيّم", "The employee can see the anonymised summary.": "يستطيع الموظف رؤية الملخص مجهول الهوية.",
  "The employee can't see a summary yet (fewer than 3 responses).": "لا يستطيع الموظف رؤية الملخص بعد (أقل من 3 ردود).", "Everyone has already answered": "أجاب الجميع بالفعل",
  "Reminder: 360 feedback on": "تذكير: تقييم 360 عن", "is due": "مستحق في", "Reminder sent to": "تم إرسال التذكير إلى", "reviewers": "مقيّمين", "Close this 360 round?": "إغلاق جولة 360 هذه؟",
  "Reviewers who haven't answered can no longer respond.": "لن يتمكن المقيّمون الذين لم يجيبوا من الرد بعد الآن.", "Round closed": "تم إغلاق الجولة", "Give 360 feedback for": "قدّم تقييم 360 لـ",
  // 4. integrations
  "Accounting": "المحاسبة", "Attendance": "الحضور", "Learning": "التعلّم", "Collaboration": "التعاون", "Identity": "الهوية", "Developer": "المطورون", "KSA government": "الجهات الحكومية السعودية", "Travel": "السفر",
  "Post payroll journal entries to Oracle NetSuite, mapped by subsidiary and cost center.": "ترحيل قيود الرواتب إلى Oracle NetSuite حسب الشركة التابعة ومركز التكلفة.",
  "Send salary journal entries and employee cost centers to Odoo Accounting.": "إرسال قيود الرواتب ومراكز تكلفة الموظفين إلى محاسبة Odoo.", "Export payroll journals to QuickBooks Online.": "تصدير قيود الرواتب إلى QuickBooks Online.",
  "Journal entries through the SAP B1 Service Layer.": "قيود يومية عبر Service Layer في SAP B1.", "Post payroll results and cost center allocations to SAP S/4HANA.": "ترحيل نتائج الرواتب وتوزيع مراكز التكلفة إلى SAP S/4HANA.",
  "Export payroll journals to Xero.": "تصدير قيود الرواتب إلى Xero.", "Journal entries to Dynamics 365 Finance / Business Central.": "قيود يومية إلى Dynamics 365 Finance / Business Central.",
  "Fingerprint / face / card machines push punches into ZenHR (All Punches).": "أجهزة البصمة / الوجه / البطاقة ترسل البصمات إلى ZenHR (جميع البصمات).",
  "Sync employees to Classera courses and bring training records back.": "مزامنة الموظفين مع دورات Classera واسترجاع سجلات التدريب.", "Approval notifications and HR announcements in Slack.": "إشعارات الموافقات وإعلانات الموارد البشرية في Slack.",
  "Single sign-on (SSO)": "الدخول الموحد (SSO)", "Sign in with Microsoft Entra ID or Google Workspace.": "تسجيل الدخول عبر Microsoft Entra ID أو Google Workspace.",
  "API keys": "مفاتيح API", "Keys for your own systems to read or write ZenHR data through the REST API.": "مفاتيح لأنظمتك لقراءة بيانات ZenHR أو كتابتها عبر REST API.",
  "Webhooks": "Webhooks", "ZenHR calls your URL when something happens (new employee, approved leave...).": "يستدعي ZenHR عنوانك عند حدوث شيء (موظف جديد، إجازة معتمدة...).",
  "MCP connector": "موصل MCP", "Lets AI assistants query ZenHR with a user's permissions (Model Context Protocol).": "يتيح لمساعدي الذكاء الاصطناعي الاستعلام من ZenHR بصلاحيات المستخدم (Model Context Protocol).",
  "Sync salaries, register and terminate employees on GOSI (via Masdr).": "مزامنة الرواتب وتسجيل الموظفين وإنهاء خدماتهم في التأمينات (عبر مصدر).", "Send the WPS payroll file to banks and follow payment status.": "إرسال ملف رواتب WPS إلى البنوك ومتابعة حالة الدفع.",
  "Iqamas, exit / re-entry and final exit visas, passports.": "الإقامات، تأشيرات الخروج والعودة والخروج النهائي، الجوازات.", "Book business travel and air tickets against ZenHR travel policies.": "حجز رحلات العمل وتذاكر الطيران وفق سياسات السفر في ZenHR.",
  "Account ID": "معرّف الحساب", "Subsidiary": "الشركة التابعة", "Consumer key": "مفتاح المستهلك", "Consumer secret": "سر المستهلك", "Token ID": "معرّف الرمز", "Token secret": "سر الرمز",
  "Odoo URL": "رابط Odoo", "Database": "قاعدة البيانات", "Username (email)": "اسم المستخدم (البريد)", "API key": "مفتاح API", "Company ID (Realm ID)": "معرّف الشركة (Realm ID)",
  "Service Layer URL": "رابط Service Layer", "Company database": "قاعدة بيانات الشركة", "User name": "اسم المستخدم", "Password": "كلمة المرور", "API base URL": "رابط API الأساسي",
  "Company code": "رمز الشركة", "Client ID": "معرّف العميل", "Client secret": "سر العميل", "Organisation": "المؤسسة", "Environment URL": "رابط البيئة", "Tenant ID": "معرّف المستأجر",
  "Application (client) ID": "معرّف التطبيق (العميل)", "Device IP address": "عنوان IP للجهاز", "Port": "المنفذ", "Serial number": "الرقم التسلسلي", "Sync frequency": "تكرار المزامنة",
  "Every 5 minutes": "كل 5 دقائق", "Every 15 minutes": "كل 15 دقيقة", "Hourly": "كل ساعة", "Comm key (device password)": "مفتاح الاتصال (كلمة مرور الجهاز)", "Classera URL": "رابط Classera",
  "Default channel for HR announcements": "القناة الافتراضية لإعلانات الموارد البشرية", "Provider": "المزوّد", "Email domain": "نطاق البريد", "Tenant ID / Customer ID": "معرّف المستأجر / العميل",
  "Require SSO for all employees": "اشتراط الدخول الموحد لكل الموظفين", "GOSI establishment number": "رقم المنشأة في التأمينات", "Commercial registration (CR) number": "رقم السجل التجاري",
  "Mudad establishment ID": "معرّف المنشأة في مدد", "Paying bank": "البنك الدافع", "Muqeem account number": "رقم حساب مقيم", "Muqeem user ID": "معرّف مستخدم مقيم",
  "Corporate account email": "بريد حساب الشركة", "Travel policy": "سياسة السفر", "Economy only": "الدرجة السياحية فقط", "Business class for directors": "درجة رجال الأعمال للمديرين",
  "Offline demo — nothing is sent anywhere.": "عرض دون اتصال — لا يُرسل أي شيء إلى أي مكان.",
  "Connecting here only sets a 'connected' flag on this computer. Secret fields are masked and never saved. Don't paste real credentials.": "الربط هنا يضبط علامة «متصل» على هذا الجهاز فقط. الحقول السرية مخفية ولا تُحفظ أبداً. لا تلصق بيانات اعتماد حقيقية.",
  "Catalogue": "الكتالوج", "active": "نشط", "None": "لا يوجد", "Info": "معلومات", "Learn more": "اعرف المزيد", "Connected": "متصل", "Not connected": "غير متصل",
  "Active only for the KSA Branch.": "متاح لفرع السعودية فقط.", "Switch to KSA Branch": "التبديل إلى فرع السعودية", "Connect": "ربط", "Manage": "إدارة", "Connected on": "تم الربط في",
  "Available integrations": "التكاملات المتاحة", "Active API keys": "مفاتيح API النشطة", "Saudi governmental platforms — only in the KSA Branch": "المنصات الحكومية السعودية — في فرع السعودية فقط",
  "Paste API key (demo — not stored securely)": "الصق مفتاح API (عرض — لا يُخزَّن بأمان)", "Paste value (demo — not stored securely)": "الصق القيمة (عرض — لا تُخزَّن بأمان)",
  "Leave empty to keep the current connection. Masked and never saved.": "اتركه فارغاً للإبقاء على الربط الحالي. مخفي ولا يُحفظ أبداً.", "Masked and never saved: only the 'connected' flag is kept.": "مخفي ولا يُحفظ أبداً: تُحفظ علامة «متصل» فقط.",
  "Authorisation": "التفويض", "I signed in and allowed access in the": "سجّلت الدخول وسمحت بالوصول في نافذة", "window (simulated — no window opens offline)": "(محاكاة — لا تُفتح نافذة دون اتصال)",
  "These are the fields ZenHR asks for when you connect; the exact list can differ per account.": "هذه الحقول التي يطلبها ZenHR عند الربط؛ قد تختلف القائمة حسب الحساب.",
  "Disconnect": "فصل", "Test connection": "اختبار الاتصال", "Connect (simulated)": "ربط (محاكاة)", "Revoke": "إلغاء", "Revoked": "ملغى", "Create API key": "إنشاء مفتاح API", "Security note:": "ملاحظة أمنية:",
  "give each system its own key with only the scopes it needs and an expiry date (90 days or less). Revoke keys you no longer use. A key is shown once — store it in a password manager or secrets vault, never in email or chat.": "امنح كل نظام مفتاحاً خاصاً به بالصلاحيات التي يحتاجها فقط وتاريخ انتهاء (90 يوماً أو أقل). ألغِ المفاتيح غير المستخدمة. يظهر المفتاح مرة واحدة — احفظه في مدير كلمات مرور أو خزنة أسرار، وليس في البريد أو المحادثات.",
  "Key": "المفتاح", "Scopes": "الصلاحيات", "Expires": "ينتهي في", "Never": "أبداً", "No API keys yet": "لا توجد مفاتيح API بعد", "Disabled": "معطّل", "Send test": "إرسال تجربة", "Disable": "تعطيل", "Enable": "تفعيل",
  "Add webhook": "إضافة Webhook", "ZenHR sends an HTTPS POST to your URL when one of the selected events happens. Verify the signature header on your side and use HTTPS only.": "يرسل ZenHR طلب HTTPS POST إلى عنوانك عند وقوع أحد الأحداث المختارة. تحقق من ترويسة التوقيع لديك واستخدم HTTPS فقط.",
  "URL": "الرابط", "Events": "الأحداث", "Last delivery": "آخر إرسال", "No webhooks yet": "لا توجد Webhooks بعد", "Complete the sign-in step first (simulated)": "أكمل خطوة تسجيل الدخول أولاً (محاكاة)",
  "Enter a full https:// address": "أدخل عنواناً كاملاً يبدأ بـ https://", "Enter a valid email address": "أدخل بريداً إلكترونياً صالحاً", "Enter a valid IPv4 address": "أدخل عنوان IPv4 صالحاً", "Enter a port from 1 to 65535": "أدخل منفذاً من 1 إلى 65535",
  "Settings saved (simulated — nothing was sent)": "تم حفظ الإعدادات (محاكاة — لم يُرسل شيء)", "connected (simulated — nothing was sent)": "متصل (محاكاة — لم يُرسل شيء)",
  "Simulated test: offline demo, no request was sent.": "اختبار محاكى: عرض دون اتصال، لم يُرسل أي طلب.", "ZenHR stops exchanging data with this system.": "يتوقف ZenHR عن تبادل البيانات مع هذا النظام.", "Disconnected": "تم الفصل",
  "Create key": "إنشاء المفتاح", "Key name": "اسم المفتاح", "e.g. Hospital BI dashboard": "مثال: لوحة تحليلات المستشفى", "Pick only what this system needs. Write scopes can change employee data.": "اختر ما يحتاجه هذا النظام فقط. صلاحيات الكتابة يمكنها تغيير بيانات الموظفين.",
  "Expires after": "ينتهي بعد", "30 days": "30 يوماً", "90 days (recommended)": "90 يوماً (موصى به)", "180 days": "180 يوماً", "1 year": "سنة", "No expiry (not recommended)": "بدون انتهاء (غير موصى به)",
  "Choose at least one scope": "اختر صلاحية واحدة على الأقل", "An active key with this name already exists": "يوجد مفتاح نشط بهذا الاسم", "Copy your API key now": "انسخ مفتاح API الآن", "I stored it safely": "حفظته بأمان",
  "This is the only time the full key is shown. After you close this window only the first and last characters are kept.": "هذه المرة الوحيدة التي يظهر فيها المفتاح كاملاً. بعد إغلاق النافذة تُحفظ الأحرف الأولى والأخيرة فقط.",
  "Demo key: it doesn't work anywhere and nothing is sent.": "مفتاح للعرض: لا يعمل في أي مكان ولا يُرسل شيء.", "Copied to clipboard": "تم النسخ", "Press Ctrl+C to copy": "اضغط Ctrl+C للنسخ",
  "Revoke this API key?": "إلغاء مفتاح API هذا؟", "systems using it stop working at once. This can't be undone.": "تتوقف الأنظمة التي تستخدمه فوراً. لا يمكن التراجع عن ذلك.", "API key revoked": "تم إلغاء مفتاح API",
  "Endpoint URL": "رابط نقطة الاستقبال", "HTTPS only.": "HTTPS فقط.", "Choose at least one event": "اختر حدثاً واحداً على الأقل", "Webhook saved (simulated — nothing will be sent)": "تم حفظ Webhook (محاكاة — لن يُرسل شيء)",
  "Not sent — offline demo": "لم يُرسل — عرض دون اتصال", "Test logged. Nothing was sent: this is an offline demo.": "تم تسجيل التجربة. لم يُرسل شيء: هذا عرض دون اتصال.", "Webhook enabled": "تم تفعيل Webhook",
  "Webhook disabled": "تم تعطيل Webhook", "Delete this webhook?": "حذف هذا الـ Webhook؟", "Webhook deleted": "تم حذف Webhook", "Expired": "منتهي",
  // 5. ZenAI
  "Only HR and Finance can see": "لا يرى إلا فريقا الموارد البشرية والمالية", "payroll costs": "تكاليف الرواتب", "ZenAI should follow the same permissions as the rest of ZenHR — confirm this with ZenHR.": "يجب أن يتبع ZenAI نفس صلاحيات بقية ZenHR — تأكد من ذلك مع ZenHR.",
  "Pending approvals for me": "الموافقات المعلقة لدي", "Nothing is waiting for your approval.": "لا يوجد شيء بانتظار موافقتك.", "Waiting for your approval": "بانتظار موافقتك",
  "Received": "تاريخ الاستلام", "Open Approvals & Requests": "فتح الموافقات والطلبات", "Who is on leave today?": "من في إجازة اليوم؟", "No one is on approved leave today.": "لا أحد في إجازة معتمدة اليوم.",
  "On approved leave today": "في إجازة معتمدة اليوم", "Until": "حتى", "What is my leave balance?": "ما رصيد إجازاتي؟", "Your balances today:": "أرصدتك اليوم:",
  "There are no approved loans with unpaid installments.": "لا توجد قروض معتمدة بأقساط غير مدفوعة.", "You have no loans with unpaid installments.": "ليس لديك قروض بأقساط غير مدفوعة.",
  "Outstanding loans (all branches):": "القروض القائمة (كل الفروع):", "Your outstanding loans:": "قروضك القائمة:", "Installments left": "الأقساط المتبقية", "Pending loan requests aren't counted until they are approved.": "طلبات القروض المعلقة لا تُحتسب حتى تتم الموافقة عليها.",
  "Payroll cost this month by branch": "تكلفة الرواتب هذا الشهر حسب الفرع", "Not calculated yet": "لم تُحتسب بعد", "Estimated cost for": "التكلفة التقديرية لشهر",
  "gross salary + employer social insurance, in each branch's currency": "إجمالي الراتب + تأمينات صاحب العمل، بعملة كل فرع", "Total cost": "إجمالي التكلفة", "Salary batch": "دفعة الرواتب", "Employer SI": "تأمينات صاحب العمل",
  "Estimate from salary components; the Payroll module holds the actual salary batches.": "تقدير من مكونات الراتب؛ دفعات الرواتب الفعلية في وحدة الرواتب.", "Who was late or absent yesterday?": "من تأخر أو غاب أمس؟",
  "Attendance data isn't available in this demo.": "بيانات الحضور غير متاحة في هذا العرض.", "Yesterday": "أمس", "was not a working day.": "لم يكن يوم عمل.", "No lateness, absence or missing punches yesterday": "لا تأخير ولا غياب ولا بصمات ناقصة أمس",
  "Attendance exceptions": "استثناءات الحضور", "you and your team only": "أنت وفريقك فقط", "How many employees per branch?": "كم عدد الموظفين في كل فرع؟", "Active employees:": "الموظفون النشطون:",
  "Offline, I can only answer the questions listed above. Try one of the suggestions.": "دون اتصال، أستطيع الإجابة على الأسئلة المدرجة أعلاه فقط. جرّب أحد الاقتراحات.", "Sorry, that answer isn't available in this demo.": "عذراً، هذه الإجابة غير متاحة في هذا العرض.",
  "Ask ZenAI about your HR data": "اسأل ZenAI عن بيانات الموارد البشرية", "Pick a suggestion or type a question.": "اختر اقتراحاً أو اكتب سؤالاً.", "Ask ZenAI": "اسأل ZenAI", "Simulated": "محاكاة",
  "the real ZenAI uses an AI model online; ask ZenHR where that data is processed. Here, fixed rules answer from this demo's data on this computer.": "يستخدم ZenAI الحقيقي نموذج ذكاء اصطناعي عبر الإنترنت؛ اسأل ZenHR أين تُعالَج تلك البيانات. هنا تجيب قواعد ثابتة من بيانات هذا العرض على هذا الجهاز.",
  "Ask about employees, leave, approvals, loans or payroll…": "اسأل عن الموظفين أو الإجازات أو الموافقات أو القروض أو الرواتب…", "Ask": "اسأل",
  "Answers respect your role: employees see their own data; payroll and loan totals need HR or Finance.": "الإجابات تحترم دورك: الموظف يرى بياناته فقط؛ إجماليات الرواتب والقروض تتطلب الموارد البشرية أو المالية.",
  "ZenAI tools in ZenHR": "أدوات ZenAI في ZenHR", "Payroll AI analysis": "تحليل الرواتب بالذكاء الاصطناعي", "Manage Salaries → View AI Analysis.": "إدارة الرواتب ← عرض تحليل الذكاء الاصطناعي.",
  "Payroll Run Error Detector": "كاشف أخطاء تشغيل الرواتب", "pre-payroll checks for missing information, warnings and critical errors.": "فحوصات ما قبل الرواتب للمعلومات الناقصة والتحذيرات والأخطاء الحرجة.",
  "Attendance recommendations": "توصيات الحضور", "suggestions based on lateness and absence patterns.": "اقتراحات مبنية على أنماط التأخير والغياب.", "questions in plain language about your HR data (simulated on the left).": "أسئلة بلغة بسيطة عن بيانات الموارد البشرية (محاكاة في الجهة المقابلة).",
  "Feature flag": "ميزة قابلة للتفعيل", "ZenHR offers an MCP (Model Context Protocol) connector so AI assistants such as Claude or ChatGPT can query ZenHR data on a user's behalf. The live demo showed the feature flag mcp_connector_and_skills_page.": "يوفر ZenHR موصل MCP (Model Context Protocol) حتى تتمكن مساعدات الذكاء الاصطناعي مثل Claude أو ChatGPT من الاستعلام عن بيانات ZenHR نيابة عن المستخدم. أظهر العرض المباشر الميزة mcp_connector_and_skills_page.",
  "Ask ZenHR before switching it on": "اسأل ZenHR قبل تفعيله", "Which data and actions are exposed — read only, or can it also change records?": "ما البيانات والإجراءات المتاحة — قراءة فقط أم يمكنه تعديل السجلات أيضاً؟",
  "Does it apply each user's role and branch scope, like the web app?": "هل يطبّق دور كل مستخدم ونطاق فرعه كما في تطبيق الويب؟", "Is every AI query logged in an audit trail we can export?": "هل يُسجَّل كل استعلام ذكاء اصطناعي في سجل تدقيق يمكننا تصديره؟",
  "Where is the data processed and stored, and is it used to train models?": "أين تُعالَج البيانات وتُخزَّن، وهل تُستخدم لتدريب النماذج؟", "Can we turn it off per branch or per role?": "هل يمكن إيقافه لكل فرع أو لكل دور؟", "Manage API keys": "إدارة مفاتيح API",
  "Type a question first": "اكتب سؤالاً أولاً",
  // 6. notification templates
  "Notification Templates": "قوالب الإشعارات", "Request submitted": "تم تقديم طلب", "Request approved": "تمت الموافقة على الطلب", "Request rejected": "تم رفض الطلب", "Payslip ready": "قسيمة الراتب جاهزة",
  "HR letter issued": "تم إصدار خطاب الموارد البشرية", "Onboarding welcome": "ترحيب التهيئة", "Approver": "المعتمِد", "New employee": "موظف جديد", "Email to": "بريد إلى", "Edited": "معدّل", "Default": "افتراضي",
  "Subject": "الموضوع", "Body": "النص", "Placeholders": "المتغيرات", "Click to insert at the cursor. Unknown placeholders are shown in red in the preview.": "انقر للإدراج عند المؤشر. المتغيرات غير المعروفة تظهر بالأحمر في المعاينة.",
  "Save template": "حفظ القالب", "Reset to default": "استعادة الافتراضي", "Preview (sample data)": "معاينة (بيانات تجريبية)",
  "Offline demo: no emails are sent. ZenHR's Notifications setup controls which notifications go out; whether each company can edit the email wording in English and Arabic wasn't checked in the live demo — ask ZenHR.": "عرض دون اتصال: لا تُرسل رسائل بريد. إعدادات الإشعارات في ZenHR تحدد الإشعارات المرسلة؛ لم نتحقق في العرض المباشر مما إذا كانت كل شركة تستطيع تعديل صياغة البريد بالعربية والإنجليزية — اسأل ZenHR.",
  "Unknown placeholder": "متغير غير معروف", "A placeholder is missing its opening or closing braces": "أحد المتغيرات ينقصه قوس الفتح أو الإغلاق", "Template saved": "تم حفظ القالب",
  "Reset to the default wording?": "استعادة الصياغة الافتراضية؟", "Your edits for this language are removed.": "ستُحذف تعديلاتك لهذه اللغة.", "Template reset": "تمت استعادة القالب",
});
