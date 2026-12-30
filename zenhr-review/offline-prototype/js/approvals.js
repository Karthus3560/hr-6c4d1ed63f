/* Approvals & Requests: inbox, request drawer, approve/reject, forms (Add Request). */
"use strict";

const approvalsFor = (u) => S.requests.filter((r) => currentStep(r)?.userId === u);
const visibleTypes = () => TYPE_SIDEBAR.filter((k) => TYPES[k]);
const canAdd = (type, u = me()) => { const d = TYPES[type]; if (!d || d.addable === false) return false; if (d.adminOnly) return isHR(u); if (d.managerOnly) return isHR(u) || reportsOf(u).length > 0; return true; };

function listForTab() {
  const u = me();
  if (ui.tab === "approvals") {
    let rows = S.requests.filter((r) => r.cycles.some((c) => c.steps.some((s) => s.userId === u && s.status !== "Waiting / Draft")));
    if (ui.statusFilter === "Pending") rows = rows.filter((r) => currentStep(r)?.userId === u);
    return rows;
  }
  if (ui.tab === "override") return S.requests.filter((r) => isOpen(r) && currentStep(r)?.userId !== u && r.empId !== u || (isOpen(r) && !currentStep(r)));
  if (ui.tab === "mine") return S.requests.filter((r) => (r.empId === u || r.by === u) && !hiddenFromEmployee(r, u));
  if (ui.tab === "manager") { const team = new Set(reportsOf(u)); return S.requests.filter((r) => team.has(r.empId)); }
  return [];
}

registerPage("approvals", {
  label: "Approvals & Requests", icon: "approvals", order: 2,
  render: (q) => {
    const u = me();
    if (q.tab) ui.tab = q.tab;
    if (ui.tab === "override" && !isSuper()) ui.tab = "approvals";
    const base = listForTab(), counts = {};
    base.forEach((r) => (counts[r.type] = (counts[r.type] || 0) + 1));
    let rows = base.filter((r) => !ui.type || r.type === ui.type).sort((a, b) => b.createdAt - a.createdAt);
    const per = ui.perPage || 10;
    if (ui.search) { const s = ui.search.toLowerCase(); rows = rows.filter((r) => `${USERS[r.empId].name} ${USERS[r.empId].ar} ${r.serial} ${TYPES[r.type].label}`.toLowerCase().includes(s)); }
    if (ui.statusPick) rows = rows.filter((r) => r.status === ui.statusPick);
    const total = rows.length, pages = Math.max(1, Math.ceil(total / per));
    ui.page = Math.min(Math.max(1, ui.page || 1), pages);
    const first = (ui.page - 1) * per;
    rows = rows.slice(first, first + per);
    const tabs = [["approvals", "Approvals"], ...(isSuper() ? [["override", "Override Approvals"]] : []), ["mine", "My Requests"], ...(reportsOf(u).length ? [["manager", "Manager Requests"]] : [])];
    const myPending = approvalsFor(u).length;
    const side = ui.typesOpen ? `<section class="glass types"><h3>${t("Request Types")} <button class="x" data-act="toggle-types" title="${t("Hide")}">${ic("sidebar", 18)}</button></h3>
      ${visibleTypes().map((k) => `<div class="type-item ${ui.type === k ? "on" : ""}" data-act="filter-type" data-type="${k}"><span>${typeLabel(k)}</span><span class="count">${counts[k] || 0}</span></div>`).join("")}</section>` : "";
    const showActions = ui.tab === "approvals" || ui.tab === "override";
    const body = rows.length ? rows.map((r) => {
      const s = currentStep(r);
      const actionable = (ui.tab === "approvals" && s?.userId === u) || (ui.tab === "override" && isOpen(r));
      return `<tr class="row">${showActions ? `<td style="width:34px">${actionable ? `<input type="checkbox" data-act="sel" data-id="${r.id}" ${ui.sel.has(r.id) ? "checked" : ""}>` : ""}</td>` : ""}
        <td>${empCell(r.empId)}</td><td>${esc(r.serial)}</td><td>${typeLabel(r.type)}</td><td>${t(cycleOf(r).kind === "cancellation" ? "Cancellation Cycle" : "Approval Cycle")}</td>
        <td>${fmtDateTime(r.createdAt)}</td><td>${chip(r.status)}${s && ui.tab !== "approvals" ? `<small class="muted"> · ${esc(userName(s.userId))}</small>` : ""}</td>
        <td><a data-act="view" data-id="${r.id}">${t("View")}</a>${actionable ? `<button class="round ok" title="${t("Approve")}" data-act="quick-approve" data-id="${r.id}">${ICON.check}</button><button class="round no" title="${t("Reject")}" data-act="quick-reject" data-id="${r.id}">${ICON.x}</button>` : ""}</td></tr>`;
    }).join("") : `<tr><td colspan="9" class="no-rows">${t("No requests found")}${ui.tab === "approvals" && ui.statusFilter === "Pending" ? ` ${t("waiting for your action")}` : ""}.</td></tr>`;
    const addable = Object.keys(TYPES).filter((k) => canAdd(k));
    const statuses = [...new Set(base.map((r) => r.status))];
    return `${oooBanner()}<div class="pills">${tabs.map(([k, l]) => `<button class="pill ${ui.tab === k ? "on" : ""}" data-act="tab" data-tab="${k}">${t(l)}${k === "approvals" && myPending ? `<span class="n">${myPending}</span>` : ""}</button>`).join("")}
      <span style="flex:1"></span><span class="rel"><button class="btn primary" data-act="add-menu">${ic("plus")} ${t("Add Request")} ${ic("chev")}</button>${ui.menu === "add" ? `<div class="menu">${addable.map((k) => `<button data-act="new" data-type="${k}">${typeLabel(k)}</button>`).join("")}</div>` : ""}</span></div>
    <div class="ap ${ui.typesOpen ? "" : "collapsed"}">${side}
      <section class="glass table-panel">
        <div class="toolbar">${ui.typesOpen ? "" : `<button class="btn" data-act="toggle-types">${ic("sidebar")} ${t("Request Types")}</button>`}
          <span class="searchwrap">${ICON.search}<input type="search" placeholder="${t("Search...")}" value="${esc(ui.search)}" data-act="search"></span><span class="grow"></span>
          ${showActions && ui.sel.size ? `<button class="btn" data-act="bulk-reject">${ic("x")} ${t("Reject")} (${ui.sel.size})</button><button class="btn primary" data-act="bulk-approve">${ic("check")} ${t("Approve")} (${ui.sel.size})</button>` : ""}
          <button class="btn text" data-act="export">${t("Export")} ${ic("export")}</button></div>
        <div class="filters">${ui.tab === "approvals" ? `<span class="fchip">${t("My action")}: <select data-act="status-filter"><option value="Pending" ${ui.statusFilter === "Pending" ? "selected" : ""}>${t("Pending")}</option><option value="All" ${ui.statusFilter === "All" ? "selected" : ""}>${t("All")}</option></select></span>` : ""}
          <span class="fchip">${t("Status")}: <select data-act="status-pick"><option value="">${t("All")}</option>${statuses.map((s) => `<option value="${s}" ${ui.statusPick === s ? "selected" : ""}>${t(s)}</option>`).join("")}</select></span>
          ${ui.type ? `<span class="fchip" data-act="filter-type" data-type="">${t("Type")}: <b>${typeLabel(ui.type)}</b> ✕</span>` : ""}
          ${ui.type || ui.search || ui.statusPick ? `<a data-act="reset-filters">${t("Reset")}</a>` : ""}</div>
        <div style="overflow:auto"><table class="grid"><thead><tr>${showActions ? "<th></th>" : ""}<th>${t("Employee")}</th><th>${t("Serial Number")}</th><th>${t("Type")}</th><th>${t("Action Type")}</th><th>${t("Date Requested")} ↓</th><th>${t("Status")}</th><th>${t("Actions")}</th></tr></thead><tbody>${body}</tbody></table></div>
        ${pagerHtml(total, first, rows.length, pages, per)}
      </section></div>`;
  },
});

/* ---------------------------- Request drawer ---------------------------- */
function drawerHtml(r) {
  const u = me(), step = currentStep(r), def = TYPES[r.type];
  const canAct = step && step.userId === u;
  const canOverride = isSuper() && !canAct && isOpen(r) && r.empId !== u;
  const mine = r.empId === u || r.by === u;
  const canWithdraw = mine && r.status === "Pending" && cycleOf(r).kind === "approval" && !cycleOf(r).steps.some((s) => s.status === "Approved");
  const canCancel = (mine || isHR()) && r.status === "Approved" && def.cancellable;
  const rows = [["Serial Number", r.serial], ...(def.details ? def.details(r) : []), ["Date Received", fmtDateTime(r.createdAt)], ...(r.by && r.by !== r.empId ? [["Requested by", userName(r.by)]] : []), ...(r.notes ? [["Notes", r.notes]] : []), ...(r.attachments?.length ? [["Attachments", r.attachments.join(", ")]] : [])];
  const cycles = r.cycles.map((c) => `<div class="section-title">${t(c.kind === "cancellation" ? "Cancellation Cycle" : "Approval Cycle")}</div><div class="cycle">${c.steps.length ? c.steps.map((s, i) =>
    `<div class="step"><span class="num">${i + 1}</span>${avatar(s.userId, "sm")}<div class="who"><b>${esc(userName(s.userId))}</b><small>${stepLabel(s)}${s.receivedAt ? ` · ${t("received")} ${fmtDateTime(s.receivedAt)}` : ""}${s.actionAt && !["Pending", "Waiting / Draft"].includes(s.status) ? ` · ${t(s.status).toLowerCase()} ${fmtDateTime(s.actionAt)}` : ""}${s.overrideBy ? ` · ${t("override by")} ${esc(userName(s.overrideBy))}` : ""}${s.note ? `<br>“${esc(s.note)}”` : ""}</small></div>${chip(s.status)}</div>`).join("") : `<div class="step">${t("No approvers — applied directly.")}</div>`}</div>`).join("");
  const comments = `<div class="section-title">${t("Comments")}</div><div class="comments">${r.comments.map((c, ci) => `<div class="c">${avatar(c.by, "sm")}<div class="bubble"><b style="font-size:12px">${esc(userName(c.by))}</b> <small>${fmtDateTime(c.at)}</small><div>${esc(c.text)}</div>${reactionsHtml(r, c, ci)}</div></div>`).join("") || `<div class="note" style="margin:0 0 8px">${t("No comments yet.")}</div>`}
    <div class="comment-box"><input id="commentText" placeholder="${t("Write a comment…")}"><button class="btn primary" data-act="comment" data-id="${r.id}">${ICON.send}</button></div><div class="note">${t("Comments are visible to anyone with access to this request.")}</div></div>`;
  const U = USERS[r.empId];
  return drawer({
    title: t(def.detail), chipHtml: chip(r.status),
    body: `<div class="emp-card">${avatar(r.empId)}<div><b>${esc(userName(r.empId))}</b><small>#${U.no} • ${esc(t(U.title))}</small><br><small>${t("Email")}&nbsp;&nbsp; ${esc(U.email)}</small></div></div>
      <div class="section-title">${t("Details")}</div><div class="box"><dl class="kv">${rows.map(([k, v]) => `<dt>${esc(t(k))}</dt><dd>${esc(v)}</dd>`).join("")}</dl></div>${def.extra ? def.extra(r) : ""}${cycles}${comments}`,
    footer: `<button class="btn" data-act="print">${ic("print")} ${t("Print")}</button><span class="grow"></span>
      ${canWithdraw ? `<button class="btn text danger" data-act="withdraw" data-id="${r.id}">${t("Withdraw")}</button>` : ""}
      ${canCancel ? `<button class="btn" data-act="req-cancel" data-id="${r.id}">${t("Request to Cancel")}</button>` : ""}
      ${canAct ? `<button class="btn text" data-act="delegate" data-id="${r.id}" title="${t("Pass this approval to someone else")}">${t("Delegate")}</button><button class="btn text danger" data-act="reject" data-id="${r.id}">${t("Reject")}</button><button class="btn text" data-act="approve" data-id="${r.id}">${t("Approve")}</button>` : ""}
      ${canOverride ? `<button class="btn text danger" data-act="reject" data-id="${r.id}" data-override="1">${t("Override: Reject")}</button><button class="btn primary" data-act="approve" data-id="${r.id}" data-override="1">${t("Override: Approve")}</button>` : ""}`,
  });
}
// Types with hideFromEmployee (e.g. a Warning Letter) aren't shown to the employee they're about, unless they raised it.
function hiddenFromEmployee(r, u = me()) { return !!TYPES[r.type]?.hideFromEmployee && r.empId === u && r.by !== u; }
function openRequest(id) { const r = S.requests.find((x) => x.id === id); if (!r) return;
  if (hiddenFromEmployee(r)) { toast(t("You don't have access to this request"), true); return; } ui.open = id; openLayer(drawerHtml(r)); }
window.openRequest = openRequest;

function decide(ids, action, override = false) {
  const reqs = ids.map((id) => S.requests.find((r) => r.id === id)).filter(Boolean);
  const one = reqs.length === 1 ? reqs[0] : null;
  const sum = one && action === "approve" && TYPES[one.type].approveSummary ? `<div class="box" style="margin-bottom:12px"><dl class="kv">${TYPES[one.type].approveSummary(one).map(([k, v]) => `<dt>${t(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl></div>` : "";
  confirmModal({
    title: `${t(action === "approve" ? "Approve" : "Reject")} ${reqs.length > 1 ? `${reqs.length} ${t("requests")}` : t("request")}${override ? ` (${t("override")})` : ""}`,
    text: t(action === "approve" ? "The request moves to the next approver, or is applied when this is the last step." : "The employee will be notified. A reason is optional, as in ZenHR."),
    body: `${sum}<div class="form">${field(action === "approve" ? "Notes" : "Reason", `<textarea id="decisionNote" placeholder="${t("Add notes here")}"></textarea>`, false, t("optional"))}</div>`,
    okLabel: t(action === "approve" ? "Approve" : "Reject"), okClass: action === "approve" ? "primary" : "danger",
    onOk: (el) => { const note = $("#decisionNote", el).value.trim(); reqs.forEach((r) => actOn(r, me(), action, note, now(), override)); ui.sel.clear(); save(); toast(t(action === "approve" ? "Requests approved successfully" : "Requests rejected successfully")); render(); if (ui.open) openRequest(ui.open); },
  });
}

/* ---------------------------- Forms ---------------------------- */
function openForm(type) {
  ui.menu = null; ui.formType = type;
  const def = TYPES[type], chain = chainFor(type);
  openLayer(drawer({ title: t(def.form), id: "formDrawer",
    body: `<form class="form" id="reqForm" novalidate><div class="section-title" style="margin-top:4px">${t("General Information")}</div>${def.formHtml()}
      <div class="info">${t("Approval chain")}: ${chain.map((s) => t(SLOT_LABEL[s] || userName(s))).join(" → ")}${skipFor(type) ? ` (${t("an approver is skipped after")} ${skipFor(type)} ${t("day")})` : ""}.</div></form>`,
    footer: `<span class="grow"></span><button class="btn" data-act="close" style="width:120px">${t("Cancel")}</button><button class="btn primary" data-act="submit" style="width:120px">${t("Request")}</button>` }));
  const form = $("#reqForm");
  const upd = (e) => { if (e?.target?.name === "files") $("[data-files]", form).textContent = [...e.target.files].map((f) => `📎 ${f.name}`).join("  "); def.onInput?.(form); };
  form.addEventListener("input", upd); form.addEventListener("change", upd); upd();
}
function submitForm() {
  const form = $("#reqForm"), type = ui.formType, def = TYPES[type];
  const h = formErrors(form);
  const files = [...(form.elements.files?.files || [])];
  files.forEach((f) => { if (f.size > 5 * 1024 * 1024) h.bad("files", `${f.name}: ${t("file must be 5MBs or less")}`); });
  let emp = h.v("emp") || me();
  const fields = def.validate(form, h, emp, files.map((f) => f.name));
  if (fields.empOverride) { emp = fields.empOverride; delete fields.empOverride; }
  if (h.errors.length) { toast(h.errors[0], true); return; }
  fields.attachments = files.map((f) => f.name);
  const r = newRequest(type, emp, fields, h.v("notes"));
  save(); closeLayer(); toast(t("Request submitted successfully"));
  ui.type = null; go("approvals", { tab: emp === me() || r.by === me() ? "mine" : "manager" });
  setTimeout(() => openRequest(r.id), 0);
}

/* ---------------------------- Actions ---------------------------- */
registerActions({
  tab: (el) => { ui.tab = el.dataset.tab; ui.sel.clear(); ui.page = 1; go("approvals", { tab: ui.tab }); },
  "filter-type": (el) => { ui.type = el.dataset.type || null; ui.page = 1; render(); },
  "toggle-types": () => { ui.typesOpen = !ui.typesOpen; render(); },
  "reset-filters": () => { ui.type = null; ui.search = ""; ui.statusPick = ""; ui.page = 1; render(); },
  "add-menu": () => { ui.menu = ui.menu === "add" ? null : "add"; render(); },
  new: (el) => { const type = el.dataset.type; if (!canAdd(type)) { toast(t("You don't have access to this request type"), true); return; } if (route.page !== "approvals") go("approvals", { tab: "mine" }); setTimeout(() => openForm(type), 0); },
  view: (el) => openRequest(el.dataset.id),
  sel: (el) => { el.checked ? ui.sel.add(el.dataset.id) : ui.sel.delete(el.dataset.id); render(); },
  "quick-approve": (el) => decide([el.dataset.id], "approve", ui.tab === "override"),
  "quick-reject": (el) => decide([el.dataset.id], "reject", ui.tab === "override"),
  "bulk-approve": () => decide([...ui.sel], "approve", ui.tab === "override"),
  "bulk-reject": () => decide([...ui.sel], "reject", ui.tab === "override"),
  approve: (el) => decide([el.dataset.id], "approve", !!el.dataset.override),
  reject: (el) => decide([el.dataset.id], "reject", !!el.dataset.override),
  withdraw: (el, e, req) => confirmModal({ title: t("Withdraw request?"), text: t("Are you sure? You will not be able to revert this action."), okLabel: t("Withdraw"), okClass: "danger", onOk: () => { withdraw(req); save(); render(); openRequest(req.id); toast(t("Request withdrawn")); } }),
  "req-cancel": (el, e, req) => confirmModal({ title: t("Request to cancel?"), text: t("A cancellation cycle starts with the same approvers. The request is cancelled (and any balance returned) once they approve."), okLabel: t("Send cancellation request"), onOk: () => { requestCancel(req); save(); render(); openRequest(req.id); toast(t("Cancellation request sent")); } }),
  comment: (el, e, req) => { const txt = $("#commentText").value.trim(); if (!txt) return; req.comments.push({ by: me(), text: txt, at: now() }); const others = new Set([req.empId, ...req.cycles.flatMap((c) => c.steps.map((s) => s.userId))]); others.delete(me()); others.forEach((u) => notify(u, `${userName(me())} ${t("commented on")} ${req.serial}.`, req.id)); save(); openRequest(req.id); },
  export: () => { const rows = listForTab().filter((r) => !ui.type || r.type === ui.type); downloadFile("approvals.csv", toCsv([["Employee", "Employee No", "Serial Number", "Type", "Action Type", "Date Requested", "Status", "Current Approver"], ...rows.map((r) => [USERS[r.empId].name, USERS[r.empId].no, r.serial, TYPES[r.type].label, cycleOf(r).kind === "cancellation" ? "Cancellation Cycle" : "Approval Cycle", fmtDateTime(r.createdAt), r.status, currentStep(r) ? USERS[currentStep(r).userId].name : ""])])); },
  submit: () => submitForm(),
  "add-expense": () => $("[data-expenses]").insertAdjacentHTML("beforeend", `<div class="row2" data-exp-row style="margin-bottom:8px"><input data-exp-name placeholder="${t("Expense name")}"><input data-exp-amt type="number" min="0" placeholder="${t("Amount (EGP)")}"></div>`),
});
document.addEventListener("input", (e) => { if (e.target.dataset.act === "search") { ui.search = e.target.value; ui.page = 1; const pos = e.target.selectionStart; render(); const s = $('[data-act="search"]'); s.focus(); s.setSelectionRange(pos, pos); } });
document.addEventListener("change", (e) => { if (e.target.dataset.act === "status-filter") { ui.statusFilter = e.target.value; ui.page = 1; render(); } if (e.target.dataset.act === "status-pick") { ui.statusPick = e.target.value; ui.page = 1; render(); } if (e.target.dataset.act === "per-page") { ui.perPage = +e.target.value || 10; ui.page = 1; render(); } });

/* ---------------------------- Delegation, reactions, paging ---------------------------- */
// Label under an approver in the approval cycle: slot, or who delegated it, plus out-of-office notes.
function stepLabel(s) {
  let l = s.delegatedBy ? `${t("Delegated by")} ${esc(userName(s.delegatedBy))}` : t(SLOT_LABEL[s.slot] || "Named person");
  if (s.oooFrom) l += ` · <span class="deleg-note">${t("Out-of-office delegation from")} ${esc(userName(s.oooFrom))}</span>`;
  if (s.status === "Delegated" && s.delegatedTo) l += ` · <span class="deleg-note">${t("delegated to")} ${esc(userName(s.delegatedTo))}</span>`;
  return l;
}
const REACTIONS = ["👍", "✅", "👀"];
function reactionsHtml(r, c, ci) {
  const rx = c.reactions || {};
  return `<div class="reactions">${REACTIONS.map((e) => { const who = rx[e] || [], mine = who.includes(me());
    return `<button class="react ${mine ? "on" : ""}" data-act="react" data-id="${r.id}" data-ci="${ci}" data-emo="${e}" title="${esc(who.map(userName).join(", ") || t("React"))}">${e}${who.length ? ` <b>${who.length}</b>` : ""}</button>`; }).join("")}</div>`;
}
function pagerHtml(total, first, shown, pages, per) {
  const nums = [];
  for (let p = 1; p <= pages; p++) if (p === 1 || p === pages || Math.abs(p - ui.page) <= 1) nums.push(p); else if (nums[nums.length - 1] !== "…") nums.push("…");
  return `<div class="pager"><span>${t("Results per page")} <span class="fchip"><select data-act="per-page">${[10, 25, 50].map((n) => `<option value="${n}" ${n === per ? "selected" : ""}>${n}</option>`).join("")}</select></span></span>
    <span class="pg-nav">${total ? first + 1 : 0}-${first + shown} ${t("of")} ${total}
      <button class="pg-btn" data-act="page" data-p="${ui.page - 1}" ${ui.page <= 1 ? "disabled" : ""} title="${t("Previous")}">‹</button>${nums.map((p) => p === "…" ? `<span class="pg-gap">…</span>` : `<button class="pg-btn ${p === ui.page ? "on" : ""}" data-act="page" data-p="${p}">${p}</button>`).join("")}<button class="pg-btn" data-act="page" data-p="${ui.page + 1}" ${ui.page >= pages ? "disabled" : ""} title="${t("Next")}">›</button></span></div>`;
}
function oooBanner() {
  const u = me(), o = S.ooo?.[u], mine = o && o.until >= todayIso();
  const toMe = Object.keys(S.ooo || {}).filter((x) => x !== u && S.ooo[x].to === u && oooActive(x));
  return `${mine ? `<div class="banner info">${ic("info")} <span>${t("Out of office delegation")} — ${esc(oooSummary(u))}</span><span class="grow"></span><button class="btn text" data-act="ooo">${t("Change")}</button></div>` : ""}
    ${toMe.length ? `<div class="banner info">${ic("info")} <span>${t("You are approving on behalf of")} ${toMe.map((x) => `<b>${esc(userName(x))}</b> (${t("until")} ${fmtDate(S.ooo[x].until)})`).join(", ")}.</span></div>` : ""}`;
}
function delegateModal(req) {
  const step = currentStep(req);
  if (!step || step.userId !== me()) return;
  const people = activePeople().filter((x) => x !== me() && x !== req.empId);
  confirmModal({
    title: `${t("Delegate approval")} · ${esc(req.serial)}`, okLabel: t("Delegate"),
    text: t("The request moves to the person you choose. Your step is kept as “Delegated” in the approval cycle, and you no longer see it as pending."),
    body: `<div class="form">${field("Delegate to", `<select id="delegTo">${empOptions(people)}</select>`, true)}${field("Note", `<textarea id="delegNote" placeholder="${t("Add notes here")}"></textarea>`, false, t("optional"))}</div>`,
    onOk: (el) => {
      const to = $("#delegTo", el).value;
      if (!to) { toast(t("Choose a person to delegate to"), true); return false; }
      const ns = delegateStep(req, me(), to, $("#delegNote", el).value.trim());
      if (!ns) { toast(t("This request can't be delegated"), true); return false; }
      save(); render(); openRequest(req.id); toast(`${t("Delegated to")} ${userName(ns.userId)}`);
    },
  });
}
registerActions({
  delegate: (el, e, req) => req && delegateModal(req),
  react: (el, e, req) => {
    const c = req?.comments[+el.dataset.ci]; if (!c) return;
    const list = ((c.reactions ||= {})[el.dataset.emo] ||= []), i = list.indexOf(me());
    if (i >= 0) list.splice(i, 1); else list.push(me());
    if (!list.length) delete c.reactions[el.dataset.emo];
    const sc = $(".drawer .body")?.scrollTop || 0;
    save(); openRequest(req.id); const body = $(".drawer .body"); if (body) body.scrollTop = sc;
  },
  page: (el) => { if (el.disabled) return; ui.page = +el.dataset.p || 1; render(); },
});
