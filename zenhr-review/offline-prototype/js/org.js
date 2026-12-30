/* Organisation module: Org Chart & Directory, Mass Actions, Pending Employees, Tasks, Command Centers.
   ZenHR screens for these were not captured in the demo; layouts follow ZenHR's newer (glass) and older (classic)
   styles. Behaviour that we invented is labelled "simulated" on screen.
   State: S.tasks, S.massActions, S.dashboards, S.orgOverrides (manager / department changes of sample people). */
"use strict";

/* ===================================================================== */
/* Arabic                                                                 */
/* ===================================================================== */
Object.assign(AR, {
  "Org Chart": "الهيكل التنظيمي", "Directory": "دليل الموظفين", "Org Chart & Directory": "الهيكل التنظيمي ودليل الموظفين",
  "Mass Actions": "الإجراءات الجماعية", "Pending Employees": "الموظفون قيد الانضمام", "Command Centers": "مراكز القيادة", "Tasks": "المهام",
  "Search by name, job, department or email": "ابحث بالاسم أو الوظيفة أو القسم أو البريد", "All branches": "كل الفروع", "All departments": "كل الأقسام",
  "Department": "القسم", "Branch": "الفرع", "Expand all": "توسيع الكل", "Collapse all": "طي الكل", "Reset": "إعادة ضبط", "people": "موظف",
  "Reports to": "المدير المباشر", "Email": "البريد الإلكتروني", "Export": "تصدير", "No people match your filters": "لا يوجد موظفون مطابقون",
  "Show team": "عرض الفريق", "Hide team": "إخفاء الفريق", "Pending": "قيد الانضمام", "starts": "يبدأ",
  "Built from each employee's direct manager. Terminated employees are not shown; salaries and personal details never appear here.": "مبني من المدير المباشر لكل موظف. لا يظهر الموظفون المنتهية خدمتهم، ولا تظهر الرواتب أو البيانات الشخصية هنا.",
  "HR tools": "أدوات الموارد البشرية",
  "This page is for HR": "هذه الصفحة مخصصة للموارد البشرية", "Ask your HR team if you need a change here. You can still use the Org Chart, the Directory and your Tasks.": "تواصل مع فريق الموارد البشرية إذا احتجت إلى تغيير هنا. يمكنك استخدام الهيكل التنظيمي ودليل الموظفين ومهامك.",
  "Back to Dashboard": "العودة إلى لوحة التحكم", "Open Tasks": "فتح المهام",
  // Mass actions
  "New mass action": "إجراء جماعي جديد", "History": "السجل", "Select employees": "اختيار الموظفين", "Choose action": "اختيار الإجراء", "Preview": "معاينة", "Result": "النتيجة",
  "selected": "محدد", "Next": "التالي", "Back": "رجوع", "Select at least one employee": "اختر موظفاً واحداً على الأقل", "Select all shown": "تحديد كل المعروضين",
  "Employee": "الموظف", "Job Role": "المسمى الوظيفي", "Section": "الوحدة", "Status": "الحالة", "Manager": "المدير",
  "Change manager": "تغيير المدير", "Change department / section": "تغيير القسم / الوحدة", "Salary change": "تعديل الراتب",
  "Move the selected people under a new direct manager. Applies at once.": "نقل الموظفين المحددين تحت مدير مباشر جديد. يطبق فوراً.",
  "Move the selected people to another department or section. Applies at once.": "نقل الموظفين المحددين إلى قسم أو وحدة أخرى. يطبق فوراً.",
  "Raise or lower one salary component. Creates one Salary Adjustment request per employee that goes through approvals.": "زيادة أو تخفيض أحد مكونات الراتب. ينشئ طلب تعديل راتب لكل موظف يمر بمسار الموافقات.",
  "New direct manager": "المدير المباشر الجديد", "New department": "القسم الجديد", "New section": "الوحدة الجديدة", "Leave empty to keep each employee's current section.": "اتركه فارغاً للإبقاء على الوحدة الحالية لكل موظف.",
  "Component": "المكوّن", "Change by": "طريقة التغيير", "Percentage (%)": "نسبة مئوية (%)", "Fixed amount (branch currency)": "مبلغ ثابت (بعملة الفرع)", "Value": "القيمة",
  "Effective date": "تاريخ السريان", "Notes": "ملاحظات", "Basic salary": "الراتب الأساسي", "Housing allowance": "بدل السكن", "Transportation allowance": "بدل المواصلات",
  "Use a negative value to lower the amount.": "استخدم قيمة سالبة للتخفيض.",
  "Each employee gets a separate Salary Adjustment request. It follows the approval chain set in System Preferences (by default Direct Manager → Financial Officer → Mohammad Magdy). Salaries change only when each request is approved.": "يحصل كل موظف على طلب تعديل راتب مستقل يتبع مسار الموافقات المحدد في إعدادات النظام (افتراضياً: المدير المباشر ← المسؤول المالي ← محمد مجدي). لا يتغير الراتب إلا بعد اعتماد كل طلب.",
  "Fixed amounts need employees paid in one currency. Filter by branch, or use a percentage.": "المبلغ الثابت يتطلب موظفين بعملة واحدة. صفِّ حسب الفرع أو استخدم نسبة مئوية.",
  "Enter a value other than 0": "أدخل قيمة غير الصفر", "Choose an action": "اختر إجراءً", "Current": "الحالي", "New": "الجديد", "Outcome": "النتيجة",
  "Will change": "سيتغير", "Skipped": "تم التخطي", "will change": "سيتغير", "skipped": "تم تخطيهم", "Apply": "تطبيق", "Apply to": "تطبيق على", "employees": "موظفين",
  "No change": "لا يوجد تغيير", "Can't be their own manager": "لا يمكن أن يكون مدير نفسه", "The new manager reports to this employee": "المدير الجديد يتبع لهذا الموظف",
  "New amount must be more than 0": "يجب أن يكون المبلغ الجديد أكبر من 0", "Already has an open salary adjustment for this component": "لديه طلب تعديل راتب مفتوح لهذا المكون",
  "Apply this mass action?": "تطبيق هذا الإجراء الجماعي؟", "Manager and department changes apply at once. Salary changes are sent for approval.": "تغيير المدير والقسم يطبق فوراً. تعديلات الرواتب ترسل للموافقة.",
  "Applied": "تم التطبيق", "Requests created": "الطلبات المنشأة", "Open Approvals": "فتح الموافقات", "Start another mass action": "بدء إجراء جماعي آخر",
  "Request": "الطلب", "Mass action applied": "تم تطبيق الإجراء الجماعي", "Date": "التاريخ", "Done by": "بواسطة", "Action": "الإجراء", "Details": "التفاصيل", "View": "عرض",
  "No mass actions yet": "لا توجد إجراءات جماعية بعد", "Mass action details": "تفاصيل الإجراء الجماعي",
  "Your direct manager is now": "مديرك المباشر الآن", "now reports to you.": "يتبع لك الآن.", "Your department is now": "قسمك الآن",
  "ZenHR's bulk operations: choose people, choose what to change, check the preview, apply. Every run is kept in the history below.": "العمليات الجماعية في ZenHR: اختر الموظفين، ثم ما تريد تغييره، راجع المعاينة ثم طبّق. يحفظ كل تنفيذ في السجل.",
  "Onboarding and offboarding templates are assigned from Employees → Onboarding & Offboarding (not part of mass actions here).": "قوالب التعيين وإنهاء الخدمة تُسند من الموظفين ← التعيين وإنهاء الخدمة (ليست ضمن الإجراءات الجماعية هنا).",
  // Pending employees
  "New hires who haven't reached their first working day. They become Active automatically on that day.": "موظفون جدد لم يبدأوا بعد. يصبحون نشطين تلقائياً في أول يوم عمل.",
  "Pending new hires": "موظفون جدد قيد الانضمام", "Starting within 7 days": "يبدأون خلال 7 أيام", "Average onboarding progress": "متوسط تقدم التعيين",
  "First day": "أول يوم", "Days to go": "الأيام المتبقية", "Onboarding": "التعيين", "Starts today": "يبدأ اليوم", "days": "أيام", "No onboarding sent": "لم يرسل تعيين",
  "Activate now": "تفعيل الآن", "Cancel hire": "إلغاء التعيين", "Add New Employee": "إضافة موظف جديد", "No pending employees": "لا يوجد موظفون قيد الانضمام",
  "Activate this employee now?": "تفعيل هذا الموظف الآن؟", "Their status becomes Active and their first day changes to today.": "تصبح حالته نشطاً ويصبح أول يوم عمل له اليوم.",
  "Cancel this hire?": "إلغاء هذا التعيين؟", "The employee is marked Terminated with the reason \"Cancelled before joining\". This can't be undone here.": "سيصبح الموظف منتهي الخدمة بسبب \"ألغي قبل الانضمام\". لا يمكن التراجع عن ذلك هنا.",
  "Cancelled before joining": "ألغي قبل الانضمام", "Employee activated": "تم تفعيل الموظف", "Hire cancelled": "تم إلغاء التعيين", "Reason (optional)": "السبب (اختياري)",
  "Your employment is now Active. Welcome!": "أصبحت حالة توظيفك نشطة. أهلاً بك!", "is now Active (activated early by HR).": "أصبح نشطاً (فعّلته الموارد البشرية مبكراً).",
  "hire was cancelled before joining.": "تم إلغاء تعيينه قبل الانضمام.", "View onboarding": "عرض التعيين",
  // Tasks
  "My Tasks": "مهامي", "Assigned by me": "مهام أسندتها", "Create task": "إنشاء مهمة", "Assigned to me": "مسندة إليّ", "From": "من", "Due": "الاستحقاق",
  "Mark as done": "تحديد كمنجزة", "Reopen": "إعادة فتح", "Completed": "مكتملة", "Overdue": "متأخرة", "Priority": "الأولوية", "High": "عالية", "Medium": "متوسطة", "Low": "منخفضة",
  "Title": "العنوان", "Assignee": "المكلف", "Due date": "تاريخ الاستحقاق", "Description": "الوصف", "Create": "إنشاء", "Task created": "تم إنشاء المهمة",
  "Due date can't be in the past": "لا يمكن أن يكون تاريخ الاستحقاق في الماضي", "Task completed": "تم إنجاز المهمة", "Task reopened": "أعيد فتح المهمة",
  "Remind": "تذكير", "Delete": "حذف", "Delete this task?": "حذف هذه المهمة؟", "Task deleted": "تم حذف المهمة",
  "Reminder sent (simulated: in-app notification only)": "تم إرسال التذكير (محاكاة: إشعار داخل النظام فقط)",
  "assigned you a task:": "أسند إليك مهمة:", "completed your task:": "أنجز مهمتك:", "Reminder:": "تذكير:", "is due today": "تستحق اليوم", "due": "يستحق",
  "No tasks assigned to you": "لا توجد مهام مسندة إليك", "You haven't assigned any tasks yet": "لم تسند أي مهام بعد", "Recently completed": "أنجزت مؤخراً",
  "Approvals waiting for you": "موافقات بانتظارك", "requests are waiting for your approval": "طلبات بانتظار موافقتك", "Other": "أخرى",
  "Onboarding & Offboarding": "التعيين وإنهاء الخدمة", "Payroll": "الرواتب", "Time Management": "إدارة الوقت", "Documents": "المستندات", "Performance": "الأداء", "Approvals": "الموافقات", "Recruitment": "التوظيف",
  "Tasks from every module (onboarding, payroll, documents, attendance, performance) plus tasks people assign to each other.": "المهام من كل الوحدات (التعيين، الرواتب، المستندات، الحضور، الأداء) بالإضافة إلى المهام التي يسندها الموظفون لبعضهم.",
  "HR can assign tasks to anyone; managers to the people in their team; everyone to themselves.": "يمكن للموارد البشرية إسناد المهام لأي شخص، وللمديرين لأعضاء فرقهم، وللجميع لأنفسهم.",
  "Created by": "أنشأها", "Open": "مفتوحة",
  // Command centers
  "Add new dashboard": "إضافة لوحة جديدة", "Manage": "إدارة", "Edit": "تعديل", "Save": "حفظ", "Cancel": "إلغاء", "Dashboard name": "اسم اللوحة", "Columns": "الأعمدة",
  "Widgets on this dashboard": "عناصر هذه اللوحة", "Add widgets": "إضافة عناصر", "Add": "إضافة", "Added": "مضاف", "Wide": "عريض", "Move up": "تحريك لأعلى", "Move down": "تحريك لأسفل", "Remove": "إزالة",
  "Add at least one widget": "أضف عنصراً واحداً على الأقل", "Dashboard saved": "تم حفظ اللوحة", "Delete this dashboard?": "حذف هذه اللوحة؟", "Dashboard deleted": "تم حذف اللوحة",
  "Name": "الاسم", "Widgets": "العناصر", "Updated": "آخر تحديث", "No dashboards yet": "لا توجد لوحات بعد", "Group overview": "نظرة عامة على المجموعة", "New dashboard": "لوحة جديدة",
  "Live numbers from the demo data. Custom dashboards exist in ZenHR; these widgets are simulated.": "أرقام حية من بيانات العرض. اللوحات المخصصة موجودة في ZenHR؛ هذه العناصر محاكاة.",
  "Headcount by branch": "عدد الموظفين حسب الفرع", "Open approvals by type": "الموافقات المفتوحة حسب النوع", "Leave today": "الإجازات اليوم", "Payroll cost by branch": "تكلفة الرواتب حسب الفرع",
  "Attendance today": "الحضور اليوم", "Open recruitment": "التوظيف المفتوح", "Expiring documents": "المستندات قاربت على الانتهاء",
  "Active employees per branch": "الموظفون النشطون في كل فرع", "Requests still waiting for someone": "طلبات ما زالت بانتظار أحد", "Who is on approved leave today": "من في إجازة معتمدة اليوم",
  "Monthly gross salaries in each branch's own currency": "إجمالي الرواتب الشهرية بعملة كل فرع", "Today's clocking status": "حالة البصمة اليوم", "Open vacancies": "الوظائف الشاغرة",
  "Expired or expiring within 30 days": "منتهية أو تنتهي خلال 30 يوماً", "Total": "الإجمالي", "pending new hires": "موظفون جدد قيد الانضمام", "No open approvals": "لا توجد موافقات مفتوحة",
  "No one is on leave today": "لا أحد في إجازة اليوم", "Amounts are not converted between currencies.": "المبالغ غير محوّلة بين العملات.", "No open vacancies": "لا توجد وظائف شاغرة",
  "Expired": "منتهية", "Within 30 days": "خلال 30 يوماً", "No documents expiring soon": "لا توجد مستندات قاربت على الانتهاء", "open": "مفتوحة",
  "Present": "حاضر", "Late": "متأخر", "Not Started": "لم يبدأ", "On Leave": "في إجازة", "Absent": "غائب", "Day Off": "يوم عطلة", "Missing Punch": "بصمة ناقصة", "Holiday": "عطلة رسمية", "Business Trip": "رحلة عمل", "Clocked in": "سجل الحضور",
  "Pick widgets, arrange them, save. Live preview below.": "اختر العناصر ورتبها ثم احفظ. المعاينة الحية بالأسفل.", "Dashboard name is required": "اسم اللوحة مطلوب",
  "Headcount": "عدد الموظفين", "Open approvals": "الموافقات المفتوحة", "Payroll cost": "تكلفة الرواتب", "Attendance": "الحضور", "Expiring docs": "مستندات تنتهي",
  "Simulated": "محاكاة", "employees in this dashboard's branch scope": "موظفين",
});

/* ===================================================================== */
/* Helpers                                                                */
/* ===================================================================== */
const orgStatus = (u) => S.employment?.[u]?.status || "Active";
// Everyone except terminated people (Pending and Suspended included).
const orgLive = () => Object.keys(USERS).filter((u) => orgStatus(u) !== "Terminated").sort((a, b) => (+USERS[a].no || 0) - (+USERS[b].no || 0));
const orgBr = (u) => (typeof branchOf === "function" ? branchOf(u) : { code: "EG", name: "Egypt Branch", ar: "فرع مصر", currency: "EGP", flag: "#ccc" });
const orgBrName = (b) => (S.lang === "ar" && b.ar ? b.ar : t(b.name));
const orgBranches = () => (typeof BRANCHES !== "undefined" ? Object.values(BRANCHES) : [orgBr(null)]);
const orgFlag = (b) => `<span class="org-flag" style="background:${b.flag}" title="${esc(orgBrName(b))}"></span>`;
const orgDepts = () => [...new Set(orgLive().map((u) => USERS[u].dept).filter(Boolean))].sort();
const orgSections = () => [...new Set(orgLive().map((u) => USERS[u].section).filter(Boolean))].sort();
const orgCanView = (u) => (typeof pplCanView === "function" ? pplCanView(u) : isHR() || u === me());
const orgLink = (u) => (orgCanView(u) ? `<a href="#/employees?id=${encodeURIComponent(u)}">${esc(userName(u))}</a>` : `<b>${esc(userName(u))}</b>`);
// Is `v` above `u` in the reporting line (direct or indirect manager)?
function orgIsAbove(v, u) { let x = USERS[u]?.dm, g = 0; while (x && g++ < 20) { if (x === v) return true; x = USERS[x]?.dm; } return false; }
const orgHay = (u) => { const U = USERS[u]; return `${U.name} ${U.ar} ${U.no} ${U.title} ${t(U.title)} ${U.dept} ${t(U.dept)} ${U.section} ${U.email}`.toLowerCase(); };
const COMP_KEY = { "Basic salary": "basic", "Housing allowance": "housing", "Transportation allowance": "transport" };
const orgR2 = (n) => Math.round((+n || 0) * 100) / 100;
const orgNoAccess = () => `<section class="classic org-access">${ic("lock", 34)}<h2>${t("This page is for HR")}</h2>
  <p>${t("Ask your HR team if you need a change here. You can still use the Org Chart, the Directory and your Tasks.")}</p>
  <div class="org-row-btns"><button class="btn primary" data-act="goto" data-page="orgchart">${t("Org Chart")}</button><button class="btn" data-act="goto" data-page="tasks">${t("Open Tasks")}</button><button class="btn" data-act="goto" data-page="dashboard">${t("Back to Dashboard")}</button></div></section>`;
// Shortcuts between this module's pages (HR sees all of them).
function orgNav(on) {
  const items = [["orgchart", "Org Chart"], ["tasks", "Tasks"]];
  if (isHR()) items.push(["pending", "Pending Employees"], ["massactions", "Mass Actions"], ["commandcenters", "Command Centers"]);
  return `<div class="pills org-nav">${items.map(([k, l]) => `<button class="pill ${on === k ? "on" : ""}" data-act="goto" data-page="${k}">${t(l)}</button>`).join("")}</div>`;
}
// Searching re-renders the page; keep the cursor in the box.
function orgRefocus(act, pos) { const s = $(`[data-act="${act}"]`); if (s) { s.focus(); try { s.setSelectionRange(pos, pos); } catch (e) { /* not a text box */ } } }

/* ===================================================================== */
/* State, seed, persistence of manager / department changes               */
/* ===================================================================== */
// Base reporting lines, so Reset can undo mass-action changes to the sample people.
const ORG_BASE = Object.fromEntries(Object.entries(USERS).map(([k, u]) => [k, { dm: u.dm, dept: u.dept, section: u.section, joined: u.joined }]));
function orgSeedTasks() {
  const T = (id, title, assignee, by, dueIn, priority, desc, done = false) => ({ id, title, assignee, by, due: relIso(dueIn), priority, desc, status: done ? "Completed" : "Pending", createdAt: now() - 4 * DAY, doneAt: done ? now() - 2 * DAY : null });
  return [
    T("tk1", "Prepare the 2027 headcount plan for Baghdad Hospital", "haider", "magdy", 10, "High", "Nurses and pharmacists needed per ward, with expected start dates."),
    T("tk2", "Review nurse licence renewals for Riyadh Clinic", "faisal", "salim", -2, "Medium", "Check which Saudi Commission for Health Specialties licences expire in the next 90 days."),
    T("tk3", "Collect signed contracts from the new Sales hires", "ruba", "salim", 5, "Medium", ""),
    T("tk4", "Send the Q4 customer visit plan", "feryal", "ruba", 3, "Low", ""),
    T("tk5", "Prepare the ZenHR go-live checklist for the Iraq branch", "salim", "magdy", 7, "High", "Payroll parallel run, leave balances import, approval chains per hospital."),
    T("tk6", "Update the emergency contacts list", "abdel", "salim", -6, "Low", "", true),
  ];
}
const orgDefaultDash = () => ({ id: "dash-group", name: "Group overview", cols: 3, by: "salim", createdAt: now() - 10 * DAY, updatedAt: now() - 10 * DAY,
  widgets: ["headcount", "payroll", "approvals", "attendance", "leave", "documents", "recruitment"].map((w) => ({ w, wide: false })) });
// Seeds run on first load and Reset only, so also create missing keys lazily (saved data from before this module).
function orgEnsure() {
  if (!S.tasks) S.tasks = orgSeedTasks();
  S.massActions ||= [];
  if (!S.dashboards) S.dashboards = [orgDefaultDash()];
  S.orgOverrides ||= {};
}
registerSeed(() => {
  for (const [k, base] of Object.entries(ORG_BASE)) if (USERS[k]) Object.assign(USERS[k], base);
  S.tasks = orgSeedTasks(); S.massActions = []; S.dashboards = [orgDefaultDash()]; S.orgOverrides = {};
});
// Change a person's job data and keep it after reload (people added in the demo live in S.extraUsers).
function orgSetUser(u, patch) {
  Object.assign(USERS[u], patch);
  if (S.extraUsers?.[u]) Object.assign(S.extraUsers[u], patch);
  else S.orgOverrides[u] = { ...(S.orgOverrides[u] || {}), ...patch };
}
// Core loads the saved state on DOMContentLoaded (its listener runs before this one); re-apply our changes.
window.addEventListener("DOMContentLoaded", () => {
  const o = S?.orgOverrides || {};
  if (!Object.keys(o).length) return;
  for (const [u, p] of Object.entries(o)) if (USERS[u]) Object.assign(USERS[u], p);
  render();
});

/* ===================================================================== */
/* 1. Org Chart & Directory                                               */
/* ===================================================================== */
const orgUi = { search: "", branch: "", dept: "", collapsed: new Set() };
registerPage("orgchart", {
  label: "Org Chart", nav: false, title: (q) => t(q.view === "dir" ? "Directory" : "Org Chart"),
  render: (q) => { orgEnsure(); return orgChartPage(q); },
});
function orgFiltered() {
  const s = orgUi.search.trim().toLowerCase();
  return orgLive().filter((u) => (!orgUi.branch || orgBr(u).code === orgUi.branch) && (!orgUi.dept || USERS[u].dept === orgUi.dept) && (!s || orgHay(u).includes(s)));
}
function orgChartPage(q) {
  const view = q.view === "dir" ? "dir" : "tree", list = orgFiltered(), filtering = !!(orgUi.search.trim() || orgUi.branch || orgUi.dept);
  const toolbar = `<div class="toolbar org-toolbar"><span class="searchwrap">${ICON.search}<input type="search" data-act="org-search" placeholder="${t("Search by name, job, department or email")}" value="${esc(orgUi.search)}"></span>
    <span class="fchip">${t("Branch")}: <select data-act="org-branch">${opts([["", "All branches"], ...orgBranches().map((b) => [b.code, b.name])], orgUi.branch, false)}</select></span>
    <span class="fchip">${t("Department")}: <select data-act="org-dept">${opts([["", "All departments"], ...orgDepts()], orgUi.dept, false)}</select></span>
    ${filtering ? `<a data-act="org-filter-reset">${t("Reset")}</a>` : ""}<span class="grow"></span><span class="muted org-count">${list.length} ${t("people")}</span>
    ${view === "tree" ? `<button class="btn text" data-act="org-expand">${t("Expand all")}</button><button class="btn text" data-act="org-collapse">${t("Collapse all")}</button>`
      : `<button class="btn text" data-act="org-dir-export">${t("Export")} ${ic("export")}</button>`}</div>`;
  const tabs = `<div class="pills"><button class="pill ${view === "tree" ? "on" : ""}" data-act="goto" data-page="orgchart">${t("Org Chart")}</button><button class="pill ${view === "dir" ? "on" : ""}" data-act="goto" data-page="orgchart" data-q="view=dir">${t("Directory")}</button></div>`;
  return `${orgNav("orgchart")}<section class="glass">${tabs}<p class="muted org-intro">${t("Built from each employee's direct manager. Terminated employees are not shown; salaries and personal details never appear here.")}</p>${toolbar}
    ${view === "tree" ? orgTree(list, filtering) : orgDirectory(list)}</section>`;
}
function orgTree(matches, filtering) {
  const live = orgLive(), liveSet = new Set(live);
  const kidsOf = (u) => live.filter((k) => USERS[k].dm === u);
  // When filtering, keep matches plus their managers (shown faded) so the reporting line stays readable.
  const keep = new Set(matches);
  if (filtering) matches.forEach((u) => { let x = USERS[u].dm, g = 0; while (x && liveSet.has(x) && g++ < 20) { keep.add(x); x = USERS[x].dm; } });
  const countBelow = (u) => kidsOf(u).reduce((n, k) => n + 1 + countBelow(k), 0);
  const node = (u, depth = 0) => {
    if (!keep.has(u) || depth > 20) return "";
    const kids = kidsOf(u).filter((k) => keep.has(k)), closed = !filtering && orgUi.collapsed.has(u), U = USERS[u], b = orgBr(u);
    const dim = filtering && !matches.includes(u);
    return `<li><div class="org-node ${dim ? "org-dim" : ""}">${avatar(u)}<div class="org-who">${orgLink(u)}<small>${esc(t(U.title))}</small>
      <span class="org-meta">${orgFlag(b)}<span>${esc(b.code)}</span> · ${esc(t(U.dept))}</span>${orgStatus(u) === "Pending" ? `<span class="org-chipline">${chip("Pending")} <small class="muted">${t("starts")} ${fmtDate(U.joined)}</small></span>` : ""}</div>
      ${kids.length ? `<button class="org-tog" data-act="org-toggle" data-u="${esc(u)}" title="${t(closed ? "Show team" : "Hide team")}">${closed ? `+${countBelow(u)}` : "−"}</button>` : ""}</div>
      ${kids.length && !closed ? `<ul>${kids.map((k) => node(k, depth + 1)).join("")}</ul>` : ""}</li>`;
  };
  const roots = live.filter((u) => keep.has(u) && (!USERS[u].dm || !liveSet.has(USERS[u].dm)));
  if (!roots.length) return `<div class="tile empty-state">${ic("search", 30)}<b>${t("No people match your filters")}</b></div>`;
  return `<div class="org-tree-wrap"><div class="org-tree"><ul>${roots.map((r) => node(r)).join("")}</ul></div></div>`;
}
function orgDirectory(list) {
  if (!list.length) return `<div class="tile empty-state">${ic("search", 30)}<b>${t("No people match your filters")}</b></div>`;
  return `<div class="org-dir">${list.map((u) => { const U = USERS[u], b = orgBr(u);
    return `<div class="tile org-card">${avatar(u)}<div class="org-card-body">${orgLink(u)}${orgStatus(u) === "Pending" ? ` ${chip("Pending")}` : ""}
      <small class="org-title">${esc(t(U.title))}</small>
      <div class="org-line">${esc(t(U.dept))}${U.section ? ` · ${esc(t(U.section))}` : ""}</div>
      <div class="org-line">${orgFlag(b)} ${esc(orgBrName(b))}</div>
      <div class="org-line">${ic("send", 13)} <span dir="ltr">${esc(U.email || "—")}</span></div>
      ${U.dm && USERS[U.dm] ? `<div class="org-line muted">${t("Reports to")}: ${esc(userName(U.dm))}</div>` : ""}</div></div>`; }).join("")}</div>`;
}

/* ===================================================================== */
/* 2. Mass Actions (HR)                                                   */
/* ===================================================================== */
const ORG_MASS_ACTIONS = {
  manager: { label: "Change manager", note: "Move the selected people under a new direct manager. Applies at once." },
  dept: { label: "Change department / section", note: "Move the selected people to another department or section. Applies at once." },
  salary: { label: "Salary change", note: "Raise or lower one salary component. Creates one Salary Adjustment request per employee that goes through approvals." },
};
const orgNextMonth = () => { const d = today(); return isoDate(new Date(d.getFullYear(), d.getMonth() + 1, 1)); };
let orgMass = null;
const orgMassNew = () => ({ step: 1, branch: "", dept: "", search: "", sel: new Set(), action: "", p: { component: "Basic salary", mode: "pct", effective: orgNextMonth() }, rows: null, result: null });
registerPage("massactions", {
  label: "Mass Actions", nav: false,
  render: (q) => { orgEnsure(); if (!isHR()) return orgNoAccess(); orgMass ||= orgMassNew(); return orgMassPage(q); },
});
const orgMassCandidates = () => orgLive().filter((u) => {
  const s = orgMass.search.trim().toLowerCase();
  return (!orgMass.branch || orgBr(u).code === orgMass.branch) && (!orgMass.dept || USERS[u].dept === orgMass.dept) && (!s || orgHay(u).includes(s));
});
function orgMassPage(q) {
  const hist = q.tab === "history";
  const tabs = [{ label: "New mass action", href: "#/massactions", on: !hist }, { label: "History", href: "#/massactions?tab=history", on: hist, count: S.massActions.length }];
  const intro = `<p class="muted org-intro">${t("ZenHR's bulk operations: choose people, choose what to change, check the preview, apply. Every run is kept in the history below.")}</p>`;
  return `${orgNav("massactions")}${classicCard({ title: "Mass Actions", tabs, intro, body: hist ? orgMassHistory() : orgMassWizard() })}`;
}
function orgMassWizard() {
  const m = orgMass, labels = ["Select employees", "Choose action", "Preview", "Result"];
  const bar = `<div class="steps-bar">${labels.map((l, i) => `<div class="s ${i + 1 < m.step ? "done" : i + 1 === m.step ? "now" : ""}"><small>${i + 1}</small><b>${t(l)}</b></div>`).join("")}</div>`;
  return bar + [orgMassStep1, orgMassStep2, orgMassStep3, orgMassStep4][m.step - 1]();
}
function orgMassStep1() {
  const m = orgMass, list = orgMassCandidates(), allOn = list.length && list.every((u) => m.sel.has(u));
  const toolbar = `<div class="toolbar org-toolbar"><span class="searchwrap">${ICON.search}<input type="search" data-act="org-mass-search" placeholder="${t("Search...")}" value="${esc(m.search)}"></span>
    <span class="fchip">${t("Branch")}: <select data-act="org-mass-branch">${opts([["", "All branches"], ...orgBranches().map((b) => [b.code, b.name])], m.branch, false)}</select></span>
    <span class="fchip">${t("Department")}: <select data-act="org-mass-dept">${opts([["", "All departments"], ...orgDepts()], m.dept, false)}</select></span><span class="grow"></span>
    <b class="org-count">${m.sel.size} ${t("selected")}</b></div>`;
  const head = `<label class="org-check"><input type="checkbox" data-act="org-mass-all" ${allOn ? "checked" : ""} title="${t("Select all shown")}"></label>`;
  const rows = list.map((u) => [`<label class="org-check"><input type="checkbox" data-act="org-mass-pick" data-u="${esc(u)}" ${m.sel.has(u) ? "checked" : ""}></label>`,
    empCell(u), esc(t(USERS[u].title)), esc(t(USERS[u].dept)), esc(t(USERS[u].section || "—")), USERS[u].dm ? esc(userName(USERS[u].dm)) : "—", chip(orgStatus(u))]);
  const table = dataTable(["", "Employee", "Job Role", "Department", "Section", "Manager", "Status"], rows, "No people match your filters").replace("<th></th>", `<th>${head}</th>`);
  return `${toolbar}${table}<div class="org-foot"><span class="grow"></span><button class="btn primary" data-act="org-mass-next">${t("Next")}</button></div>`;
}
function orgMassStep2() {
  const m = orgMass, p = m.p, val = (k) => esc(p[k] ?? "");
  const cards = Object.entries(ORG_MASS_ACTIONS).map(([k, a]) => `<label class="org-acard ${m.action === k ? "on" : ""}"><input type="radio" name="action" value="${k}" ${m.action === k ? "checked" : ""}><b>${t(a.label)}</b><small>${t(a.note)}</small></label>`).join("");
  let fields = "";
  if (m.action === "manager") fields = field("New direct manager", `<select name="dm">${empOptions(activePeople(), p.dm)}</select>`, true);
  if (m.action === "dept") fields = `<div class="row2">${field("New department", `<input name="dept" list="orgDeptList" value="${val("dept")}">`, true)}${field("New section", `<input name="section" list="orgSecList" value="${val("section")}">`, false, t("Leave empty to keep each employee's current section."))}</div>
    <datalist id="orgDeptList">${orgDepts().map((d) => `<option value="${esc(d)}">`).join("")}</datalist><datalist id="orgSecList">${orgSections().map((d) => `<option value="${esc(d)}">`).join("")}</datalist>`;
  if (m.action === "salary") fields = `<div class="banner info">${ic("info")} ${t("Each employee gets a separate Salary Adjustment request. It follows the approval chain set in System Preferences (by default Direct Manager → Financial Officer → Mohammad Magdy). Salaries change only when each request is approved.")}</div>
    <div class="row2">${field("Component", `<select name="component">${opts(Object.keys(COMP_KEY), p.component, false)}</select>`, true)}${field("Change by", `<select name="mode">${opts([["pct", "Percentage (%)"], ["fixed", "Fixed amount (branch currency)"]], p.mode, false)}</select>`, true)}</div>
    <div class="row2">${field("Value", `<input type="number" name="value" step="0.01" value="${val("value")}">`, true, t("Use a negative value to lower the amount."))}${field("Effective date", `<input type="date" name="effective" value="${val("effective")}">`, true)}</div>
    ${field("Notes", `<textarea name="notes">${val("notes")}</textarea>`, true)}`;
  return `<p class="muted">${m.sel.size} ${t("employees")} ${t("selected")}. ${t("Onboarding and offboarding templates are assigned from Employees → Onboarding & Offboarding (not part of mass actions here).")}</p>
    <form class="form" id="orgMassForm" onsubmit="return false"><div class="org-acards">${cards}</div>${fields}</form>
    <div class="org-foot"><button class="btn" data-act="org-mass-back">${t("Back")}</button><span class="grow"></span><button class="btn primary" data-act="org-mass-preview">${t("Preview")}</button></div>`;
}
// Read the step-2 form into orgMass.p (kept when going back and forth).
function orgMassRead(f) { for (const el of f.elements) { if (!el.name) continue; if (el.type === "radio") { if (el.checked) orgMass.action = el.value; } else orgMass.p[el.name] = el.value; } }
// One preview row per selected person: what changes, or why they're skipped.
function orgMassPlan() {
  const m = orgMass, p = m.p;
  return [...m.sel].filter((u) => USERS[u] && orgStatus(u) !== "Terminated").map((u) => {
    const U = USERS[u], row = { u, ok: true, reason: "" };
    const skip = (r) => Object.assign(row, { ok: false, reason: r });
    if (m.action === "manager") {
      row.from = U.dm || ""; row.to = p.dm;
      if (u === p.dm) skip("Can't be their own manager");
      else if (U.dm === p.dm) skip("No change");
      else if (orgIsAbove(u, p.dm)) skip("The new manager reports to this employee"); // would create a loop
    } else if (m.action === "dept") {
      const sec = String(p.section || "").trim() || U.section, dept = String(p.dept || "").trim();
      row.from = `${U.dept} / ${U.section || "—"}`; row.to = `${dept} / ${sec || "—"}`; row.dept = dept; row.section = sec;
      if (U.dept === row.dept && U.section === sec) skip("No change");
    } else if (m.action === "salary") {
      const old = +U[COMP_KEY[p.component]] || 0, v = +p.value, cur = orgBr(u).currency;
      const amount = orgR2(p.mode === "pct" ? old * (1 + v / 100) : old + v);
      Object.assign(row, { old, amount, cur });
      if (amount <= 0) skip("New amount must be more than 0");
      else if (amount === old) skip("No change");
      else if (S.requests.some((r) => r.type === "salaryadj" && r.empId === u && isOpen(r) && r.fields.component === p.component)) skip("Already has an open salary adjustment for this component");
    }
    return row;
  });
}
function orgMassStep3() {
  const m = orgMass, rows = m.rows || [], ok = rows.filter((r) => r.ok).length, sal = m.action === "salary";
  const show = (r) => (m.action === "manager" ? [r.from ? esc(userName(r.from)) : "—", esc(userName(r.to))] : sal ? [money(r.old, r.cur), `<b>${money(r.amount, r.cur)}</b> <small class="muted">${r.amount >= r.old ? "+" : ""}${r.old ? (((r.amount - r.old) / r.old) * 100).toFixed(1) : "—"}%</small>`] : [esc(r.from), `<b>${esc(r.to)}</b>`]);
  const table = dataTable(["Employee", "Current", "New", "Outcome"], rows.map((r) => [empCell(r.u), ...show(r), r.ok ? `<span class="chip s-approved">${t("Will change")}</span>` : `<span class="chip s-waiting">${t("Skipped")}</span> <small class="muted">${esc(t(r.reason))}</small>`]));
  return `<div class="banner ${ok ? "info" : "warn"}">${ic(ok ? "info" : "warn")} <b>${t(ORG_MASS_ACTIONS[m.action].label)}</b>: ${ok} ${t("will change")}, ${rows.length - ok} ${t("skipped")}.${sal ? ` ${t("Each employee gets a separate Salary Adjustment request. It follows the approval chain set in System Preferences (by default Direct Manager → Financial Officer → Mohammad Magdy). Salaries change only when each request is approved.")}` : ""}</div>
    ${sal ? `<p class="muted">${t("Component")}: <b>${t(m.p.component)}</b> · ${t("Effective date")}: <b>${fmtDate(m.p.effective)}</b></p>` : ""}${table}
    <div class="org-foot"><button class="btn" data-act="org-mass-back">${t("Back")}</button><span class="grow"></span><button class="btn primary" data-act="org-mass-apply" ${ok ? "" : "disabled"}>${t("Apply to")} ${ok} ${t("employees")}</button></div>`;
}
function orgMassStep4() {
  const r = orgMass.result, sal = r.action === "salary";
  return `<div class="kpis"><div class="kpi"><small>${t("Applied")}</small><b>${r.applied}</b></div><div class="kpi"><small>${t("Skipped")}</small><b>${r.skipped}</b></div>${sal ? `<div class="kpi"><small>${t("Requests created")}</small><b>${r.rows.filter((x) => x.serial).length}</b></div>` : ""}</div>
    ${orgMassRowsTable(r)}
    <div class="org-foot">${sal ? `<button class="btn" data-act="goto" data-page="approvals">${t("Open Approvals")}</button>` : ""}<button class="btn" data-act="goto" data-page="massactions" data-q="tab=history">${t("History")}</button><span class="grow"></span><button class="btn primary" data-act="org-mass-reset">${t("Start another mass action")}</button></div>`;
}
function orgMassDetails(x) {
  if (x.action === "manager") return `→ ${esc(userName(x.p.dm))}`;
  if (x.action === "dept") return `→ ${esc(x.p.dept)}${x.p.section ? ` / ${esc(x.p.section)}` : ""}`;
  const v = +x.p.value;
  return `${esc(t(x.p.component))} ${v > 0 ? "+" : ""}${x.p.mode === "pct" ? `${v}%` : `${v} (${t("Fixed amount (branch currency)")})`} · ${t("Effective date")} ${fmtDate(x.p.effective)}`;
}
function orgMassRowsTable(x) {
  return dataTable(["Employee", "Current", "New", "Outcome"], x.rows.map((r) => [empCell(r.u),
    x.action === "salary" ? money(r.old, r.cur) : x.action === "manager" ? (r.from ? esc(userName(r.from)) : "—") : esc(r.from),
    x.action === "salary" ? money(r.amount, r.cur) : x.action === "manager" ? esc(userName(r.to)) : esc(r.to),
    r.ok ? (r.serial ? `${chip(r.status || "Pending")} <a data-act="goto" data-page="approvals">${esc(r.serial)}</a>` : chip("Completed")) : `<span class="chip s-waiting">${t("Skipped")}</span> <small class="muted">${esc(t(r.reason))}</small>`]));
}
function orgMassApply() {
  const m = orgMass, rows = m.rows.map((r) => ({ ...r }));
  for (const r of rows.filter((x) => x.ok)) {
    if (m.action === "manager") {
      orgSetUser(r.u, { dm: r.to });
      notify(r.u, `${t("Your direct manager is now")} ${userName(r.to)}.`, null, "#/orgchart");
      notify(r.to, `${userName(r.u)} ${t("now reports to you.")}`, null, "#/orgchart");
    } else if (m.action === "dept") {
      orgSetUser(r.u, { dept: r.dept, section: r.section });
      notify(r.u, `${t("Your department is now")} ${r.dept} / ${r.section || "—"}.`, null, "#/orgchart");
    } else {
      // Goes through the normal approval engine; the salary changes only when approved.
      const req = newRequest("salaryadj", r.u, { component: m.p.component, old: r.old, amount: r.amount, effective: m.p.effective }, m.p.notes);
      r.serial = req.serial; r.status = req.status;
    }
  }
  const rec = { id: uid("ma"), at: now(), by: me(), action: m.action, p: { ...m.p }, applied: rows.filter((r) => r.ok).length, skipped: rows.filter((r) => !r.ok).length, rows };
  S.massActions.unshift(rec);
  m.result = rec; m.step = 4; save(); render(); toast(t("Mass action applied"));
}
function orgMassHistory() {
  return dataTable(["Date", "Done by", "Action", "Details", "Applied", "Skipped", ""], S.massActions.map((x) => [fmtDateTime(x.at), esc(userName(x.by)), esc(t(ORG_MASS_ACTIONS[x.action]?.label || x.action)),
    orgMassDetails(x), x.applied, x.skipped, `<a data-act="org-mass-view" data-mid="${esc(x.id)}">${t("View")}</a>`]), "No mass actions yet");
}

/* ===================================================================== */
/* 3. Pending Employees (HR)                                              */
/* ===================================================================== */
registerPage("pending", {
  label: "Pending Employees", nav: false,
  render: () => { orgEnsure(); return isHR() ? orgPendingPage() : orgNoAccess(); },
});
const orgOnboardingOf = (u) => (S.boardings || []).find((b) => b.empId === u && b.category === "Onboarding" && Array.isArray(b.tasks));
const orgBoardPct = (b) => (b.tasks.length ? Math.round((b.tasks.filter((x) => x.status === "Completed").length / b.tasks.length) * 100) : 100);
function orgPendingPage() {
  const list = orgLive().filter((u) => orgStatus(u) === "Pending").sort((a, b) => String(USERS[a].joined).localeCompare(String(USERS[b].joined)));
  const soon = list.filter((u) => daysBetween(todayIso(), USERS[u].joined) <= 7).length;
  const pcts = list.map(orgOnboardingOf).filter(Boolean).map(orgBoardPct);
  const rows = list.map((u) => {
    const U = USERS[u], left = daysBetween(todayIso(), U.joined), b = orgOnboardingOf(u);
    const prog = b ? `<div class="org-prog"><div class="progress"><i style="width:${orgBoardPct(b)}%"></i></div><b>${orgBoardPct(b)}%</b></div><a href="#/employees?tab=boardings&b=${encodeURIComponent(b.id)}">${t("View onboarding")}</a>` : `<span class="muted">${t("No onboarding sent")}</span>`;
    return [empCell(u), esc(t(U.title)), esc(t(U.dept)), U.dm ? esc(userName(U.dm)) : "—", fmtDate(U.joined), left <= 0 ? `<span class="chip s-pending">${t("Starts today")}</span>` : `<b>${left}</b> ${t("days")}`, prog,
      `<a data-act="org-activate" data-u="${esc(u)}">${t("Activate now")}</a> <a class="org-danger" data-act="org-cancelhire" data-u="${esc(u)}">${t("Cancel hire")}</a>`];
  });
  return `${orgNav("pending")}<div class="kpis"><div class="kpi"><small>${t("Pending new hires")}</small><b>${list.length}</b></div><div class="kpi"><small>${t("Starting within 7 days")}</small><b>${soon}</b></div>
    <div class="kpi"><small>${t("Average onboarding progress")}</small><b>${pcts.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) + "%" : "—"}</b></div></div>
    ${classicCard({ title: "Pending Employees", actions: `<button class="btn primary" data-act="goto" data-page="employees" data-q="tab=new">${ic("plus")} ${t("Add New Employee")}</button>`,
      intro: `<p class="muted org-intro">${t("New hires who haven't reached their first working day. They become Active automatically on that day.")}</p>`,
      body: dataTable(["Employee", "Job Role", "Department", "Manager", "First day", "Days to go", "Onboarding", ""], rows, "No pending employees") })}`;
}

/* ===================================================================== */
/* 4. Tasks (replaces the dashboard placeholder)                          */
/* ===================================================================== */
const ORG_PRIO = { High: "s-rejected", Medium: "s-pending", Low: "s-waiting" };
const orgPrio = (p) => `<span class="chip ${ORG_PRIO[p] || "s-waiting"}">${esc(t(p))}</span>`;
const orgOverdue = (x) => x.status !== "Completed" && x.due < todayIso();
const orgTaskChip = (x) => (x.status === "Completed" ? chip("Completed") : orgOverdue(x) ? chip("Overdue") : chip("Pending"));
// Who I can assign to: HR anyone, managers their (direct and indirect) team, everyone themselves.
const orgAssignable = () => (isHR() ? orgLive() : orgLive().filter((u) => u === me() || orgIsAbove(me(), u)));
const ORG_SRC = { employees: "Onboarding & Offboarding", welcome: "Onboarding & Offboarding", payroll: "Payroll", time: "Time Management", documents: "Documents", performance: "Performance", approvals: "Approvals", recruitment: "Recruitment" };
registerPage("tasks", {
  label: "Tasks", icon: "tasks", order: 6,
  render: (q) => { orgEnsure(); return orgTasksPage(q); },
});
function orgTasksPage(q) {
  const u = me(), byme = q.tab === "byme";
  const mine = S.tasks.filter((x) => x.assignee === u), open = mine.filter((x) => x.status !== "Completed");
  const others = myTasks(u).filter((x) => !String(x.link || "").startsWith("#/tasks"));
  const sent = S.tasks.filter((x) => x.by === u);
  const pills = `<div class="pills"><button class="pill ${byme ? "" : "on"}" data-act="goto" data-page="tasks">${t("My Tasks")} (${open.length + others.length})</button>
    <button class="pill ${byme ? "on" : ""}" data-act="goto" data-page="tasks" data-q="tab=byme">${t("Assigned by me")} (${sent.filter((x) => x.status !== "Completed").length})</button><span class="grow"></span>
    <button class="btn primary" data-act="org-task-new">${ic("plus")} ${t("Create task")}</button></div>`;
  return `${orgNav("tasks")}<section class="glass">${pills}<p class="muted org-intro">${t(byme ? "HR can assign tasks to anyone; managers to the people in their team; everyone to themselves." : "Tasks from every module (onboarding, payroll, documents, attendance, performance) plus tasks people assign to each other.")}</p>
    ${byme ? orgTasksByMe(sent) : orgTasksMine(open, mine.filter((x) => x.status === "Completed"), others)}</section>`;
}
function orgTaskTile(x) {
  return `<div class="tile org-task ${orgOverdue(x) ? "org-late" : ""}"><div class="org-task-main"><b>${esc(x.title)}</b>
    <div class="org-task-meta">${orgPrio(x.priority)} ${orgTaskChip(x)} <span>${t("From")}: ${esc(userName(x.by))}</span><span>${t("Due")}: ${fmtDate(x.due)}</span></div>
    ${x.desc ? `<p>${esc(x.desc)}</p>` : ""}</div>
    ${x.status === "Completed" ? `<button class="btn text" data-act="org-task-reopen" data-tid="${esc(x.id)}">${t("Reopen")}</button>` : `<button class="btn" data-act="org-task-done" data-tid="${esc(x.id)}">${ic("check")} ${t("Mark as done")}</button>`}</div>`;
}
function orgTasksMine(open, done, others) {
  const waiting = S.requests.filter((r) => currentStep(r)?.userId === me()).length;
  const groups = {};
  others.forEach((x) => { const k = String(x.link || "").replace(/^#\//, "").split("?")[0]; const label = ORG_SRC[k] || PAGES[k]?.label || "Other"; (groups[label] ||= []).push(x); });
  const sorted = [...open].sort((a, b) => a.due.localeCompare(b.due));
  return `${waiting ? `<div class="tile task org-appr"><span>${ic("approvals")} ${t("Approvals waiting for you")}: <b>${waiting}</b> ${t("requests are waiting for your approval")}</span><a href="#/approvals">${t("View")}</a></div>` : ""}
    <div class="panel-head"><h3>${t("Assigned to me")} (${open.length})</h3></div>
    ${sorted.length ? sorted.map(orgTaskTile).join("") : `<div class="tile empty-state">${t("No tasks assigned to you")}</div>`}
    ${Object.entries(groups).map(([label, items]) => `<div class="panel-head org-gh"><h3>${esc(t(label))} (${items.length})</h3></div>
      ${items.map((x) => `<div class="tile task org-gtask"><span>${esc(x.label)}</span>${x.link ? `<a href="${esc(x.link)}">${t("View")}</a>` : ""}</div>`).join("")}`).join("")}
    ${done.length ? `<details class="org-done"><summary>${t("Recently completed")} (${done.length})</summary>${done.slice(0, 8).map(orgTaskTile).join("")}</details>` : ""}`;
}
function orgTasksByMe(sent) {
  const rows = [...sent].sort((a, b) => b.createdAt - a.createdAt).map((x) => [`<b>${esc(x.title)}</b>${x.desc ? `<small class="muted org-block">${esc(x.desc)}</small>` : ""}`, empCell(x.assignee), fmtDate(x.due), orgPrio(x.priority), orgTaskChip(x),
    x.status === "Completed" ? `<small class="muted">${fmtDate(x.doneAt)}</small>` : `<a data-act="org-task-remind" data-tid="${esc(x.id)}">${t("Remind")}</a> <a class="org-danger" data-act="org-task-del" data-tid="${esc(x.id)}">${t("Delete")}</a>`]);
  return `<div class="org-white">${dataTable(["Title", "Assignee", "Due date", "Priority", "Status", ""], rows, "You haven't assigned any tasks yet")}</div>`;
}
function orgTaskModal() {
  const list = orgAssignable();
  confirmModal({ title: t("Create task"), okLabel: t("Create"), wide: true,
    body: `<form class="form" id="orgTaskForm" onsubmit="return false">${field("Title", `<input name="title" maxlength="120">`, true)}
      <div class="row2">${field("Assignee", `<select name="assignee">${empOptions(list, list.length === 1 ? list[0] : "")}</select>`, true)}${field("Due date", `<input type="date" name="due" value="${relIso(7)}">`, true)}</div>
      ${field("Priority", `<select name="priority">${opts(["High", "Medium", "Low"], "Medium", false)}</select>`, true)}${field("Description", `<textarea name="desc"></textarea>`)}
      <div class="note">${t("HR can assign tasks to anyone; managers to the people in their team; everyone to themselves.")}</div></form>`,
    onOk: (el) => {
      const f = $("#orgTaskForm", el), h = formErrors(f);
      h.need("title", "Title"); h.need("assignee", "Assignee"); h.need("due", "Due date");
      if (h.v("due") && h.v("due") < todayIso()) h.bad("due", t("Due date can't be in the past"));
      if (h.v("assignee") && !orgAssignable().includes(h.v("assignee"))) h.bad("assignee", t("Assignee") + " " + t("is required"));
      if (h.errors.length) return false;
      const x = { id: uid("tk"), title: h.v("title"), assignee: h.v("assignee"), by: me(), due: h.v("due"), priority: h.v("priority"), desc: h.v("desc"), status: "Pending", createdAt: now(), doneAt: null };
      S.tasks.unshift(x);
      if (x.assignee !== me()) notify(x.assignee, `${userName(me())} ${t("assigned you a task:")} ${x.title} (${t("due")} ${fmtDate(x.due)}).`, null, "#/tasks");
      save(); render(); toast(t("Task created"));
    } });
}
// My Tasks on the dashboard (and everywhere myTasks() is used) includes assigned tasks.
registerTaskProvider((u) => { orgEnsure(); return S.tasks.filter((x) => x.assignee === u && x.status !== "Completed")
  .map((x) => ({ label: `${x.title} (${orgOverdue(x) ? t("Overdue") : `${t("due")} ${fmtDate(x.due)}`})`, link: "#/tasks" })); });
// Demo clock: remind assignees on the due date.
DAY_HOOKS.push(() => {
  for (const x of S.tasks || []) if (x.status !== "Completed" && x.due === todayIso() && !x.dueNotified) { x.dueNotified = true; notify(x.assignee, `${t("Reminder:")} ${x.title} ${t("is due today")}.`, null, "#/tasks"); }
});

/* ===================================================================== */
/* 5. Command Centers (custom dashboards, HR)                             */
/* ===================================================================== */
const orgBars = (items, fmt = (v) => v) => { const max = Math.max(1, ...items.map((x) => x.v));
  return `<div class="org-bars">${items.map((x) => `<div class="org-bar"><span class="org-bl">${x.l}</span><span class="org-track"><i style="width:${Math.round((x.v / max) * 100)}%;${x.c ? `background:${x.c}` : ""}"></i></span><b>${fmt(x.v)}</b></div>`).join("")}</div>`; };
const orgBig = (n, label) => `<div class="org-big"><b>${n}</b><small>${esc(label)}</small></div>`;
const orgEmpty = (msg) => `<div class="empty-state">${esc(t(msg))}</div>`;
// Recruitment is built by another module; read whatever vacancy list exists.
function orgVacancies() {
  if (typeof recEnsure === "function") recEnsure();
  const R = S.rec || S.recruitment || {}, cands = [R.openings, S.jobs, S.vacancies, S.openings, R.jobs, R.vacancies];
  const list = cands.find((x) => Array.isArray(x)) || [];
  return list.filter((j) => j && !/closed|filled|cancel|archiv|draft|reject/i.test(String(j.status || "")));
}
const ORG_WIDGETS = {
  headcount: { label: "Headcount by branch", desc: "Active employees per branch", link: "#/orgchart", render: () => {
    const items = orgBranches().map((b) => ({ l: `${orgFlag(b)} ${esc(orgBrName(b))}`, v: activePeople().filter((u) => orgBr(u).code === b.code).length }));
    const pend = orgLive().filter((u) => orgStatus(u) === "Pending").length;
    return `${orgBig(items.reduce((a, x) => a + x.v, 0), t("Total"))}${orgBars(items)}${pend ? `<small class="muted">+ ${pend} ${t("pending new hires")}</small>` : ""}`; } },
  approvals: { label: "Open approvals by type", desc: "Requests still waiting for someone", link: "#/approvals", render: () => {
    const open = S.requests.filter(isOpen), by = {};
    open.forEach((r) => { by[r.type] = (by[r.type] || 0) + 1; });
    const items = Object.entries(by).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ l: esc(typeLabel(k)), v }));
    return `${orgBig(open.length, t("Total"))}${items.length ? orgBars(items) : orgEmpty("No open approvals")}`; } },
  leave: { label: "Leave today", desc: "Who is on approved leave today", link: "#/time", render: () => {
    const d = todayIso(), off = S.requests.filter((r) => r.type === "timeoff" && ["Approved", "Request to Cancel"].includes(r.status) && r.fields.from <= d && r.fields.to >= d && USERS[r.empId]);
    return `${orgBig(off.length, t("On Leave"))}${off.length ? off.slice(0, 6).map((r) => `<div class="person">${avatar(r.empId, "sm")}<div>${esc(userName(r.empId))}<small>${esc(t(r.fields.leaveType))}</small></div><span class="date">${fmtDate(r.fields.to).slice(0, 6)}</span></div>`).join("") : orgEmpty("No one is on leave today")}`; } },
  payroll: { label: "Payroll cost by branch", desc: "Monthly gross salaries in each branch's own currency", link: "#/payroll", render: () => {
    const rows = orgBranches().map((b) => { const ppl = activePeople().filter((u) => orgBr(u).code === b.code);
      return `<div class="org-pay">${orgFlag(b)}<span>${esc(orgBrName(b))}<small class="muted org-block">${ppl.length} ${t("employees")}</small></span><b>${money(ppl.reduce((a, u) => a + (+USERS[u].basic || 0) + (+USERS[u].housing || 0) + (+USERS[u].transport || 0), 0), b.currency)}</b></div>`; }).join("");
    return `${rows}<small class="muted">${t("Amounts are not converted between currencies.")}</small>`; } },
  attendance: { label: "Attendance today", desc: "Today's clocking status", link: "#/time", render: () => {
    const d = todayIso(), ppl = activePeople().filter((u) => !USERS[u].joined || USERS[u].joined <= d), by = {};
    ppl.forEach((u) => { let s = null; try { s = typeof window.attendanceStatus === "function" ? window.attendanceStatus(u, d)?.status : null; } catch (e) { s = null; }
      if (!s) s = S.clock?.[`${u}|${d}`]?.in ? "Clocked in" : "Not Started"; by[s] = (by[s] || 0) + 1; });
    const col = { Present: "#1b7a46", Late: "#a2650a", Absent: "#c0392b", "On Leave": "#1f5fa8", "Clocked in": "#1b7a46" };
    const order = ["Present", "Clocked in", "Late", "Missing Punch", "Not Started", "On Leave", "Business Trip", "Absent", "Day Off", "Holiday"];
    const items = Object.keys(by).sort((a, b) => order.indexOf(a) - order.indexOf(b)).map((k) => ({ l: esc(t(k)), v: by[k], c: col[k] }));
    return `${orgBig(ppl.length, t("employees"))}${orgBars(items)}`; } },
  recruitment: { label: "Open recruitment", desc: "Open vacancies", link: "#/recruitment", render: () => {
    const v = orgVacancies();
    return `${orgBig(v.length, t("Open vacancies"))}${v.length ? v.slice(0, 4).map((j) => `<div class="org-li">${esc(t(j.title || j.name || j.position || "—"))}${j.branch && BRANCHES[j.branch] ? ` ${orgFlag(BRANCHES[j.branch])}` : ""}</div>`).join("") : orgEmpty("No open vacancies")}`; } },
  documents: { label: "Expiring documents", desc: "Expired or expiring within 30 days", link: "#/documents", render: () => {
    const d = todayIso(), lim = relIso(30);
    const docs = [...(S.empDocs || []).filter((x) => !x.empId || orgStatus(x.empId) !== "Terminated"), ...(S.companyDocs || [])].filter((x) => x && x.expiry && x.expiry <= lim);
    const exp = docs.filter((x) => x.expiry < d).length;
    const items = [{ l: esc(t("Expired")), v: exp, c: "#c0392b" }, { l: esc(t("Within 30 days")), v: docs.length - exp, c: "#a2650a" }];
    return `${orgBig(docs.length, t("Expiring docs"))}${docs.length ? orgBars(items) + docs.sort((a, b) => a.expiry.localeCompare(b.expiry)).slice(0, 3).map((x) => `<div class="org-li">${esc(t(x.name || x.type || "—"))}${x.empId && USERS[x.empId] ? ` — ${esc(userName(x.empId))}` : ""} <small class="muted">${fmtDate(x.expiry)}</small></div>`).join("") : orgEmpty("No documents expiring soon")}`; } },
};
let orgDraft = null;
registerPage("commandcenters", {
  label: "Command Centers", nav: false,
  render: (q) => { orgEnsure(); if (!isHR()) return orgNoAccess(); return q.mode === "edit" && orgDraft ? orgCcEdit() : q.mode === "manage" ? orgCcManage() : orgCcView(q); },
});
function orgCcPills(activeId, extra = "") {
  return `<div class="pills">${S.dashboards.map((d) => `<button class="pill ${d.id === activeId ? "on" : ""}" data-act="goto" data-page="commandcenters" data-q="d=${encodeURIComponent(d.id)}">${esc(t(d.name))}</button>`).join("")}
    <button class="pill" data-act="org-cc-new">+ ${t("Add new dashboard")}</button><button class="pill ${extra === "manage" ? "on" : ""}" data-act="goto" data-page="commandcenters" data-q="mode=manage">${t("Manage")}</button></div>`;
}
function orgCcGrid(d) {
  return `<div class="org-cc-grid org-cols-${d.cols}">${d.widgets.filter((x) => ORG_WIDGETS[x.w]).map((x) => { const W = ORG_WIDGETS[x.w]; let body;
    try { body = W.render(); } catch (e) { console.warn(e); body = orgEmpty("No records found"); }
    return `<div class="tile org-widget ${x.wide && d.cols > 1 ? "org-wide" : ""}"><div class="panel-head"><h3>${t(W.label)}</h3><a href="${W.link}">${t("View")}</a></div>${body}</div>`; }).join("")}</div>`;
}
function orgCcView(q) {
  const d = S.dashboards.find((x) => x.id === q.d) || S.dashboards[0];
  if (!d) return `${orgNav("commandcenters")}<section class="glass">${orgCcPills(null)}<div class="tile empty-state"><b>${t("No dashboards yet")}</b><p><button class="btn primary" data-act="org-cc-new">+ ${t("Add new dashboard")}</button></p></div></section>`;
  return `${orgNav("commandcenters")}<section class="glass">${orgCcPills(d.id)}<div class="panel-head"><h3>${esc(t(d.name))} <span class="chip s-info">${t("Simulated")}</span></h3><button class="btn" data-act="org-cc-edit" data-did="${esc(d.id)}">${t("Edit")}</button></div>
    <p class="muted org-intro">${t("Live numbers from the demo data. Custom dashboards exist in ZenHR; these widgets are simulated.")}</p>${orgCcGrid(d)}</section>`;
}
function orgCcEdit() {
  const d = orgDraft, used = new Set(d.widgets.map((x) => x.w));
  const mine = d.widgets.map((x, i) => `<div class="checklist"><div class="item"><b class="grow">${t(ORG_WIDGETS[x.w]?.label || x.w)}</b>
    <label class="org-inline"><input type="checkbox" data-act="org-cc-wide" data-i="${i}" ${x.wide ? "checked" : ""}> ${t("Wide")}</label>
    <button class="round" data-act="org-cc-up" data-i="${i}" title="${t("Move up")}" ${i ? "" : "disabled"}>${ICON.up}</button><button class="round" data-act="org-cc-down" data-i="${i}" title="${t("Move down")}" ${i < d.widgets.length - 1 ? "" : "disabled"}>${ICON.down}</button>
    <button class="round no" data-act="org-cc-rm" data-i="${i}" title="${t("Remove")}">${ICON.x}</button></div></div>`).join("");
  const avail = Object.entries(ORG_WIDGETS).map(([k, W]) => `<div class="checklist"><div class="item"><span class="grow"><b>${t(W.label)}</b><small class="muted org-block">${t(W.desc)}</small></span>
    ${used.has(k) ? `<span class="chip s-approved">${t("Added")}</span>` : `<button class="btn" data-act="org-cc-add" data-w="${k}">${ic("plus")} ${t("Add")}</button>`}</div></div>`).join("");
  return `${orgNav("commandcenters")}<section class="glass">${orgCcPills(d.id)}
    <div class="tile"><form class="form" id="orgCcForm" onsubmit="return false"><p class="muted">${t("Pick widgets, arrange them, save. Live preview below.")}</p>
      <div class="row2">${field("Dashboard name", `<input name="name" maxlength="60" value="${esc(d.name)}">`, true)}${field("Columns", `<select name="cols">${opts([["2", "2"], ["3", "3"]], String(d.cols), false)}</select>`, true)}</div></form>
      <div class="two-col"><div><div class="section-title">${t("Widgets on this dashboard")} (${d.widgets.length})</div>${mine || orgEmpty("Add at least one widget")}</div><div><div class="section-title">${t("Add widgets")}</div>${avail}</div></div>
      <div class="org-foot"><button class="btn" data-act="org-cc-cancel">${t("Cancel")}</button><span class="grow"></span><button class="btn primary" data-act="org-cc-save">${t("Save")}</button></div></div>
    <div class="section-title">${t("Preview")}</div>${orgCcGrid(d)}</section>`;
}
function orgCcManage() {
  const rows = S.dashboards.map((d) => [`<b>${esc(t(d.name))}</b>`, d.widgets.length, d.cols, esc(userName(d.by)), fmtDateTime(d.updatedAt),
    `<a data-act="goto" data-page="commandcenters" data-q="d=${encodeURIComponent(d.id)}">${t("View")}</a> <a data-act="org-cc-edit" data-did="${esc(d.id)}">${t("Edit")}</a> <a class="org-danger" data-act="org-cc-del" data-did="${esc(d.id)}">${t("Delete")}</a>`]);
  return `${orgNav("commandcenters")}<section class="glass">${orgCcPills(null, "manage")}<div class="org-white">${dataTable(["Name", "Widgets", "Columns", "Created by", "Updated", ""], rows, "No dashboards yet")}</div></section>`;
}
const orgCcSync = () => { const f = $("#orgCcForm"); if (f && orgDraft) { orgDraft.name = f.elements.name.value; orgDraft.cols = +f.elements.cols.value || 3; } };
const orgCcRefresh = () => { orgCcSync(); render(); };

/* ===================================================================== */
/* Actions and input handling                                             */
/* ===================================================================== */
registerActions({
  // Org chart
  "org-toggle": (el) => { const u = el.dataset.u; if (orgUi.collapsed.has(u)) orgUi.collapsed.delete(u); else orgUi.collapsed.add(u); render(); },
  "org-expand": () => { orgUi.collapsed.clear(); render(); },
  "org-collapse": () => { orgLive().forEach((u) => { if (orgLive().some((k) => USERS[k].dm === u)) orgUi.collapsed.add(u); }); render(); },
  "org-filter-reset": () => { Object.assign(orgUi, { search: "", branch: "", dept: "" }); render(); },
  "org-dir-export": () => {
    const rows = [["Employment No.", "Employee Name", "Job Role", "Department", "Section", "Branch", "Email", "Reports to", "Status"].map(t),
      ...orgFiltered().map((u) => { const U = USERS[u]; return [U.no, userName(u), t(U.title), t(U.dept), t(U.section || ""), orgBrName(orgBr(u)), U.email || "", U.dm ? userName(U.dm) : "", t(orgStatus(u))]; })];
    downloadFile("directory.csv", toCsv(rows)); toast(t("Export"));
  },
  // Mass actions
  "org-mass-pick": (el) => { const u = el.dataset.u; if (orgMass.sel.has(u)) orgMass.sel.delete(u); else orgMass.sel.add(u); render(); },
  "org-mass-all": () => { const list = orgMassCandidates(), on = list.every((u) => orgMass.sel.has(u)); list.forEach((u) => (on ? orgMass.sel.delete(u) : orgMass.sel.add(u))); render(); },
  "org-mass-next": () => { if (!orgMass.sel.size) { toast(t("Select at least one employee"), true); return; } orgMass.step = 2; render(); },
  "org-mass-back": () => { const f = $("#orgMassForm"); if (f) orgMassRead(f); orgMass.step = Math.max(1, orgMass.step - 1); render(); },
  "org-mass-preview": () => {
    const f = $("#orgMassForm"); orgMassRead(f);
    if (!orgMass.action) { toast(t("Choose an action"), true); return; }
    const h = formErrors(f), p = orgMass.p;
    if (orgMass.action === "manager") h.need("dm", "New direct manager");
    if (orgMass.action === "dept") h.need("dept", "New department");
    if (orgMass.action === "salary") {
      h.need("value", "Value"); h.need("effective", "Effective date"); h.need("notes", "Notes");
      if (h.v("value") && (isNaN(+p.value) || +p.value === 0)) h.bad("value", t("Enter a value other than 0"));
      const curs = new Set([...orgMass.sel].map((u) => orgBr(u).currency));
      if (p.mode === "fixed" && curs.size > 1) h.bad("mode", t("Fixed amounts need employees paid in one currency. Filter by branch, or use a percentage."));
    }
    if (h.errors.length) { toast(h.errors[0], true); return; }
    orgMass.rows = orgMassPlan(); orgMass.step = 3; render();
  },
  "org-mass-apply": () => {
    const ok = orgMass.rows.filter((r) => r.ok).length;
    confirmModal({ title: t("Apply this mass action?"), text: `${t(ORG_MASS_ACTIONS[orgMass.action].label)}: ${ok} ${t("employees")}. ${t("Manager and department changes apply at once. Salary changes are sent for approval.")}`, okLabel: t("Apply"), onOk: () => orgMassApply() });
  },
  "org-mass-reset": () => { orgMass = orgMassNew(); go("massactions"); },
  "org-mass-view": (el) => {
    const x = S.massActions.find((m) => m.id === el.dataset.mid); if (!x) return;
    openLayer(drawer({ title: t("Mass action details"), id: "orgMassDrawer", body: `<div class="box"><dl class="kv"><dt>${t("Action")}</dt><dd>${esc(t(ORG_MASS_ACTIONS[x.action]?.label || x.action))}</dd><dt>${t("Details")}</dt><dd>${orgMassDetails(x)}</dd>
      <dt>${t("Done by")}</dt><dd>${esc(userName(x.by))}</dd><dt>${t("Date")}</dt><dd>${fmtDateTime(x.at)}</dd>${x.p.notes && x.action === "salary" ? `<dt>${t("Notes")}</dt><dd>${esc(x.p.notes)}</dd>` : ""}</dl></div>
      <div class="section-title">${t("Employees")} (${x.rows.length})</div>${orgMassRowsTable(x)}`, footer: `<span class="grow"></span><button class="btn" data-act="close">${t("Cancel")}</button>` }));
  },
  // Pending employees
  "org-activate": (el) => { const u = el.dataset.u; if (!USERS[u] || orgStatus(u) !== "Pending") return;
    confirmModal({ title: `${t("Activate this employee now?")}`, text: `<b>${esc(userName(u))}</b> — ${t("Their status becomes Active and their first day changes to today.")}`, okLabel: t("Activate now"),
      onOk: () => {
        S.employment[u] = { ...(S.employment[u] || {}), status: "Active", activatedOn: todayIso(), activatedBy: me() };
        if (USERS[u].joined > todayIso()) orgSetUser(u, { joined: todayIso() });
        notify(u, t("Your employment is now Active. Welcome!"), null, "#/dashboard");
        if (USERS[u].dm && USERS[u].dm !== me()) notify(USERS[u].dm, `${userName(u)} ${t("is now Active (activated early by HR).")}`, null, "#/orgchart");
        save(); render(); toast(t("Employee activated"));
      } }); },
  "org-cancelhire": (el) => { const u = el.dataset.u; if (!USERS[u] || orgStatus(u) !== "Pending") return;
    confirmModal({ title: t("Cancel this hire?"), okLabel: t("Cancel hire"), okClass: "danger", text: `<b>${esc(userName(u))}</b> — ${esc(t("The employee is marked Terminated with the reason \"Cancelled before joining\". This can't be undone here."))}`,
      body: `<form class="form" onsubmit="return false">${field("Reason (optional)", `<textarea name="notes"></textarea>`)}</form>`,
      onOk: (m) => {
        S.employment[u] = { ...(S.employment[u] || {}), status: "Terminated", terminatedOn: todayIso(), reason: "Cancelled before joining", notes: $("textarea", m).value.trim(), by: me(), at: now() };
        if (USERS[u].dm && USERS[u].dm !== me()) notify(USERS[u].dm, `${userName(u)} — ${t("hire was cancelled before joining.")}`, null, "#/orgchart");
        save(); render(); toast(t("Hire cancelled"));
      } }); },
  // Tasks
  "org-task-new": () => orgTaskModal(),
  "org-task-done": (el) => { const x = S.tasks.find((k) => k.id === el.dataset.tid); if (!x || x.assignee !== me()) return;
    x.status = "Completed"; x.doneAt = now();
    if (x.by !== me()) notify(x.by, `${userName(me())} ${t("completed your task:")} ${x.title}.`, null, "#/tasks?tab=byme");
    save(); render(); toast(t("Task completed")); },
  "org-task-reopen": (el) => { const x = S.tasks.find((k) => k.id === el.dataset.tid); if (!x || x.assignee !== me()) return; x.status = "Pending"; x.doneAt = null; save(); render(); toast(t("Task reopened")); },
  "org-task-remind": (el) => { const x = S.tasks.find((k) => k.id === el.dataset.tid); if (!x || x.by !== me()) return;
    notify(x.assignee, `${t("Reminder:")} ${x.title} (${t("due")} ${fmtDate(x.due)}).`, null, "#/tasks"); save(); toast(t("Reminder sent (simulated: in-app notification only)")); },
  "org-task-del": (el) => { const x = S.tasks.find((k) => k.id === el.dataset.tid); if (!x || x.by !== me()) return;
    confirmModal({ title: t("Delete this task?"), text: esc(x.title), okLabel: t("Delete"), okClass: "danger", onOk: () => { S.tasks = S.tasks.filter((k) => k !== x); save(); render(); toast(t("Task deleted")); } }); },
  // Command centers
  "org-cc-new": () => { orgDraft = { id: uid("dash"), name: t("New dashboard"), cols: 3, widgets: [{ w: "headcount", wide: false }], isNew: true }; go("commandcenters", { mode: "edit" }); },
  "org-cc-edit": (el) => { const d = S.dashboards.find((x) => x.id === el.dataset.did); if (!d) return; orgDraft = JSON.parse(JSON.stringify(d)); go("commandcenters", { mode: "edit" }); },
  "org-cc-add": (el) => { if (!orgDraft.widgets.some((x) => x.w === el.dataset.w)) orgDraft.widgets.push({ w: el.dataset.w, wide: false }); orgCcRefresh(); },
  "org-cc-rm": (el) => { orgDraft.widgets.splice(+el.dataset.i, 1); orgCcRefresh(); },
  "org-cc-up": (el) => { const i = +el.dataset.i, w = orgDraft.widgets; if (i > 0) [w[i - 1], w[i]] = [w[i], w[i - 1]]; orgCcRefresh(); },
  "org-cc-down": (el) => { const i = +el.dataset.i, w = orgDraft.widgets; if (i < w.length - 1) [w[i + 1], w[i]] = [w[i], w[i + 1]]; orgCcRefresh(); },
  "org-cc-wide": (el) => { const x = orgDraft.widgets[+el.dataset.i]; if (x) x.wide = !x.wide; orgCcRefresh(); },
  "org-cc-cancel": () => { const id = orgDraft?.isNew ? "" : orgDraft?.id; orgDraft = null; go("commandcenters", id ? { d: id } : {}); },
  "org-cc-save": () => {
    orgCcSync(); const f = $("#orgCcForm"), h = formErrors(f);
    h.need("name", "Dashboard name");
    if (!orgDraft.widgets.length) h.errors.push(t("Add at least one widget"));
    if (h.errors.length) { toast(h.errors[0], true); return; }
    const d = { ...orgDraft, name: orgDraft.name.trim(), updatedAt: now() }; delete d.isNew;
    const i = S.dashboards.findIndex((x) => x.id === d.id);
    if (i >= 0) S.dashboards[i] = d; else S.dashboards.push({ ...d, by: me(), createdAt: now() });
    orgDraft = null; save(); go("commandcenters", { d: d.id }); toast(t("Dashboard saved"));
  },
  "org-cc-del": (el) => { const d = S.dashboards.find((x) => x.id === el.dataset.did); if (!d) return;
    confirmModal({ title: t("Delete this dashboard?"), text: esc(t(d.name)), okLabel: t("Delete"), okClass: "danger", onOk: () => { S.dashboards = S.dashboards.filter((x) => x !== d); save(); render(); toast(t("Dashboard deleted")); } }); },
});

document.addEventListener("input", (e) => {
  const el = e.target, act = el.dataset?.act;
  if (act === "org-search") { orgUi.search = el.value; const pos = el.selectionStart; render(); orgRefocus(act, pos); }
  if (act === "org-mass-search" && orgMass) { orgMass.search = el.value; const pos = el.selectionStart; render(); orgRefocus(act, pos); }
  if (el.form?.id === "orgCcForm" && el.name === "name" && orgDraft) orgDraft.name = el.value;
});
document.addEventListener("change", (e) => {
  const el = e.target, act = el.dataset?.act;
  if (act === "org-branch") { orgUi.branch = el.value; render(); }
  if (act === "org-dept") { orgUi.dept = el.value; render(); }
  if (act === "org-mass-branch" && orgMass) { orgMass.branch = el.value; render(); }
  if (act === "org-mass-dept" && orgMass) { orgMass.dept = el.value; render(); }
  if (el.form?.id === "orgMassForm" && el.name === "action") { orgMassRead(el.form); render(); }
  if (el.form?.id === "orgCcForm" && el.name === "cols") orgCcRefresh();
});
// Close the history drawer when leaving the page.
window.addEventListener("hashchange", () => { if ($("#orgMassDrawer")) closeLayer(); });
