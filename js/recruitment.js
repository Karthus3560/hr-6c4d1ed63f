/* Recruitment: Odoo's Recruitment app carrying ZenHR's hiring workflow.
   Source of the content: our ZenHR evaluation (workflows "Vacancy request", "Job opening", "Hiring pipeline",
   "Internal job application") and its offline demo. Source of the layout: Odoo 19 hr_recruitment views.

   How ZenHR maps onto Odoo here:
   - Vacancy request (manager asks, approval chain)  -> new menu "Vacancy Requests"; approval creates the Job Position.
   - Job opening                                     -> Odoo Job Position + branch, salary range, filled count, status, job-board switch.
   - Applicant states (Applied ... Selected, Hired)  -> Odoo application stages, renamed. Rejected -> Odoo's Refuse / Restore.
   - Interviews with a 1-5 score per interviewer     -> "Interviews" tab and menu (Odoo only has a calendar meeting).
   - Offer (basic + housing + transport, start date) -> "Offer" tab and menu (Odoo only has one "proposed salary" field).
   - Hire                                            -> Odoo's own "Create Employee" button.
   Permissions follow ZenHR: HR / Super Admin manage everything; managers see their department's positions read-only
   and score the interviews they sit on; salary offers are HR only; employees only use the Internal Job Board. */
"use strict";

const PIPE = ["Applied", "Shortlisted", "Interview Scheduled", "Interview Completed", "Selected"];
const STAGES = [...PIPE, "Hired"];
const SOURCES = ["Website", "LinkedIn", "Referral", "Internal"];
const JOB_STATUS = ["Open", "On hold", "Closed"];
const VAC_REASONS = ["New position", "Replacement", "Temporary"];
const SCORES = [[1, "1 – Poor"], [2, "2 – Fair"], [3, "3 – Good"], [4, "4 – Very good"], [5, "5 – Excellent"]];
// Odoo's standard refuse reasons, plus the one ZenHR sets by itself when an offer is declined.
const REFUSE_REASONS = [["Does not fit the job requirements", "Odoo standard"], ["Refused by applicant: job fit", "Odoo standard"], ["Refused by applicant: salary", "Odoo standard"],
  ["Job already fulfilled", "Odoo standard"], ["Duplicate", "Odoo standard"], ["Spam", "Odoo standard"], ["Offer declined", "ZenHR"]];
const STAGE_MAP = [["Applied", "New"], ["Shortlisted", "Qualification"], ["Interview Scheduled", "First Interview"], ["Interview Completed", "Second Interview"], ["Selected", "Contract Proposal"], ["Hired", "Contract Signed"]];
const COLOR = { "Open": "green", "On hold": "orange", "Closed": "grey", "Scheduled": "blue", "Completed": "green", "Cancelled": "grey", "Pending": "orange", "Accepted": "green",
  "Declined": "red", "Withdrawn": "grey", "Waiting": "grey", "Approved": "green", "Rejected": "red", "Draft": "grey", "To Approve": "orange",
  "Website": "blue", "LinkedIn": "purple", "Referral": "orange", "Internal": "teal", "Hired": "green", "Refused": "red" };
const st = (s) => tag(s, COLOR[s] || "grey");
const VAC_STATE = { draft: "Draft", pending: "To Approve", approved: "Approved", rejected: "Rejected" };

const recHref = (view, q = {}) => href("recruitment", view, q);
const job = (id) => S.jobs.find((o) => o.id === id);
const applicant = (id) => S.applicants.find((a) => a.id === id);
const interview = (id) => S.interviews.find((x) => x.id === id);
const vacancy = (id) => S.vacancies.find((v) => v.id === id);
const offerOf = (a) => S.offers.find((o) => o.appId === a.id && ["Pending", "Accepted"].includes(o.status));
const lastOffer = (a) => offerOf(a) || S.offers.filter((o) => o.appId === a.id).slice(-1)[0];
const ivsOf = (a) => S.interviews.filter((x) => x.appId === a.id).sort((x, y) => (x.at < y.at ? 1 : -1));
const avgScore = (a) => { const f = a.feedback || []; return f.length ? f.reduce((s, x) => s + x.score, 0) / f.length : null; };
const jobCur = (o) => branch(o && o.branch).currency;
const salRange = (o) => (o.salMin ? `${money(o.salMin, jobCur(o))} – ${money(o.salMax, jobCur(o))}` : `Up to ${money(o.salMax, jobCur(o))}`);
const offerTotal = (of) => of.basic + of.housing + of.transport;
const hit = (s, ...vals) => !s || vals.some((v) => String(v || "").toLowerCase().includes(s));

/* ------------------------------------------------------------------ who sees what (ZenHR's rules) */
const recAdmin = (u = me()) => isHR(u);
function seesJob(o, u = me()) {
  if (recAdmin(u) || o.hm === u) return true;
  const depts = new Set([emp(u).dept, ...reportsOf(u).map((k) => EMP[k].dept)]);
  return isManager(u) && depts.has(o.dept) && emp(u).branch === o.branch;
}
const isInterviewer = (a, u = me()) => S.interviews.some((x) => x.appId === a.id && x.interviewers.includes(u) && x.status !== "Cancelled");
function seesApp(a, u = me()) {
  if (recAdmin(u)) return true;
  if (a.userKey === u) return false;                       // own application: status only, on the Job Board
  const o = job(a.jobId);
  return (o && seesJob(o, u)) || isInterviewer(a, u);
}
const canFeedback = (x, u = me()) => x.status !== "Cancelled" && (x.interviewers.includes(u) || recAdmin(u)) && (x.status === "Completed" || toDate(x.at).getTime() <= now());
// Anyone with a part in recruitment (HR, a manager with positions, an interviewer). Other employees only get the Job Board.
const recCanUse = (u = me()) => recAdmin(u) || S.jobs.some((o) => seesJob(o, u)) || S.interviews.some((x) => x.interviewers.includes(u));
const hrOnly = (fn) => (el, e) => (recAdmin() ? fn(el, e) : notify("Only HR can do this. Use the user menu (top right) to switch to the HR admin.", "warning"));

/* ------------------------------------------------------------------ sample data (invented; same cast as the ZenHR demo) */
SEEDS.push(() => {
  S.jobs = [
    { id: "job-bgd-nurse", title: "Staff Nurse – Baghdad", dept: "Nursing", branch: "IQ", hm: "haider", count: 3, filled: 1, salMin: 1000000, salMax: 1400000, status: "Open", internal: true, opened: relIso(-20), fav: true,
      desc: "Ward nurses for the Baghdad hospital, rotating shifts. Iraqi nursing licence required.", log: [{ at: relTs(-20), by: "salim", text: "Job position created." }] },
    { id: "job-ryd-icu", title: "ICU Nurse – Riyadh", dept: "Nursing", branch: "SA", hm: "faisal", count: 2, filled: 0, salMin: 7000, salMax: 9500, status: "Open", internal: true, opened: relIso(-3), vacId: "vac-1",
      desc: "Intensive care nurses for the Riyadh clinic. SCFHS registration and 2+ years of ICU experience.", log: [{ at: relTs(-3, 12), by: "system", text: "Job position created from the approved vacancy request VAC-0001." }] },
    { id: "job-cai-acc", title: "Accountant – Cairo", dept: "Finance", branch: "EG", hm: "bahgat", count: 1, filled: 0, salMin: 14000, salMax: 20000, status: "Open", internal: false, opened: relIso(-30),
      desc: "General ledger, month-end close and payroll journal entries for the group's Egypt entity.", log: [{ at: relTs(-30), by: "salim", text: "Job position created." }] },
  ];
  S.applicants = []; S.interviews = []; S.offers = []; S.hires = {};
  const mk = (id, jobId, name, email, phone, source, stage, daysAgo, x = {}) => {
    const a = { id, jobId, name, email, phone, source, stage, nationality: x.nat || "Other", gender: x.gender || "Female", cv: x.cv === undefined ? `${name.replace(/\s+/g, "_")}_CV.pdf` : x.cv,
      notes: x.notes || "", appliedAt: relTs(-daysAgo, 9), feedback: [], refused: !!x.reason, refuseReason: x.reason || "",
      log: [{ at: relTs(-daysAgo, 9), by: "system", text: `Application received (${source}).` }] };
    if (stage !== "Applied") a.log.unshift({ at: relTs(-Math.max(0, daysAgo - 2), 11), by: "salim", text: "", track: { from: "Applied", to: stage, field: "Stage" } });
    if (x.reason) a.log.unshift({ at: relTs(-Math.max(0, daysAgo - 2), 12), by: "salim", text: "Application refused.", track: { from: "", to: x.reason, field: "Refuse reason" } });
    S.applicants.push(a); return a;
  };
  mk("app-01", "job-bgd-nurse", "Noor Abbas", "noor.abbas@example.com", "+964 770 123 4501", "Website", "Applied", 2, { nat: "Iraqi" });
  mk("app-02", "job-bgd-nurse", "Mustafa Jabbar", "mustafa.j@example.com", "+964 780 555 1202", "LinkedIn", "Shortlisted", 9, { nat: "Iraqi", gender: "Male", notes: "Five years in a private hospital in Erbil." });
  const hiba = mk("app-03", "job-bgd-nurse", "Hiba Salman", "hiba.salman@example.com", "+964 771 300 4403", "Referral", "Interview Scheduled", 12, { nat: "Iraqi", notes: "Referred by Zainab Kareem (Pharmacy)." });
  const karrar = mk("app-04", "job-bgd-nurse", "Karrar Hadi", "karrar.hadi@example.com", "+964 790 222 7704", "Website", "Hired", 25, { nat: "Iraqi", gender: "Male" });
  const maria = mk("app-05", "job-ryd-icu", "Maria Santos", "maria.santos@example.com", "+966 55 120 3305", "LinkedIn", "Interview Completed", 3, { notes: "Iqama transfer needed." });
  mk("app-06", "job-ryd-icu", "Ahmed Al Otaibi", "ahmed.otaibi@example.com", "+966 50 778 2206", "Website", "Applied", 1, { nat: "Saudi", gender: "Male" });
  mk("app-07", "job-ryd-icu", "Reem Al Dossary", "reem.d@example.com", "+966 54 610 9907", "LinkedIn", "Applied", 3, { nat: "Saudi", reason: "Does not fit the job requirements", notes: "Less than 2 years of ICU experience." });
  const omar = mk("app-08", "job-cai-acc", "Omar Khaled", "omar.khaled@example.com", "+20 100 456 7808", "Referral", "Selected", 24, { nat: "Egyptian", gender: "Male", notes: "CMA candidate. Interviewed by the finance manager before the system was set up." });
  mk("app-09", "job-cai-acc", "Mona Fathy", "mona.fathy@example.com", "+20 112 300 9909", "Website", "Shortlisted", 15, { nat: "Egyptian" });
  mk("app-10", "job-cai-acc", "Youssef Adel", "youssef.adel@example.com", "+20 122 870 1010", "LinkedIn", "Shortlisted", 20, { nat: "Egyptian", gender: "Male", reason: "Refused by applicant: salary", cv: "" });

  // Karrar was hired 5 days ago: he is already an employee (shows the end of the flow).
  S.hires["emp-karrar"] = { name: "Karrar Hadi", no: "34", title: "Staff Nurse", dept: "Nursing", dm: "haider", roles: [], email: "karrar.hadi@example.com", phone: "+964 790 222 7704", branch: "IQ", nationality: "Iraqi", gender: "Male",
    joined: relIso(-5), salary: { basic: 1100000, housing: 200000, transport: 100000 }, fromApp: "app-04" };
  karrar.hiredAt = relTs(-5, 12); karrar.empId = "emp-karrar";
  S.offers.push({ id: "of-00", appId: karrar.id, basic: 1100000, housing: 200000, transport: 100000, start: relIso(-5), status: "Accepted", by: "salim", createdAt: relTs(-9) });
  karrar.log.unshift({ at: relTs(-5, 12), by: "salim", text: "Employee created from this application." });

  S.interviews.push(
    { id: "iv-01", appId: hiba.id, at: `${relIso(2)}T10:00`, interviewers: ["haider", "salim"], mode: "In person", location: "Baghdad Hospital – HR meeting room", status: "Scheduled", createdBy: "salim" },
    { id: "iv-02", appId: maria.id, at: `${relIso(-2)}T13:00`, interviewers: ["faisal", "salim"], mode: "Online", location: "Microsoft Teams (link sent by email)", status: "Completed", createdBy: "salim" },
  );
  hiba.log.unshift({ at: relTs(-2), by: "salim", text: `Interview scheduled: ${fmtDateTime(`${relIso(2)}T10:00`)}.` });
  maria.feedback.push(
    { ivId: "iv-02", by: "faisal", score: 4, text: "Strong ICU background; confident with ventilator care.", at: relTs(-2, 15) },
    { ivId: "iv-02", by: "salim", score: 4, text: "Good communication. Iqama transfer needs about 4 weeks.", at: relTs(-2, 16) },
  );
  maria.log.unshift({ at: relTs(-2, 16), by: "salim", text: "Interview completed. Feedback: 4 / 5 and 4 / 5." });
  S.offers.push({ id: "of-01", appId: omar.id, basic: 15000, housing: 1500, transport: 800, start: relIso(21), status: "Pending", by: "salim", createdAt: relTs(-1) });
  omar.log.unshift({ at: relTs(-1), by: "salim", text: `Offer made: ${money(17300, "EGP")} a month, starting ${fmtDate(relIso(21))}.` });

  S.vacancies = [
    { id: "vac-1", ref: "VAC-0001", title: "ICU Nurse – Riyadh", dept: "Nursing", branch: "SA", count: 2, budget: 9500, reason: "New position", notes: "Second ICU room opens next quarter.", by: "faisal", createdAt: relTs(-5), state: "approved", jobId: "job-ryd-icu",
      chain: [{ u: "magdy", role: "Direct Manager + Super Admin", status: "Approved", at: relTs(-3, 12) }],
      log: [{ at: relTs(-3, 12), by: "system", text: "Job position “ICU Nurse – Riyadh” created." }, { at: relTs(-3, 12), by: "magdy", text: "", track: { from: "To Approve", to: "Approved", field: "Status" } }, { at: relTs(-5), by: "faisal", text: "Vacancy request submitted." }] },
    { id: "vac-2", ref: "VAC-0002", title: "Solution Delivery Engineer", dept: "Operations", branch: "EG", count: 2, budget: 22000, reason: "Replacement", notes: "Two engineers moved to the Riyadh project.", by: "amgad", createdAt: relTs(-1), state: "pending", jobId: "",
      chain: [{ u: "rua", role: "Direct Manager", status: "Pending", at: null }, { u: "magdy", role: "Super Admin", status: "Waiting", at: null }],
      log: [{ at: relTs(-1), by: "amgad", text: "Vacancy request submitted." }] },
  ];
  S.seq.VAC = 2;
});

/* ====================================================================== 1. Vacancy requests */
const vacSees = (v, u = me()) => recAdmin(u) || v.by === u || v.chain.some((s) => s.u === u);
const vacStep = (v) => v.chain.find((s) => s.status === "Pending");
const vacCanAct = (v, u = me()) => { const s = vacStep(v); return v.state === "pending" && !!s && (s.u === u || isSuper(u)); };
// ZenHR chain for a vacancy: Direct Manager -> Super Admin. The same person twice becomes one step.
function vacChain(by) {
  const steps = [], dm = emp(by).dm, admin = Object.keys(EMP).find((k) => isSuper(k));
  if (dm && dm !== by) steps.push({ u: dm, role: "Direct Manager" });
  if (admin !== by) { const same = steps.find((s) => s.u === admin); if (same) same.role = "Direct Manager + Super Admin"; else steps.push({ u: admin, role: "Super Admin" }); }
  return steps.map((s, i) => ({ ...s, status: i ? "Waiting" : "Pending", at: null }));
}
function vacApproveAll(v) {
  v.state = "approved";
  const o = { id: uid("job"), title: v.title, dept: v.dept, branch: v.branch, hm: v.by, count: v.count, filled: 0, salMin: 0, salMax: v.budget, status: "Open", internal: false, opened: todayIso(), vacId: v.id, desc: v.notes || "",
    log: [{ at: now(), by: "system", text: `Job position created from the approved vacancy request ${v.ref}.` }] };
  S.jobs.push(o); v.jobId = o.id;
  logOn(v, `Job position “${o.title}” created.`, null, "system");
}

function vacanciesView() {
  const s = searchVal().toLowerCase();
  const list = S.vacancies.filter((v) => vacSees(v)).filter((v) => hit(s, v.ref, v.title, v.dept, empName(v.by))).sort((a, b) => b.createdAt - a.createdAt);
  const rows = list.map((v) => { const step = vacStep(v); return { attrs: `data-act="rec-vac-open" data-id="${v.id}"`, cells: [`<b>${esc(v.ref)}</b>`, esc(v.title), esc(v.dept), esc(branch(v.branch).name), empChip(v.by),
    { html: v.count, cls: "num" }, { html: money(v.budget, branch(v.branch).currency), cls: "num" }, esc(v.reason), step && v.state === "pending" ? empChip(step.u) : `<span class="muted">—</span>`, st(VAC_STATE[v.state])] }; });
  const canAsk = recAdmin() || isManager();
  return `${controlPanel({ title: "Vacancy Requests", primary: canAsk ? `<button class="btn btn-primary" data-act="rec-vac-new">New</button>` : "", search: searchBox({ placeholder: "Search vacancy requests..." }), right: pager(rows.length) })}
    <div class="o_content">${listView(["Reference", "Job title", "Department", "Branch", "Requested by", { label: "Positions", cls: "num" }, { label: "Budget / month", cls: "num" }, "Reason", "Waiting for", "Status"], rows,
      { empty: canAsk ? "No vacancy requests yet" : "Vacancy requests are made by managers and HR" })}</div>`;
}

function vacancyView(q) {
  const v = vacancy(q.id);
  if (!v || !vacSees(v)) return notFound("Vacancy Requests", recHref("vacancies"));
  const step = vacStep(v), cur = branch(v.branch).currency, o = v.jobId && job(v.jobId);
  let btns = "";
  if (v.state === "draft" && v.by === me()) btns += `<button class="btn btn-primary" data-act="rec-vac-submit" data-id="${v.id}">Submit</button>`;
  if (vacCanAct(v)) btns += `<button class="btn btn-primary" data-act="rec-vac-approve" data-id="${v.id}">Approve</button><button class="btn btn-secondary" data-act="rec-vac-reject" data-id="${v.id}">Reject</button>`;
  else if (v.state === "pending" && step) btns += `<span class="muted"><i class="fa fa-clock-o"></i> Waiting for ${esc(empName(step.u))} (${esc(step.role)}). Switch user at the top right to approve.</span>`;
  const cycle = listView(["Step", "Approver", "Role", "Status", "Decided on"], v.chain.map((s, i) => ({ cls: "static", cells: [i + 1, empChip(s.u), esc(s.role), st(s.status), s.at ? fmtDateTime(s.at) : `<span class="muted">—</span>`] })), { check: false, empty: "The approval cycle is built when the request is submitted" });
  return `${controlPanel({ title: v.ref, back: { label: "Vacancy Requests", href: recHref("vacancies") }, right: pager(1) })}
    <div class="o_content"><div class="o_form_view"><div class="o_form_main">
      <div class="o_form_statusbar"><div class="o_statusbar_buttons">${btns}</div>${statusbar(["Draft", "To Approve", "Approved"], v.state === "rejected" ? "To Approve" : VAC_STATE[v.state], { refused: v.state === "rejected" ? "Rejected" : "" })}</div>
      <div class="o_form_sheet_bg"><div class="o_form_sheet">
        <div class="oe_button_box">${o ? statButton({ icon: "fa-briefcase", value: "1", text: "Job Position", href: recHref("job", { id: o.id }) }) : ""}</div>
        <div class="oe_title"><h1>${esc(v.title)}<span class="o_sub">${esc(v.ref)} · requested on ${fmtDate(v.createdAt)}</span></h1></div>
        <div class="o_group"><div class="o_inner_group">${row("Requested by", empChip(v.by))}${row("Department", esc(v.dept))}${row("Branch", tag(branch(v.branch).name, "purple"))}</div>
          <div class="o_inner_group">${row("Number of positions", `<b>${v.count}</b>`)}${row("Budget per month", money(v.budget, cur))}${row("Reason", esc(v.reason))}</div></div>
        <div class="o_notebook"><div class="nav-tabs"><a class="on">Approval Cycle</a></div><div class="tab-pane">${cycle}
          ${v.rejectReason ? `<div class="o_alert danger" style="margin-top:12px"><i class="fa fa-times-circle"></i><div><b>Rejected:</b> ${esc(v.rejectReason)}</div></div>` : ""}
          <div style="margin-top:14px"><b>Notes</b><div class="muted">${esc(v.notes) || "—"}</div></div></div></div>
      </div></div></div>${chatter("vacancies", v)}</div></div>`;
}

function vacNewDialog() {
  const u = emp(me()), b = u.branch, admin = recAdmin();
  openDialog({ title: "New Vacancy Request", size: "lg", okLabel: "Save as draft",
    body: `<div class="o_inner_group">
      ${fld("Job title", `<input class="o_input" name="title" placeholder="e.g. Staff Nurse">`, { req: true })}
      ${fld("Department", `<select class="o_input" name="dept">${options(DEPTS, u.dept)}</select>`, { req: true })}
      ${fld("Branch", `<select class="o_input" name="branch" ${admin ? "" : "disabled"}>${options(Object.values(BRANCHES).map((x) => [x.code, `${x.name} (${x.currency})`]), b, false)}</select>`, { req: true, hint: admin ? "" : "Your own branch" })}
      ${fld("Number of positions", `<input class="o_input sm" type="number" min="1" name="count" value="1">`, { req: true })}
      ${fld("Budget per month", `<input class="o_input sm" type="number" min="0" name="budget">`, { req: true, hint: "Per position, in the branch currency" })}
      ${fld("Reason", `<select class="o_input" name="reason">${options(VAC_REASONS)}</select>`, { req: true })}
      ${fld("Notes", `<textarea class="o_input" name="notes" style="min-height:70px"></textarea>`)}</div>`,
    onOk: (m) => {
      const f = validator(m), { v } = f;
      f.need("title", "Job title"); f.need("dept", "Department"); f.need("budget", "Budget per month"); f.need("reason", "Reason");
      if (+v("count") < 1) f.bad("count", "At least 1 position");
      if (v("budget") !== "" && +v("budget") <= 0) f.bad("budget", "Amount must be more than 0");
      if (!f.done()) return false;
      const vac = { id: uid("vac"), ref: nextSeq("VAC"), title: v("title"), dept: v("dept"), branch: v("branch") || b, count: +v("count"), budget: +v("budget"), reason: v("reason"), notes: v("notes"),
        by: me(), createdAt: now(), state: "draft", jobId: "", chain: [], log: [] };
      logOn(vac, "Vacancy request created."); S.vacancies.push(vac); save(); closeLayer(); go("recruitment", "vacancy", { id: vac.id });
    } });
}

registerActions({
  "rec-vac-new": () => (recAdmin() || isManager() ? vacNewDialog() : notify("Vacancy requests are made by managers and HR.", "warning")),
  "rec-vac-open": (el) => go("recruitment", "vacancy", { id: el.dataset.id }),
  "rec-vac-submit": (el) => {
    const v = vacancy(el.dataset.id); if (!v || v.state !== "draft") return;
    v.chain = vacChain(v.by); v.state = "pending"; logOn(v, "Vacancy request submitted.");
    if (!v.chain.length) { logOn(v, "No approver needed for the Super Admin's own request.", { from: "Draft", to: "Approved", field: "Status" }, "system"); vacApproveAll(v); }
    save(); render(); notify(v.state === "approved" ? "Approved. The job position was created." : `Sent to ${empName(v.chain[0].u)} for approval.`);
  },
  "rec-vac-approve": (el) => {
    const v = vacancy(el.dataset.id); if (!v || !vacCanAct(v)) return;
    const s = vacStep(v), over = s.u !== me();
    s.status = "Approved"; s.at = now(); if (over) s.role += " (override)";
    const next = v.chain.find((x) => x.status === "Waiting");
    if (next) { next.status = "Pending"; logOn(v, `Step approved${over ? " by Super Admin override" : ""}. Now waiting for ${empName(next.u)}.`); notify(`Approved. Now waiting for ${empName(next.u)}.`); }
    else { logOn(v, over ? "Approved by Super Admin override." : "", { from: "To Approve", to: "Approved", field: "Status" }); vacApproveAll(v); notify("Approved. The job position was created and is open.", "success", "Vacancy approved"); }
    save(); render();
  },
  "rec-vac-reject": (el) => {
    const v = vacancy(el.dataset.id); if (!v || !vacCanAct(v)) return;
    openDialog({ title: `Reject ${esc(v.ref)}`, okLabel: "Reject", body: `<div class="o_inner_group">${fld("Reason", `<textarea class="o_input" name="reason" style="min-height:70px"></textarea>`, { req: true, hint: "Required here. ZenHR accepts an empty reason, which our evaluation flagged as a risk." })}</div>`,
      onOk: (m) => {
        const f = validator(m); f.need("reason", "Reason"); if (!f.done()) return false;
        const s = vacStep(v); s.status = "Rejected"; s.at = now(); v.state = "rejected"; v.rejectReason = f.v("reason");
        logOn(v, `Rejected: ${v.rejectReason}`, { from: "To Approve", to: "Rejected", field: "Status" }); save(); render(); notify("Vacancy request rejected.", "warning");
      } });
  },
});

/* ====================================================================== 2. Job positions */
function jobsView() {
  if (!recCanUse()) return jobBoardView();
  const s = searchVal().toLowerCase(), admin = recAdmin();
  const jobs = S.jobs.filter((o) => seesJob(o)).filter((o) => hit(s, o.title, o.dept, branch(o.branch).name, empName(o.hm))).sort((a, b) => (a.opened < b.opened ? 1 : -1));
  const cards = jobs.map((o) => {
    const apps = S.applicants.filter((a) => a.jobId === o.id && !a.refused && seesApp(a)), v = o.vacId && vacancy(o.vacId);
    const fresh = apps.filter((a) => a.stage === "Applied").length, going = apps.filter((a) => PIPE.indexOf(a.stage) > 0).length;
    const left = Math.max(0, o.count - o.filled), pct = Math.min(100, Math.round((o.filled / (o.count || 1)) * 100));
    const board = admin ? `<button class="o_toggle ${o.internal ? "on" : ""}" data-act="rec-job-publish" data-id="${o.id}" title="Publish on the Internal Job Board"><i class="sw"></i> Job Board</button>` : o.internal ? tag("On the Job Board", "teal") : "";
    return `<div class="o_job_card ${o.status === "Closed" ? "closed" : o.status === "On hold" ? "hold" : ""}" data-act="rec-job-apps" data-id="${o.id}">
      <div><div class="o_job_title"><i class="fa ${o.fav ? "fa-star" : "fa-star-o"}" data-act="rec-job-fav" data-id="${o.id}" title="Favorite"></i>${esc(o.title)}</div>
        <div class="o_job_meta">${empChip(o.hm)} ${tag(branch(o.branch).name, "purple")} ${tag(o.dept)}${v ? ` <a href="${recHref("vacancy", { id: v.id })}" title="Created from this approved vacancy request">${esc(v.ref)}</a>${zx()}` : ""}</div></div>
      <div class="o_job_num"><b>${left}</b><span>to<br>recruit</span></div>
      <div class="o_job_num dim"><b>${fresh}</b><span>new<br>applications</span></div>
      <div class="o_job_num dim"><b>${going}</b><span>in<br>progress</span></div>
      <div class="o_job_extra"><span class="lbl">Positions filled${zx()}</span><b>${o.filled} / ${o.count}</b><div class="progress" style="margin-top:4px"><i style="width:${pct}%"></i></div></div>
      <div class="o_job_extra"><span class="lbl">Salary range per month${zx()}</span>${esc(salRange(o))}<div style="display:flex;gap:10px;align-items:center;margin-top:5px">${st(o.status)}${board}</div></div>
      <div><button class="btn btn-secondary" data-act="rec-job-open" data-id="${o.id}">Configure</button></div></div>`;
  }).join("");
  const none = recAdmin() || jobs.length ? "No job position matches your search" : "You don't manage any open position";
  return `${controlPanel({ title: "Job Positions", primary: admin ? `<button class="btn btn-primary" data-act="rec-job-new">New</button>` : "", search: searchBox({ placeholder: "Search job positions..." }),
      right: `${pager(jobs.length)}${switcher([{ href: recHref("jobs"), on: true, title: "Kanban", icon: "oi oi-view-kanban" }])}` })}
    <div class="o_content">${jobs.length ? `<div class="o_job_list">${cards}</div>` : `<div class="o_nocontent"><i class="fa fa-briefcase"></i><b>${none}</b>${recAdmin() ? "" : `<p>Employees can see open positions and apply on the <a href="${recHref("jobboard")}">Internal Job Board</a>.</p>`}</div>`}</div>`;
}

function jobView(q) {
  const o = job(q.id);
  if (!o || !seesJob(o)) return notFound("Job Positions", recHref("jobs"));
  const admin = recAdmin(), ro = !admin, cur = jobCur(o), v = o.vacId && vacancy(o.vacId);
  const n = S.applicants.filter((a) => a.jobId === o.id && seesApp(a)).length;
  const B = (f, opt) => bound("jobs", o, f, { ro, ...opt });
  return `${controlPanel({ title: o.title || "New", back: { label: "Job Positions", href: recHref("jobs") }, right: pager(1) })}
    <div class="o_content"><div class="o_form_view"><div class="o_form_main">
      <div class="o_form_statusbar"><div class="o_statusbar_buttons"><a class="btn btn-secondary" href="${recHref("applications", { job: o.id })}">View Applications</a></div>
        ${statusbar(JOB_STATUS, o.status, admin ? { clickAct: "rec-job-status", attrs: `data-id="${o.id}"` } : {})}</div>
      <div class="o_form_sheet_bg"><div class="o_form_sheet">
        <div class="oe_button_box">${v ? statButton({ icon: "fa-check-square-o", value: esc(v.ref), text: "Vacancy Request", href: recHref("vacancy", { id: v.id }), z: true }) : ""}${statButton({ icon: "fa-pencil", value: n, text: "Applications", href: recHref("applications", { job: o.id }) })}</div>
        <div class="oe_title"><h1>${B("title", { ph: "e.g. Staff Nurse" })}</h1></div>
        <div class="o_group"><div class="o_inner_group">
            ${row("Department", B("dept", { type: "select", opts: options(DEPTS, o.dept, false) }))}
            ${row("Branch", B("branch", { type: "select", opts: options(Object.values(BRANCHES).map((x) => [x.code, `${x.name} (${x.currency})`]), o.branch, false) }), true)}
            ${row("Hiring Manager", B("hm", { type: "select", opts: empOptions(Object.keys(EMP), o.hm) }))}
            ${row("Opened on", fmtDate(o.opened))}</div>
          <div class="o_inner_group">
            ${row("Target", `${B("count", { type: "num", cls: "sm" })} <span class="muted">new employees</span>`)}
            ${row("Filled", `<b>${o.filled} / ${o.count}</b> <span class="muted">positions filled</span>`, true)}
            ${row("Salary range", `${B("salMin", { type: "num", cls: "xs" })} <span class="muted">to</span> ${B("salMax", { type: "num", cls: "xs" })} <span class="muted">${cur} / month</span>`, true)}
            ${row("Internal Job Board", `${B("internal", { type: "checkbox" })} <span class="muted">Employees can see and apply for it</span>`, true)}</div></div>
        <div class="o_notebook"><div class="nav-tabs"><a class="on">Job Summary</a></div><div class="tab-pane">${B("desc", { type: "textarea", ph: "Describe the position..." })}</div></div>
      </div></div></div>${chatter("jobs", o)}</div></div>`;
}

const JOB_LABEL = { title: "Job Position", dept: "Department", branch: "Branch", hm: "Hiring Manager", count: "Target", salMin: "Salary from", salMax: "Salary to", internal: "Internal Job Board", desc: "Job Summary", status: "Status" };
BIND_HOOKS.jobs = {
  check: (o, f, val) => {
    if (f === "title" && !val) return "Job title is required";
    if (f === "count" && val < 1) return "At least 1 position";
    if (f === "count" && val < o.filled) return "Positions can't be fewer than those already filled";
    if (f === "salMax" && val <= 0) return "Amount must be more than 0";
    if (f === "salMin" && val > o.salMax) return "Salary from can't be more than salary to";
    if (f === "salMax" && val < o.salMin) return "Salary from can't be more than salary to";
    return null;
  },
  after: (o, f, old, val) => {
    const show = (x) => (f === "hm" ? empName(x) : f === "branch" ? branch(x).name : f === "internal" ? (x ? "Published" : "Not published") : String(x));
    if (f === "desc") logOn(o, "Job summary updated."); else logOn(o, "", { from: show(old), to: show(val), field: JOB_LABEL[f] });
    if (f === "internal" && val) o.publishedAt = todayIso();
  },
};

function jobNewDialog() {
  const b = emp(me()).branch;
  openDialog({ title: "Create a Job Position", size: "lg", okLabel: "Create",
    body: `<div class="o_inner_group">
      ${fld("Job Position", `<input class="o_input" name="title" placeholder="e.g. Staff Nurse">`, { req: true })}
      ${fld("Department", `<select class="o_input" name="dept">${options(DEPTS)}</select>`, { req: true })}
      ${fld("Branch", `<select class="o_input" name="branch">${options(Object.values(BRANCHES).map((x) => [x.code, `${x.name} (${x.currency})`]), b, false)}</select>`, { req: true, z: true })}
      ${fld("Hiring Manager", `<select class="o_input" name="hm">${empOptions(Object.keys(EMP))}</select>`)}
      ${fld("Target", `<input class="o_input sm" type="number" min="1" name="count" value="1">`, { req: true, hint: "Number of positions" })}
      ${fld("Salary from", `<input class="o_input sm" type="number" min="0" name="salMin">`, { req: true, z: true, hint: "Per month, in the branch currency" })}
      ${fld("Salary to", `<input class="o_input sm" type="number" min="0" name="salMax">`, { req: true, z: true })}
      ${fld("Internal Job Board", `<label style="font-weight:400"><input type="checkbox" name="internal"> Publish, so employees can see and apply for it</label>`, { z: true })}
      ${fld("Job Summary", `<textarea class="o_input" name="desc" style="min-height:70px"></textarea>`)}</div>`,
    onOk: (m) => {
      const f = validator(m), { v } = f;
      f.need("title", "Job position"); f.need("dept", "Department"); f.need("salMin", "Salary from"); f.need("salMax", "Salary to");
      if (+v("count") < 1) f.bad("count", "At least 1 position");
      if (v("salMin") !== "" && +v("salMin") <= 0) f.bad("salMin", "Amount must be more than 0");
      if (v("salMax") !== "" && +v("salMax") <= 0) f.bad("salMax", "Amount must be more than 0");
      if (v("salMin") && v("salMax") && +v("salMin") > +v("salMax")) f.bad("salMin", "Salary from can't be more than salary to");
      if (!f.done()) return false;
      const o = { id: uid("job"), title: v("title"), dept: v("dept"), branch: v("branch"), hm: v("hm"), count: +v("count"), filled: 0, salMin: +v("salMin"), salMax: +v("salMax"), status: "Open",
        internal: v("internal"), publishedAt: v("internal") ? todayIso() : "", opened: todayIso(), desc: v("desc"), log: [] };
      logOn(o, "Job position created."); if (o.hm && o.hm !== me()) logOn(o, `${empName(o.hm)} was told they are the hiring manager.`, null, "system");
      S.jobs.push(o); save(); closeLayer(); go("recruitment", "job", { id: o.id }); notify("Job position created.");
    } });
}

registerActions({
  "rec-job-new": hrOnly(jobNewDialog),
  "rec-job-open": (el) => go("recruitment", "job", { id: el.dataset.id }),
  "rec-job-apps": (el) => go("recruitment", "applications", { job: el.dataset.id }),
  "rec-job-fav": (el) => { const o = job(el.dataset.id); o.fav = !o.fav; save(); render(); },
  "rec-job-publish": hrOnly((el) => { const o = job(el.dataset.id); o.internal = !o.internal; if (o.internal) o.publishedAt = todayIso(); logOn(o, "", { from: "", to: o.internal ? "Published" : "Not published", field: "Internal Job Board" }); save(); render(); notify(o.internal ? "Published on the Internal Job Board." : "Removed from the Internal Job Board."); }),
  "rec-job-status": hrOnly((el) => { const o = job(el.dataset.id), s = el.dataset.v; if (o.status === s) return; logOn(o, "", { from: o.status, to: s, field: "Status" }); o.status = s; save(); render(); }),
});

/* ====================================================================== 3. Applications (pipeline) */
function nextLabel(a) {
  const of = offerOf(a);
  return { "Applied": "Shortlist", "Shortlisted": "Schedule Interview", "Interview Scheduled": "Mark Interview Done", "Interview Completed": "Select",
    "Selected": !of ? "Make Offer" : of.status === "Pending" ? "Offer Accepted" : "Create Employee" }[a.stage] || "";
}
function setStage(a, stage) { if (a.stage === stage) return; logOn(a, "", { from: a.stage, to: stage, field: "Stage" }); a.stage = stage; }
// Leaving the interview stage cancels the interviews still planned; the interviewers are told.
function cancelIvs(a) { S.interviews.filter((x) => x.appId === a.id && x.status === "Scheduled").forEach((x) => { x.status = "Cancelled"; logOn(a, `Interview of ${fmtDateTime(x.at)} cancelled. The interviewers were told.`); }); }
function withdrawOffer(a) { const of = offerOf(a); if (of) { of.status = "Withdrawn"; logOn(a, "Offer withdrawn."); } }
const stageDone = (msg = "Stage updated.") => { save(); render(); notify(msg); };

function advance(a) {
  if (a.refused || a.stage === "Hired") return;
  if (a.stage === "Applied") { setStage(a, "Shortlisted"); return stageDone(); }
  if (a.stage === "Shortlisted") return ivDialog(a.id);
  if (a.stage === "Interview Scheduled") { S.interviews.filter((x) => x.appId === a.id && x.status === "Scheduled").forEach((x) => (x.status = "Completed")); logOn(a, "Interview completed."); setStage(a, "Interview Completed"); return stageDone("Interview done. Interviewers can now give their score."); }
  if (a.stage === "Interview Completed") { setStage(a, "Selected"); return stageDone(); }
  const of = offerOf(a);
  if (!of) return offerDialog(a.id);
  if (of.status === "Pending") return acceptOffer(of);
  return hire(a);
}
function moveBack(a) {
  const i = PIPE.indexOf(a.stage); if (a.refused || i <= 0) return;
  if (a.stage === "Interview Scheduled") cancelIvs(a);
  if (a.stage === "Selected") withdrawOffer(a);
  setStage(a, PIPE[i - 1]); stageDone();
}
// Drag and drop on the kanban follows the same order: one stage at a time.
function moveTo(a, target) {
  if (!recAdmin()) return notify("Only HR can move applications.", "warning");
  const i = STAGES.indexOf(a.stage), j = STAGES.indexOf(target);
  if (i === j) return;
  if (a.refused) return notify("Restore the application before moving it.", "warning");
  if (j === i + 1) return advance(a);
  if (j === i - 1 && a.stage !== "Hired") return moveBack(a);
  notify(a.stage === "Hired" ? "A hired applicant is already an employee." : `The pipeline moves one stage at a time. Next step for ${a.name}: ${nextLabel(a)}.`, "warning", "Follow the pipeline order");
}

function refuseDialog(a) {
  openDialog({ title: `Refuse Reason: ${esc(a.name)}`, okLabel: "Refuse",
    body: `<div class="o_inner_group">${fld("Refuse Reason", `<div class="o_reason_pills">${REFUSE_REASONS.map(([r]) => `<label><input type="radio" name="reason" value="${esc(r)}">${esc(r)}</label>`).join("")}</div>`, { req: true })}
      ${fld("Comment", `<textarea class="o_input" name="note" style="min-height:60px"></textarea>`)}</div>
      <div class="muted small">Odoo asks for a refuse reason. ZenHR leaves the reason optional, which our evaluation flagged as a risk.</div>`,
    onOk: (m) => {
      const f = validator(m), reason = f.checked("reason")[0];
      if (!reason) f.bad("reason", "Refuse reason is required");
      if (!f.done()) return false;
      cancelIvs(a); withdrawOffer(a);
      a.refused = true; a.refuseReason = reason;
      logOn(a, `Application refused.${f.v("note") ? ` ${f.v("note")}` : ""}`, { from: "", to: reason, field: "Refuse reason" });
      save(); render(); notify("Application refused. It can be restored later.", "warning");
    } });
}
function restore(a) {
  a.refused = false; a.refuseReason = "";
  logOn(a, "Application restored.");
  if (a.stage === "Interview Scheduled") setStage(a, "Shortlisted");   // its interviews were cancelled on refusal
  if (a.stage === "Selected" && !offerOf(a)) logOn(a, "A new offer is needed.", null, "system");
  save(); render(); notify("Application restored.");
}

function applicationsView(q) {
  const jobs = S.jobs.filter((o) => seesJob(o)), jobId = jobs.some((o) => o.id === q.job) ? q.job : "";
  const f = ["refused", "all"].includes(q.f) ? q.f : "active", mode = q.view === "list" ? "list" : "kanban", admin = recAdmin(), s = searchVal().toLowerCase();
  const keep = (over) => { const n = { ...(jobId ? { job: jobId } : {}), ...(f !== "active" ? { f } : {}), ...(mode === "list" ? { view: "list" } : {}), ...over }; Object.keys(n).forEach((k) => n[k] || delete n[k]); return recHref("applications", n); };
  const list = S.applicants.filter((a) => seesApp(a)).filter((a) => !jobId || a.jobId === jobId).filter((a) => f === "all" || (f === "refused") === !!a.refused)
    .filter((a) => hit(s, a.name, a.email, (job(a.jobId) || {}).title)).sort((x, y) => y.appliedAt - x.appliedAt);
  const facets = [];
  if (jobId) facets.push({ icon: "fa-briefcase", label: job(jobId).title, href: keep({ job: "" }) });
  if (f !== "active") facets.push({ icon: "fa-filter", label: f === "refused" ? "Refused" : "All, including refused", href: keep({ f: "" }) });
  const panel = `<h6>Filters</h6><a href="${keep({ f: "" })}" class="${f === "active" ? "on" : ""}">In progress and hired</a><a href="${keep({ f: "refused" })}" class="${f === "refused" ? "on" : ""}">Refused</a><a href="${keep({ f: "all" })}" class="${f === "all" ? "on" : ""}">All, including refused</a>
    <hr><h6>Job position</h6><a href="${keep({ job: "" })}" class="${jobId ? "" : "on"}">All job positions</a>${jobs.map((o) => `<a href="${keep({ job: o.id })}" class="${o.id === jobId ? "on" : ""}">${esc(o.title)}</a>`).join("")}`;
  let body;
  if (mode === "list") {
    body = listView(["Applicant", "Job Position", "Branch", "Stage", "Source", "Applied on", { label: "Interview score", zx: true }, "Hiring Manager"], list.map((a) => { const o = job(a.jobId) || {}, avg = avgScore(a); return { attrs: `data-act="rec-app-open" data-id="${a.id}"`,
      cells: [`<b>${esc(a.name)}</b>`, esc(o.title), esc(branch(o.branch).name), a.refused ? st("Refused") : a.stage === "Hired" ? st("Hired") : tag(a.stage, "purple"), st(a.source), fmtDate(a.appliedAt), avg != null ? stars(avg) : `<span class="muted">—</span>`, empChip(o.hm)] }; }), { empty: "No applications" });
  } else {
    body = `<div class="o_kanban_view">${STAGES.map((sname) => {
      const cards = list.filter((a) => a.stage === sname);
      return `<div class="o_kanban_group" data-stage="${sname}"><div class="o_kanban_header">${esc(sname)}<span class="o_count">${cards.length}</span></div><div class="o_kanban_bar"><i style="width:${list.length ? Math.round((cards.length / list.length) * 100) : 0}%"></i></div>
        ${cards.map((a) => appCard(a, admin, !jobId)).join("") || `<div class="o_kanban_empty">No applications</div>`}</div>`;
    }).join("")}</div>`;
  }
  return `${controlPanel({ title: jobId ? job(jobId).title : "Applications", back: jobId ? { label: "Job Positions", href: recHref("jobs") } : null,
      primary: admin ? `<button class="btn btn-primary" data-act="rec-app-new" data-job="${jobId}">New</button>` : "",
      search: searchBox({ facets, placeholder: "Search applicants...", panel }),
      right: `${pager(list.length)}${switcher([{ href: keep({ view: "" }), on: mode === "kanban", title: "Kanban", icon: "oi oi-view-kanban" }, { href: keep({ view: "list" }), on: mode === "list", title: "List", icon: "oi oi-view-list" }])}` })}
    <div class="o_content">${body}</div>`;
}
function appCard(a, admin, showJob) {
  const o = job(a.jobId) || {}, avg = avgScore(a), next = S.interviews.filter((x) => x.appId === a.id && x.status === "Scheduled").sort((x, y) => (x.at > y.at ? 1 : -1))[0];
  const drag = admin && !a.refused && a.stage !== "Hired";
  return `<div class="o_kanban_record" ${drag ? `draggable="true" data-drag="${a.id}"` : ""} data-act="rec-app-open" data-id="${a.id}">
    ${a.refused ? `<span class="ribbon danger">Refused</span>` : a.stage === "Hired" ? `<span class="ribbon">Hired</span>` : ""}
    <b class="o_title">${esc(a.name)}</b>${showJob ? `<div class="o_sub">${esc(o.title)}</div>` : ""}
    <div style="margin-top:5px">${st(a.source)}${a.userKey ? ` ${tag("Employee", "teal")}` : ""}</div>
    <footer>${avg != null ? stars(avg) : `<span class="o_stars"><span class="off">★★★★★</span></span>`}${next ? `<span title="Interview: ${esc(fmtDateTime(next.at))}"><i class="fa fa-clock-o" style="color:var(--success)"></i> ${fmtDate(next.at).slice(0, 6)}</span>` : ""}
      <span class="right">${a.cv ? `<span title="${esc(a.cv)}"><i class="fa fa-paperclip"></i> 1</span>` : ""}${o.hm ? empAvatar(o.hm) : ""}</span></footer></div>`;
}

function applicationView(q) {
  const a = applicant(q.id);
  if (!a || !seesApp(a)) return notFound("Applications", recHref("applications"));
  const o = job(a.jobId) || {}, admin = recAdmin(), ro = !admin || a.refused || a.stage === "Hired", i = PIPE.indexOf(a.stage), of = lastOffer(a), act = offerOf(a), avg = avgScore(a), ivs = ivsOf(a), cur = jobCur(o);
  const tab = ["interviews", "offer"].includes(q.tab) ? q.tab : "notes";
  const B = (label, actName, cls = "btn-secondary") => `<button class="btn ${cls}" data-act="${actName}" data-id="${a.id}">${label}</button>`;
  let btns = "";
  if (admin && a.refused) btns = B("Restore", "rec-restore", "btn-primary");
  else if (admin && a.stage !== "Hired") {
    btns = B(nextLabel(a), "rec-next", "btn-primary");
    if (act && act.status === "Pending") btns += B("Offer Declined", "rec-decline");
    if (["Applied", "Interview Scheduled", "Interview Completed"].includes(a.stage)) btns += B("Schedule Interview", "rec-iv-new");
    if (i > 0) btns += B("Move Back", "rec-prev");
    btns += B("Refuse", "rec-refuse");
  }
  const next = ivs.filter((x) => x.status === "Scheduled").slice(-1)[0];
  const stats = `${a.empId ? statButton({ icon: "fa-id-card-o", value: esc(empName(a.empId)), text: "Employee", href: href("employees", "form", { id: a.empId, from: "hire" }) }) : ""}
    ${statButton({ icon: "fa-calendar", value: next ? fmtDateTime(next.at) : ivs.length, text: next ? "Next interview" : ivs.length === 1 ? "Interview" : "Interviews", href: recHref("application", { id: a.id, tab: "interviews" }) })}
    ${admin ? statButton({ icon: "fa-money", value: of ? esc(of.status) : "None", text: "Offer", href: recHref("application", { id: a.id, tab: "offer" }), z: true }) : ""}`;
  const F = (f, opt) => bound("applicants", a, f, { ro, ...opt });
  const tabs = [["notes", "Notes", false], ["interviews", `Interviews (${ivs.length})`, true], ["offer", "Offer", true]];

  let pane;
  if (tab === "interviews") {
    const rows = ivs.map((x) => { const fb = a.feedback.filter((f) => f.ivId === x.id); return { cls: "static", cells: [`<b>${fmtDateTime(x.at)}</b>`, `${empStack(x.interviewers)} <span class="muted small">${x.interviewers.map((u) => esc(empName(u))).join(", ")}</span>`,
      `${esc(x.mode)} · ${esc(x.location)}`, st(x.status), `${fb.length} / ${x.interviewers.length} given`, { html: ivButtons(x, a), cls: "nowrap" }] }; });
    const fbs = ivs.map((x) => a.feedback.filter((f) => f.ivId === x.id).map((f) => `<div class="o_feedback">${empAvatar(f.by, "md")}<div><b>${esc(empName(f.by))}</b> ${stars(f.score)} <span class="muted small">${fmtDateTime(f.at)}</span><p>${esc(f.text) || `<span class="muted">No comment</span>`}</p></div></div>`).join("")).join("");
    pane = `${listView(["Date & time", "Interviewers", "Where", "Status", "Feedback", ""], rows, { check: false, empty: "No interviews yet" })}
      ${admin && !a.refused && a.stage !== "Hired" && a.stage !== "Selected" ? `<a class="o_add_line" data-act="rec-iv-new" data-id="${a.id}">Schedule an interview</a>` : ""}
      ${fbs ? `<div style="margin-top:10px"><b>Interview feedback</b> <span class="muted small">one score from 1 to 5 per interviewer</span>${fbs}</div>` : ""}`;
  } else if (tab === "offer") {
    if (!admin) pane = `<div class="o_alert"><i class="fa fa-lock"></i><div>Salary offers are visible to HR only.</div></div>`;
    else if (of) {
      const out = of.basic < (o.salMin || 0) || (o.salMax && of.basic > o.salMax);
      pane = `${out ? `<div class="o_alert warning"><i class="fa fa-exclamation-triangle"></i><div>The basic salary is outside the position's salary range (${esc(salRange(o))}). ZenHR only warns; it does not block.</div></div>` : ""}
        <div class="o_group"><div class="o_inner_group">${row("Basic salary", money(of.basic, cur))}${row("Housing allowance", money(of.housing, cur))}${row("Transportation allowance", money(of.transport, cur))}</div>
          <div class="o_inner_group">${row("Start date", fmtDate(of.start))}${row("Status", st(of.status))}${row("Made by", empChip(of.by))}</div></div>
        <div class="o_total_row"><span>Total monthly salary</span><span>${money(offerTotal(of), cur)}</span></div>
        <div style="margin-top:12px;display:flex;gap:6px">${of.status === "Pending" && !a.refused ? `${B("Offer Accepted", "rec-accept", "btn-primary")}${B("Offer Declined", "rec-decline")}` : ""}${of.status === "Accepted" && a.stage === "Selected" && !a.refused ? B("Create Employee", "rec-hire", "btn-primary") : ""}
          ${["Declined", "Withdrawn"].includes(of.status) && a.stage === "Selected" && !a.refused ? B("Make a New Offer", "rec-offer", "btn-primary") : ""}</div>`;
    } else pane = `<div class="o_nocontent" style="padding:30px"><b>No offer yet</b><p>${a.stage === "Selected" && !a.refused ? "" : "An offer can be made once the applicant is Selected."}</p>${a.stage === "Selected" && !a.refused ? B("Make Offer", "rec-offer", "btn-primary") : ""}</div>`;
  } else pane = F("notes", { type: "textarea", ph: "Add private notes about this applicant..." });

  return `${controlPanel({ title: a.name, back: { label: o.title ? `Applications · ${o.title}` : "Applications", href: recHref("applications", o.id ? { job: o.id } : {}) }, right: pager(1) })}
    <div class="o_content"><div class="o_form_view"><div class="o_form_main">
      <div class="o_form_statusbar"><div class="o_statusbar_buttons">${btns}</div>${statusbar(STAGES, a.stage, { refused: a.refused ? "Refused" : "" })}</div>
      <div class="o_form_sheet_bg"><div class="o_form_sheet">
        ${a.refused ? `<span class="ribbon lg danger">Refused</span>` : a.stage === "Hired" ? `<span class="ribbon lg">Hired</span>` : ""}
        <div class="oe_button_box">${stats}</div>
        <div class="oe_title"><h1>${F("name")}</h1></div>
        <div class="o_group"><div class="o_inner_group">
            ${a.refused ? row("Refuse Reason", `<span style="color:var(--danger);font-weight:600">${esc(a.refuseReason)}</span>`) : ""}
            ${row("Email", F("email", { type: "email" }))}${row("Phone", F("phone"))}
            ${row("Nationality", F("nationality", { type: "select", opts: options(NATIONALITIES, a.nationality, false) }), true)}
            ${row("Gender", F("gender", { type: "select", opts: options(["Male", "Female"], a.gender, false) }), true)}
            ${row("CV", a.cv ? `<a title="File name only in this prototype"><i class="fa fa-file-pdf-o"></i> ${esc(a.cv)}</a>` : `<span class="muted">No CV</span>`)}
            ${a.userKey ? row("Internal employee", empChip(a.userKey), true) : ""}</div>
          <div class="o_inner_group">
            ${row("Job Position", `<a href="${recHref("job", { id: o.id })}">${esc(o.title)}</a>`)}
            ${row("Branch", tag(branch(o.branch).name, "purple"), true)}
            ${row("Hiring Manager", empChip(o.hm))}
            ${row("Source", F("source", { type: "select", opts: options(SOURCES, a.source, false) }))}
            ${row("Applied on", fmtDate(a.appliedAt))}
            ${row("Interview score", avg != null ? `${stars(avg)} <b>${avg.toFixed(1)}</b> <span class="muted">/ 5 from ${a.feedback.length} interviewer${a.feedback.length === 1 ? "" : "s"}</span>` : `<span class="muted">No feedback yet</span>`, true)}</div></div>
        <div class="o_notebook"><div class="nav-tabs">${tabs.map(([k, l, z]) => `<a href="${recHref("application", { id: a.id, ...(k === "notes" ? {} : { tab: k }) })}" class="${k === tab ? "on" : ""}">${esc(l)}${z ? zx() : ""}</a>`).join("")}</div><div class="tab-pane">${pane}</div></div>
      </div></div></div>${chatter("applicants", a)}</div></div>`;
}

const APP_LABEL = { name: "Applicant", email: "Email", phone: "Phone", nationality: "Nationality", gender: "Gender", source: "Source" };
BIND_HOOKS.applicants = {
  check: (a, f, val) => {
    if (f === "name" && !val) return "Full name is required";
    if (f === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return "Email is invalid";
    if (f === "email" && S.applicants.some((x) => x !== a && x.jobId === a.jobId && x.email.toLowerCase() === val.toLowerCase())) return "This person already applied for this position";
    if (f === "phone" && !/^\+?[\d\s-]{8,}$/.test(val)) return "Phone number is invalid";
    return null;
  },
  after: (a, f, old, val) => { if (f === "notes") logOn(a, "Notes updated."); else logOn(a, "", { from: String(old), to: String(val), field: APP_LABEL[f] || f }); },
};

function appNewDialog(jobId) {
  const jobs = S.jobs.filter((o) => o.status !== "Closed");
  openDialog({ title: "New Application", size: "lg", okLabel: "Create",
    body: `<div class="o_inner_group">
      ${fld("Job Position", `<select class="o_input" name="job">${options(jobs.map((o) => [o.id, `${o.title} (${branch(o.branch).name})`]), jobId)}</select>`, { req: true })}
      ${fld("Applicant's Name", `<input class="o_input" name="name">`, { req: true })}
      ${fld("Email", `<input class="o_input" type="email" name="email" placeholder="e.g. john.doe@example.com">`, { req: true })}
      ${fld("Phone", `<input class="o_input" name="phone">`, { req: true })}
      ${fld("Source", `<select class="o_input" name="source">${options(SOURCES.filter((x) => x !== "Internal"))}</select>`, { req: true })}
      ${fld("Nationality", `<select class="o_input" name="nat">${options(NATIONALITIES)}</select>`, { req: true, z: true })}
      ${fld("Gender", `<select class="o_input" name="gender">${options(["Male", "Female"])}</select>`, { req: true, z: true })}
      ${fld("CV", `<input type="file" name="cv" accept=".pdf,.doc,.docx">`, { hint: "Only the file name is kept in this prototype." })}
      ${fld("Notes", `<textarea class="o_input" name="notes" style="min-height:60px"></textarea>`)}</div>`,
    onOk: (m) => {
      const f = validator(m), { v } = f;
      f.need("job", "Job position"); f.need("name", "Applicant's name"); f.need("email", "Email"); f.need("phone", "Phone"); f.need("source", "Source"); f.need("nat", "Nationality"); f.need("gender", "Gender");
      if (v("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) f.bad("email", "Email is invalid");
      else if (v("email") && S.applicants.some((x) => x.jobId === v("job") && x.email.toLowerCase() === v("email").toLowerCase())) f.bad("email", "This person already applied for this position");
      if (v("phone") && !/^\+?[\d\s-]{8,}$/.test(v("phone"))) f.bad("phone", "Phone number is invalid");
      if (!f.done()) return false;
      const file = $("[name=cv]", m).files[0];
      const a = { id: uid("app"), jobId: v("job"), name: v("name"), email: v("email"), phone: v("phone"), source: v("source"), nationality: v("nat"), gender: v("gender"), cv: file ? file.name : "", notes: v("notes"),
        stage: "Applied", appliedAt: now(), feedback: [], refused: false, refuseReason: "", log: [] };
      logOn(a, `Application created (${a.source}).`); S.applicants.push(a); save(); closeLayer(); go("recruitment", "application", { id: a.id }); notify("Application created.");
    } });
}

registerActions({
  "rec-app-new": hrOnly((el) => appNewDialog(el.dataset.job)),
  "rec-app-open": (el) => go("recruitment", "application", { id: el.dataset.id }),
  "rec-next": hrOnly((el) => advance(applicant(el.dataset.id))),
  "rec-prev": hrOnly((el) => moveBack(applicant(el.dataset.id))),
  "rec-refuse": hrOnly((el) => refuseDialog(applicant(el.dataset.id))),
  "rec-restore": hrOnly((el) => restore(applicant(el.dataset.id))),
});

// Kanban drag and drop.
let dragId = null;
const up = (t, sel) => { const el = t && t.nodeType === 1 ? t : t && t.parentElement; return el ? el.closest(sel) : null; };
const clearDrag = () => $$(".drag-over, .dragging").forEach((x) => x.classList.remove("drag-over", "dragging"));
document.addEventListener("dragstart", (e) => { const c = up(e.target, "[data-drag]"); if (!c) return; dragId = c.dataset.drag; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", dragId); c.classList.add("dragging"); });
document.addEventListener("dragend", () => { dragId = null; clearDrag(); });
document.addEventListener("dragover", (e) => { const col = up(e.target, ".o_kanban_group[data-stage]"); if (!col || !dragId) return; e.preventDefault(); if (!col.classList.contains("drag-over")) { $$(".drag-over").forEach((x) => x.classList.remove("drag-over")); col.classList.add("drag-over"); } });
document.addEventListener("drop", (e) => { const col = up(e.target, ".o_kanban_group[data-stage]"); if (!col || !dragId) return; e.preventDefault(); const a = applicant(dragId); dragId = null; clearDrag(); if (a) moveTo(a, col.dataset.stage); });

/* ====================================================================== 4. Interviews */
function ivButtons(x, a) {
  const b = [], mine = a.feedback.some((f) => f.ivId === x.id && f.by === me());
  if (canFeedback(x)) b.push(`<button class="btn btn-sm btn-light" data-act="rec-fb" data-iv="${x.id}">${mine ? "Edit feedback" : "Add feedback"}</button>`);
  else if (x.status === "Scheduled" && x.interviewers.includes(me())) b.push(`<span class="muted small">Feedback after the interview</span>`);
  if (recAdmin() && x.status === "Scheduled") b.push(`<button class="btn btn-sm btn-light" data-act="rec-iv-done" data-iv="${x.id}">Mark done</button>`, `<button class="btn btn-sm btn-link btn-danger-link" data-act="rec-iv-cancel" data-iv="${x.id}">Cancel</button>`);
  return `<span class="o_list_btns">${b.join("")}</span>`;
}
function interviewsView() {
  const s = searchVal().toLowerCase(), admin = recAdmin();
  const list = S.interviews.filter((x) => { const a = applicant(x.appId); return a && (admin || x.interviewers.includes(me()) || seesApp(a)); })
    .filter((x) => hit(s, applicant(x.appId).name, x.location)).sort((x, y) => (x.at < y.at ? 1 : -1));
  const rows = list.map((x) => { const a = applicant(x.appId), o = job(a.jobId) || {}, fb = a.feedback.filter((f) => f.ivId === x.id); return { attrs: `data-act="rec-iv-open" data-id="${a.id}"`,
    cells: [`<b>${esc(a.name)}</b>`, esc(o.title), `${fmtDateTime(x.at)}${toDate(x.at).getTime() > now() && x.status === "Scheduled" ? ` ${tag("Upcoming", "blue")}` : ""}`, empStack(x.interviewers), `${esc(x.mode)} · ${esc(x.location)}`, st(x.status),
      `${fb.length} / ${x.interviewers.length} given${fb.length ? ` ${stars(fb.reduce((t, f) => t + f.score, 0) / fb.length)}` : ""}`, { html: ivButtons(x, a), cls: "nowrap" }] }; });
  return `${controlPanel({ title: "Interviews", primary: admin ? `<button class="btn btn-primary" data-act="rec-iv-new">Schedule Interview</button>` : "", search: searchBox({ placeholder: "Search interviews..." }), right: pager(rows.length) })}
    <div class="o_content">${admin ? "" : `<div class="o_alert" style="margin:12px 16px 0"><i class="fa fa-info-circle"></i><div>Only the interviews you take part in are shown.</div></div>`}
      ${listView(["Applicant", "Job Position", "Date & time", "Interviewers", "Where", "Status", "Feedback", ""], rows, { empty: "No interviews" })}</div>`;
}
function ivDialog(appId) {
  const cands = S.applicants.filter((a) => !a.refused && ["Applied", "Shortlisted", "Interview Scheduled", "Interview Completed"].includes(a.stage));
  if (!cands.length) return notify("No applicant is waiting for an interview.", "warning");
  const a0 = applicant(appId), hm = a0 ? (job(a0.jobId) || {}).hm : "";
  openDialog({ title: "Schedule Interview", size: "lg", okLabel: "Schedule",
    body: `<div class="o_inner_group">
      ${fld("Applicant", `<select class="o_input" name="app">${options(cands.map((a) => [a.id, `${a.name} – ${(job(a.jobId) || {}).title}`]), appId)}</select>`, { req: true })}
      ${fld("Date", `<input class="o_input sm" type="date" name="date" min="${todayIso()}" value="${relIso(1)}">`, { req: true })}
      ${fld("Time", `<input class="o_input sm" type="time" name="time" value="10:00">`, { req: true })}
      ${fld("Interviewers", `<div class="o_checks">${Object.keys(EMP).map((u) => `<label><input type="checkbox" name="iv" value="${u}" ${u === me() || u === hm ? "checked" : ""}> ${esc(empName(u))} <small class="muted">${esc(EMP[u].title)}</small></label>`).join("")}</div>`, { req: true })}
      ${fld("Where", `<select class="o_input sm" name="mode">${options(["In person", "Online"], "In person", false)}</select>`, { req: true })}
      ${fld("Location or meeting link", `<input class="o_input" name="loc">`, { req: true })}</div>
      <div class="muted small">The interviewers are notified. Each of them gives one score from 1 to 5 after the interview.</div>`,
    onOk: (m) => {
      const f = validator(m), { v } = f, who = f.checked("iv");
      f.need("app", "Applicant"); f.need("date", "Date"); f.need("time", "Time"); f.need("loc", "Location or meeting link");
      if (v("date") && v("date") < todayIso()) f.bad("date", "Date can't be in the past");
      if (!who.length) f.bad("iv", "Choose at least one interviewer");
      if (!f.done()) return false;
      const a = applicant(v("app")), at = `${v("date")}T${v("time")}`;
      S.interviews.push({ id: uid("iv"), appId: a.id, at, interviewers: who, mode: v("mode"), location: v("loc"), status: "Scheduled", createdBy: me() });
      logOn(a, `Interview scheduled: ${fmtDateTime(at)} with ${who.map(empName).join(", ")}.`);
      if (PIPE.indexOf(a.stage) < 2) setStage(a, "Interview Scheduled");
      save(); render(); notify("Interview scheduled. The interviewers were notified.");
    } });
}
function feedbackDialog(x) {
  const a = applicant(x.appId), mine = a.feedback.find((f) => f.ivId === x.id && f.by === me());
  openDialog({ title: `Interview feedback: ${esc(a.name)}`, okLabel: "Save",
    body: `<p class="muted">${fmtDateTime(x.at)} · ${esc((job(a.jobId) || {}).title)}</p><div class="o_inner_group">
      ${fld("Score", `<select class="o_input" name="score">${options(SCORES, mine && mine.score)}</select>`, { req: true, hint: "One score from 1 to 5 per interviewer." })}
      ${fld("Comment", `<textarea class="o_input" name="text" style="min-height:70px">${esc(mine ? mine.text : "")}</textarea>`)}</div>`,
    onOk: (m) => {
      const f = validator(m); f.need("score", "Score"); if (!f.done()) return false;
      a.feedback = a.feedback.filter((y) => !(y.ivId === x.id && y.by === me()));
      a.feedback.push({ ivId: x.id, by: me(), score: +f.v("score"), text: f.v("text"), at: now() });
      logOn(a, `Interview feedback added: ${f.v("score")} / 5.`);
      // Once every interviewer has scored, the interview is complete.
      if (x.status === "Scheduled" && x.interviewers.every((u) => a.feedback.some((y) => y.ivId === x.id && y.by === u))) { x.status = "Completed"; logOn(a, "Interview completed: all interviewers gave their score.", null, "system"); if (a.stage === "Interview Scheduled") setStage(a, "Interview Completed"); }
      save(); render(); notify("Feedback saved.");
    } });
}
registerActions({
  "rec-iv-open": (el) => go("recruitment", "application", { id: el.dataset.id, tab: "interviews" }),
  "rec-iv-new": hrOnly((el) => ivDialog(el.dataset.id || "")),
  "rec-fb": (el) => { const x = interview(el.dataset.iv); if (x && canFeedback(x)) feedbackDialog(x); },
  "rec-iv-done": hrOnly((el) => { const x = interview(el.dataset.iv), a = applicant(x.appId); x.status = "Completed"; logOn(a, "Interview completed."); if (a.stage === "Interview Scheduled" && !S.interviews.some((y) => y.appId === a.id && y.status === "Scheduled")) setStage(a, "Interview Completed"); save(); render(); notify("Interview marked as done."); }),
  "rec-iv-cancel": hrOnly((el) => { const x = interview(el.dataset.iv), a = applicant(x.appId);
    confirmDialog({ title: "Cancel this interview?", text: "The interviewers are notified. You can schedule a new one afterwards.", okLabel: "Cancel interview", onOk: () => {
      x.status = "Cancelled"; logOn(a, `Interview of ${fmtDateTime(x.at)} cancelled. The interviewers were told.`);
      if (a.stage === "Interview Scheduled" && !S.interviews.some((y) => y.appId === a.id && y.status !== "Cancelled")) setStage(a, "Shortlisted");
      save(); render(); notify("Interview cancelled.", "warning"); } }); }),
});

/* ====================================================================== 5. Offers and 6. Hire */
function offersView() {
  if (!recAdmin()) return `${controlPanel({ title: "Offers" })}<div class="o_content"><div class="o_nocontent"><i class="fa fa-lock"></i><b>Salary offers are visible to HR only</b></div></div>`;
  const s = searchVal().toLowerCase();
  const list = S.offers.filter((of) => applicant(of.appId)).filter((of) => hit(s, applicant(of.appId).name)).sort((x, y) => y.createdAt - x.createdAt);
  const rows = list.map((of) => { const a = applicant(of.appId), o = job(a.jobId) || {}, cur = jobCur(o);
    const acts = of.status === "Pending" && !a.refused ? `<button class="btn btn-sm btn-light" data-act="rec-accept" data-id="${a.id}">Offer accepted</button><button class="btn btn-sm btn-link btn-danger-link" data-act="rec-decline" data-id="${a.id}">Declined</button>`
      : of.status === "Accepted" && a.stage === "Selected" && !a.refused ? `<button class="btn btn-sm btn-primary" data-act="rec-hire" data-id="${a.id}">Create Employee</button>`
      : a.empId ? `<a class="btn btn-sm btn-link" href="${href("employees", "form", { id: a.empId, from: "hire" })}">Open employee</a>` : "";
    return { attrs: `data-act="rec-offer-open" data-id="${a.id}"`, cells: [`<b>${esc(a.name)}</b>`, esc(o.title), esc(branch(o.branch).name), { html: money(of.basic, cur), cls: "num" }, { html: money(of.housing, cur), cls: "num" }, { html: money(of.transport, cur), cls: "num" },
      { html: `<b>${money(offerTotal(of), cur)}</b>`, cls: "num" }, fmtDate(of.start), st(of.status), { html: `<span class="o_list_btns">${acts}</span>`, cls: "nowrap" }] }; });
  const waiting = S.applicants.filter((a) => a.stage === "Selected" && !a.refused && !offerOf(a));
  return `${controlPanel({ title: "Offers", search: searchBox({ placeholder: "Search offers..." }), right: pager(rows.length) })}
    <div class="o_content">${waiting.length ? `<div class="o_alert warning" style="margin:12px 16px 0"><i class="fa fa-exclamation-triangle"></i><div>Selected applicants without an offer: ${waiting.map((a) => `<a data-act="rec-offer" data-id="${a.id}"><b>${esc(a.name)}</b></a>`).join(", ")}</div></div>` : ""}
      ${listView(["Applicant", "Job Position", "Branch", { label: "Basic salary", cls: "num" }, { label: "Housing", cls: "num" }, { label: "Transportation", cls: "num" }, { label: "Total / month", cls: "num" }, "Start date", "Status", ""], rows, { empty: "No offers yet" })}</div>`;
}
function offerDialog(appId) {
  const a = applicant(appId); if (!a) return;
  if (a.stage !== "Selected" || a.refused) return notify("Only selected applicants can get an offer.", "warning");
  const o = job(a.jobId) || {}, cur = jobCur(o);
  const m = openDialog({ title: `Make Offer: ${esc(a.name)}`, size: "lg", okLabel: "Make Offer",
    body: `<div class="o_alert"><i class="fa fa-info-circle"></i><div>${esc(o.title)} · ${esc(branch(o.branch).name)} · Salary range: <b>${esc(salRange(o))}</b></div></div>
      <div class="o_inner_group" data-input="rec-offer-calc" data-min="${o.salMin || 0}" data-max="${o.salMax || 0}" data-cur="${cur}">
      ${fld(`Basic salary (${cur})`, `<input class="o_input sm" type="number" min="0" name="basic" value="${o.salMin || ""}">`, { req: true })}
      ${fld(`Housing allowance (${cur})`, `<input class="o_input sm" type="number" min="0" name="housing" value="0">`)}
      ${fld(`Transportation allowance (${cur})`, `<input class="o_input sm" type="number" min="0" name="transport" value="0">`)}
      ${fld("Start date", `<input class="o_input sm" type="date" name="start" min="${todayIso()}" value="${relIso(30)}">`, { req: true })}</div>
      <div class="o_total_row" style="margin-top:10px"><span>Total monthly salary</span><span id="offerTotal">—</span></div><div id="offerWarn" style="margin-top:10px"></div>
      <div class="muted small">ZenHR's demo has no approval step on the offer. If you want one (for example CEO approval above a limit), it can be added here.</div>`,
    onOk: (md) => {
      const f = validator(md), { v } = f;
      f.need("basic", "Basic salary"); f.need("start", "Start date");
      if (v("basic") !== "" && +v("basic") <= 0) f.bad("basic", "Amount must be more than 0");
      if (+v("housing") < 0) f.bad("housing", "Amount must be 0 or more");
      if (+v("transport") < 0) f.bad("transport", "Amount must be 0 or more");
      if (v("start") && v("start") < todayIso()) f.bad("start", "Start date can't be in the past");
      if (!f.done()) return false;
      const of = { id: uid("of"), appId: a.id, basic: +v("basic"), housing: +v("housing") || 0, transport: +v("transport") || 0, start: v("start"), status: "Pending", by: me(), createdAt: now() };
      S.offers.push(of); logOn(a, `Offer made: ${money(offerTotal(of), cur)} a month, starting ${fmtDate(of.start)}.`);
      save(); closeLayer(); go("recruitment", "application", { id: a.id, tab: "offer" }); render(); notify("Offer made. Record the applicant's answer when it comes.");
    } });
  offerCalc($("[data-input=rec-offer-calc]", m));
}
function offerCalc(g) {
  const n = (name) => +$(`[name=${name}]`, g).value || 0, basic = n("basic");
  $("#offerTotal").textContent = money(basic + n("housing") + n("transport"), g.dataset.cur);
  const out = basic > 0 && (basic < +g.dataset.min || (+g.dataset.max && basic > +g.dataset.max));
  $("#offerWarn").innerHTML = out ? `<div class="o_alert warning"><i class="fa fa-exclamation-triangle"></i><div>The basic salary is outside the position's salary range. This is a warning only; the offer can still be made.</div></div>` : "";
}
function acceptOffer(of) { const a = applicant(of.appId); of.status = "Accepted"; of.decidedAt = now(); logOn(a, "Offer accepted by the applicant."); save(); render(); notify("Offer accepted. Next: Create Employee."); }
function declineOffer(of) {
  const a = applicant(of.appId);
  confirmDialog({ title: "Mark the offer as declined?", text: `${esc(a.name)} moves to Refused with the reason “Offer declined”.`, okLabel: "Offer declined", onOk: () => {
    of.status = "Declined"; of.decidedAt = now(); a.refused = true; a.refuseReason = "Offer declined";
    logOn(a, "Offer declined by the applicant.", { from: "", to: "Offer declined", field: "Refuse reason" }); save(); render(); notify("Offer declined. The application is refused.", "warning"); } });
}
// Hire: Odoo's "Create Employee". The position's filled count goes up and the position closes when all are filled.
function hire(a) {
  const of = offerOf(a), o = job(a.jobId);
  if (!of || of.status !== "Accepted" || a.stage !== "Selected") return notify("The offer must be accepted before hiring.", "warning");
  const internal = !!(a.userKey && EMP[a.userKey]);
  confirmDialog({ title: `Create Employee: ${esc(a.name)}`, okLabel: internal ? "Record internal move" : "Create Employee",
    text: internal ? "This applicant is already an employee. The move is recorded on the application; the job details are then updated on the employee's file."
      : "An employee file is created, filled in from this application and the accepted offer (job, manager, branch, salary, first day). The applicant becomes Hired and the position's filled count goes up.",
    onOk: () => {
      setStage(a, "Hired"); a.hiredAt = now();
      o.filled += 1;
      const full = o.filled >= o.count;
      if (full) { logOn(o, "All positions are filled.", { from: o.status, to: "Closed", field: "Status" }, "system"); o.status = "Closed"; }
      if (internal) { a.empId = a.userKey; logOn(a, "Internal move recorded."); }
      else {
        const key = uid("emp"), nos = [...Object.values(EMP), ...Object.values(S.hires)].map((x) => +x.no || 0);
        S.hires[key] = { name: a.name, no: String(Math.max(...nos) + 1).padStart(2, "0"), title: o.title.split(" – ")[0].trim(), dept: o.dept, dm: o.hm || "", roles: [], email: a.email, phone: a.phone, branch: o.branch,
          nationality: a.nationality, gender: a.gender, joined: of.start, salary: { basic: of.basic, housing: of.housing, transport: of.transport }, fromApp: a.id };
        a.empId = key; logOn(a, "Employee created from this application.");
      }
      save(); closeLayer();
      go("employees", "form", { id: a.empId, from: "hire" });
      notify(full ? "Employee created. All positions are filled, so the job position was closed." : "Employee created.", "success", "Hired");
    } });
}
registerActions({
  "rec-offer-open": (el) => go("recruitment", "application", { id: el.dataset.id, tab: "offer" }),
  "rec-offer": hrOnly((el) => offerDialog(el.dataset.id)),
  "rec-offer-calc": (el) => offerCalc(el),
  "rec-accept": hrOnly((el) => { const of = offerOf(applicant(el.dataset.id)); if (of && of.status === "Pending") acceptOffer(of); }),
  "rec-decline": hrOnly((el) => { const of = offerOf(applicant(el.dataset.id)); if (of && of.status === "Pending") declineOffer(of); }),
  "rec-hire": hrOnly((el) => hire(applicant(el.dataset.id))),
});

/* ====================================================================== Internal Job Board (employees) */
function jobBoardView() {
  const u = me(), list = S.jobs.filter((o) => o.internal && o.status === "Open"), mine = S.applicants.filter((a) => a.userKey === u);
  const cards = list.map((o) => {
    const app = mine.find((a) => a.jobId === o.id), left = Math.max(0, o.count - o.filled);
    const btn = app ? `Your application: ${app.refused ? st("Refused") : tag(app.stage, "purple")}` : o.hm === u ? `<span class="muted">You're the hiring manager</span>` : `<button class="btn btn-primary" data-act="rec-apply" data-id="${o.id}">Apply</button>`;
    return `<div class="o_kanban_record" style="cursor:default;padding:14px 16px"><b class="o_title">${esc(o.title)}</b><div class="o_sub">${esc(o.dept)} · ${esc(branch(o.branch).name)} · ${left} position${left === 1 ? "" : "s"} open</div>
      <p style="margin:8px 0">${esc(o.desc) || `<span class="muted">No description</span>`}</p><footer><span>Opened on ${fmtDate(o.publishedAt || o.opened)}</span><span class="right">${btn}</span></footer></div>`;
  }).join("");
  const rows = mine.map((a) => { const o = job(a.jobId) || {}; return { cls: "static", cells: [esc(o.title), esc(branch(o.branch).name), fmtDate(a.appliedAt), a.refused ? st("Refused") : a.stage === "Hired" ? st("Hired") : tag(a.stage, "purple")] }; });
  return `${controlPanel({ title: "Internal Job Board", right: pager(list.length) })}
    <div class="o_content grey"><div style="max-width:1140px;margin:0 auto;padding:16px">
      <div class="o_alert"><i class="fa fa-info-circle"></i><div>What every employee sees: positions HR published internally. You are <b>${esc(empName(u))}</b>; switch user at the top right to apply as someone else.</div></div>
      ${list.length ? `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:12px">${cards}</div>` : `<div class="o_nocontent"><i class="fa fa-briefcase"></i><b>No internal openings right now</b></div>`}
      <h3 style="margin:22px 0 8px;font-weight:600;font-size:16px">My applications</h3>
      <div style="background:#fff;border:1px solid var(--g300);border-radius:4px">${listView(["Job Position", "Branch", "Applied on", "Status"], rows, { check: false, empty: "You haven't applied for any internal opening" })}</div>
      <div class="muted small" style="margin-top:6px">You see the status of your own applications only. HR and the hiring manager see the details.</div></div></div>`;
}
registerActions({
  "rec-apply": (el) => {
    const o = job(el.dataset.id), u = me(), U = emp(u);
    if (!o || !o.internal || o.status !== "Open") return notify("This opening is no longer open.", "warning");
    if (S.applicants.some((a) => a.jobId === o.id && a.userKey === u)) return notify("You already applied for this opening.", "warning");
    openDialog({ title: `Apply for ${esc(o.title)}`, okLabel: "Apply",
      body: `<p class="muted">${esc(o.dept)} · ${esc(branch(o.branch).name)}</p><div class="o_inner_group">${fld("CV", `<input type="file" name="cv" accept=".pdf,.doc,.docx">`, { hint: "Optional. Only the file name is kept in this prototype." })}
        ${fld("Why are you interested?", `<textarea class="o_input" name="notes" style="min-height:70px"></textarea>`, { hint: "Optional" })}</div>`,
      onOk: (m) => {
        const file = $("[name=cv]", m).files[0];
        const a = { id: uid("app"), jobId: o.id, name: U.name, email: U.email, phone: U.phone || "", source: "Internal", userKey: u, stage: "Applied", nationality: U.nationality, gender: U.gender, cv: file ? file.name : "",
          notes: $("[name=notes]", m).value.trim(), appliedAt: now(), feedback: [], refused: false, refuseReason: "", log: [] };
        logOn(a, "Applied through the Internal Job Board. HR and the hiring manager were notified."); S.applicants.push(a); save(); render(); notify("Application sent. HR and the hiring manager were notified.");
      } });
  },
});

/* ====================================================================== Configuration (read-only: how Odoo is set up for this flow) */
function configView(q) {
  const t = ["reasons", "sources"].includes(q.t) ? q.t : "stages";
  const title = { stages: "Stages", reasons: "Refuse Reasons", sources: "Sources" }[t];
  const body = t === "stages" ? listView(["Sequence", "Stage", "Replaces Odoo's default stage", "Moves forward when"], STAGE_MAP.map(([z, od], i) => ({ cls: "static", cells: [i + 1, `<b>${esc(z)}</b>${i === 5 ? ` ${tag("Hired stage", "green")}` : ""}`, `<span class="muted">${esc(od)}</span>`,
      ["An application arrives or HR adds it", "HR shortlists", "HR schedules an interview", "The interview is done (or every interviewer scored)", "HR selects the applicant", "The offer is accepted and HR clicks Create Employee"][i]] })), { check: false })
    : t === "reasons" ? listView(["Refuse Reason", "Origin"], REFUSE_REASONS.map(([r, from]) => ({ cls: "static", cells: [esc(r), from === "ZenHR" ? `${tag("ZenHR", "teal")} set automatically when an offer is declined` : `<span class="muted">${from}</span>`] })), { check: false })
    : listView(["Source", "Used when"], [["Website", "The applicant applied on the careers page"], ["LinkedIn", "The applicant came from a LinkedIn post"], ["Referral", "An employee recommended the applicant"], ["Internal", "A current employee applied on the Internal Job Board"]].map(([n, d]) => ({ cls: "static", cells: [st(n), `<span class="muted">${d}</span>`] })), { check: false });
  return `${controlPanel({ title, back: { label: "Configuration", href: recHref("config", { t: "stages" }) }, right: pager(t === "stages" ? 6 : t === "reasons" ? 7 : 4) })}<div class="o_content">${body}</div>`;
}

const notFound = (label, link) => `${controlPanel({ title: "Not found" })}<div class="o_content"><div class="o_nocontent"><i class="fa fa-lock"></i><b>This record doesn't exist or you don't have access to it</b><p><a href="${link}">Back to ${esc(label)}</a></p></div></div>`;

/* ====================================================================== registration */
registerApp("recruitment", {
  name: "Recruitment", order: 1, img: "img/app-recruitment.svg", ready: true, status: "Ready", home: "jobs",
  summary: "From a manager's vacancy request to a hired employee, in ZenHR's order.",
  scope: ["Vacancy request with the approval chain Direct Manager → Super Admin; approval opens the job position.", "Job positions with branch, salary range, filled count, status and the Internal Job Board switch.",
    "Applications pipeline with ZenHR's stages: Applied, Shortlisted, Interview Scheduled, Interview Completed, Selected, Hired; Refuse and Restore.",
    "Interviews with one score from 1 to 5 per interviewer; offers with basic salary, housing and transportation; Create Employee."],
  menus: [
    { key: "vac", label: "Vacancy Requests", href: recHref("vacancies"), views: ["vacancies", "vacancy"], zx: true, visible: () => recAdmin() || isManager() },
    { key: "jobs", label: "Job Positions", href: recHref("jobs"), views: ["jobs", "job"], visible: () => recCanUse() },
    { key: "apps", label: "Applications", href: recHref("applications"), views: ["applications", "application"], visible: () => recCanUse() },
    { key: "ivs", label: "Interviews", href: recHref("interviews"), views: ["interviews"], zx: true, visible: () => recCanUse() },
    { key: "offers", label: "Offers", href: recHref("offers"), views: ["offers"], zx: true, visible: () => recAdmin() },
    { key: "board", label: "Job Board", href: recHref("jobboard"), views: ["jobboard"], zx: true },
    { key: "config", label: "Configuration", visible: () => recAdmin(), children: [
      { label: "Stages", href: recHref("config", { t: "stages" }), views: ["config"], on: () => route.view === "config" && !["reasons", "sources"].includes(route.q.t) },
      { label: "Refuse Reasons", href: recHref("config", { t: "reasons" }), views: ["config"], on: () => route.view === "config" && route.q.t === "reasons" },
      { label: "Sources", href: recHref("config", { t: "sources" }), views: ["config"], on: () => route.view === "config" && route.q.t === "sources" }] },
  ],
  views: { vacancies: vacanciesView, vacancy: vacancyView, jobs: jobsView, job: jobView, applications: applicationsView, application: applicationView, interviews: interviewsView, offers: offersView, jobboard: jobBoardView, config: configView },
});

/* ------------------------------------------------------------------ the numbered ZenHR flow shown under the navbar */
GUIDE.steps = [
  { n: 1, label: "Vacancy request", href: recHref("vacancies"),
    zen: ["A manager asks to open a position: title, department, number of positions, monthly budget, reason.", "Approval chain: Direct Manager, then Super Admin."],
    odoo: ["New menu “Vacancy Requests” with Odoo's status bar and approval buttons.", "On the last approval Odoo creates the Job Position by itself."],
    rules: ["At least 1 position; all fields filled.", "The same person twice in the chain becomes one step.", "Reject needs a reason (ZenHR leaves it optional: a risk in our evaluation)."] },
  { n: 2, label: "Job position", href: recHref("jobs"),
    zen: ["Job opening: title, department, branch, positions, salary range, hiring manager.", "Status Open / On hold / Closed; can be published on the Internal Job Board."],
    odoo: ["Odoo's standard Job Positions screen and counters.", "Added: branch (an Odoo company), salary range, filled count, status, Job Board switch."],
    rules: ["Salary from can't be more than salary to.", "Positions can't be fewer than those already filled.", "The position closes when all positions are filled."] },
  { n: 3, label: "Applications", href: recHref("applications"),
    zen: ["Applicant states: Applied → Shortlisted → Interview Scheduled → Interview Completed → Selected → Hired.", "Sources: Website, LinkedIn, Referral, Internal. Reject and restore."],
    odoo: ["Odoo's applications kanban with the stages renamed to ZenHR's.", "Drag a card one stage forward or back, or use the buttons on the application."],
    rules: ["One stage at a time, in order.", "The same email can't apply twice for one position.", "Refuse uses Odoo's reason list; a refused application can be restored."] },
  { n: 4, label: "Interview", href: recHref("interviews"),
    zen: ["HR schedules: date, time, interviewers, in person or online, place or link.", "After the interview each interviewer gives one score from 1 to 5 and a comment."],
    odoo: ["New “Interviews” tab on the application and “Interviews” menu.", "Replaces Odoo's plain calendar meeting, which has no scoring."],
    rules: ["Date can't be in the past; at least one interviewer.", "When every interviewer has scored, the interview is completed.", "Moving back or refusing cancels planned interviews and tells the interviewers."] },
  { n: 5, label: "Offer", href: recHref("offers"),
    zen: ["Offer to a Selected applicant: basic salary, housing and transportation allowances, start date.", "HR records the answer: accepted or declined."],
    odoo: ["New “Offer” tab on the application and “Offers” menu (HR only).", "Odoo alone only has one “proposed salary” field."],
    rules: ["Only Selected applicants can get an offer.", "A basic salary outside the position's range gives a warning only.", "Declined moves the applicant to Refused, reason “Offer declined”. No approval step on the offer in ZenHR's demo."] },
  { n: 6, label: "Hire", href: recHref("applications"),
    zen: ["Hire opens Add New Employee filled in from the applicant and the accepted offer.", "The opening's filled count goes up."],
    odoo: ["Odoo's own “Create Employee” button on the application.", "The employee file opens filled in: job, manager, branch, salary, first day."],
    rules: ["The offer must be accepted first.", "The position closes by itself when all positions are filled.", "An internal applicant is recorded as an internal move, not a new employee."] },
  { n: 7, label: "Onboarding", href: href("onboarding"), later: "Phase 3" },
  { n: 8, label: "Employee file", href: href("employees"), later: "Phase 2" },
  { n: 9, label: "Contract", href: href("contracts"), later: "Phase 2" },
  { n: 10, label: "Payroll", href: href("payroll"), later: "Phase 3" },
];
GUIDE.current = (r) => {
  if (r.app === "onboarding") return 7;
  if (r.app === "contracts") return 9;
  if (r.app === "payroll") return 10;
  if (r.app === "employees") return r.q.from === "hire" ? 6 : 8;
  if (r.app !== "recruitment") return 0;
  const v = r.view || "jobs";
  if (v === "vacancies" || v === "vacancy") return 1;
  if (v === "jobs" || v === "job") return 2;
  if (v === "interviews") return 4;
  if (v === "offers") return 5;
  if (v === "application") {
    const a = applicant(r.q.id); if (!a) return 3;
    if (r.q.tab === "interviews") return 4;
    if (r.q.tab === "offer") return 5;
    if (a.stage === "Hired") return 6;
    if (a.stage === "Selected") return offerOf(a) && offerOf(a).status === "Accepted" ? 6 : 5;
    return a.stage.startsWith("Interview") ? 4 : 3;
  }
  return 3;
};
