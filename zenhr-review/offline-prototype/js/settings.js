/* System Preferences (settings) and Reports.
   Settings: approval templates, leave / loan policies, overtime types, holidays, users & roles,
   notifications setup, and an evaluation page on security & privacy (not a ZenHR screen).
   Reports: built-in reports with CSV export + a small "Customized Reports Generator". */
"use strict";

Object.assign(AR, {
  "You don't have access to this page": "ليس لديك صلاحية للوصول إلى هذه الصفحة",
  "403 — only HR and Super Admins can open System Preferences. In ZenHR, employees get the same 403 page.": "403 — فقط الموارد البشرية والمدير العام يمكنهم فتح إعدادات النظام. في ZenHR يرى الموظفون صفحة 403 نفسها.",
  "Back to Home Page": "العودة إلى الصفحة الرئيسية",
  "Settings for": "إعدادات",
  "Approvals": "الموافقات", "Leave policies": "سياسات الإجازات", "Loan policies": "سياسات القروض", "Overtime types": "أنواع العمل الإضافي",
  "Public holidays": "العطل الرسمية", "Users & roles": "المستخدمون والأدوار", "Notifications setup": "إعداد الإشعارات", "Security & privacy": "الأمن والخصوصية",
  "Branch settings": "إعدادات الفرع", "Evaluation notes": "ملاحظات التقييم",
  "Other ZenHR settings pages (not in this offline demo)": "صفحات إعدادات أخرى في ZenHR (غير موجودة في هذا العرض)",
  "Approval Templates": "قوالب الموافقات", "Request type": "نوع الطلب", "Approval steps": "خطوات الموافقة", "Auto-skip": "التخطي التلقائي",
  "People to notify": "أشخاص يتم إشعارهم", "Template": "القالب", "Default": "افتراضي", "Edited": "معدّل", "Edit": "تعديل", "Off": "متوقف",
  "after": "بعد", "Skip approver after N days": "تخطي المعتمد بعد عدد أيام", "0 = off": "0 = متوقف",
  "Edit approval template": "تعديل قالب الموافقة", "Add step": "إضافة خطوة", "Remove": "إزالة", "Move up": "تحريك للأعلى", "Move down": "تحريك للأسفل",
  "Approver types": "أنواع المعتمدين", "Named employees": "موظفون بالاسم", "Direct Manager L2": "المدير المباشر المستوى 2",
  "On Approve": "عند الموافقة", "On Reject": "عند الرفض", "Add": "إضافة", "No one is notified besides the requester and approvers.": "لا يتم إشعار أحد غير مقدم الطلب والمعتمدين.",
  "Admin override": "تجاوز المسؤول", "Scope": "النطاق", "Reset to default": "استعادة الافتراضي", "Template saved": "تم حفظ القالب", "Template reset to default": "تمت استعادة القالب الافتراضي",
  "Add at least one approval step": "أضف خطوة موافقة واحدة على الأقل", "This approver is already in the chain": "هذا المعتمد موجود مسبقاً في السلسلة",
  "Enter a whole number of days from 0 to 30": "أدخل عدداً صحيحاً من الأيام من 0 إلى 30",
  "Leave Policies": "سياسات الإجازات", "Leave type": "نوع الإجازة", "Entitlement (days / year)": "الاستحقاق (يوم / سنة)", "Attachment required": "مرفق إلزامي",
  "Gender": "الجنس", "Allowed after": "مسموح بعد", "years": "سنوات", "Yes": "نعم", "No": "لا", "Unlimited": "غير محدود", "Any": "الكل", "Female": "أنثى", "Male": "ذكر",
  "Edit leave policy": "تعديل سياسة الإجازة", "Policy saved": "تم حفظ السياسة", "Enter a number of days from 0 to 365": "أدخل عدد أيام من 0 إلى 365",
  "Loan Policies": "سياسات القروض", "Loan type": "نوع القرض", "Minimum (EGP)": "الحد الأدنى (جنيه)", "Maximum (EGP)": "الحد الأقصى (جنيه)", "Max payments": "أقصى عدد أقساط",
  "Eligible after (months)": "مؤهل بعد (أشهر)", "Edit loan policy": "تعديل سياسة القرض", "Minimum must be more than 0": "يجب أن يكون الحد الأدنى أكبر من 0",
  "Minimum can't be more than the maximum": "لا يمكن أن يكون الحد الأدنى أكبر من الحد الأقصى", "Payments must be from 1 to 60": "يجب أن تكون الأقساط من 1 إلى 60", "Months must be from 0 to 120": "يجب أن تكون الأشهر من 0 إلى 120",
  "Overtime Types": "أنواع العمل الإضافي", "Overtime type": "نوع العمل الإضافي", "Rate": "المعدل", "When it applies": "متى يطبق",
  "Public Holidays": "العطل الرسمية", "Holiday name": "اسم العطلة", "Day": "اليوم", "Add holiday": "إضافة عطلة", "Holiday added": "تمت إضافة العطلة", "Holiday removed": "تمت إزالة العطلة",
  "There is already a holiday on this date": "توجد عطلة في هذا التاريخ مسبقاً", "Remove holiday?": "إزالة العطلة؟",
  "Admin Roles": "أدوار المسؤولين", "Access Control (new)": "التحكم في الوصول (جديد)", "User": "المستخدم", "Admin role": "دور المسؤول", "Support impersonation": "دخول الدعم الفني بالنيابة",
  "lets ZenHR support log in as this user": "يسمح لدعم ZenHR بتسجيل الدخول كهذا المستخدم", "None (employee)": "لا يوجد (موظف)", "Edit user role": "تعديل دور المستخدم",
  "Role saved": "تم حفظ الدور", "You can't change your own role": "لا يمكنك تغيير دورك", "At least one Super Admin must remain": "يجب أن يبقى مدير عام واحد على الأقل",
  "No roles defined": "لا توجد أدوار معرّفة", "Roles": "الأدوار",
  "We're currently migrating role abilities to the new Roles and Permissions page": "نقوم حالياً بنقل صلاحيات الأدوار إلى صفحة الأدوار والصلاحيات الجديدة",
  "Notifications Setup": "إعداد الإشعارات", "Notification": "الإشعار", "Sent to": "يرسل إلى", "On": "مفعّل", "Notification setting saved": "تم حفظ إعداد الإشعار",
  "Security & Privacy (evaluation notes)": "الأمن والخصوصية (ملاحظات التقييم)", "Finding": "الملاحظة", "Severity": "الخطورة", "Ask ZenHR": "اسأل ZenHR",
  "High": "عالية", "Medium": "متوسطة", "Check": "تحقق",
  "Iraq Branch": "فرع العراق", "Reports": "التقارير", "Export CSV": "تصدير CSV", "Back to reports": "العودة إلى التقارير", "Open report": "فتح التقرير",
  "Built-in reports": "التقارير الجاهزة", "Customized Reports Generator": "منشئ التقارير المخصصة", "Dataset": "مجموعة البيانات", "Columns": "الأعمدة", "Filter": "تصفية",
  "Generate": "إنشاء", "Employees": "الموظفون", "Requests": "الطلبات", "Choose at least one column": "اختر عموداً واحداً على الأقل",
  "My reports": "تقاريري", "My leave history": "سجل إجازاتي", "My leave balances": "أرصدة إجازاتي", "Open My Salaries": "فتح رواتبي",
  "Headcount by department": "عدد الموظفين حسب القسم", "Leave balances": "أرصدة الإجازات", "Leave taken this year": "الإجازات المأخوذة هذا العام", "Loans outstanding": "القروض القائمة",
  "Requests by status and type": "الطلبات حسب الحالة والنوع", "Approval turnaround": "زمن إنجاز الموافقات", "New joiners & leavers": "المنضمون والمغادرون الجدد", "Overtime by employee": "العمل الإضافي حسب الموظف",
  "Department": "القسم", "Total": "الإجمالي", "Average hours": "متوسط الساعات", "Approver": "المعتمد", "Decisions": "القرارات", "Fastest (h)": "الأسرع (س)", "Slowest (h)": "الأبطأ (س)", "Waiting now": "بانتظار الآن",
  "Countries & statutory rules": "الدول والقواعد القانونية", "Country": "الدولة", "Currency": "العملة", "Weekend": "عطلة نهاية الأسبوع", "Overtime": "العمل الإضافي",
  "End of service": "نهاية الخدمة", "Social insurance": "التأمينات الاجتماعية", "Income tax": "ضريبة الدخل", "Scheme": "النظام", "Employer": "صاحب العمل",
  "Insurable wage": "الأجر التأميني", "Based on": "على أساس", "No cap": "بلا حد", "Personal exemption (year)": "الإعفاء الشخصي (سنوي)", "Family exemption (year)": "الإعفاء العائلي (سنوي)",
  "Annual taxable income (after exemption)": "الدخل الخاضع للضريبة سنوياً (بعد الإعفاء)", "Leave entitlements": "استحقاقات الإجازات", "Edit in Leave policies": "تعديل في سياسات الإجازات",
  "Government integrations": "التكامل مع الجهات الحكومية", "Integration": "التكامل", "Statutory reports": "التقارير القانونية", "Live link": "ربط مباشر", "Export only": "تصدير فقط",
  "None": "لا يوجد", "Not integrated": "غير مربوط", "Minimum": "الحد الأدنى", "Maximum": "الحد الأقصى", "Branch": "الفرع", "All branches": "كل الفروع",
  "Payroll summary (estimate)": "ملخص الرواتب (تقديري)", "Gross": "الإجمالي", "Net": "الصافي", "Employee SI": "تأمينات الموظف", "Employer SI": "تأمينات صاحب العمل",
  "Statutory reports by branch": "التقارير القانونية حسب الفرع", "ZenHR has no Iraq-specific reports (no social security or tax forms); only generic bank export and journal entries.": "لا توجد في ZenHR تقارير خاصة بالعراق (لا نماذج ضمان اجتماعي أو ضرائب)؛ فقط تصدير بنكي وقيود يومية عامة.",
  "Sunday": "الأحد", "Monday": "الاثنين", "Tuesday": "الثلاثاء", "Wednesday": "الأربعاء", "Thursday": "الخميس", "Friday": "الجمعة", "Saturday": "السبت",
  "of ~25 in ZenHR": "من حوالي 25 في ZenHR", "Active, suspended and terminated employees per department.": "الموظفون النشطون والموقوفون والمنتهية خدمتهم حسب القسم.",
  "Available days per employee and leave type.": "الأيام المتاحة لكل موظف ونوع إجازة.", "Approved time off starting this calendar year.": "الإجازات المعتمدة التي تبدأ هذا العام.",
  "Approved loans with unpaid installments (from the repayment schedules).": "القروض المعتمدة ذات الأقساط غير المدفوعة (من جداول السداد).",
  "Monthly gross, social insurance, income tax and net per employee, in each branch's currency.": "الإجمالي الشهري والتأمينات وضريبة الدخل والصافي لكل موظف بعملة فرعه.",
  "Every request in the system, counted by type and status.": "كل الطلبات في النظام حسب النوع والحالة.", "Average hours between receiving a request and acting on it, per approver.": "متوسط الساعات بين استلام الطلب واتخاذ القرار لكل معتمد.",
  "Hires in the last 12 months and terminated employees.": "التعيينات خلال آخر 12 شهراً والموظفون المنتهية خدمتهم.", "Approved overtime hours and estimated amounts.": "ساعات العمل الإضافي المعتمدة والمبالغ التقديرية.",
  "Employees see only their own records. Payslips are in Payroll → My Salaries.": "يرى الموظفون سجلاتهم فقط. قسائم الرواتب في الرواتب ← رواتبي.",
  "This page is part of the offline demo's evaluation notes. It is not a ZenHR screen.": "هذه الصفحة جزء من ملاحظات التقييم في العرض غير المتصل، وليست شاشة من ZenHR.",
  "ZenHR templates can't route by amount (e.g. loans over X to the CEO); that needs the Automations module.": "لا يمكن لقوالب ZenHR التوجيه حسب المبلغ (مثلاً القروض فوق حد معين إلى الرئيس التنفيذي)؛ يتطلب ذلك وحدة الأتمتة.",
  "ZenHR picks the most specific matching template; this demo uses one template per request type.": "يختار ZenHR القالب الأكثر تحديداً؛ هذا العرض يستخدم قالباً واحداً لكل نوع طلب.",
  "Estimara 2 (Egypt social insurance form) is available in ZenHR's Egypt branch.": "استمارة 2 (نموذج التأمينات الاجتماعية المصري) متاحة في فرع مصر في ZenHR.",
  "Outstanding": "المتبقي", "Paid installments": "أقساط مدفوعة", "Next due": "الاستحقاق التالي", "Hours": "الساعات", "Event": "الحدث", "Joined": "انضم", "Left": "غادر", "Reason": "السبب",
});

/* ===================================================================== */
/* Policy / role overrides                                                */
/* ===================================================================== */
// Defaults captured when this file loads (requests.js has already defined LEAVES / LOANS).
const SET_BASE_LEAVES = JSON.parse(JSON.stringify(LEAVES));
const SET_BASE_LOANS = JSON.parse(JSON.stringify(LOANS));
const SET_BASE_LOANS_BR = JSON.parse(JSON.stringify(LOANS_BRANCH));
const SET_BASE_RULES = Object.fromEntries(Object.entries(BRANCHES).map(([k, b]) => [k, { ...(b.leaveRules || {}) }]));
const SET_BR = () => Object.keys(BRANCHES); // ["EG", "SA", "IQ"]
// Loan rules object for a branch (Egypt uses LOANS; others LOANS_BRANCH[x]).
const setLoansOf = (b) => (b === "EG" ? LOANS : LOANS_BRANCH[b] || {});
const setLeaveEoy = (b, lt) => BRANCHES[b].leaveRules?.[lt] ?? LEAVES[lt]?.eoy ?? 0;
const SET_BASE_ROLES = {}; // userKey -> roles before any override (filled lazily)

// Fixed ZenHR admin roles and what they mean in this demo's permission checks.
const SET_ROLES = ["Super Admin", "HR Admin", "Financial Officer", "Read Only Financial", "Read Only HR", "Roster Shifts Admin", "Recruiter", "Evaluation Admin", "Evaluation Admin (Read Only)"];
const SET_ROLE_MAP = { "Super Admin": "super", "HR Admin": "hr", "Financial Officer": "finance" };
const SET_MANAGED = ["super", "hr", "finance", "officer"];

// Re-apply HR's edits (kept in S) on top of the defaults. Safe to call any number of times.
function applyPolicyOverrides() {
  if (!S) return;
  const po = S.policyOverrides || {};
  // Overrides are keyed by branch: policyOverrides.leaves[EG|SA|IQ][leaveType] = { eoy, attachment }.
  // Entitlement goes to BRANCHES[b].leaveRules (read first by entitlement()); the attachment flag lives on LEAVES (shared by all branches).
  for (const k of Object.keys(SET_BASE_LEAVES)) if (LEAVES[k]) Object.assign(LEAVES[k], SET_BASE_LEAVES[k]);
  for (const b of SET_BR()) {
    BRANCHES[b].leaveRules = { ...SET_BASE_RULES[b] };
    for (const [lt, o] of Object.entries(po.leaves?.[b] || {})) { if (!LEAVES[lt]) continue; if ("eoy" in o) BRANCHES[b].leaveRules[lt] = o.eoy; if ("attachment" in o) LEAVES[lt].attachment = o.attachment; }
  }
  for (const k of Object.keys(SET_BASE_LOANS)) if (LOANS[k]) Object.assign(LOANS[k], SET_BASE_LOANS[k], po.loans?.EG?.[k] || {});
  for (const b of Object.keys(SET_BASE_LOANS_BR)) for (const k of Object.keys(SET_BASE_LOANS_BR[b])) if (LOANS_BRANCH[b]?.[k]) Object.assign(LOANS_BRANCH[b][k], SET_BASE_LOANS_BR[b][k], po.loans?.[b]?.[k] || {});
  for (const u of Object.keys(USERS)) {
    if (!SET_BASE_ROLES[u]) SET_BASE_ROLES[u] = [...(USERS[u].roles || [])];
    const o = S.roleOverrides?.[u];
    if (!o) { USERS[u].roles = [...SET_BASE_ROLES[u]]; continue; }
    const keep = SET_BASE_ROLES[u].filter((r) => !SET_MANAGED.includes(r));
    USERS[u].roles = [...keep, ...(SET_ROLE_MAP[o.role] ? [SET_ROLE_MAP[o.role]] : []), ...(o.officer ? ["officer"] : [])];
  }
}
registerSeed(() => applyPolicyOverrides()); // after Reset: back to defaults
// Runs after core's DOMContentLoaded (this script loads later), so S is loaded: re-apply and re-render.
window.addEventListener("DOMContentLoaded", () => { applyPolicyOverrides(); render(); });

// "People to notify" on approval templates: wrap the engine's actOn so the extra people get a notification
// when a request is finally approved or rejected. (No core change needed; the engine calls actOn by name.)
const setOrigActOn = actOn;
actOn = function (req, ...rest) {
  const before = req.status, cycKind = cycleOf(req).kind;
  setOrigActOn(req, ...rest);
  if (cycKind !== "approval" || before === req.status) return;
  const ev = req.status === "Rejected" ? "reject" : req.status === (TYPES[req.type].approvedStatus || "Approved") ? "approve" : null;
  if (!ev) return;
  for (const n of S.templates[req.type]?.notify || []) {
    if (n.on === ev || n.on === "all") notify(n.u, `${req.serial} — ${typeSingular(req.type)} ${t("for")} ${userName(req.empId)}: ${t(ev === "approve" ? "Approved" : "Rejected")}.`, req.id);
  }
};

/* ===================================================================== */
/* Settings page                                                          */
/* ===================================================================== */
const SET_SECTIONS = [
  ["approvals", "Approvals"], ["leaves", "Leave policies"], ["loans", "Loan policies"], ["overtime", "Overtime types"],
  ["holidays", "Public holidays"], ["users", "Users & roles"], ["notifications", "Notifications setup"], ["countries", "Countries & statutory rules"],
];
const SET_OTHER_PAGES = ["Company Information", "Work Locations", "Departments & Sections", "Job Roles", "Custom Fields", "Shifts & Schedules", "Geolocations", "Salary Components",
  "Social Insurance", "Income Tax", "End of Service", "Disciplinary Rules", "Air Ticket Policies", "Workflow Templates", "Letter Templates", "Document Categories", "Evaluation Settings", "Bank Accounts", "API Keys & Webhooks"];
const setUi = { draft: null };
// Extra settings sections added by other modules: SET_EXTRA[key] = { label, group?, render(q) => html }.
const SET_EXTRA = {};
const registerSettingsSection = (key, def) => { SET_EXTRA[key] = def; };

const slotLabel = (s) => (SLOT_LABEL[s] ? t(SLOT_LABEL[s]) : `${userName(s)} (${t("named")})`);
// Who a slot resolves to, shown next to each step.
const slotWho = (s) => s === "dm" ? t("the requester's manager") : s === "dm2" ? t("the manager's manager") : SLOT[s] ? userName(SLOT[s]({})) : USERS[s] ? userName(s) : "—";
const chainText = (chain) => chain.map((s, i) => `${i + 1}. ${slotLabel(s)}`).join(" → ");

function setNoAccess() {
  return `<section class="glass placeholder"><h2>${ic("lock", 28)}<br>${t("You don't have access to this page")}</h2>
    <p>${t("403 — only HR and Super Admins can open System Preferences. In ZenHR, employees get the same 403 page.")}</p>
    <button class="btn primary" data-act="goto" data-page="dashboard">${t("Back to Home Page")}</button></section>`;
}

registerPage("settings", {
  label: "System Preferences", icon: "settings", nav: false,
  render: (q) => {
    applyPolicyOverrides();
    if (!isHR()) return setNoAccess();
    const sec = SET_SECTIONS.some(([k]) => k === q.sec) || q.sec === "security" || SET_EXTRA[q.sec] ? q.sec : "approvals";
    const link = ([k, l]) => `<a class="${sec === k ? "on" : ""}" href="#/settings?sec=${k}">${esc(t(l))}</a>`;
    const menu = `<nav class="set-menu tile">
      <div class="set-branch">${t("Settings for")} <b>${esc(setBranchName())}</b></div>
      ${SET_SECTIONS.map(link).join("")}
      ${Object.keys(SET_EXTRA).length ? `<div class="set-group">${t("More settings")}</div>${Object.entries(SET_EXTRA).map(([k, d]) => link([k, d.label])).join("")}` : ""}
      <div class="set-group">${t("Evaluation notes")}</div>${link(["security", "Security & privacy"])}
      ${(() => { const rest = SET_OTHER_PAGES.filter((p) => !Object.values(SET_EXTRA).some((d) => d.label === p)); return rest.length ? `<div class="set-group">${t("Other ZenHR settings pages (not in this offline demo)")}</div>
      <ul class="set-other">${rest.map((p) => `<li>${esc(t(p))}</li>`).join("")}</ul>` : ""; })()}
      <div class="note">${t("ZenHR has 65 settings pages; the ones above are the main groups.")}</div></nav>`;
    const body = { approvals: setApprovals, leaves: setLeaves, loans: setLoans, overtime: setOvertime, holidays: setHolidays, users: setUsers, notifications: setNotifs, countries: setCountries, security: setSecurity }[sec]?.(q) ?? SET_EXTRA[sec].render(q);
    return `<div class="set-layout">${menu}<div class="set-main">${body}</div></div>`;
  },
});

/* ---- 1. Approval templates ---- */
function setApprovals() {
  const rows = TYPE_SIDEBAR.filter((k) => TYPES[k]).map((k) => {
    const tpl = S.templates[k], skip = skipFor(k), nt = tpl?.notify || [];
    return [`<b>${esc(typeLabel(k))}</b>`, `<span class="set-chain">${chainFor(k).map((s, i) => `<span>${i + 1}. ${esc(slotLabel(s))}</span>`).join(`<i>→</i>`)}</span>`,
      skip ? `${t("after")} ${skip} ${t("day(s)")}` : `<span class="muted">${t("Off")}</span>`,
      nt.length ? nt.map((n) => esc(userName(n.u))).join(", ") : `<span class="muted">—</span>`,
      tpl ? chip("Edited") : `<span class="chip s-waiting">${t("Default")}</span>`,
      `<a data-act="set-tpl-edit" data-type="${k}">${t("Edit")}</a>`];
  });
  return classicCard({ title: "Approval Templates",
    intro: `<div class="banner info">${ic("info")}<span>${t("ZenHR templates can't route by amount (e.g. loans over X to the CEO); that needs the Automations module.")}</span></div>
      <p class="muted set-intro">${t("One template per request type. Changes apply to new requests at once; requests already in progress keep their steps.")}</p>`,
    body: dataTable(["Request type", "Approval steps", "Auto-skip", "People to notify", "Template", "Actions"], rows) });
}

function setDraftHtml() {
  const d = setUi.draft, k = d.type;
  const inFlight = S.requests.filter((r) => r.type === k && isOpen(r)).length;
  const supers = Object.keys(USERS).filter((u) => isSuper(u));
  const steps = d.chain.map((s, i) => `<div class="set-step"><span class="num">${i + 1}</span><div class="who"><b>${esc(slotLabel(s))}</b><small>→ ${esc(slotWho(s))}</small></div>
      <button class="round" data-act="set-step-move" data-i="${i}" data-d="-1" title="${t("Move up")}" ${i === 0 ? "disabled" : ""}>${ic("up", 14)}</button>
      <button class="round" data-act="set-step-move" data-i="${i}" data-d="1" title="${t("Move down")}" ${i === d.chain.length - 1 ? "disabled" : ""}>${ic("down", 14)}</button>
      <button class="round no" data-act="set-step-rm" data-i="${i}" title="${t("Remove")}">${ic("trash", 14)}</button></div>`).join("")
    || `<div class="empty-state">${t("Add at least one approval step")}</div>`;
  const slotOpts = `<optgroup label="${esc(t("Approver types"))}">${Object.keys(SLOT_LABEL).map((s) => `<option value="${s}">${esc(t(SLOT_LABEL[s]))}</option>`).join("")}</optgroup>
    <optgroup label="${esc(t("Named employees"))}">${activePeople().map((u) => `<option value="${u}">${esc(userName(u))} — ${esc(t(USERS[u].title))}</option>`).join("")}</optgroup>`;
  const evLabel = { approve: "On Approve", reject: "On Reject", all: "All" };
  const ntf = d.notify.map((n, i) => `<div class="set-ntf">${avatar(n.u, "sm")}<span class="grow">${esc(userName(n.u))}</span><span class="chip s-info">${t(evLabel[n.on])}</span>
      <button class="round no" data-act="set-ntf-rm" data-i="${i}" title="${t("Remove")}">${ic("x", 14)}</button></div>`).join("") || `<div class="note">${t("No one is notified besides the requester and approvers.")}</div>`;
  const body = `<div class="form" id="setTplForm">
    <div class="banner warn">${ic("warn")}<span>${t("Changes apply to new requests only.")} ${inFlight} ${t("request(s) already in progress keep their current steps.")}</span></div>
    <div class="section-title">${t("Approval steps")}</div><div class="cycle">${steps}</div>
    <div class="set-add"><select id="setSlot">${slotOpts}</select><button class="btn" data-act="set-step-add">${ic("plus")} ${t("Add step")}</button></div>
    <div class="note">${t("Steps run in order. If the same person comes up twice, ZenHR merges the steps; nobody approves their own request.")}</div>
    <div class="section-title">${t("Skip approver after N days")}</div>
    ${field("Days", `<input type="number" id="setSkip" min="0" max="30" step="1" value="${d.skipDays}">`, false, t("0 = off. When the time passes, the request moves to the next approver; the last one needs an admin override."))}
    <div class="section-title">${t("People to notify")}</div>${ntf}
    <div class="set-add"><select id="setNtfU">${empOptions(activePeople())}</select><select id="setNtfOn">${opts([["approve", "On Approve"], ["reject", "On Reject"], ["all", "All"]], "all", false)}</select><button class="btn" data-act="set-ntf-add">${ic("plus")} ${t("Add")}</button></div>
    <div class="section-title">${t("Admin override")}</div>
    <div class="box">${supers.map((u) => `<div class="set-ntf">${avatar(u, "sm")}<span class="grow">${esc(userName(u))}</span><span class="muted">${t("Super Admin")}</span></div>`).join("")}
      <div class="note">${t("Named admins can force-approve a stuck request from Override Approvals. Shown for information.")}</div></div>
    <div class="section-title">${t("Scope")}</div>
    <div class="box"><dl class="kv">${["Work Location", "Department", "Section", "Business Unit", "Job Role", "Main Project", "Employee"].map((f) => `<dt>${t(f)}</dt><dd>${t("All")}</dd>`).join("")}</dl>
      <div class="note">${t("ZenHR picks the most specific matching template; this demo uses one template per request type.")}</div></div>
    <div class="banner info" style="margin-block-start:14px">${ic("info")}<span>${t("ZenHR templates can't route by amount (e.g. loans over X to the CEO); that needs the Automations module.")}</span></div></div>`;
  return drawer({ title: `${esc(typeLabel(k))}`, chipHtml: S.templates[k] ? chip("Edited") : "", id: "setTplDrawer", body,
    footer: `${S.templates[k] ? `<button class="btn text danger" data-act="set-tpl-reset">${t("Reset to default")}</button>` : ""}<span class="grow"></span><button class="btn" data-act="close">${t("Cancel")}</button><button class="btn primary" data-act="set-tpl-save">${t("Save")}</button>` });
}
// Keep what was typed in the skip box before the drawer is redrawn.
const setSyncDraft = () => { const el = $("#setSkip"); if (el && setUi.draft) setUi.draft.skipDays = el.value; };
const setRedraw = () => { setSyncDraft(); openLayer(setDraftHtml()); };

registerActions({
  "set-tpl-edit": (el) => { const k = el.dataset.type; setUi.draft = { type: k, chain: [...chainFor(k)], skipDays: skipFor(k), notify: [...(S.templates[k]?.notify || [])].map((n) => ({ ...n })) }; openLayer(setDraftHtml()); },
  "set-step-add": () => { const s = $("#setSlot").value, d = setUi.draft; if (d.chain.includes(s)) return toast(t("This approver is already in the chain"), true); d.chain.push(s); setRedraw(); },
  "set-step-rm": (el) => { setUi.draft.chain.splice(+el.dataset.i, 1); setRedraw(); },
  "set-step-move": (el) => { const c = setUi.draft.chain, i = +el.dataset.i, j = i + +el.dataset.d; if (j < 0 || j >= c.length) return; [c[i], c[j]] = [c[j], c[i]]; setRedraw(); },
  "set-ntf-add": () => { const u = $("#setNtfU").value, on = $("#setNtfOn").value, d = setUi.draft; if (!u) return toast(`${t("Employee")} ${t("is required")}`, true);
    const ex = d.notify.find((n) => n.u === u); if (ex) ex.on = on; else d.notify.push({ u, on }); setRedraw(); },
  "set-ntf-rm": (el) => { setUi.draft.notify.splice(+el.dataset.i, 1); setRedraw(); },
  "set-tpl-save": () => {
    setSyncDraft(); const d = setUi.draft, skip = Number(d.skipDays);
    if (!d.chain.length) return toast(t("Add at least one approval step"), true);
    if (!Number.isInteger(skip) || skip < 0 || skip > 30) { $("#setSkip")?.classList.add("invalid"); return toast(t("Enter a whole number of days from 0 to 30"), true); }
    S.templates[d.type] = { chain: [...d.chain], skipDays: skip, notify: d.notify };
    save(); closeLayer(); render(); toast(`${t("Template saved")}: ${typeLabel(d.type)}`);
  },
  "set-tpl-reset": () => { delete S.templates[setUi.draft.type]; save(); closeLayer(); render(); toast(t("Template reset to default")); },
});

/* ---- Branch tabs (shared by leave, loan and country pages) ---- */
const setBrOf = (q) => (BRANCHES[q.b] ? q.b : curBranch().code);
const setBrName = (b) => (S.lang === "ar" ? BRANCHES[b].ar : BRANCHES[b].name);
const setBrTabs = (sec, b) => SET_BR().map((k) => ({ label: BRANCHES[k].name, href: `#/settings?sec=${sec}&b=${k}`, on: k === b }));

/* ---- 2. Leave policies (per branch) ---- */
function setLeaves(q) {
  const b = setBrOf(q);
  const rows = BRANCHES[b].leaves.filter((k) => LEAVES[k]).map((k) => { const x = LEAVES[k];
    return [`${x.icon || ""} <b>${esc(t(k))}</b>`, x.unlimited ? t("Unlimited") : `${setLeaveEoy(b, k)} ${t("Days")}`,
      x.attachment ? `<span class="chip s-approved">${t("Yes")}</span>` : `<span class="muted">${t("No")}</span>`, x.gender ? t(x.gender) : t("Any"),
      x.afterYears ? `${x.afterYears} ${t("years")}` : "—", `<a data-act="set-leave-edit" data-k="${esc(k)}" data-b="${b}">${t("Edit")}</a>`]; });
  return classicCard({ title: "Leave Policies", tabs: setBrTabs("leaves", b),
    body: `<p class="muted set-intro">${esc(setBrName(b))}: ${t("New entitlements apply to balances created from now on and to the time off form; existing balances aren't recalculated (ZenHR uses Balance Corrections for that).")}</p>` +
      dataTable(["Leave type", "Entitlement (days / year)", "Attachment required", "Gender", "Allowed after", "Actions"], rows) })
    + `<section class="classic"><div class="note">${t("Entitlements are per branch. In this offline demo the 'attachment required' flag is shared by all branches.")} ${t("Other rules ZenHR keeps per leave type (not editable here): max streak, max per year, deduction %, pro-rata, carry-over, can exceed balance by N, whether holidays and days off are cut, requestable by employee.")}</div></section>`;
}

/* ---- 3. Loan policies (per branch, in the branch currency) ---- */
function setLoans(q) {
  const b = setBrOf(q), c = BRANCHES[b].currency;
  const rows = Object.entries(setLoansOf(b)).map(([k, x]) => [`<b>${esc(t(k))}</b>`, money(x.min, c), money(x.max, c), x.maxPayments, x.afterMonths, `<a data-act="set-loan-edit" data-k="${esc(k)}" data-b="${b}">${t("Edit")}</a>`]);
  return classicCard({ title: "Loan Policies", tabs: setBrTabs("loans", b),
    body: `<p class="muted set-intro">${esc(setBrName(b))} (${esc(c)}): ${t("Each loan type can be requested once a year. Limits apply to new loan requests at once.")}${b !== "EG" ? ` ${t("KSA and Iraq limits are demo values to confirm.")}` : ""}</p>` +
      dataTable(["Loan type", "Minimum", "Maximum", "Max payments", "Eligible after (months)", "Actions"], rows) });
}

const setPo = () => { S.policyOverrides ||= {}; S.policyOverrides.leaves ||= {}; S.policyOverrides.loans ||= {}; return S.policyOverrides; };
registerActions({
  "set-leave-edit": (el) => {
    const k = el.dataset.k, b = el.dataset.b, x = LEAVES[k];
    confirmModal({ title: `${t("Edit leave policy")}: ${esc(t(k))} · ${esc(setBrName(b))}`, okLabel: t("Save"),
      body: `<div class="form">${x.unlimited ? `<div class="info">${t("Unpaid vacation has no entitlement limit.")}</div>` : field("Entitlement (days / year)", `<input type="number" id="setEoy" min="0" max="365" step="1" value="${setLeaveEoy(b, k)}">`, true)}
        <label class="set-check"><input type="checkbox" id="setAtt" ${x.attachment ? "checked" : ""}> ${t("Attachment required")}</label></div>`,
      onOk: (m) => {
        const o = { attachment: $("#setAtt", m).checked };
        if (!x.unlimited) { const n = Number($("#setEoy", m).value); if ($("#setEoy", m).value === "" || !Number.isInteger(n) || n < 0 || n > 365) { $("#setEoy", m).classList.add("invalid"); toast(t("Enter a number of days from 0 to 365"), true); return false; } o.eoy = n; }
        (setPo().leaves[b] ||= {})[k] = o;
        // The attachment flag is shared by all branches: keep every branch's saved value in step.
        for (const br of Object.keys(S.policyOverrides.leaves)) if (S.policyOverrides.leaves[br][k]) S.policyOverrides.leaves[br][k].attachment = o.attachment;
        applyPolicyOverrides(); save(); render(); toast(t("Policy saved"));
      } });
  },
  "set-loan-edit": (el) => {
    const k = el.dataset.k, b = el.dataset.b, x = setLoansOf(b)[k], c = BRANCHES[b].currency;
    const inp = (id, v, min, max) => `<input type="number" id="${id}" min="${min}" max="${max}" step="1" value="${v}">`;
    confirmModal({ title: `${t("Edit loan policy")}: ${esc(t(k))} · ${esc(setBrName(b))}`, okLabel: t("Save"),
      body: `<div class="form"><div class="row2">${field(`${t("Minimum")} (${c})`, inp("setMin", x.min, 1, 1e9), true)}${field(`${t("Maximum")} (${c})`, inp("setMax", x.max, 1, 1e9), true)}</div>
        <div class="row2">${field("Max payments", inp("setPay", x.maxPayments, 1, 60), true)}${field("Eligible after (months)", inp("setAfter", x.afterMonths, 0, 120), true)}</div><div class="set-merr"></div></div>`,
      onOk: (m) => {
        const g = (id) => Number($(id, m).value), [mn, mx, py, af] = [g("#setMin"), g("#setMax"), g("#setPay"), g("#setAfter")], errs = [];
        if (!(mn > 0)) errs.push(t("Minimum must be more than 0"));
        if (!(mx >= mn)) errs.push(t("Minimum can't be more than the maximum"));
        if (!Number.isInteger(py) || py < 1 || py > 60) errs.push(t("Payments must be from 1 to 60"));
        if (!Number.isInteger(af) || af < 0 || af > 120) errs.push(t("Months must be from 0 to 120"));
        if (errs.length) { $(".set-merr", m).innerHTML = errs.map((e) => `<div class="err">${esc(e)}</div>`).join(""); return false; }
        (setPo().loans[b] ||= {})[k] = { min: mn, max: mx, maxPayments: py, afterMonths: af }; applyPolicyOverrides(); save(); render(); toast(t("Policy saved"));
      } });
  },
});

/* ---- 4. Overtime types (read-only) ---- */
function setOvertime() {
  const rows = [["Weekday Day", "1.35x", "Working days, 07:00–19:00"], ["Weekday Night", "1.7x", "Working days, 19:00–07:00"],
    ["Weekend / Holiday", "2.0x", "Friday, Saturday and public holidays"], ["Weekend with compensatory leave", "1.0x", "Paid at the normal rate; the employee also earns compensatory leave"]]
    .map(([a, b, c]) => [`<b>${esc(t(a))}</b>`, `<span class="chip s-info">${b}</span>`, esc(t(c))]);
  return classicCard({ title: "Overtime Types", intro: `<p class="muted set-intro">${t("Egypt labour law rates as configured in the ZenHR demo. Read-only in this offline demo.")} ${t("KSA")}: ${esc(t(BRANCHES.SA.overtime.label))}. ${t("Iraq")}: ${esc(t(BRANCHES.IQ.overtime.label))}. <a href="#/settings?sec=countries">${t("Countries & statutory rules")}</a></p>`,
    body: dataTable(["Overtime type", "Rate", "When it applies"], rows) });
}

/* ---- 5. Public holidays ---- */
function setHolidays() {
  const list = [...(S.holidays || [])].sort((a, b) => a.date.localeCompare(b.date));
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const rows = list.map((h) => [fmtDate(h.date), t(days[parseDate(h.date).getDay()]), `<b>${esc(t(h.name))}</b>`, `<a class="danger-link" data-act="set-hol-rm" data-date="${h.date}">${t("Remove")}</a>`]);
  return classicCard({ title: "Public Holidays",
    intro: `<p class="muted set-intro">${t("Holidays aren't counted in time off requests and overtime on them is paid 2.0x.")}</p>
      <form class="form set-inline" id="setHolForm" onsubmit="return false">${field("Date", `<input type="date" name="date">`, true)}${field("Holiday name", `<input name="name" maxlength="60">`, true)}<button class="btn primary" data-act="set-hol-add">${ic("plus")} ${t("Add holiday")}</button></form>`,
    body: dataTable(["Date", "Day", "Holiday name", "Actions"], rows) });
}
registerActions({
  "set-hol-add": () => {
    const f = $("#setHolForm"), fe = formErrors(f);
    fe.need("date", "Date"); fe.need("name", "Holiday name");
    if (fe.v("date") && (S.holidays || []).some((h) => h.date === fe.v("date"))) fe.bad("date", t("There is already a holiday on this date"));
    if (fe.errors.length) return;
    (S.holidays ||= []).push({ date: fe.v("date"), name: fe.v("name") }); save(); render(); toast(t("Holiday added"));
  },
  "set-hol-rm": (el) => confirmModal({ title: t("Remove holiday?"), text: fmtDate(el.dataset.date), okLabel: t("Remove"), okClass: "danger",
    onOk: () => { S.holidays = (S.holidays || []).filter((h) => h.date !== el.dataset.date); save(); render(); toast(t("Holiday removed")); } }),
});

/* ---- 6. Users & roles ---- */
const adminRoleOf = (u) => S.roleOverrides?.[u]?.role ?? (hasRole("super", u) ? "Super Admin" : hasRole("hr", u) ? "HR Admin" : hasRole("finance", u) ? "Financial Officer" : "");
const scopeOf = (u) => S.roleOverrides?.[u]?.scope || `Branch: ${branchOf(u).name}`;
const setScopes = () => [...Object.values(BRANCHES).map((b) => `Branch: ${b.name}`), "Site: Head Office", ...[...new Set(Object.values(USERS).map((x) => x.dept))].map((d) => `Department: ${d}`), "Subordinate of: Mohammad Magdy"];

function setUsers() {
  const tab = route.q?.rt === "ac" ? "ac" : "admin";
  const tabs = [{ label: "Admin Roles", href: "#/settings?sec=users", on: tab === "admin" }, { label: "Access Control (new)", href: "#/settings?sec=users&rt=ac", on: tab === "ac", count: 0 }];
  const banner = `<div class="banner warn">${ic("warn")}<span>${t("We're currently migrating role abilities to the new Roles and Permissions page")}</span></div>`;
  if (tab === "ac") return classicCard({ title: "Users & roles", tabs, intro: banner,
    body: dataTable(["Roles", "Users", "Actions"], [], "No roles defined") + `<div class="info" style="margin-block-start:12px">${t("The new Access Control page had 0 roles in the ZenHR demo: the permission model is in transition. Ask ZenHR for the migration date and whether custom roles are included.")}</div>` });
  const users = Object.keys(USERS).filter((u) => USERS[u].login);
  const rows = users.map((u) => {
    const r = adminRoleOf(u), imp = !!S.supportAccess?.[u];
    return [empCell(u), esc(t(USERS[u].title)), r ? `<span class="chip s-info">${esc(t(r))}</span>` : `<span class="muted">${t("None (employee)")}</span>`, r ? esc(t(scopeOf(u))) : "—",
      hasRole("officer", u) ? t("Yes") : `<span class="muted">${t("No")}</span>`,
      `<label class="set-switch" title="${esc(t("lets ZenHR support log in as this user"))}"><input type="checkbox" data-act="set-imp" data-u="${u}" ${imp ? "checked" : ""}><i></i></label>`,
      `<a data-act="set-role-edit" data-u="${u}">${t("Edit")}</a>`];
  });
  return classicCard({ title: "Users & roles", tabs, intro: banner + `<p class="muted set-intro">${t("Admin roles are a fixed list; each can be limited to a branch, site, department, section, main project or subordinates. Support impersonation lets ZenHR support log in as this user; it is off by default.")}</p>`,
    body: dataTable(["User", "Job Role", "Admin role", "Scope", "Approvals Officer", "Support impersonation", "Actions"], rows)
      + `<div class="note">${t("In this offline demo, approver slots stay with the named people (Financial Officer = Bahgat Medhat, Approvals Officer / HR Admin = Salim Al Harbi). Roles change what each user can open.")}</div>` });
}
registerActions({
  "set-imp": (el) => { const u = el.dataset.u; (S.supportAccess ||= {})[u] = el.checked; save(); toast(el.checked ? `${t("ZenHR support can now log in as")} ${userName(u)}` : `${t("Support impersonation turned off for")} ${userName(u)}`); },
  "set-role-edit": (el) => {
    const u = el.dataset.u;
    if (u === me()) return toast(t("You can't change your own role"), true);
    confirmModal({ title: `${t("Edit user role")}: ${esc(userName(u))}`, okLabel: t("Save"),
      body: `<div class="form">${field("Admin role", `<select id="setRole">${opts([["", "None (employee)"], ...SET_ROLES], adminRoleOf(u), false)}</select>`, false,
          t("Super Admin, HR Admin and Financial Officer change access in this demo; the other roles are shown for completeness."))}
        ${field("Scope", `<select id="setScope">${opts(setScopes(), scopeOf(u), false)}</select>`)}
        <label class="set-check"><input type="checkbox" id="setOff" ${hasRole("officer", u) ? "checked" : ""}> ${t("Approvals Officer")}</label></div>`,
      onOk: (m) => {
        const o = { role: $("#setRole", m).value, scope: $("#setScope", m).value, officer: $("#setOff", m).checked };
        const prev = S.roleOverrides?.[u];
        (S.roleOverrides ||= {})[u] = o; applyPolicyOverrides();
        if (!Object.keys(USERS).some((x) => isSuper(x))) { if (prev) S.roleOverrides[u] = prev; else delete S.roleOverrides[u]; applyPolicyOverrides(); toast(t("At least one Super Admin must remain"), true); return false; }
        save(); render(); toast(t("Role saved"));
      } });
  },
});

/* ---- 7. Notifications setup ---- */
const SET_NOTIFS = [
  ["probation", "Probation period ending", "HR & direct manager", true], ["contract", "Contract expiry / renewal", "HR", true], ["insurance", "Insurance expiry", "HR", true],
  ["documents", "Documents expiry (ID, passport, permits)", "HR & employee", true], ["birthdays", "Birthdays", "Everyone", true], ["anniversaries", "Work anniversaries", "Everyone", true],
  ["termination", "Employee termination", "HR & direct manager", true], ["tasks", "Tasks assigned / due", "Assignee", true], ["resumption", "Vacation resumption due", "HR & direct manager", true],
  ["mobile", "Suspicious mobile logins", "Employee & HR", true], ["balance", "Leave balance adjustments", "Employee", true], ["recurring", "Recurring transactions expiry", "Financial Officer", true],
  ["punch", "Punch alerts (missed clock in / out)", "Employee", false],
];
const notifOn = (k) => (S.notifSettings && k in S.notifSettings ? S.notifSettings[k] : SET_NOTIFS.find((n) => n[0] === k)[3]);
function setNotifs() {
  const rows = SET_NOTIFS.map(([k, l, to]) => [`<b>${esc(t(l))}</b>`, esc(t(to)), `<label class="set-switch"><input type="checkbox" data-act="set-notif" data-k="${k}" ${notifOn(k) ? "checked" : ""}><i></i></label> <span class="muted">${notifOn(k) ? t("On") : t("Off")}</span>`]);
  return classicCard({ title: "Notifications Setup", intro: `<p class="muted set-intro">${t("Choose which automatic notifications ZenHR sends (email, in-app and mobile).")}</p>`,
    body: dataTable(["Notification", "Sent to", "Status"], rows) });
}
registerActions({ "set-notif": (el) => { (S.notifSettings ||= {})[el.dataset.k] = el.checked; save(); render(); toast(t("Notification setting saved")); } });

/* ---- Countries & statutory rules (from countries.js BRANCHES) ---- */
const setBranchName = () => (S.lang === "ar" ? curBranch().ar : curBranch().name);
const SET_GOV_CLASS = { "Live link": "s-approved", "Export only": "s-pending", "None": "s-rejected", "Not integrated": "s-waiting" };
const setPct = (n) => `${+(n * 100).toFixed(2)}%`;
const setNum = (n) => (n === Infinity ? "∞" : Number(n).toLocaleString("en-US"));
const SET_DOW = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
function setCountries(q) {
  const b = setBrOf(q), B = BRANCHES[b], si = B.socialInsurance, tx = B.incomeTax, c = B.currency;
  const siRows = si ? [[esc(t(si.label)), setPct(si.employee), setPct(si.employer), si.max === Infinity && !si.min ? t("No cap") : `${setNum(si.min || 0)} – ${setNum(si.max)} ${c}`, esc(t(si.base || ""))]] : [];
  if (si && "nonNationalEmployer" in si) siRows.push([`${t("Non-Saudi employees")}`, setPct(si.nonNationalEmployee || 0), setPct(si.nonNationalEmployer || 0), "—", "—"]);
  let prev = 0;
  const brRows = tx ? tx.brackets.map(([upTo, rate]) => { const r = [`${setNum(prev)} – ${setNum(upTo)} ${c}`, setPct(rate)]; prev = upTo; return r; }) : [];
  const lvRows = B.leaves.filter((k) => LEAVES[k]).map((k) => [`${LEAVES[k].icon || ""} ${esc(t(k))}`, LEAVES[k].unlimited ? t("Unlimited") : `${setLeaveEoy(b, k)} ${t("Days")}`, LEAVES[k].gender ? t(LEAVES[k].gender) : t("Any")]);
  const govRows = (B.gov || []).map((g) => [`<b>${esc(t(g.name))}</b>`, `<span class="chip ${SET_GOV_CLASS[g.status] || "s-waiting"}">${esc(t(g.status))}</span>`, esc(t(g.detail || "—"))]);
  const isCur = b === curBranch().code;
  return classicCard({ title: "Countries & statutory rules", tabs: setBrTabs("countries", b),
    body: `${B.verify ? `<div class="banner warn">${ic("warn")}<span>${esc(t(B.verify))}</span></div>` : ""}
      <div class="box set-bsum"><h3><span class="set-flag" style="background:${B.flag}"></span>${esc(setBrName(b))} ${isCur ? chip("Active") : ""}</h3><dl class="kv">
        <dt>${t("Country")}</dt><dd>${esc(t(B.country))}</dd><dt>${t("Currency")}</dt><dd>${esc(c)}${B.secondCurrency ? " + " + esc(B.secondCurrency) : ""}</dd>
        <dt>${t("Weekend")}</dt><dd>${(B.weekend || []).map((d) => t(SET_DOW[d])).join(", ")}</dd>
        <dt>${t("Overtime")}</dt><dd>${esc(t(B.overtime?.label || "—"))}</dd><dt>${t("End of service")}</dt><dd>${esc(t(B.endOfService?.label || "—"))}</dd></dl></div>
      <div class="section-title">${t("Social insurance")}</div>${dataTable(["Scheme", "Employee", "Employer", "Insurable wage", "Based on"], siRows)}${si?.note ? `<div class="note">${esc(t(si.note))}</div>` : ""}
      <div class="section-title">${t("Income tax")}</div>${tx ? `<div class="box"><dl class="kv"><dt>${t("Scheme")}</dt><dd>${esc(t(tx.label))}</dd><dt>${t("Personal exemption (year)")}</dt><dd>${setNum(tx.exemption || 0)} ${c}</dd>${tx.familyExemption ? `<dt>${t("Family exemption (year)")}</dt><dd>${setNum(tx.familyExemption)} ${c}</dd>` : ""}</dl></div>
        ${dataTable(["Annual taxable income (after exemption)", "Rate"], brRows)}` : `<div class="info">${t("No personal income tax in this branch (ZenHR's KSA branch has no Tax page).")}</div>`}
      <div class="section-title">${t("Leave entitlements")}</div>${dataTable(["Leave type", "Entitlement (days / year)", "Gender"], lvRows)}
      <div class="note"><a href="#/settings?sec=leaves&b=${b}">${t("Edit in Leave policies")}</a></div>
      <div class="section-title">${t("Government integrations")}</div>${dataTable(["Integration", "Status", "Details"], govRows)}
      <div class="section-title">${t("Statutory reports")}</div><div class="box">${(B.reports || []).map((r) => `<span class="chip s-info set-rchip">${esc(t(r))}</span>`).join(" ") || "—"}</div>
      <div class="info" style="margin-block-start:14px">${t("Each branch keeps its own approval templates, leave rules and payroll settings. Approval templates on these pages are shared by the whole offline demo. Decide early whether each hospital is a branch or a site; it is hard to change later. Rates are demo values: confirm them with a local payroll / tax advisor.")}</div>` });
}

/* ---- 8. Security & privacy (evaluation notes, not a ZenHR screen) ---- */
const SET_FINDINGS = [
  ["High", "Approvers receive the requester's full personal file", "The approvals data sent to an approver's browser includes national ID, passport number, religion, date of birth, marital status, personal email, mobile, address and residence-permit numbers. The screen shows only name and job.", "Can the approvals data be cut down to what an approver needs? When will that ship?"],
  ["Medium", "Third-party trackers inside the HR app", "Hotjar (session recording), Google tag tools, Planhat (customer analytics) and a Freshworks widget load inside the app.", "Do these run on live customer accounts? Does Hotjar mask every field? Are they covered by the DPA, and can we switch them off?"],
  ["High", "Rejection reason is optional", "Tested live and confirmed in the code: an approver can reject with no reason, so the employee gets no explanation.", "Can a reason be made mandatory per request type? Is it a setting or a product change?"],
  ["High", "Termination without approval", "Termination isn't a request type that can have an approval chain, so any HR admin can end someone's employment alone.", "Can termination need a second sign-off, or be limited to named admins?"],
  ["Medium", "Permissions mid-migration", "A banner says role abilities are moving to a new Roles and Permissions page, which has 0 roles. Admin roles are a fixed list today.", "What is the migration date? Will custom roles be included, with per-field access?"],
  ["Medium", "Support impersonation", "Each user has a toggle that lets ZenHR support log in as them (off by default).", "Is every support login logged and visible to us? Who at ZenHR can use it?"],
  ["Check", "Statutory values are entered by hand", "Social insurance and tax rates are dated records in settings.", "Will ZenHR update them when the law changes, and how fast? Put it in the contract."],
];
function setSecurity() {
  const sev = { High: "s-rejected", Medium: "s-pending", Check: "s-info" };
  return `<div class="banner risk">${ic("warn")}<span><b>${t("This page is part of the offline demo's evaluation notes. It is not a ZenHR screen.")}</b></span></div>
    ${classicCard({ title: "Security & Privacy (evaluation notes)", body: `<div class="set-findings">${SET_FINDINGS.map(([s, title, what, ask]) =>
      `<div class="set-finding"><span class="chip ${sev[s]}">${t(s)}</span><div><h3>${esc(t(title))}</h3><p>${esc(t(what))}</p><div class="set-ask"><b>${t("Ask ZenHR")}:</b> ${esc(t(ask))}</div></div></div>`).join("")}</div>` })}`;
}

/* ===================================================================== */
/* Reports page                                                           */
/* ===================================================================== */
const repUi = { ds: "employees", cols: null, f1: "", f2: "", ran: false };
const h1 = (ms) => +(ms / 3600000).toFixed(1);
const bars = (items, unit = "") => {
  const max = Math.max(1, ...items.map((x) => x[1]));
  return `<div class="rep-bars">${items.map(([l, v]) => `<div class="rep-row"><span class="lbl">${esc(l)}</span><span class="rep-bar"><i style="inline-size:${(v / max) * 100}%"></i></span><b>${v}${unit}</b></div>`).join("")}</div>`;
};
const empStatus = (u) => S.employment?.[u]?.status || "Active";
const year = () => today().getFullYear();
const brCode = (u) => USERS[u]?.branch || "EG";
const inBr = (u, f) => !f || brCode(u) === f;
// Sum money by currency: { EGP: 100, SAR: 5 } -> "100.00 EGP · 5.00 SAR"
const byCur = (pairs) => { const m = {}; pairs.forEach(([c, v]) => (m[c] = (m[c] || 0) + v)); return Object.entries(m).map(([c, v]) => money(v, c)).join(" · ") || "—"; };

// Each report returns { headers, rows (plain values, used for CSV), cells? (HTML for the table), chart? }.
const REPORTS = {
  headcount: { title: "Headcount by department", desc: "Active, suspended and terminated employees per department.", branch: true, build: (f) => {
    const by = {}; Object.keys(USERS).filter((u) => inBr(u, f)).forEach((u) => { const d = USERS[u].dept; const s = empStatus(u); (by[d] ||= { Active: 0, Suspended: 0, Terminated: 0 })[s] = (by[d][s] || 0) + 1; });
    const rows = Object.entries(by).sort().map(([d, c]) => [t(d), c.Active, c.Suspended, c.Terminated, c.Active + c.Suspended]);
    return { headers: ["Department", "Active", "Suspended", "Terminated", "Headcount"], rows, chart: bars(rows.map((r) => [r[0], r[4]])) }; } },
  balances: { title: "Leave balances", desc: "Available days per employee and leave type.", branch: true, build: (f) => {
    const brs = f ? [f] : SET_BR();
    const types = [...new Set(brs.flatMap((b) => BRANCHES[b].leaves))].filter((k) => LEAVES[k] && !LEAVES[k].unlimited && !LEAVES[k].gender && !LEAVES[k].afterYears);
    const rows = Object.keys(USERS).filter((u) => empStatus(u) !== "Terminated" && inBr(u, f)).map((u) => [USERS[u].no, userName(u), t(branchOf(u).name), ...types.map((k) => (branchOf(u).leaves.includes(k) ? num3(balanceOf(u, k).available) : "—"))]);
    return { headers: ["Employee No.", "Employee", "Branch", ...types], rows }; } },
  leavetaken: { title: "Leave taken this year", desc: "Approved time off starting this calendar year.", build: () => {
    const by = {}; S.requests.filter((r) => r.type === "timeoff" && r.status === "Approved" && parseDate(r.fields.from).getFullYear() === year())
      .forEach((r) => { const k = `${r.empId}|${r.fields.leaveType}`; (by[k] ||= { u: r.empId, lt: r.fields.leaveType, n: 0, d: 0 }); by[k].n++; by[k].d += r.fields.days; });
    const rows = Object.values(by).map((x) => [userName(x.u), t(x.lt), x.n, num3(x.d)]);
    const per = {}; Object.values(by).forEach((x) => (per[userName(x.u)] = (per[userName(x.u)] || 0) + x.d));
    return { headers: ["Employee", "Leave type", "Requests", "Days"], rows, chart: rows.length ? bars(Object.entries(per).map(([k, v]) => [k, +v.toFixed(1)]), " d") : "" }; } },
  loans: { title: "Loans outstanding", desc: "Approved loans with unpaid installments (from the repayment schedules).", branch: true, build: (f) => {
    const rows = S.requests.filter((r) => r.type === "loan" && r.status === "Approved" && r.fields.schedule && inBr(r.empId, f)).map((r) => {
      const s = r.fields.schedule, unpaid = s.filter((p) => p.status !== "Paid"), out = unpaid.reduce((a, p) => a + p.amount, 0), c = currencyOf(r.empId);
      return [r.serial, userName(r.empId), t(branchOf(r.empId).name), t(r.fields.loanType), money(r.fields.amount, c), `${s.length - unpaid.length} / ${s.length}`, money(out, c), unpaid[0] ? fmtDate(unpaid[0].date) : "—", out, c];
    }).filter((r) => r[8] > 0);
    return { headers: ["Serial Number", "Employee", "Branch", "Loan type", "Amount", "Paid installments", "Outstanding", "Next due"], rows: rows.map((r) => r.slice(0, 8)),
      chart: rows.length ? `<div class="kpis"><div class="kpi"><small>${t("Total outstanding")}</small><b>${byCur(rows.map((r) => [r[9], r[8]]))}</b></div><div class="kpi"><small>${t("Loans")}</small><b>${rows.length}</b></div></div>` : "" }; } },
  payroll: { title: "Payroll summary (estimate)", desc: "Monthly gross, social insurance, income tax and net per employee, in each branch's currency.", branch: true, build: (f) => {
    const rows = Object.keys(USERS).filter((u) => empStatus(u) !== "Terminated" && inBr(u, f)).map((u) => {
      const x = USERS[u], c = currencyOf(u), gross = (x.basic || 0) + (x.housing || 0) + (x.transport || 0);
      const si = socialInsurance(u, (x.basic || 0) + (x.housing || 0)), tax = incomeTaxMonthly(u, gross - si.employee);
      const n2 = (v) => Number(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      return [x.no, userName(u), t(branchOf(u).name), c, n2(gross), n2(si.employee), n2(si.employer), n2(tax), n2(gross - si.employee - tax), c, gross, si.employer];
    });
    return { headers: ["Employee No.", "Employee", "Branch", "Currency", "Gross", "Employee SI", "Employer SI", "Income tax", "Net"], rows: rows.map((r) => r.slice(0, 9)),
      chart: rows.length ? `<div class="kpis"><div class="kpi"><small>${t("Gross payroll / month")}</small><b>${byCur(rows.map((r) => [r[9], r[10]]))}</b></div><div class="kpi"><small>${t("Employer social insurance / month")}</small><b>${byCur(rows.map((r) => [r[9], r[11]]))}</b></div></div><div class="note">${t("Estimate from salary components and the branch rules in Countries & statutory rules; the Payroll module holds the actual salary batches.")}</div>` : "" }; } },
  requests: { title: "Requests by status and type", desc: "Every request in the system, counted by type and status.", build: () => {
    const sts = ["Pending", "Approved", "Rejected", "Withdrawn", "Cancelled", "Request to Cancel"];
    const rows = TYPE_SIDEBAR.filter((k) => TYPES[k]).map((k) => { const rs = S.requests.filter((r) => r.type === k); return [typeLabel(k), ...sts.map((s) => rs.filter((r) => r.status === s).length), rs.length]; }).filter((r) => r[r.length - 1] > 0);
    return { headers: ["Type", ...sts, "Total"], rows, chart: bars(rows.map((r) => [r[0], r[r.length - 1]])) }; } },
  turnaround: { title: "Approval turnaround", desc: "Average hours between receiving a request and acting on it, per approver.", build: () => {
    const by = {};
    S.requests.forEach((r) => r.cycles.forEach((c) => c.steps.forEach((s) => {
      const x = (by[s.userId] ||= { hrs: [], waiting: 0, skipped: 0 });
      if (["Approved", "Rejected"].includes(s.status) && s.receivedAt && s.actionAt && !s.overrideBy) x.hrs.push(Math.max(0, s.actionAt - s.receivedAt));
      if (s.status === "Pending") x.waiting++;
      if (s.status === "Was skipped") x.skipped++;
    })));
    const rows = Object.entries(by).map(([u, x]) => { const avg = x.hrs.length ? h1(x.hrs.reduce((a, b) => a + b, 0) / x.hrs.length) : 0;
      return [userName(u), x.hrs.length, x.hrs.length ? avg : "—", x.hrs.length ? h1(Math.min(...x.hrs)) : "—", x.hrs.length ? h1(Math.max(...x.hrs)) : "—", x.waiting, x.skipped]; });
    return { headers: ["Approver", "Decisions", "Average hours", "Fastest (h)", "Slowest (h)", "Waiting now", "Was skipped"], rows,
      chart: bars(rows.filter((r) => r[1]).map((r) => [r[0], r[2]]), " h") }; } },
  joiners: { title: "New joiners & leavers", desc: "Hires in the last 12 months and terminated employees.", branch: true, build: (f) => {
    const since = relIso(-365), rows = [];
    Object.keys(USERS).filter((u) => inBr(u, f)).forEach((u) => { if (USERS[u].joined >= since) rows.push([userName(u), t("Joined"), fmtDate(USERS[u].joined), t(USERS[u].dept), S.extraUsers?.[u] ? t("Added in this demo") : ""]); });
    Object.entries(S.employment || {}).forEach(([u, e]) => { if (e.status === "Terminated" && USERS[u] && inBr(u, f)) rows.push([userName(u), t("Left"), fmtDate(e.terminationDate || e.date || e.lastDay || e.on), t(USERS[u].dept), t(e.reason || "")]); });
    const byYear = {}; Object.keys(USERS).filter((u) => inBr(u, f)).map((u) => USERS[u]).forEach((x) => (byYear[x.joined.slice(0, 4)] = (byYear[x.joined.slice(0, 4)] || 0) + 1));
    return { headers: ["Employee", "Event", "Date", "Department", "Reason"], rows, chart: `<div class="note">${t("Joiners by year")}</div>` + bars(Object.entries(byYear).sort()) }; } },
  overtime: { title: "Overtime by employee", desc: "Approved overtime hours and estimated amounts.", branch: true, build: (f) => {
    const by = {}; S.requests.filter((r) => r.type === "overtime" && r.status === "Approved" && inBr(r.empId, f)).forEach((r) => { const x = (by[r.empId] ||= { n: 0, h: 0, a: 0 }); x.n++; x.h += r.fields.hours; x.a += r.fields.amount; });
    const rows = Object.entries(by).map(([u, x]) => [userName(u), x.n, +x.h.toFixed(2), money(x.a, currencyOf(u))]);
    return { headers: ["Employee", "Requests", "Hours", "Amount"], rows, chart: rows.length ? bars(rows.map((r) => [r[0], r[2]]), " h") : "" }; } },
  myleave: { mine: true, title: "My leave history", build: () => {
    const rows = S.requests.filter((r) => r.type === "timeoff" && r.empId === me()).map((r) => [r.serial, t(r.fields.leaveType), fmtDate(r.fields.from), fmtDate(r.fields.to), num3(r.fields.days), t(r.status)]);
    return { headers: ["Serial Number", "Leave type", "From", "To", "Days", "Status"], rows }; } },
};
const canReports = () => isHR() || isFinance();

// Custom generator datasets.
const REP_DATASETS = {
  employees: { label: "Employees", cols: {
    "Employee No.": (u) => USERS[u].no, "Employee": (u) => userName(u), "Job Role": (u) => t(USERS[u].title), "Department": (u) => t(USERS[u].dept), "Section": (u) => t(USERS[u].section),
    "Direct Manager": (u) => (USERS[u].dm ? userName(USERS[u].dm) : "—"), "Joined": (u) => USERS[u].joined, "Nationality": (u) => t(USERS[u].nationality), "Gender": (u) => t(USERS[u].gender),
    "Status": (u) => t(empStatus(u)), "Basic Salary": (u) => USERS[u].basic, "Housing": (u) => USERS[u].housing, "Transportation": (u) => USERS[u].transport,
    "Total package": (u) => (USERS[u].basic || 0) + (USERS[u].housing || 0) + (USERS[u].transport || 0) },
    items: () => Object.keys(USERS), def: ["Employee No.", "Employee", "Job Role", "Department", "Status"],
    f1: { label: "Department", options: () => [...new Set(Object.values(USERS).map((x) => x.dept))], test: (u, v) => USERS[u].dept === v },
    f2: { label: "Status", options: () => ["Active", "Suspended", "Terminated"], test: (u, v) => empStatus(u) === v } },
  requests: { label: "Requests", cols: {
    "Serial Number": (r) => r.serial, "Type": (r) => typeLabel(r.type), "Employee": (r) => userName(r.empId), "Department": (r) => t(USERS[r.empId]?.dept || ""),
    "Status": (r) => t(r.status), "Date Requested": (r) => fmtDateTime(r.createdAt), "Current approver": (r) => (currentStep(r) ? userName(currentStep(r).userId) : "—"),
    "Approval steps": (r) => cycleOf(r).steps.length, "Notes": (r) => r.notes || "" },
    items: () => S.requests, def: ["Serial Number", "Type", "Employee", "Status", "Date Requested"],
    f1: { label: "Type", options: () => TYPE_SIDEBAR.filter((k) => TYPES[k]).map((k) => [k, TYPES[k].label]), test: (r, v) => r.type === v },
    f2: { label: "Status", options: () => ["Pending", "Approved", "Rejected", "Withdrawn", "Cancelled", "Request to Cancel"], test: (r, v) => r.status === v } },
};
function repCustomData() {
  const ds = REP_DATASETS[repUi.ds], cols = repUi.cols || ds.def;
  const items = ds.items().filter((x) => (!repUi.f1 || ds.f1.test(x, repUi.f1)) && (!repUi.f2 || ds.f2.test(x, repUi.f2)));
  return { headers: cols, rows: items.map((x) => cols.map((c) => ds.cols[c](x))) };
}

function repMine() {
  const bal = Object.keys(LEAVES).filter((k) => !LEAVES[k].unlimited && S.balances?.[me()]?.[k]).map((k) => [t(k), num3(balanceOf(me(), k).available), num3(balanceOf(me(), k).eoy)]);
  const d = REPORTS.myleave.build();
  return classicCard({ title: "My reports", actions: `<button class="btn" data-act="rep-csv" data-r="myleave">${ic("export")} ${t("Export CSV")}</button><button class="btn primary" data-act="goto" data-page="payroll">${ic("payroll")} ${t("Open My Salaries")}</button>`,
    intro: `<p class="muted set-intro">${t("Employees see only their own records. Payslips are in Payroll → My Salaries.")}</p>`,
    body: `<div class="section-title">${t("My leave history")}</div>${dataTable(d.headers, d.rows.map((r) => [...r.slice(0, 5), chip(S.requests.find((x) => x.serial === r[0])?.status || r[5])]))}
      <div class="section-title">${t("My leave balances")}</div>${dataTable(["Leave type", "Available Balance", "Up to End of Year"], bal)}` });
}

registerPage("reports", {
  label: "Reports", icon: "reports", order: 10,
  render: (q) => {
    if (!canReports()) return repMine();
    if (q.r && REPORTS[q.r] && !REPORTS[q.r].mine) {
      const R = REPORTS[q.r], f = R.branch && BRANCHES[q.b] ? q.b : "", d = R.build(f);
      const pills = R.branch ? `<div class="pills rep-pills">${[["", "All branches"], ...SET_BR().map((b) => [b, BRANCHES[b].name])].map(([b, l]) =>
        `<a class="pill ${b === f ? "on" : ""}" href="#/reports?r=${q.r}${b ? `&b=${b}` : ""}">${esc(t(l))}</a>`).join("")}</div>` : "";
      return classicCard({ title: R.title, actions: `<a class="btn text" href="#/reports">← ${t("Back to reports")}</a><button class="btn primary" data-act="rep-csv" data-r="${q.r}" data-b="${f}">${ic("export")} ${t("Export CSV")}</button>`,
        intro: `${pills}<p class="muted set-intro">${t(R.desc)} · ${t("As of")} ${fmtDate(today())}</p>${d.chart || ""}`,
        body: dataTable(d.headers, (d.cells || d.rows).map((r) => r.map((c) => esc(c)))) });
    }
    const cards = Object.entries(REPORTS).filter(([, R]) => !R.mine).map(([k, R]) =>
      `<a class="tile rep-card" href="#/reports?r=${k}">${ic("reports", 22)}<b>${esc(t(R.title))}</b><small>${esc(t(R.desc))}</small><span>${t("Open report")} →</span></a>`).join("");
    const ds = REP_DATASETS[repUi.ds], cols = repUi.cols || ds.def;
    const fOpts = (f, sel) => `<option value="">${t("All")}</option>` + f.options().map((o) => { const [v, l] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}" ${v === sel ? "selected" : ""}>${esc(t(l))}</option>`; }).join("");
    const gen = `<section class="classic"><div class="classic-head"><h2>${t("Customized Reports Generator")}</h2></div>
      <div class="form rep-gen" id="repGen">
        <div class="row2">${field("Dataset", `<select name="ds" data-rep="ds">${opts(Object.entries(REP_DATASETS).map(([k, x]) => [k, x.label]), repUi.ds, false)}</select>`)}
          ${field(ds.f1.label, `<select name="f1">${fOpts(ds.f1, repUi.f1)}</select>`)}${field(ds.f2.label, `<select name="f2">${fOpts(ds.f2, repUi.f2)}</select>`)}</div>
        <div class="field"><label>${t("Columns")}</label><div class="rep-cols">${Object.keys(ds.cols).map((c) => `<label class="set-check"><input type="checkbox" name="col" value="${esc(c)}" ${cols.includes(c) ? "checked" : ""}> ${esc(t(c))}</label>`).join("")}</div></div>
        <div class="rep-gen-actions"><button class="btn primary" data-act="rep-gen">${t("Generate")}</button>${repUi.ran ? `<button class="btn" data-act="rep-custom-csv">${ic("export")} ${t("Export CSV")}</button>` : ""}</div>
      </div>${repUi.ran ? (() => { const d = repCustomData(); return dataTable(d.headers, d.rows.map((r) => r.map((c) => esc(c)))); })() : ""}</section>`;
    return `<section class="glass"><div class="panel-head"><h3>${t("Built-in reports")}</h3><span class="muted">${Object.keys(REPORTS).length - 1} ${t("of ~25 in ZenHR")}</span></div><div class="rep-grid">${cards}</div></section>
      <section class="classic rep-stat"><div class="classic-head"><h2>${t("Statutory reports by branch")}</h2></div><div class="set-bgrid">${SET_BR().map((b) => `<div class="box"><h3><span class="set-flag" style="background:${BRANCHES[b].flag}"></span>${esc(t(BRANCHES[b].name))}</h3>
        ${(BRANCHES[b].reports || []).map((r) => `<span class="chip s-info set-rchip">${esc(t(r))}</span>`).join(" ")}
        ${b === "IQ" ? `<div class="banner warn" style="margin-block:10px 0">${ic("warn")}<span>${t("ZenHR has no Iraq-specific reports (no social security or tax forms); only generic bank export and journal entries.")}</span></div>` : ""}
        ${b === "EG" ? `<div class="note">${t("Estimara 2 (Egypt social insurance form) is available in ZenHR's Egypt branch.")}</div>` : ""}</div>`).join("")}</div>
        <div class="note">${t("Shown for information; these reports run inside ZenHR, not in this offline demo.")}</div></section>${gen}`;
  },
});

const repStamp = () => todayIso();
registerActions({
  "rep-csv": (el) => {
    const R = REPORTS[el.dataset.r]; if (!R || (!R.mine && !canReports())) return toast(t("You don't have access to this page"), true);
    const f = R.branch ? el.dataset.b || "" : "", d = R.build(f); downloadFile(`${el.dataset.r}${f ? "-" + f : ""}-${repStamp()}.csv`, toCsv([d.headers.map((h) => t(h)), ...d.rows])); toast(t("CSV exported"));
  },
  "rep-gen": () => {
    const f = $("#repGen"), cols = $$('input[name="col"]:checked', f).map((x) => x.value);
    if (!cols.length) return toast(t("Choose at least one column"), true);
    Object.assign(repUi, { cols, f1: f.elements.f1.value, f2: f.elements.f2.value, ran: true }); render();
  },
  "rep-custom-csv": () => { if (!canReports()) return; const d = repCustomData(); downloadFile(`custom-${repUi.ds}-${repStamp()}.csv`, toCsv([d.headers.map((h) => t(h)), ...d.rows])); toast(t("CSV exported")); },
});
// Switching dataset resets columns and filters.
document.addEventListener("change", (e) => {
  if (e.target.dataset?.rep === "ds") { Object.assign(repUi, { ds: e.target.value, cols: null, f1: "", f2: "", ran: false }); render(); }
});
