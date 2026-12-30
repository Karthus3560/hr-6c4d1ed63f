/* Contracts: Odoo's employee contracts carrying ZenHR's contract rules.
   ZenHR content: contract history per employee, renewal (type, role, dates, optional new salary), expiry warnings,
   and the Salary Adjustment request that a salary change goes through: Direct Manager -> Finance -> CEO.
   A renewal is saved at once; the salary only changes when the request is approved. If it is rejected the
   contract stays renewed with the old salary. */
"use strict";

const CON_TYPES = ["Limited", "Unlimited"];
const BASE_PAY = { EG: 18000, SA: 9000, IQ: 1500000 };
const conOf = (k) => (S.contracts || []).filter((c) => c.emp === k).sort((a, b) => (a.start < b.start ? -1 : 1));
const conNow = (k) => { const l = conOf(k).filter((c) => !c.cancelled); return l.filter((c) => c.start <= todayIso()).pop() || l[l.length - 1] || null; };
const conGet = (id) => (S.contracts || []).find((c) => c.id === id);
const conTotal = (c) => (+c.basic || 0) + (+c.housing || 0) + (+c.transport || 0);
const conCur = (c) => branch(allEmp()[c.emp].branch).currency;
const conState = (c) => (c.cancelled ? "Cancelled" : c.start > todayIso() ? "New" : c.end && (c.end < todayIso() || (c.end === todayIso() && empStatus(c.emp) === "Terminated")) ? "Expired" : "Running");
function conTag(c) {
  const s = conState(c);
  if (s === "Running" && c.end && daysTo(c.end) <= 60) return tag(`Expires in ${daysTo(c.end)} days`, "orange");
  return tag(s, { Running: "green", New: "blue", Expired: "grey", Cancelled: "red" }[s]);
}
const adjOf = (c) => (S.adjustments || []).find((a) => a.con === c.id && a.state === "pending");
const adjStep = (a) => a.chain.find((x) => x.status === "Pending");
const conNew = (o) => { const c = { id: uid("con"), ref: nextSeq("CON"), hours: 40, housing: 0, transport: 0, probationEnd: "", note: "", log: [], ...o }; S.contracts.push(c); return c; };

// Every employee has a contract: seeded staff get a history, people hired in the demo get one from the offer or the New Employee form.
function conEnsure() {
  S.contracts = S.contracts || []; S.adjustments = S.adjustments || []; S.empState = S.empState || {};
  const fixedEnd = { joseph: relIso(45), sayed: relIso(33), ali: relIso(52) };
  Object.entries(allEmp()).forEach(([k, e]) => {
    if (S.contracts.some((c) => c.emp === k)) return;
    const len = e.branch === "EG" ? 2 : 1, sal = e.salary || { basic: Math.round(BASE_PAY[e.branch] * (isManager(k) ? 1.8 : 1)), housing: Math.round(BASE_PAY[e.branch] * 0.15), transport: Math.round(BASE_PAY[e.branch] * 0.05) };
    const periods = []; let s = e.joined, end = addDaysIso(addYearsIso(s, len), -1), g = 0;
    while (end < todayIso() && g++ < 30) { periods.push([s, end]); s = addDaysIso(end, 1); end = addDaysIso(addYearsIso(s, len), -1); }
    periods.push([s, k === "magdy" ? "" : fixedEnd[k] || end]);
    const last = periods.slice(-3), n = last.length;
    last.forEach(([a, b], i) => { const f = Math.pow(1.08, n - 1 - i), c = conNew({ emp: k, type: b ? "Limited" : "Unlimited", start: a, end: b, probationEnd: a === e.joined ? addDaysIso(a, 89) : "", title: e.title,
      basic: Math.round(sal.basic / f), housing: Math.round(sal.housing / f), transport: Math.round(sal.transport / f), note: a === e.joined ? (e.fromApp ? "First contract, from the accepted offer" : "First contract") : "Contract renewal", by: "salim" });
      c.log = [{ at: Math.min(now(), toDate(a).getTime()), by: "system", text: `${c.note}.` }]; });
  });
}
SEEDS.push(() => { S.contracts = []; S.adjustments = []; });

const conSees = (c) => empSees(c.emp);
function conList(cons, { withEmp = true, salary = true } = {}) {
  const rows = cons.slice().reverse().map((c) => ({ attrs: `data-act="con-open" data-id="${c.id}"`, cells: [`<b>${esc(c.ref)}</b>`, ...(withEmp ? [empChip(c.emp)] : []), `${esc(c.type)}<div class="muted small">${esc(c.note)}</div>`, fmtDate(c.start), c.end ? fmtDate(c.end) : "—", esc(c.title),
    ...(salary ? [empSalary(c.emp) ? `${money(conTotal(c), conCur(c))}${adjOf(c) ? `<div class="small" style="color:#7a5200">Salary change pending</div>` : ""}` : `<i class="fa fa-lock muted"></i>`] : []), conTag(c)] }));
  return listView(["Reference", ...(withEmp ? ["Employee"] : []), "Contract type", "Start date", "End date", "Job title at signing", ...(salary ? ["Monthly salary"] : []), "Status"], rows, { check: false, empty: "No contracts yet" });
}
function conListView(q) {
  conEnsure();
  const s = searchVal().toLowerCase(), f = ["expiring", "all"].includes(q.f) ? q.f : "running";
  const list = S.contracts.filter(conSees).filter((c) => (f === "all" ? true : f === "expiring" ? conState(c) === "Running" && c.end && daysTo(c.end) <= 60 : ["Running", "New"].includes(conState(c)))).filter((c) => hit(s, c.ref, empName(c.emp), c.title, c.type)).sort((a, b) => (a.end || "9") < (b.end || "9") ? 1 : -1);
  const fl = (v, l) => `<a href="${href("contracts", "list", v === "running" ? {} : { f: v })}" class="${f === v ? "on" : ""}">${l}</a>`;
  return `${controlPanel({ title: "Contracts", search: searchBox({ facets: f === "running" ? [] : [{ label: f === "all" ? "All contracts" : "Expiring within 60 days", href: href("contracts") }], placeholder: "Search contracts...", panel: `<h6>Filters</h6>${fl("running", "Running and new")}${fl("expiring", "Expiring within 60 days")}${fl("all", "All contracts")}` }), right: pager(list.length) })}
    <div class="o_content">${isHR() ? `<div class="muted small" style="padding:8px 16px 0">A new contract is made from the employee: open the employee and choose Renew Contract. The first contract is opened by the hire.</div>` : ""}${conList(list)}</div>`;
}
function conFormView(q) {
  conEnsure();
  const c = conGet(q.id);
  if (!c || !conSees(c)) return notFound("Contracts", href("contracts"));
  const e = allEmp()[c.emp], state = conState(c), sal = empSalary(c.emp), cur = conCur(c), a = adjOf(c), edit = isHR() && ["Running", "New"].includes(state);
  const cb = { ro: !edit };
  return `${controlPanel({ title: c.ref, back: { label: "Contracts", href: href("contracts") }, right: pager(1) })}
    <div class="o_content"><div class="o_form_view"><div class="o_form_main">
      <div class="o_form_statusbar"><div class="o_statusbar_buttons">${isHR() && state === "Running" && conNow(c.emp) === c && empStatus(c.emp) === "Active" ? `<button class="btn btn-primary" data-act="con-renew" data-id="${c.emp}">Renew Contract</button>` : ""}</div>${statusbar(["New", "Running", "Expired"], state === "Cancelled" ? "New" : state, { refused: state === "Cancelled" ? "Cancelled" : "" })}</div>
      <div class="o_form_sheet_bg"><div class="o_form_sheet">
        <div class="oe_button_box">${statButton({ icon: "fa-user", value: "1", text: "Employee", href: empHref(c.emp, { tab: "contracts" }) })}</div>
        ${a ? `<div class="o_alert warning" style="margin-bottom:16px"><i class="fa fa-hourglass-half"></i><div>Salary change <a href="${href("contracts", "adjustments")}"><b>${esc(a.ref)}</b></a> is waiting for <b>${esc(empName(adjStep(a).who))}</b>. This contract keeps the old salary until it is approved.</div></div>` : ""}
        ${state === "Running" && c.end && daysTo(c.end) <= 60 ? `<div class="o_alert warning" style="margin-bottom:16px"><i class="fa fa-exclamation-triangle"></i><div>This contract ends on <b>${fmtDate(c.end)}</b>. Renew it or terminate the employee.</div></div>` : ""}
        <div class="oe_title"><h1>${esc(c.ref)}<span class="o_sub">${esc(e.name)} · ${esc(c.note)}</span></h1></div>
        <div class="o_group"><div class="o_inner_group">${row("Employee", empChip(c.emp))}${row("Department", esc(e.dept))}${row("Job title at signing", esc(c.title), true)}${row("Contract type", bound("contracts", c, "type", { type: "select", opts: options(CON_TYPES, c.type, false), ...cb }), true)}</div>
          <div class="o_inner_group">${row("Start date", fmtDate(c.start))}${row("End date", c.type === "Unlimited" ? `<span class="muted">Open ended</span>` : bound("contracts", c, "end", { type: "date", cls: "sm", ...cb }))}${row("Probation ends", c.probationEnd ? fmtDate(c.probationEnd) : `<span class="muted">—</span>`, true)}${row("Working hours / week", bound("contracts", c, "hours", { type: "num", cls: "xs", ...cb }))}</div></div>
        <div class="o_notebook"><div class="nav-tabs"><a class="on">Salary Information</a></div><div class="tab-pane">${sal ? `<div class="o_group"><div class="o_inner_group">${row(`Basic salary (${cur})`, `<b>${money(c.basic, cur)}</b>`)}${row("Housing allowance", bound("contracts", c, "housing", { type: "num", cls: "xs", ...cb }), true)}${row("Transportation allowance", bound("contracts", c, "transport", { type: "num", cls: "xs", ...cb }), true)}${row("Total monthly salary", `<b>${money(conTotal(c), cur)}</b>`)}</div>
          <div class="o_inner_group"><div class="muted small" style="grid-column:1/-1">The basic salary can't be typed over: a change goes through a Salary Adjustment request (Direct Manager → Finance → CEO) and feeds Payroll once approved.</div></div></div>` : `<div class="muted"><i class="fa fa-lock"></i> Salary is visible to HR, finance and the employee only.</div>`}</div></div>
      </div></div></div>${chatter("contracts", c)}</div></div>`;
}
BIND_HOOKS.contracts = {
  check: (c, field, v) => (!isHR() ? "Only HR can change a contract." : field === "end" && v && v <= c.start ? "End date must be after the start date" : field === "hours" && !(+v > 0 && +v <= 60) ? "Working hours must be between 1 and 60" : (field === "housing" || field === "transport") && +v < 0 ? "Amount must be 0 or more" : ""),
  after: (c, field, old, v) => { if (field === "type" && v === "Unlimited") c.end = ""; if (field === "type" && v === "Limited" && !c.end) c.end = addDaysIso(addYearsIso(c.start, 1), -1); logOn(c, "", { from: String(old ?? ""), to: String(v), field: { type: "Contract type", end: "End date", hours: "Working hours", housing: "Housing allowance", transport: "Transportation allowance" }[field] || field }); },
};

function renewDialog(k) {
  conEnsure();
  const e = allEmp()[k], cur = conNow(k), cc = branch(e.branch).currency, start = cur && cur.end ? addDaysIso(cur.end, 1) : todayIso(), len = e.branch === "EG" ? 2 : 1;
  openDialog({ title: `Renew Contract: ${esc(e.name)}`, size: "lg", okLabel: "Renew Contract",
    body: `<div class="o_group"><div class="o_inner_group">${fld("Contract type", `<select class="o_input" name="type">${options(CON_TYPES, "Limited", false)}</select>`, { req: true })}${fld("Job Position", `<input class="o_input" name="title" value="${esc(e.title)}">`, { req: true })}${fld("Working hours / week", `<input class="o_input xs" type="number" name="hours" value="${cur ? cur.hours : 40}">`, { req: true })}</div>
      <div class="o_inner_group">${fld("Start date", `<input class="o_input sm" type="date" name="start" value="${start}">`, { req: true })}${fld("End date", `<input class="o_input sm" type="date" name="end" value="${addDaysIso(addYearsIso(start, len), -1)}">`, { req: true })}</div></div>
      <div class="o_inner_group">${fld(`New basic salary (${cc})`, `<input class="o_input sm" type="number" min="0" name="basic" placeholder="${cur ? cur.basic : ""}">`, { hint: `Now ${money(cur ? cur.basic : 0, cc)}. Leave empty to keep it. A change creates a Salary Adjustment request; the salary changes only when it is approved.` })}${fld("Notes", `<textarea class="o_input" name="notes" style="min-height:50px"></textarea>`)}</div>`,
    onOk: (m) => {
      const f = validator(m), v = f.v, unl = v("type") === "Unlimited";
      f.need("start", "Start date"); f.need("title", "Job position");
      if (!unl) { f.need("end", "End date"); if (v("end") && v("start") && v("end") <= v("start")) f.bad("end", "End date must be after the start date"); }
      if (cur && v("start") && v("start") <= cur.start) f.bad("start", "Start date must be after the current contract's start date");
      if (!(+v("hours") > 0 && +v("hours") <= 60)) f.bad("hours", "Working hours must be between 1 and 60");
      if (v("basic") !== "" && !(+v("basic") > 0)) f.bad("basic", "Amount must be more than 0");
      if (!f.done()) return false;
      const old = cur ? cur.basic : 0, nb = v("basic") === "" ? old : +v("basic");
      if (cur && (!cur.end || cur.end >= v("start"))) { cur.end = addDaysIso(v("start"), -1); cur.type = "Limited"; logOn(cur, `Closed by the renewal on ${fmtDate(v("start"))}.`); }
      const c = conNew({ emp: k, type: v("type"), start: v("start"), end: unl ? "" : v("end"), title: v("title"), hours: +v("hours"), basic: old, housing: cur ? cur.housing : 0, transport: cur ? cur.transport : 0, note: "Contract renewal", by: me() });
      logOn(c, `Contract renewed${v("notes") ? `: ${v("notes")}` : "."}`);
      if (v("title") !== e.title) { logOn(empLog(k), "", { from: e.title, to: v("title"), field: "Job Position" }); e.title = v("title"); }
      let a = null;
      if (nb !== old) {
        const chain = [e.dm, "bahgat", "magdy"].filter((x, i, l) => x && x !== k && l.indexOf(x) === i).map((who, i) => ({ who, status: i ? "Waiting" : "Pending", reason: "" }));
        a = { id: uid("adj"), ref: nextSeq("SAL"), emp: k, con: c.id, old, amount: nb, effective: v("start"), notes: v("notes"), by: me(), at: now(), state: "pending", chain };
        S.adjustments.push(a); logOn(c, `Salary change ${a.ref} sent for approval: ${money(old, cc)} to ${money(nb, cc)}.`);
      }
      logOn(empLog(k), `Contract renewed (${c.ref}): ${v("type")}${unl ? "" : ` until ${fmtDate(v("end"))}`}.`);
      save(); closeLayer(); go("contracts", "form", { id: c.id }); notify(a ? `Contract renewed. Salary change ${a.ref} is pending approval.` : "Contract renewed.");
    } });
}

function adjListView() {
  conEnsure();
  const list = S.adjustments.filter((a) => empSalary(a.emp) || a.chain.some((x) => x.who === me())).slice().reverse();
  const rows = list.map((a) => { const cc = branch(allEmp()[a.emp].branch).currency, st2 = adjStep(a), mine = a.state === "pending" && st2 && (st2.who === me() || isSuper());
    return { cls: "static", cells: [`<b>${esc(a.ref)}</b>`, empChip(a.emp), `${money(a.old, cc)} <i class="fa fa-long-arrow-right"></i> <b>${money(a.amount, cc)}</b>`, fmtDate(a.effective),
      a.chain.map((x) => `${empAvatar(x.who)} ${tag(x.status, { Approved: "green", Pending: "orange", Rejected: "red", Waiting: "grey" }[x.status])}`).join(" "),
      a.state === "pending" ? tag("Pending", "orange") : a.state === "approved" ? tag("Approved", "green") : `${tag("Rejected", "red")}<div class="small muted">${esc(a.chain.find((x) => x.status === "Rejected").reason)}</div>`,
      mine ? `<button class="btn btn-primary btn-sm" data-act="adj-approve" data-id="${a.id}">Approve</button> <button class="btn btn-secondary btn-sm" data-act="adj-reject" data-id="${a.id}">Reject</button>` : a.state === "pending" ? `<span class="muted small">Waiting for ${esc(empName(st2.who))}</span>` : ""] }; });
  return `${controlPanel({ title: "Salary Adjustments", right: pager(list.length) })}<div class="o_content"><div class="muted small" style="padding:8px 16px 0">Created when a contract renewal changes the basic salary. Chain: Direct Manager → Finance → CEO. Switch user (top right) to approve as each one.</div>
    ${listView(["Request", "Employee", "Basic salary", "Effective", "Approvals", "Status", ""], rows, { check: false, empty: "No salary adjustments yet. Renew a contract with a new basic salary to create one." })}</div>`;
}
function adjDecide(a, ok, reason = "") {
  const s = adjStep(a), c = conGet(a.con), cc = conCur(c);
  s.status = ok ? "Approved" : "Rejected"; s.reason = reason;
  const next = ok && a.chain.find((x) => x.status === "Waiting");
  if (!ok) { a.state = "rejected"; logOn(c, `Salary change ${a.ref} rejected: ${reason}. The contract stays renewed with the old salary.`); }
  else if (next) { next.status = "Pending"; logOn(c, `Salary change ${a.ref} approved; now with ${empName(next.who)}.`); }
  else { a.state = "approved"; const e = allEmp()[a.emp]; logOn(c, "", { from: money(a.old, cc), to: money(a.amount, cc), field: `Basic salary, ${a.ref} approved` }); c.basic = a.amount; if (e.salary) e.salary.basic = a.amount; }
  save(); render(); notify(ok ? (next ? `Approved. Sent to ${empName(next.who)}.` : "Approved. The new salary is on the contract.") : "Rejected. The contract keeps the old salary.", ok ? "success" : "warning");
}

registerActions({
  "con-open": (el) => go("contracts", "form", { id: el.dataset.id }),
  "con-renew": (el) => (isHR() ? renewDialog(el.dataset.id) : notify("Only HR can renew a contract.", "warning")),
  "adj-approve": (el) => adjDecide(S.adjustments.find((a) => a.id === el.dataset.id), true),
  "adj-reject": (el) => { const a = S.adjustments.find((x) => x.id === el.dataset.id);
    openDialog({ title: `Reject ${esc(a.ref)}`, okLabel: "Reject", body: `<div class="o_inner_group">${fld("Reason", `<textarea class="o_input" name="reason" style="min-height:60px"></textarea>`, { req: true })}</div>`,
      onOk: (m) => { const f = validator(m); f.need("reason", "Reason"); if (!f.done()) return false; closeLayer(); adjDecide(a, false, f.v("reason")); } }); },
});

registerApp("contracts", {
  name: "Contracts", order: 4, fa: "fa-book", color: "#3a7bd5", ready: true, status: "Ready", home: "list",
  summary: "Employee contracts with hours, salary and allowances; renewal and salary change approval. Feeds Payroll.",
  scope: ["First contract opened by the hire, with the salary from the accepted offer.", "Renewal: type, job position, dates, hours and an optional new basic salary.",
    "A salary change goes Direct Manager → Finance → CEO; the contract is renewed at once and the salary changes only when approved.", "Warnings for contracts that end within 60 days."],
  menus: [{ key: "con", label: "Contracts", href: href("contracts"), views: ["list", "form"] }, { key: "adj", label: "Salary Adjustments", href: href("contracts", "adjustments"), views: ["adjustments"], zx: true }, { key: "emp", label: "Employees", href: href("employees"), views: [] }],
  views: { list: conListView, form: conFormView, adjustments: adjListView },
});

Object.assign(GUIDE.steps.find((g) => g.n === 9), { later: "",
  zen: ["Contract history on the employee: type, dates, probation end, job title and salary at signing.", "Renew Contract with an optional new salary, which becomes a Salary Adjustment request."],
  odoo: ["Odoo's contract form: dates, working hours, wage; it feeds Payroll.", "Added: housing and transportation allowances, probation end, renewal dialog, the salary approval chain."],
  rules: ["The first contract comes from the accepted offer or the New Employee form.", "Renewal is saved at once. Salary change: Direct Manager → Finance → CEO.", "If the salary change is rejected the contract stays renewed with the old salary.", "Warning 60 days before a contract ends."] });
