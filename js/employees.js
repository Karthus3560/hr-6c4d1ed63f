/* Employees: Odoo's Employees app carrying ZenHR's employee database.
   ZenHR content: "Adding a new employee" (3 steps + review), "Pending employee", the profile tabs (bank accounts,
   family, documents, assets, contracts) and Termination. Contracts and salary live in contracts.js.
   Access follows ZenHR: employees see their own file, managers their team, HR everyone. Bank, family and salary
   are for HR and the employee only (not the manager). */
"use strict";

const allEmp = () => ({ ...EMP, ...S.hires });
const TERM_REASONS = ["Resignation", "Termination", "End of contract", "Retirement", "Early Retirement", "Death", "Other"];
const addDaysIso = (iso, n) => { const d = toDate(iso); d.setDate(d.getDate() + n); return isoOf(d); };
const addYearsIso = (iso, n) => { const d = toDate(iso); d.setFullYear(d.getFullYear() + n); return isoOf(d); };
const daysTo = (iso) => Math.round((toDate(iso) - toDate(todayIso())) / DAY);

// ZenHR rule: someone hired who has not started yet is "Pending" until the first day.
const empStatus = (k) => { const e = allEmp()[k], st8 = (S.empState || {})[k]; return st8 && st8.status === "Terminated" ? "Terminated" : e.joined > todayIso() ? "Pending" : "Active"; };
const managerOf = (v, u) => { let x = (emp(u) || {}).dm, g = 0; while (x && g++ < 12) { if (x === v) return true; x = (emp(x) || {}).dm; } return false; };
const empSees = (k, v = me()) => isHR(v) || hasRole("finance", v) || k === v || managerOf(v, k);
const empPersonal = (k, v = me()) => isHR(v) || k === v;                         // bank, family, private details
const empSalary = (k, v = me()) => isHR(v) || hasRole("finance", v) || k === v;   // salary and contracts amounts
const empHref = (k, q = {}) => href("employees", "form", { id: k, ...q });

// Simple line tabs of the employee file: label, columns [key, label, type], who may see them.
const EXTRA = {
  bank: { label: "Bank Accounts", personal: true, cols: [["bank", "Bank"], ["iban", "IBAN / account number"], ["holder", "Account holder"]] },
  family: { label: "Family", personal: true, cols: [["name", "Name"], ["rel", "Relation"], ["dob", "Date of birth", "date"]] },
  docs: { label: "Documents", cols: [["name", "Document"], ["number", "Number"], ["expiry", "Expiry date", "date"]] },
  assets: { label: "Assets", cols: [["name", "Asset"], ["serial", "Serial number"], ["given", "Given on", "date"]] },
};
const extraOf = (k, tab) => (((S.empExtra = S.empExtra || {})[k] = S.empExtra[k] || {})[tab] = S.empExtra[k][tab] || []);

SEEDS.push(() => {
  S.empState = {};
  S.empExtra = {
    salim: { bank: [{ bank: "Demo National Bank", iban: "EG00 0000 0000 0000 0000 0000 007", holder: "Salim Al Harbi" }], docs: [{ name: "Employment Contract", number: "", expiry: "" }, { name: "Passport", number: "P0000007", expiry: relIso(400) }] },
    joseph: { docs: [{ name: "Iqama (residence permit)", number: "2000000001", expiry: relIso(38) }, { name: "SCFHS licence", number: "N-22", expiry: relIso(210) }], family: [{ name: "Anna Mathew", rel: "Spouse", dob: "1992-05-14" }] },
    feryal: { assets: [{ name: "Laptop", serial: "LT-0031", given: "2022-04-10" }, { name: "Access card", serial: "AC-0108", given: "2022-04-10" }] },
    "emp-karrar": { docs: [{ name: "National ID", number: "", expiry: "" }] },
  };
});

function empListView(q) {
  const s = searchVal().toLowerCase(), f = ["pending", "terminated", "all"].includes(q.f) ? q.f : "current";
  const match = (k) => { const x = empStatus(k); return f === "all" || (f === "current" ? x !== "Terminated" : x.toLowerCase() === f); };
  const list = Object.entries(allEmp()).filter(([k]) => empSees(k) && match(k)).filter(([, e]) => hit(s, e.name, e.title, e.dept, branch(e.branch).name, e.no)).sort(([, a], [, b]) => (+a.no || 0) - (+b.no || 0));
  const cards = list.map(([k, e]) => { const x = empStatus(k); return `<div class="o_kanban_record" style="display:flex;gap:12px;align-items:center;margin:0" data-act="emp-open" data-id="${k}">
      ${x === "Terminated" ? `<span class="ribbon danger">Left</span>` : e.fromApp && daysTo(e.joined) > -30 ? `<span class="ribbon" style="background:var(--zx)">New hire</span>` : ""}${avatar(e.name, e.color, "lg")}
      <div style="min-width:0"><b class="o_title">${esc(e.name)}</b><div class="o_sub">${esc(e.title)}</div><div class="o_sub muted">${esc(e.dept)} · No. ${esc(e.no)}</div>
        <div style="margin-top:5px;display:flex;gap:5px;flex-wrap:wrap">${tag(branch(e.branch).name, "purple")}${x === "Pending" ? tag("Pending", "orange") : ""}</div></div></div>`; }).join("");
  const fl = (v, l) => `<a href="${href("employees", "list", v === "current" ? {} : { f: v })}" class="${f === v ? "on" : ""}">${l}</a>`;
  const facets = f === "current" ? [] : [{ label: { pending: "Pending employees", terminated: "Terminated", all: "All, including terminated" }[f], href: href("employees") }];
  return `${controlPanel({ title: "Employees", primary: isHR() ? `<a class="btn btn-primary" href="${href("employees", "new")}">New</a>` : "",
      search: searchBox({ facets, placeholder: "Search employees...", panel: `<h6>Filters</h6>${fl("current", "Active and pending")}${fl("pending", "Pending employees")}${fl("terminated", "Terminated")}${fl("all", "All, including terminated")}` }),
      right: `${pager(list.length)}${switcher([{ href: href("employees"), on: true, title: "Kanban", icon: "oi oi-view-kanban" }])}` })}
    <div class="o_content">${list.length ? `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:10px;padding:14px 16px 30px">${cards}</div>` : `<div class="o_nocontent"><i class="fa fa-users"></i><b>No employees to show</b></div>`}</div>`;
}

function empFormView(q) {
  const k = q.id, e = allEmp()[k];
  if (!e || !empSees(k)) return notFound("Employees", href("employees"));
  conEnsure();
  const a = e.fromApp && applicant(e.fromApp), status = empStatus(k), hr = isHR(), st8 = (S.empState || {})[k] || {}, cons = conOf(k), cur = conNow(k);
  const tabs = [["work", "Work Information", false, true], ["private", "Private Information", false, empPersonal(k)], ...Object.entries(EXTRA).map(([t, x]) => [t, x.label, true, !x.personal || empPersonal(k)]), ["contracts", `Contracts (${cons.length})`, false, true]].filter((x) => x[3]);
  const tab = tabs.some((x) => x[0] === q.tab) ? q.tab : "work";
  const link = (t) => empHref(k, { ...(q.from ? { from: q.from } : {}), ...(t === "work" ? {} : { tab: t }) });
  let btns = "";
  if (hr && status === "Pending") btns = `<button class="btn btn-primary" data-act="emp-activate" data-id="${k}">Activate Now</button><button class="btn btn-secondary" data-act="emp-cancel-hire" data-id="${k}">Cancel Hire</button>`;
  if (hr && status === "Active") btns = `<button class="btn btn-secondary" data-act="con-renew" data-id="${k}">Renew Contract</button><button class="btn btn-secondary" data-act="emp-terminate" data-id="${k}">Terminate</button>`;
  let pane;
  if (EXTRA[tab]) {
    const X = EXTRA[tab], rows = extraOf(k, tab).map((r) => ({ cls: "static", cells: X.cols.map(([c, , type]) => (type === "date" ? (r[c] ? `${fmtDate(r[c])}${c === "expiry" && daysTo(r[c]) <= 60 ? ` ${tag(daysTo(r[c]) < 0 ? "Expired" : `Expires in ${daysTo(r[c])} days`, daysTo(r[c]) < 0 ? "red" : "orange")}` : ""}` : `<span class="muted">—</span>`) : esc(r[c]) || `<span class="muted">—</span>`)) }));
    pane = `${listView(X.cols.map((c) => c[1]), rows, { check: false, empty: `No ${X.label.toLowerCase()} yet` })}${hr || k === me() ? `<a class="o_add_line" data-act="emp-add-line" data-id="${k}" data-tab="${tab}">Add a line</a>` : ""}`;
  } else if (tab === "contracts") {
    pane = `${cur && cur.end && daysTo(cur.end) <= 60 && status === "Active" ? `<div class="o_alert warning"><i class="fa fa-exclamation-triangle"></i><div>${daysTo(cur.end) < 0 ? "This contract has expired. Renew it or terminate the employee." : `The current contract ends within 60 days (${fmtDate(cur.end)}).`}</div></div>` : ""}
      ${conList(cons, { withEmp: false, salary: empSalary(k) })}${empSalary(k) ? "" : `<div class="muted small" style="margin-top:6px"><i class="fa fa-lock"></i> Salary is visible to HR, finance and the employee only.</div>`}`;
  } else if (tab === "private") pane = `<div class="o_group"><div class="o_inner_group">${row("Nationality", esc(e.nationality || "—"), true)}${row("Gender", esc(e.gender || "—"))}${row("Date of birth", e.dob ? fmtDate(e.dob) : `<span class="muted">—</span>`)}</div>
      <div class="o_inner_group">${row("Private phone", esc(e.phone || "—"))}${row("Full name (Arabic)", esc(e.ar || "—"), true)}</div></div>`;
  else pane = `<div class="o_group"><div class="o_inner_group">${row("Department", esc(e.dept))}${row("Job Position", esc(e.title))}${row("Manager", empChip(e.dm))}${row("Work Location", esc(e.location || "Head Office"))}</div>
      <div class="o_inner_group">${row("Branch", tag(branch(e.branch).name, "purple"), true)}${row(e.joined > todayIso() ? "First working day" : "Joined on", fmtDate(e.joined))}${row("Employment No.", esc(e.no), true)}
        ${row("Current contract", cur ? `<a href="${href("contracts", "form", { id: cur.id })}">${esc(cur.ref)}</a> ${conTag(cur)}` : `<span class="muted">None</span>`)}</div></div>`;
  return `${controlPanel({ title: e.name, back: { label: "Employees", href: href("employees") }, right: pager(1) })}
    <div class="o_content"><div class="o_form_view"><div class="o_form_main">
      <div class="o_form_statusbar"><div class="o_statusbar_buttons">${btns}</div>${statusbar(["Pending", "Active"], status === "Terminated" ? "Active" : status, { refused: status === "Terminated" ? "Terminated" : "" })}</div>
      <div class="o_form_sheet_bg"><div class="o_form_sheet">
        ${status === "Terminated" ? `<span class="ribbon lg danger">Terminated</span>` : ""}
        <div class="oe_button_box">${a ? statButton({ icon: "fa-pencil", value: "1", text: "Application", href: recHref("application", { id: a.id }) }) : ""}${statButton({ icon: "fa-book", value: cons.length, text: cons.length === 1 ? "Contract" : "Contracts", href: link("contracts") })}</div>
        ${q.from === "hire" && a ? `<div class="o_alert" style="margin-bottom:16px"><i class="fa fa-check-circle"></i><div>Created from the application of <b>${esc(a.name)}</b>, filled in from the accepted offer. ${cur ? `The contract <a href="${href("contracts", "form", { id: cur.id })}"><b>${esc(cur.ref)}</b></a> was opened with the offered salary.` : ""}</div></div>` : ""}
        ${status === "Pending" ? `<div class="o_alert warning" style="margin-bottom:16px"><i class="fa fa-clock-o"></i><div>First working day <b>${fmtDate(e.joined)}</b>. The employee stays <b>Pending</b> until then; HR can activate now or cancel the hire.</div></div>` : ""}
        ${status === "Terminated" ? `<div class="o_alert danger" style="margin-bottom:16px"><i class="fa fa-times-circle"></i><div><b>${esc(st8.reason)}</b> on ${fmtDate(st8.date)}${st8.notes ? `: ${esc(st8.notes)}` : ""}. The final settlement is calculated in Payroll (Phase 3).</div></div>` : ""}
        <div class="oe_title"><h1>${esc(e.name)}<span class="o_sub">${esc(e.title)}</span></h1>${avatar(e.name, e.color, "lg")}</div>
        <div class="o_group"><div class="o_inner_group">${row("Work Email", `<a>${esc(e.email || "—")}</a>`)}${row("Work Phone", esc(e.phone || "—"))}</div><div class="o_inner_group">${row("Department", esc(e.dept))}${row("Manager", empChip(e.dm))}</div></div>
        <div class="o_notebook"><div class="nav-tabs">${tabs.map(([t, l, z]) => `<a href="${link(t)}" class="${t === tab ? "on" : ""}">${esc(l)}${z ? zx() : ""}</a>`).join("")}</div><div class="tab-pane">${pane}</div></div>
      </div></div></div>${chatter("empLog", empLog(k))}</div></div>`;
}
// The message log of an employee is kept as its own record so that the generic chatter can write to it.
function empLog(k) { S.empLog = S.empLog || []; let r = S.empLog.find((x) => x.id === k); if (!r) { r = { id: k, log: [{ at: toDate(allEmp()[k].joined).getTime() > now() ? now() : toDate(allEmp()[k].joined).getTime(), by: "system", text: "Employee created." }] }; S.empLog.push(r); } return r; }

/* ------------------------------------------------------------------ Add New Employee: ZenHR's 3 steps + review */
const HIRE_STEPS = ["Personal details", "Job and salary", "First day", "Review"];
function empNewView() {
  if (!isHR()) return notFound("Employees", href("employees"));
  const nos = Object.values(allEmp()).map((x) => +x.no || 0);
  const h = (ui.hire = ui.hire || { step: 1, d: { no: String(Math.max(...nos) + 1).padStart(2, "0"), branch: emp(me()).branch, gender: "", nationality: "", onboarding: "std" } }), d = h.d, v = (n) => esc(d[n] ?? "");
  const cur = branch(d.branch).currency, total = (+d.basic || 0) + (+d.housing || 0) + (+d.transport || 0);
  const I = (n, o = {}) => `<input class="o_input ${o.cls || ""}" type="${o.type || "text"}" name="${n}" value="${v(n)}" placeholder="${o.ph || ""}" ${o.type === "number" ? `min="0"` : ""}>`;
  const Sel = (n, list, blank = true) => `<select class="o_input" name="${n}">${options(list, d[n], blank)}</select>`;
  let body;
  if (h.step === 1) body = `<div class="o_group"><div class="o_inner_group">${fld("First name", I("first"), { req: true })}${fld("Last name", I("last"), { req: true })}${fld("Full name (Arabic)", I("ar"), { z: true })}${fld("Gender", Sel("gender", ["Male", "Female"]), { req: true })}</div>
      <div class="o_inner_group">${fld("Nationality", Sel("nationality", NATIONALITIES), { req: true, z: true })}${fld("Date of birth", I("dob", { type: "date", cls: "sm" }))}${fld("Email", I("email", { type: "email" }), { req: true, hint: "Used to log in and to receive the welcome email." })}${fld("Mobile number", I("phone"))}</div></div>`;
  else if (h.step === 2) body = `<div class="o_group"><div class="o_inner_group">${fld("Employment No.", I("no", { cls: "sm" }), { req: true, z: true })}${fld("Job Position", I("title", { ph: "e.g. Staff Nurse" }), { req: true })}${fld("Department", Sel("dept", DEPTS), { req: true })}
        ${fld("Branch", Sel("branch", Object.values(BRANCHES).map((x) => [x.code, `${x.name} (${x.currency})`]), false), { req: true, z: true })}${fld("Direct Manager", `<select class="o_input" name="dm">${empOptions(Object.keys(EMP), d.dm)}</select>`, { req: true })}</div>
      <div class="o_inner_group" data-input="emp-hire-calc">${fld(`Basic salary (${cur} / month)`, I("basic", { type: "number", cls: "sm" }), { req: true })}${fld("Housing allowance", I("housing", { type: "number", cls: "sm" }))}${fld("Transportation allowance", I("transport", { type: "number", cls: "sm" }))}
        <label>Total monthly salary</label><div><b id="hireTotal">${money(total, cur)}</b></div></div></div><div class="muted small">These amounts open the employee's first contract.</div>`;
  else if (h.step === 3) body = `<div class="o_group"><div class="o_inner_group">${fld("First working day", I("firstDay", { type: "date", cls: "sm" }), { req: true, hint: "The employee stays Pending until this date." })}
      ${fld("Onboarding checklist", Sel("onboarding", [["std", "Standard onboarding"], ["none", "Don't send an onboarding"]], false), { req: true, z: true, hint: "The checklist itself is Phase 3 (Onboarding)." })}</div><div class="o_inner_group"></div></div>`;
  else body = `<div class="o_group"><div class="o_inner_group"><div class="o_gtitle">Personal</div>${row("Name", esc(`${d.first} ${d.last}`))}${row("Gender", esc(d.gender))}${row("Nationality", esc(d.nationality))}${row("Email", esc(d.email))}${row("Mobile number", esc(d.phone || "—"))}</div>
      <div class="o_inner_group"><div class="o_gtitle">Job</div>${row("Employment No.", esc(d.no))}${row("Job Position", esc(d.title))}${row("Department", esc(d.dept))}${row("Branch", esc(branch(d.branch).name))}${row("Direct Manager", empChip(d.dm))}
        ${row("Total monthly salary", `<b>${money(total, cur)}</b>`)}${row("First working day", fmtDate(d.firstDay))}${row("Onboarding", d.onboarding === "std" ? "Standard onboarding" : "Not sent")}</div></div>
      <div class="o_alert"><i class="fa fa-info-circle"></i><div>Create Employee makes the employee file and the first contract, and tells the manager. In ZenHR's demo no second person approves a new employee or the salary.</div></div>`;
  return `${controlPanel({ title: "New Employee", back: { label: "Employees", href: href("employees") } })}
    <div class="o_content"><div class="o_form_view"><div class="o_form_main">
      <div class="o_form_statusbar"><div class="o_statusbar_buttons"><button class="btn btn-primary" data-act="emp-hire-next">${h.step === 4 ? "Create Employee" : "Next"}</button>${h.step > 1 ? `<button class="btn btn-secondary" data-act="emp-hire-back">Back</button>` : ""}<button class="btn btn-secondary" data-act="emp-hire-cancel">Discard</button></div>${statusbar(HIRE_STEPS, HIRE_STEPS[h.step - 1])}</div>
      <div class="o_form_sheet_bg"><div class="o_form_sheet" id="hireForm"><div class="oe_title"><h1>${d.first ? esc(`${d.first} ${d.last || ""}`) : "New Employee"}<span class="o_sub">Step ${h.step} of 4: ${HIRE_STEPS[h.step - 1]}</span></h1></div>${body}</div></div></div></div></div>`;
}
function hireRead() { $$("#hireForm [name]").forEach((el) => (ui.hire.d[el.name] = el.value.trim())); }
function hireValid(step) {
  const f = validator($("#hireForm")), { v } = f, all = Object.values(allEmp());
  if (step === 1) {
    f.need("first", "First name"); f.need("last", "Last name"); f.need("gender", "Gender"); f.need("nationality", "Nationality"); f.need("email", "Email");
    if (v("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) f.bad("email", "Email is invalid");
    else if (v("email") && all.some((x) => (x.email || "").toLowerCase() === v("email").toLowerCase())) f.bad("email", "Email has already been taken");
    if (v("dob") && daysTo(v("dob")) > -18 * 365.25) f.bad("dob", "Employee must be at least 18 years old");
    if (v("phone") && !/^\+?[\d\s-]{8,}$/.test(v("phone"))) f.bad("phone", "Mobile number is invalid");
  } else if (step === 2) {
    f.need("no", "Employment No."); f.need("title", "Job position"); f.need("dept", "Department"); f.need("dm", "Direct Manager"); f.need("basic", "Basic salary");
    if (v("no") && all.some((x) => x.no === v("no"))) f.bad("no", "Employment number has already been taken");
    if (v("basic") !== "" && +v("basic") <= 0) f.bad("basic", "Amount must be more than 0");
    if (+v("housing") < 0) f.bad("housing", "Amount must be 0 or more");
    if (+v("transport") < 0) f.bad("transport", "Amount must be 0 or more");
  } else if (step === 3) { f.need("firstDay", "First working day"); if (v("firstDay") && v("firstDay") < relIso(-365)) f.bad("firstDay", "First working day can't be more than a year ago"); }
  return f.done();
}
function hireCreate() {
  const d = ui.hire.d, key = uid("emp");
  S.hires[key] = { name: `${d.first} ${d.last}`, ar: d.ar, no: d.no, title: d.title, dept: d.dept, dm: d.dm, roles: [], email: d.email, phone: d.phone, branch: d.branch, nationality: d.nationality, gender: d.gender, dob: d.dob,
    joined: d.firstDay, salary: { basic: +d.basic, housing: +d.housing || 0, transport: +d.transport || 0 } };
  conEnsure();
  const log = empLog(key); log.log = [];
  logOn(log, `Employee added. First working day ${fmtDate(d.firstDay)}.`);
  logOn(log, `${empName(d.dm)} was told that ${S.hires[key].name} joins the team on ${fmtDate(d.firstDay)}.${d.onboarding === "std" ? " The onboarding checklist will be sent (Phase 3)." : ""}`, null, "system");
  ui.hire = null; save(); go("employees", "form", { id: key }); notify("Employee added successfully.");
}

function terminateDialog(k) {
  const e = allEmp()[k], cur = conNow(k), open = [];
  if (cur && conState(cur) === "Running") open.push(`Contract ${cur.ref} is running and will be closed on the termination date.`);
  const adj = (S.adjustments || []).filter((x) => x.emp === k && x.state === "pending"); if (adj.length) open.push(`${adj.length} salary adjustment request${adj.length === 1 ? " is" : "s are"} still waiting for approval.`);
  const assets = extraOf(k, "assets"); if (assets.length) open.push(`${assets.length} asset${assets.length === 1 ? "" : "s"} to return: ${assets.map((x) => x.name).join(", ")}.`);
  openDialog({ title: `Terminate ${esc(e.name)}`, size: "lg", okLabel: "Terminate",
    body: `<div class="o_inner_group">${fld("Termination date", `<input class="o_input sm" type="date" name="date" value="${todayIso()}">`, { req: true })}${fld("Reason", `<select class="o_input" name="reason">${options(TERM_REASONS)}</select>`, { req: true })}${fld("Notes", `<textarea class="o_input" name="notes" style="min-height:60px"></textarea>`)}</div>
      <div class="o_alert ${open.length ? "warning" : ""}"><i class="fa fa-search"></i><div><b>Background check</b>${open.length ? `<ul style="margin:2px 0 0;padding-left:18px">${open.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ": nothing pending."}</div></div>
      <div class="muted small">In ZenHR, termination is a direct HR action with no approval chain: our evaluation flagged this. An approval step can be added here if you want one.</div>`,
    onOk: (m) => {
      const f = validator(m); f.need("date", "Termination date"); f.need("reason", "Reason");
      if (f.v("date") && f.v("date") < e.joined) f.bad("date", "Termination date can't be before the first working day");
      if (!f.done()) return false;
      S.empState[k] = { status: "Terminated", date: f.v("date"), reason: f.v("reason"), notes: f.v("notes") };
      conOf(k).forEach((c) => { if (!c.cancelled && (!c.end || c.end > f.v("date"))) { if (c.start > f.v("date")) c.cancelled = true; else c.end = f.v("date"); logOn(c, `Closed: employee terminated (${f.v("reason")}).`); } });
      logOn(empLog(k), `Terminated on ${fmtDate(f.v("date"))}: ${f.v("reason")}.${f.v("notes") ? ` ${f.v("notes")}` : ""}`, { from: "Active", to: "Terminated", field: "Status" });
      save(); render(); notify("Employee terminated. The manager was told.", "warning");
    } });
}

registerActions({
  "emp-open": (el) => go("employees", "form", { id: el.dataset.id }),
  "emp-hire-calc": (el) => { const n = (x) => +$(`[name=${x}]`, el).value || 0; $("#hireTotal").textContent = money(n("basic") + n("housing") + n("transport"), branch(ui.hire.d.branch).currency); },
  "emp-hire-next": () => { const h = ui.hire; if (h.step < 4) { hireRead(); if (!hireValid(h.step)) return; h.step += 1; render(); } else hireCreate(); },
  "emp-hire-back": () => { hireRead(); ui.hire.step -= 1; render(); },
  "emp-hire-cancel": () => { ui.hire = null; go("employees"); },
  "emp-activate": (el) => { const k = el.dataset.id, e = allEmp()[k]; if (!isHR()) return; confirmDialog({ title: "Activate now?", text: `The first working day of ${esc(e.name)} becomes today and the employee is Active at once.`, okLabel: "Activate Now", onOk: () => {
    const c = conNow(k); if (c && c.start === e.joined) { c.start = todayIso(); if (c.probationEnd) c.probationEnd = addDaysIso(todayIso(), 89); }
    e.joined = todayIso(); logOn(empLog(k), "Activated before the planned first day.", { from: "Pending", to: "Active", field: "Status" }); save(); render(); notify("Employee is now active."); } }); },
  "emp-cancel-hire": (el) => { const k = el.dataset.id; if (!isHR()) return; confirmDialog({ title: "Cancel this hire?", text: "The employee becomes Terminated with the reason “Cancelled before joining”. The manager is told.", okLabel: "Cancel Hire", onOk: () => {
    S.empState[k] = { status: "Terminated", date: todayIso(), reason: "Cancelled before joining", notes: "" }; conOf(k).forEach((c) => (c.cancelled = true));
    logOn(empLog(k), "Hire cancelled before joining.", { from: "Pending", to: "Terminated", field: "Status" }); save(); render(); notify("Hire cancelled.", "warning"); } }); },
  "emp-terminate": (el) => (isHR() ? terminateDialog(el.dataset.id) : notify("Only HR can terminate an employee.", "warning")),
  "emp-add-line": (el) => { const k = el.dataset.id, tab = el.dataset.tab, X = EXTRA[tab];
    openDialog({ title: `Add: ${X.label}`, okLabel: "Save", body: `<div class="o_inner_group">${X.cols.map(([c, l, type], i) => fld(l, `<input class="o_input ${type === "date" ? "sm" : ""}" type="${type || "text"}" name="${c}">`, { req: i === 0 })).join("")}</div>`,
      onOk: (m) => { const f = validator(m); f.need(X.cols[0][0], X.cols[0][1]); if (!f.done()) return false; const r = {}; X.cols.forEach(([c]) => (r[c] = f.v(c))); extraOf(k, tab).push(r); logOn(empLog(k), `${X.label}: “${r[X.cols[0][0]]}” added.`); save(); render(); notify("Saved."); } }); },
});

registerApp("employees", {
  name: "Employees", order: 3, img: "img/app-employees.svg", ready: true, status: "Ready", home: "list",
  summary: "The employee database: adding employees, the employee file, pending hires and termination.",
  scope: ["Add New Employee in 3 steps and a review: personal details; job, manager and salary; first day and onboarding checklist.",
    "Employee file tabs: work and private information, bank accounts, family, documents (with expiry warnings), assets, contracts.",
    "Pending employees (hired, not started yet): activate now, or cancel before joining.", "Termination with date, reason and a background check of open items. Final settlement comes with Payroll."],
  menus: [{ key: "emp", label: "Employees", href: href("employees"), views: ["list", "form", "new"] }, { key: "con", label: "Contracts", href: href("contracts"), views: [] }],
  views: { list: empListView, form: empFormView, new: empNewView },
});
registerApp("onboarding", {
  name: "Onboarding", order: 2, fa: "fa-handshake-o", color: "#e0812a", ready: false, status: "Phase 3",
  summary: "The new hire's checklist. Odoo's Onboarding tab is almost empty; ZenHR's content fills it.",
  scope: ["Checklist templates: name and timing (on the hire date or N days before), arrival time, place and contact person, then the tasks.",
    "Task types: complete profile, upload or download a document, give an asset, add bank account, add family member, custom task; days allowed per task.",
    "New hire's page: first-day countdown, progress %, numbered tasks. HR is told as each task is completed.", "The same engine for offboarding, clearance and return-from-vacation checklists."],
});
registerApp("payroll", {
  name: "Payroll", order: 5, fa: "fa-money", color: "#2f9e6b", ready: false, status: "Phase 3",
  summary: "The monthly payroll run, with ZenHR's checks and approval chain.",
  scope: ["Pre-payroll checks before calculating: missing information, warnings and critical errors.",
    "Salary batches: Draft → Financial Officer → admin approval → Approved → Sent to employees; revert to draft.",
    "Loans, overtime, financial transactions and absence deductions flow into the month's payslip; final settlement on termination.", "Country rules per branch: Egypt social insurance and income tax, KSA GOSI, Iraq social security and tax; bank export."],
});

Object.assign(GUIDE.steps.find((g) => g.n === 8), { later: "", href: href("employees"),
  zen: ["Add New Employee: personal details; job, manager and salary; first day and onboarding checklist.", "Profile tabs for bank accounts, family, documents, assets, contracts. Terminate from the profile."],
  odoo: ["Odoo's Employees kanban and employee form.", "Added: the step-by-step New Employee form, Pending status, the file tabs, employment number, branch."],
  rules: ["Email and employment number must be unique; age 18 or more; salary above 0.", "Pending until the first working day; HR can activate now or cancel the hire.", "Bank, family and salary: HR and the employee only. Termination has no approval step in ZenHR."] });
