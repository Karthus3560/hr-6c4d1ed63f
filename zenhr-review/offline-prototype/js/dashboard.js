/* Dashboard (home page), placeholder pages, and the in-app guide. */
"use strict";

registerPage("dashboard", {
  label: "Dashboard", icon: "home", order: 1,
  title: () => `${t("Welcome,")} ${userName(me()).split(" ")[0]}`,
  render: () => {
    dashEnsure();
    const u = me(), tIso = todayIso();
    // The employee's own branch leave types (countries.js), like ZenHR's per-branch policies.
    const shown = leavesFor(u).filter((k) => !LEAVES[k].unlimited && !LEAVES[k].gender).slice(0, 4);
    const tiles = shown.map((k) => { const b = balanceOf(u, k); return `<div class="tile bal"><span class="ico">${LEAVES[k].icon}</span><div><small title="${esc(t(k))}">${esc(t(k))}</small><b>${num3(b.available)}</b>${k === "Annual Vacations - Regular" ? ` <em>/ ${num3(b.eoy)}</em>` : ""}<br><em>${t("Days")}</em></div></div>`; }).join("");
    const pendingForMe = S.requests.filter((r) => currentStep(r)?.userId === u).length;
    const off = S.requests.filter((r) => r.type === "timeoff" && r.status === "Approved" && r.fields.from <= tIso && r.fields.to >= tIso);
    const tasks = myTasks(u);
    const clock = (S.clock || {})[`${u}|${tIso}`] || {};
    const status = S.employment?.[u]?.status;
    const t0 = today();
    const bdays = ["sayed", "feryal", "amgad"].map((p, i) => [p, 2 + i * 2]);
    return `${status && status !== "Active" ? `<div class="banner warn">${ic("warn")} ${t("Your employment status is")} <b>${t(status)}</b>.</div>` : ""}
    <div class="pills"><button class="pill on" data-act="goto" data-page="dashboard">${t("Home Page")}</button><button class="pill" data-act="goto" data-page="${isHR() ? "commandcenters" : "reports"}">${esc(S.lang === "ar" ? curBranch().ar : curBranch().name.replace(" Branch", ""))} ${t("Dashboard")}</button>${isHR() ? `<button class="pill" style="width:40px;padding:0" data-act="goto" data-page="commandcenters" title="${t("Add new dashboard")}">+</button>` : ""}</div>
    <div class="dash">
      <div class="col">
        <section class="glass"><div class="panel-head"><h3>${t("Your Time Off Balance")}</h3><a data-act="new" data-type="timeoff">↻ ${t("Request a Leave")}</a></div>
          <div class="tile" style="padding:10px 14px;margin-bottom:10px;font-size:13px;color:#5b6270;display:flex;justify-content:space-between">${t("Balance as of date:")} ${fmtDate(t0)} ${ic("calendar")}</div>
          <div class="bal-grid">${tiles}</div></section>
        <section class="glass"><div class="panel-head"><h3>${t("Quick Actions")}</h3></div>
          <div class="tile qa" data-act="goto" data-page="approvals">${pendingForMe ? `<span class="badge">${pendingForMe}</span>` : ""}<span class="ic">${ICON.check}</span><b>${t("Approvals & Requests")}</b><a>${t("View")}</a></div>
          <div class="tile qa" style="margin-top:10px" data-act="goto" data-page="time"><span class="ic">${ICON.calendar}</span><b>${t("My Schedule")}</b><a>${t("View")}</a></div></section>
        <section class="glass"><div class="panel-head"><h3>${t("Today's Clocking")}</h3><a data-act="goto" data-page="time">${t("View History")}</a></div>
          <div class="tile"><b style="font-size:14px">${t("Clocking")}</b><div class="clock" style="margin-top:10px"><span class="time">${t("Clock-In")}: ${clock.in || "--:--"}</span><span class="time">${t("Clock-Out")}: ${clock.out || "--:--"}</span><span style="flex:1"></span>
            <button class="btn" data-act="clockin" ${clock.in ? "disabled" : ""}>${t("Clock-In")}</button><button class="btn" data-act="clockout" ${!clock.in || clock.out ? "disabled" : ""}>${t("Clock-Out")}</button></div></div></section>
      </div>
      <div class="col">
        ${announcementsCard(u)}
        <section class="glass"><div class="panel-head"><h3>${t("My Tasks")}(${tasks.length})</h3></div>
          ${tasks.length ? tasks.map((x) => `<div class="tile task" style="margin-bottom:8px"><span>${esc(x.label)}</span>${x.link ? `<a href="${x.link}">${t("View")}</a>` : ""}</div>`).join("") : `<div class="tile empty-state">${t("All tasks are done")} 🎉</div>`}</section>
        <section class="glass"><div class="panel-head"><h3>${t("Who's Off / Working Remotely")}</h3></div>
          ${off.length ? `<div class="tile">${off.map((r) => `<div class="person">${avatar(r.empId, "sm")}<div>${esc(userName(r.empId))}<small>${esc(t(r.fields.leaveType))}</small></div><span class="date">${t("until")} ${fmtDate(r.fields.to).slice(0, 6)}</span></div>`).join("")}</div>`
            : `<div class="tile empty-state">${ic("box", 34)}<b>${t("No one's off!")}</b>${t("It looks like a full house—everyone's here today!")}</div>`}</section>
        <section class="glass"><div class="panel-head"><h3>${t("Upcoming Birthdays")} (${bdays.length})</h3></div><div class="tile" style="padding:6px 0">
          ${bdays.map(([p, k]) => `<div class="person">${avatar(p, "sm")}<div>${esc(userName(p))}<small>${k} ${t("days left")}</small></div><span class="date">🎁 ${fmtDate(new Date(t0.getTime() + k * DAY)).slice(0, 6)}</span></div>`).join("")}</div></section>
      </div>
      <div class="col">${eventsCard(u, t0)}</div>
    </div>`;
  },
});

registerActions({
  clockin: () => clockAction("in"), clockout: () => clockAction("out"),
});
function clockAction(kind) {
  const k = `${me()}|${todayIso()}`, d = new Date();
  (S.clock ||= {})[k] ||= {}; S.clock[k][kind] = `${pad(d.getHours())}:${pad(d.getMinutes())}`; S.clock[k].method = "Web";
  save(); render(); toast(t(kind === "in" ? "Clocked in" : "Clocked out"));
}

/* Pages that exist in ZenHR but aren't part of this demo. */
const PLACEHOLDER = {
  tasks: ["My tasks", "Tasks assigned to others"], integrations: ["NetSuite, Odoo, QuickBooks, SAP, Xero, Dynamics", "ZK attendance machines", "Slack, SSO, API keys, Webhooks"],
  zenai: ["ZenAI assistant", "MCP connector"], support: ["Help center", "Contact ZenHR support"],
};
registerPage("placeholder", {
  label: "Not in the offline demo", nav: false,
  title: () => t(PAGES[route.page]?.label || route.page),
  render: () => {
    const items = PLACEHOLDER[route.page] || [];
    return `<section class="glass placeholder"><h2>${esc(t(PAGES[route.page]?.label || route.page))}</h2><p>${t("This section isn't part of the offline demo. In the online ZenHR it contains:")}</p>
      ${items.length ? `<ul>${items.map((i) => `<li>${esc(t(i))}</li>`).join("")}</ul>` : ""}<p style="margin-top:18px"><button class="btn primary" data-act="goto" data-page="dashboard">${t("Back to Dashboard")}</button></p></section>`;
  },
});
registerPage("tasks", { label: "Tasks", icon: "tasks", order: 6, render: () => PAGES.placeholder.render() });
registerPage("integrations", { label: "Integrations", icon: "integrations", order: 11, render: () => PAGES.placeholder.render() });
registerPage("zenai", { label: "ZenAI Tools & Skills", icon: "ai", order: 12, dot: true, render: () => PAGES.placeholder.render() });
registerPage("support", { label: "Support", nav: false, render: () => PAGES.placeholder.render() });

/* In-app guide: what to try, in what order. */
registerActions({
  guide: () => confirmModal({ wide: true, title: t("Offline demo guide"), okLabel: t("Got it"),
    text: t("Everything here runs on this computer only. Switch users from the bottom bar to play each role."),
    body: `<div class="guide">${(window.GUIDE_STEPS || []).map((s, i) => `<div class="g"><span class="n">${i + 1}</span><div><b>${esc(t(s[0]))}</b><small>${esc(t(s[1]))}</small></div></div>`).join("")}</div>`,
    onOk: () => {} }),
});
window.GUIDE_STEPS = [
  ["Leave request & approval", "As Abdel: Request a Leave. As Mohammad: approve it in Approvals & Requests. The balance drops."],
  ["Loan with 3 approvers", "As Mohammad, approve Abdel's loan; then as Bahgat; the repayment schedule appears."],
  ["Payroll run", "As Salim: Payroll → pre-payroll checks → Calculate → submit the batch. Bahgat then Mohammad approve. Send payslips."],
  ["Onboarding a new hire", "As Salim: Employees → Add New Employee. Tasks are sent; complete them as the new employee."],
  ["Termination & offboarding", "As Salim: open an employee → Terminate. Note there is no approval step (risk). Then offboarding."],
  ["Performance cycle", "As Salim: Performance → start a cycle. Employees write OKRs, managers evaluate, HR audits."],
  ["Disciplinary action", "As Salim: Employees → Disciplinary Actions → Add. The penalty steps up for repeat violations."],
  ["Attendance", "Clock in from the Dashboard; see lateness and absence in Time Management."],
  ["HR letters", "Approve an HR letter request, then issue it from Documents. The employee sees and confirms it."],
  ["Settings", "System Preferences → Approvals: change who approves what, then submit a new request."],
];

/* ===================================================================== */
/* Announcements (S.announcements) and calendar events (S.events)         */
/* ===================================================================== */
// S.announcements: [{ id, title, body, titleAr?, bodyAr?, branch: "ALL" | "EG" | "SA" | "IQ", pinned, expires (ISO or ""), by, at, readBy: [] }]
// S.events: [{ id, title, date, time, end?, branch: "ALL" | code, by }]
function dashSeedAnnouncements() {
  return [
    { id: uid("an"), title: "Open enrolment for the 2027 medical insurance plan", body: "Add or update your dependants before the end of the month. Changes take effect on 1 January. Contact HR if you need help.",
      branch: "ALL", pinned: true, expires: relIso(30), by: "salim", at: now() - 2 * DAY, readBy: ["salim"] },
    { id: uid("an"), title: "Baghdad Hospital: new staff parking from 1 December", body: "Staff parking moves to the north gate. Please collect your new parking permit from the HR office on the ground floor.",
      titleAr: "مستشفى بغداد: موقف جديد للموظفين اعتباراً من 1 كانون الأول", bodyAr: "ينتقل موقف الموظفين إلى البوابة الشمالية. يرجى استلام تصريح الموقف الجديد من مكتب الموارد البشرية في الطابق الأرضي.",
      branch: "IQ", pinned: false, expires: relIso(20), by: "salim", at: now() - DAY, readBy: ["salim"] },
  ];
}
function dashSeedEvents() {
  return [
    { id: uid("ev"), title: "Company Outing", date: relIso(0), time: "17:00", end: "20:00", branch: "ALL", by: "salim" },
    { id: uid("ev"), title: "Infection-control training", date: relIso(4), time: "10:00", end: "12:00", branch: "IQ", by: "salim" },
    { id: uid("ev"), title: "Quarterly town hall", date: relIso(9), time: "13:00", end: "14:00", branch: "ALL", by: "magdy" },
  ];
}
registerSeed(() => { S.announcements = dashSeedAnnouncements(); S.events = dashSeedEvents(); });
// Data saved before these features existed gets the sample items once.
function dashEnsure() {
  let changed = false;
  if (!Array.isArray(S.announcements)) { S.announcements = dashSeedAnnouncements(); changed = true; }
  if (!Array.isArray(S.events)) { S.events = dashSeedEvents(); changed = true; }
  if (changed) save();
}
const userBranch = (u) => USERS[u]?.branch || "EG";
const branchLabel = (code) => (code === "ALL" ? t("All branches") : S.lang === "ar" ? BRANCHES[code]?.ar : t(BRANCHES[code]?.name || code));
// HR sees every branch; everyone else sees company-wide items and their own branch.
const forBranch = (x, u) => isHR(u) || x.branch === "ALL" || x.branch === userBranch(u);
const annActive = (a) => !a.expires || a.expires >= todayIso();
const annVisible = (u) => (S.announcements || []).filter((a) => annActive(a) && forBranch(a, u)).sort((a, b) => (b.pinned - a.pinned) || (b.at - a.at));
const fmtTime = (hm) => { if (!hm) return ""; let [h, m] = hm.split(":").map(Number); const ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12; return `${pad(h)}:${pad(m)} ${ap}`; };

function announcementsCard(u) {
  const list = annVisible(u), unread = list.filter((a) => !a.readBy.includes(u)).length;
  const ar = S.lang === "ar";
  const item = (a) => {
    const read = a.readBy.includes(u);
    const title = ar && a.titleAr ? a.titleAr : t(a.title), body = ar && a.bodyAr ? a.bodyAr : t(a.body);
    const other = a.titleAr ? (ar ? [a.title, a.body, "ltr"] : [a.titleAr, a.bodyAr, "rtl"]) : null;
    return `<div class="tile ann ${read ? "" : "unread"}">
      <div class="ann-top">${a.pinned ? `<span class="ann-pin" title="${t("Pinned")}">📌</span>` : ""}<b>${esc(title)}</b><span class="grow"></span>${read ? `<small class="muted">${t("Read")}</small>` : `<a data-act="ann-read" data-ann="${a.id}">${t("Mark as read")}</a>`}${isHR() ? `<button class="x ann-del" data-act="ann-del" data-ann="${a.id}" title="${t("Delete")}">×</button>` : ""}</div>
      <div class="ann-body">${esc(body)}</div>
      ${other ? `<div class="ann-other" dir="${other[2]}"><b>${esc(other[0])}</b><div>${esc(other[1])}</div></div>` : ""}
      <small class="ann-meta">${esc(userName(a.by))} · ${fmtDate(a.at)} · ${esc(branchLabel(a.branch))}${a.expires ? ` · ${t("until")} ${fmtDate(a.expires)}` : ""}</small></div>`;
  };
  return `<section class="glass"><div class="panel-head"><h3>${t("Announcements")}${unread ? ` <span class="ann-count">${unread}</span>` : ""}</h3><span class="grow"></span>
      ${unread > 1 ? `<a data-act="ann-read-all">${t("Mark all as read")}</a>` : ""}${isHR() ? `<a data-act="ann-new">${ic("plus", 14)} ${t("New")}</a>` : ""}</div>
    ${list.length ? `<div class="ann-list">${list.map(item).join("")}</div>` : `<div class="tile empty-state">${t("No announcements right now.")}</div>`}</section>`;
}

function annModal() {
  if (!isHR()) return;
  confirmModal({
    title: t("New announcement"), okLabel: t("Post"), wide: true,
    text: t("Employees in the selected branch see it on their dashboard until it expires."),
    body: `<div class="form">${field("Title", `<input id="annTitle" maxlength="120">`, true)}${field("Message", `<textarea id="annBody" rows="4"></textarea>`, true)}
      <div class="row2">${field("Branch", `<select id="annBranch">${opts([["ALL", "All branches"], ...Object.values(BRANCHES).map((b) => [b.code, b.name])], "ALL", false)}</select>`)}${field("Expiry date", `<input type="date" id="annExp" min="${todayIso()}" value="${relIso(14)}">`, false, t("Leave empty to keep it until you delete it."))}</div>
      <label class="cb-line"><input type="checkbox" id="annPin"> ${t("Pin to the top")}</label></div>`,
    onOk: (el) => {
      const title = $("#annTitle", el).value.trim(), body = $("#annBody", el).value.trim(), exp = $("#annExp", el).value;
      if (!title || !body) { toast(t("Title and message are required"), true); return false; }
      if (exp && exp < todayIso()) { toast(t("The expiry date can't be in the past"), true); return false; }
      const a = { id: uid("an"), title, body, branch: $("#annBranch", el).value || "ALL", pinned: $("#annPin", el).checked, expires: exp, by: me(), at: now(), readBy: [me()] };
      S.announcements.unshift(a);
      activePeople().filter((p) => p !== me() && (a.branch === "ALL" || userBranch(p) === a.branch)).forEach((p) => notify(p, `${t("New announcement")}: ${title}`, null, "#/dashboard"));
      save(); render(); toast(t("Announcement posted"));
    },
  });
}

/* Events card: month calendar (‹ › navigate), dots for holidays and events, list for the picked day + upcoming. */
const dashCal = { off: 0, sel: null };
const eventsOn = (iso, u) => (S.events || []).filter((e) => e.date === iso && forBranch(e, u)).sort((a, b) => (a.time || "").localeCompare(b.time || ""));
function eventsCard(u, t0) {
  const tIso = todayIso(), sel = dashCal.sel || tIso;
  const m = new Date(t0.getFullYear(), t0.getMonth() + dashCal.off, 1), days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
  let cells = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => `<div class="dow">${t(d)}</div>`).join("");
  for (let i = 0; i < m.getDay(); i++) cells += "<div></div>";
  for (let d = 1; d <= days; d++) {
    const iso = isoDate(new Date(m.getFullYear(), m.getMonth(), d)), has = isHoliday(iso) || eventsOn(iso, u).length;
    cells += `<div class="d ${iso === tIso ? "today" : ""} ${has ? "ev" : ""} ${iso === sel && iso !== tIso ? "sel" : ""}" data-act="cal-day" data-iso="${iso}"><span>${d}</span></div>`;
  }
  const cal = `<div class="tile cal"><div class="cal-head"><span>${t(MONTHS[m.getMonth()])} ${m.getFullYear()}</span><span class="cal-nav">${dashCal.off ? `<a data-act="cal-today">${t("Today")}</a>` : ""}<button data-act="cal-nav" data-d="-1" title="${t("Previous month")}">‹</button><button data-act="cal-nav" data-d="1" title="${t("Next month")}">›</button></span></div><div class="cal-grid">${cells}</div></div>`;
  const evTile = (e, withDate) => `<div class="tile ev-tile"><div><b>${esc(t(e.title))}</b><div class="ev-meta">${withDate ? `${fmtDate(e.date)} · ` : ""}${e.time ? `<span dir="ltr">${fmtTime(e.time)}${e.end ? ` - ${fmtTime(e.end)}` : ""}</span> · ` : ""}${esc(branchLabel(e.branch))}</div></div>${isHR() ? `<button class="x" data-act="ev-del" data-ev="${e.id}" title="${t("Delete")}">×</button>` : ""}</div>`;
  const holTile = (h, withDate) => `<div class="tile ev-tile"><div><b>${esc(t(h.name))}</b><div class="ev-meta">${withDate ? `${fmtDate(h.date)} · ` : ""}${t("Public holiday")}</div></div></div>`;
  const dayItems = [...HOLIDAYS().filter((h) => h.date === sel).map((h) => holTile(h, false)), ...eventsOn(sel, u).map((e) => evTile(e, false))];
  const from = dashCal.off > 0 ? isoDate(m) : tIso;
  const upcoming = [...HOLIDAYS().filter((h) => h.date >= from && h.date !== sel).map((h) => ({ date: h.date, time: "", html: holTile(h, true) })),
    ...(S.events || []).filter((e) => e.date >= from && e.date !== sel && forBranch(e, u)).map((e) => ({ date: e.date, time: e.time || "", html: evTile(e, true) }))]
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 4);
  return `<section class="glass"><div class="panel-head"><h3>${t("Events")}</h3>${isHR() ? `<button class="round add-ev" data-act="ev-new" title="${t("Add event")}">${ic("plus", 16)}</button>` : ""}</div>${cal}
    <div style="padding:6px 4px"><b style="font-size:14px">${sel === tIso ? t("Today") : fmtDate(sel)}</b>
      ${dayItems.length ? dayItems.join("") : `<div style="font-size:13px;margin:4px 0 12px">${t("No events on this day")}</div>`}
      <b style="font-size:14px;display:block;margin-top:12px">${t("Upcoming")}</b>
      ${upcoming.length ? upcoming.map((x) => x.html).join("") : `<div style="font-size:13px;margin:4px 0">${t("No upcoming events")}</div>`}</div></section>`;
}
function eventModal(date) {
  if (!isHR()) return;
  confirmModal({
    title: t("Add event"), okLabel: t("Add"),
    body: `<div class="form">${field("Title", `<input id="evTitle" maxlength="100">`, true)}
      <div class="row2">${field("Date", `<input type="date" id="evDate" value="${esc(date || dashCal.sel || todayIso())}">`, true)}${field("Time", `<input type="time" id="evTime" value="10:00">`)}${field("End", `<input type="time" id="evEnd" value="11:00">`)}</div>
      ${field("Branch", `<select id="evBranch">${opts([["ALL", "All branches"], ...Object.values(BRANCHES).map((b) => [b.code, b.name])], "ALL", false)}</select>`)}</div>`,
    onOk: (el) => {
      const title = $("#evTitle", el).value.trim(), date = $("#evDate", el).value, time = $("#evTime", el).value, end = $("#evEnd", el).value;
      if (!title || !date) { toast(t("Title and date are required"), true); return false; }
      if (time && end && end < time) { toast(t("The end time must be after the start time"), true); return false; }
      S.events.push({ id: uid("ev"), title, date, time, end, branch: $("#evBranch", el).value || "ALL", by: me() });
      // Jump the calendar to the event's month and day.
      const d = parseDate(date), t0 = today();
      dashCal.off = (d.getFullYear() - t0.getFullYear()) * 12 + d.getMonth() - t0.getMonth(); dashCal.sel = date;
      save(); render(); toast(t("Event added"));
    },
  });
}
registerActions({
  "ann-new": () => annModal(),
  "ann-read": (el) => { const a = S.announcements.find((x) => x.id === el.dataset.ann); if (a && !a.readBy.includes(me())) a.readBy.push(me()); save(); render(); },
  "ann-read-all": () => { annVisible(me()).forEach((a) => { if (!a.readBy.includes(me())) a.readBy.push(me()); }); save(); render(); },
  "ann-del": (el) => confirmModal({ title: t("Delete announcement?"), text: t("It disappears from everyone's dashboard."), okLabel: t("Delete"), okClass: "danger",
    onOk: () => { S.announcements = S.announcements.filter((x) => x.id !== el.dataset.ann); save(); render(); toast(t("Announcement deleted")); } }),
  "ev-new": () => eventModal(),
  "ev-del": (el) => confirmModal({ title: t("Delete event?"), okLabel: t("Delete"), okClass: "danger",
    onOk: () => { S.events = S.events.filter((x) => x.id !== el.dataset.ev); save(); render(); toast(t("Event deleted")); } }),
  "cal-nav": (el) => { dashCal.off += +el.dataset.d; dashCal.sel = null; render(); },
  "cal-today": () => { dashCal.off = 0; dashCal.sel = null; render(); },
  "cal-day": (el) => { dashCal.sel = el.dataset.iso; render(); },
});

/* Arabic for strings added to core.js, approvals.js and dashboard.js (delegation, search, apps, announcements, events).
   Only fills keys that i18n.js doesn't already translate, so existing wording is kept. */
Object.entries({
  // Delegation
  "Delegated": "مفوَّض", "Delegate": "تفويض", "Delegate approval": "تفويض الموافقة", "Delegate to": "التفويض إلى", "Delegated to": "تم التفويض إلى", "delegated to": "فُوِّض إلى",
  "Delegated by": "مفوَّض من", "delegated": "فوّض", "of": "من", "to you for approval.": "إليك للموافقة.", "Pass this approval to someone else": "تحويل هذه الموافقة إلى شخص آخر",
  "The request moves to the person you choose. Your step is kept as “Delegated” in the approval cycle, and you no longer see it as pending.": "ينتقل الطلب إلى الشخص الذي تختاره. تبقى خطوتك بحالة «مفوَّض» في دورة الموافقة، ولن يظهر لك كطلب معلق.",
  "Choose a person to delegate to": "اختر شخصاً للتفويض إليه", "This request can't be delegated": "لا يمكن تفويض هذا الطلب",
  "Out of office delegation": "التفويض أثناء الغياب", "Out-of-office delegation from": "تفويض غياب من", "Delegate all my approvals while I'm away": "تفويض كل موافقاتي أثناء غيابي",
  "Delegate my approvals to": "تفويض موافقاتي إلى", "Also move approvals already waiting for me": "نقل الموافقات المعلقة لدي حالياً أيضاً",
  "While it is active, every approval that reaches you goes to the person you choose instead, with a note on the request.": "أثناء سريانه، تذهب كل موافقة تصلك إلى الشخص الذي تختاره بدلاً منك، مع ملاحظة على الطلب.",
  "Choose a person and both dates": "اختر شخصاً والتاريخين", "The end date must be on or after the start date": "يجب أن يكون تاريخ الانتهاء في تاريخ البداية أو بعده",
  "Out of office delegation saved": "تم حفظ التفويض أثناء الغياب", "requests moved": "طلبات نُقلت", "Out of office delegation turned off": "تم إيقاف التفويض أثناء الغياب",
  "delegated their approvals to you from": "فوّض موافقاته إليك من", "Turn off": "إيقاف", "On": "مفعّل", "Scheduled": "مجدول", "to": "إلى", "From": "من", "To": "إلى",
  "You are approving on behalf of": "أنت توافق نيابةً عن", "Change": "تغيير", "Note": "ملاحظة", "Save": "حفظ",
  // Reactions & paging
  "You don't have access to this request": "ليس لديك صلاحية للوصول إلى هذا الطلب", "React": "تفاعل", "Previous": "السابق", "Next": "التالي",
  // Apps
  "Apps": "التطبيقات", "Mobile app": "تطبيق الجوال", "HR, payroll, time & approvals": "الموارد البشرية والرواتب والدوام والموافقات", "Recruitment & applicant tracking": "التوظيف وتتبع المتقدمين",
  "Help center & training": "مركز المساعدة والتدريب", "ZenHR for iOS and Android": "ZenHR لأجهزة iOS وAndroid", "ZenHR mobile app": "تطبيق ZenHR للجوال",
  "Test the mobile app live with ZenHR — see scene M in the walkthrough script.": "جرّب تطبيق الجوال مباشرة مع ZenHR — راجع المشهد M في نص العرض.",
  "App Store": "App Store", "Google Play": "Google Play", "Offline placeholder — no link": "عنصر نائب بدون اتصال — لا يوجد رابط",
  "This offline demo has no mobile app. Employees use the real ZenHR app for leave requests, clocking with geolocation, payslips and approvals.": "لا يتضمن هذا العرض دون اتصال تطبيقاً للجوال. يستخدم الموظفون تطبيق ZenHR الحقيقي لطلبات الإجازة وتسجيل الحضور بالموقع وقسائم الرواتب والموافقات.",
  // Search
  "Search": "بحث", "Search people, requests, pages and actions…": "ابحث عن الأشخاص والطلبات والصفحات والإجراءات…", "People": "الأشخاص", "Requests": "الطلبات", "Pages": "الصفحات", "Actions": "الإجراءات",
  "to move": "للتنقل", "to open": "للفتح", "to close": "للإغلاق", "No results for": "لا توجد نتائج لـ", "Request a leave": "طلب إجازة", "Add new employee": "إضافة موظف جديد",
  "Post an announcement": "نشر إعلان", "Add a calendar event": "إضافة حدث إلى التقويم", "Open the demo guide": "فتح دليل العرض",
  // Announcements
  "Announcements": "الإعلانات", "New": "جديد", "Mark as read": "تعليم كمقروء", "Mark all as read": "تعليم الكل كمقروء", "Read": "مقروء", "Pinned": "مثبّت", "Delete": "حذف",
  "No announcements right now.": "لا توجد إعلانات حالياً.", "New announcement": "إعلان جديد", "Post": "نشر", "Title": "العنوان", "Message": "الرسالة", "Branch": "الفرع", "Expiry date": "تاريخ الانتهاء",
  "All branches": "كل الفروع", "Pin to the top": "تثبيت في الأعلى", "Leave empty to keep it until you delete it.": "اتركه فارغاً لإبقائه حتى تحذفه.",
  "Employees in the selected branch see it on their dashboard until it expires.": "يراه موظفو الفرع المحدد في لوحتهم حتى ينتهي.",
  "Title and message are required": "العنوان والرسالة مطلوبان", "The expiry date can't be in the past": "لا يمكن أن يكون تاريخ الانتهاء في الماضي",
  "Announcement posted": "تم نشر الإعلان", "Delete announcement?": "حذف الإعلان؟", "It disappears from everyone's dashboard.": "سيختفي من لوحة الجميع.", "Announcement deleted": "تم حذف الإعلان",
  "Open enrolment for the 2027 medical insurance plan": "التسجيل مفتوح في خطة التأمين الطبي لعام 2027",
  "Add or update your dependants before the end of the month. Changes take effect on 1 January. Contact HR if you need help.": "أضف أو حدّث بيانات المعالين قبل نهاية الشهر. تسري التغييرات اعتباراً من 1 يناير. تواصل مع الموارد البشرية إذا احتجت مساعدة.",
  // Events
  "Add event": "إضافة حدث", "Add": "إضافة", "Date": "التاريخ", "Time": "الوقت", "End": "النهاية", "Title and date are required": "العنوان والتاريخ مطلوبان",
  "The end time must be after the start time": "يجب أن يكون وقت النهاية بعد وقت البداية", "Event added": "تمت إضافة الحدث", "Delete event?": "حذف الحدث؟", "Event deleted": "تم حذف الحدث",
  "Previous month": "الشهر السابق", "Next month": "الشهر التالي", "No events on this day": "لا توجد أحداث في هذا اليوم", "Upcoming": "القادم", "No upcoming events": "لا توجد أحداث قادمة",
  "Company Outing": "رحلة الشركة", "Infection-control training": "تدريب مكافحة العدوى", "Quarterly town hall": "الاجتماع الفصلي العام", "Public holiday": "عطلة رسمية", "Today": "اليوم",
}).forEach(([k, v]) => { if (!(k in AR)) AR[k] = v; });
