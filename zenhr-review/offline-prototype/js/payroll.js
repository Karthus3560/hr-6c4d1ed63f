/* Payroll: Manage Salaries (pre-payroll checks, Calculate, Salaries, Salary Batches), payslips,
   salary batch approvals (Financial Officer -> named admin) and exports, per branch (Egypt / KSA / Iraq).
   Employees only ever see "My Salaries": their own payslips, and only after the batch is Sent To Employee.
   Social insurance and income tax come from js/countries.js (BRANCHES): a simplified demo of the dated
   settings ZenHR stores per country. */
"use strict";

Object.assign(AR, {
  "Payroll": "الرواتب", "Manage Salaries": "إدارة الرواتب", "My Salaries": "رواتبي", "Salaries": "الرواتب", "Salary Batches": "دفعات الرواتب",
  "Salary Batch": "دفعة رواتب", "Salary Batch Details": "تفاصيل دفعة الرواتب", "Calculate": "احتساب", "Recalculate": "إعادة الاحتساب",
  "Pre-Payroll Checks": "فحوصات ما قبل الرواتب", "Review payroll before processing": "راجع الرواتب قبل المعالجة", "View Validations": "عرض التحققات",
  "View AI Analysis": "عرض تحليل الذكاء الاصطناعي", "What is the Payroll Run Error Detector?": "ما هو كاشف أخطاء تشغيل الرواتب؟", "Payroll Run Status": "حالة تشغيل الرواتب",
  "Missing information": "معلومات ناقصة", "Warning": "تحذير", "Critical": "حرج", "At risk": "معرّض للخطر", "Needs attention": "يحتاج إلى انتباه", "Ready": "جاهز",
  "Checks for": "فحوصات", "live preview, not calculated yet": "معاينة مباشرة، لم تُحتسب بعد", "batch status": "حالة الدفعة",
  "Employment Number": "الرقم الوظيفي", "Employee Name": "اسم الموظف", "Year": "السنة", "Month": "الشهر", "From Date": "من تاريخ", "To Date": "إلى تاريخ",
  "Basic Salary": "الراتب الأساسي", "Net Income": "صافي الدخل", "Termination": "إنهاء الخدمة", "Payslip": "قسيمة الراتب", "Total": "المجموع",
  "Level": "المستوى", "Name": "الاسم", "Branch": "الفرع", "Batch": "الدفعة", "Errors": "الأخطاء", "Revert to Draft": "إرجاع إلى مسودة", "Details": "التفاصيل",
  "Submit for approval": "إرسال للموافقة", "Send to employees": "إرسال إلى الموظفين", "Bank file": "ملف البنك", "Journal entries": "القيود المحاسبية",
  "WPS export (Mudad)": "ملف حماية الأجور (مُدد)", "Estimara 2 (NOSI)": "استمارة 2 (التأمينات)",
  "No salaries calculated yet for this branch. Click Calculate.": "لم تُحتسب رواتب لهذا الفرع بعد. اضغط احتساب.", "No salary batches yet": "لا توجد دفعات رواتب بعد",
  "Headcount": "عدد الموظفين", "Gross": "الإجمالي", "Deductions": "الاستقطاعات", "Net": "الصافي", "Employer cost": "تكلفة صاحب العمل",
  "Gross earnings": "إجمالي المستحقات", "Total deductions": "إجمالي الاستقطاعات", "Net pay": "صافي الراتب", "Net payroll": "صافي الرواتب",
  "Earnings": "المستحقات", "Employer contributions": "مساهمات صاحب العمل", "Period": "الفترة", "Bank account": "الحساب البنكي", "Not provided": "غير متوفر",
  "Taxable income (annualised, after exemption)": "الدخل الخاضع للضريبة (سنوياً بعد الإعفاء)", "Insurable wage": "الأجر التأميني",
  "Housing Allowance": "بدل السكن", "Transportation Allowance": "بدل المواصلات", "Overtime": "العمل الإضافي", "Leave Encashment": "صرف رصيد الإجازات",
  "In-Advance Salary": "راتب مقدم", "In-Advance Salary Recovery": "استرداد الراتب المقدم", "Unpaid Leave": "إجازة بدون راتب", "Loan Instalment": "قسط القرض",
  "employee share": "حصة الموظف", "employer share": "حصة صاحب العمل",
  "Social insurance (Law 148/2019)": "التأمينات الاجتماعية (قانون 148/2019)", "GOSI": "التأمينات الاجتماعية (GOSI)", "Iraq social security": "الضمان الاجتماعي العراقي",
  "Income tax (2024 brackets)": "ضريبة الدخل (شرائح 2024)", "Iraq income tax (5%, 2026 as configured)": "ضريبة الدخل العراقية (5%، 2026 حسب الإعداد)",
  "Bonus": "مكافأة", "Mobile Allowance": "بدل الهاتف", "Expense Reimbursement": "تعويض مصروفات", "Absence Deduction": "خصم غياب",
  "days": "أيام", "hrs": "ساعات",
  "Simplified demo": "عرض مبسّط",
  "Social insurance and income tax are calculated here with the branch rules listed below, using simple formulas. In ZenHR these rates are dated settings per country (Settings → Social Security and Tax) that the product keeps and applies for you.":
    "تُحتسب التأمينات الاجتماعية وضريبة الدخل هنا بقواعد الفرع المذكورة أدناه وبمعادلات مبسطة. في ZenHR تكون هذه النسب إعدادات مؤرخة لكل دولة (الإعدادات ← التأمينات والضريبة) يحفظها النظام ويطبقها نيابة عنك.",
  "Statutory settings": "الإعدادات النظامية", "Social insurance": "التأمينات الاجتماعية", "Income tax": "ضريبة الدخل", "End of service": "نهاية الخدمة",
  "Government links": "الربط الحكومي", "Reports": "التقارير", "No personal income tax": "لا توجد ضريبة دخل على الأفراد", "employee": "الموظف", "employer": "صاحب العمل",
  "non-nationals": "غير المواطنين", "wage": "الأجر", "personal exemption": "الإعفاء الشخصي", "family exemption": "إعفاء العائلة", "per year": "سنوياً", "no limit": "بدون حد",
  "To verify": "للتحقق",
  "ZenHR has no Iraq-specific reports or government links: only the bank export and journal entries below. Iraq is settings-only in ZenHR (rates and taxes).":
    "لا توجد في ZenHR تقارير خاصة بالعراق ولا ربط حكومي: فقط ملف البنك والقيود المحاسبية أدناه. العراق في ZenHR إعدادات فقط (النسب والضرائب).",
  "No bank account — salary can't go in the bank file": "لا يوجد حساب بنكي — لا يمكن إدراج الراتب في ملف البنك",
  "National ID number is missing (needed for social insurance)": "رقم الهوية الوطنية غير موجود (مطلوب للتأمينات الاجتماعية)",
  "Iqama number is missing (needed for GOSI and WPS)": "رقم الإقامة غير موجود (مطلوب للتأمينات وحماية الأجور)",
  "Salary changed by more than 20% this month": "تغيّر الراتب بأكثر من 20% هذا الشهر", "Unpaid leave this month": "إجازة بدون راتب هذا الشهر",
  "Employee is suspended — confirm whether salary is paid": "الموظف موقوف — تأكد من صرف الراتب", "Net pay is negative": "صافي الراتب سالب",
  "Terminated employee is still in the payroll run": "موظف منتهية خدمته ما زال في تشغيل الرواتب", "Fix": "إصلاح", "Remove": "إزالة",
  "No issues found": "لا توجد مشكلات", "Validations": "التحققات", "AI Analysis": "تحليل الذكاء الاصطناعي",
  "Simulated: simple rule-based checks in this offline demo, not ZenHR's AI model.": "محاكاة: فحوصات بسيطة قائمة على قواعد في هذا العرض، وليست نموذج الذكاء الاصطناعي في ZenHR.",
  "Overtime is more than 30% of basic salary": "العمل الإضافي أكثر من 30% من الراتب الأساسي", "Net pay changed by more than 25% vs last month": "تغيّر صافي الراتب بأكثر من 25% عن الشهر السابق",
  "Deductions are more than half of gross pay": "الاستقطاعات أكثر من نصف إجمالي الراتب", "Not in last month's payroll": "لم يكن في رواتب الشهر السابق",
  "No anomalies found": "لم يتم العثور على حالات شاذة", "Review": "مراجعة",
  "The Payroll Run Error Detector checks every employee in the run before you process payroll:": "يفحص كاشف أخطاء تشغيل الرواتب كل موظف في التشغيل قبل معالجة الرواتب:",
  "Missing information: data payroll needs, e.g. a bank account or national ID.": "معلومات ناقصة: بيانات تحتاجها الرواتب مثل الحساب البنكي أو رقم الهوية.",
  "Warning: unusual items to double-check, e.g. a big salary change or unpaid leave.": "تحذير: بنود غير معتادة للتأكد منها مثل تغيير كبير في الراتب أو إجازة بدون راتب.",
  "Critical: errors that block submitting the batch, e.g. negative net pay or a terminated employee in the run.": "حرج: أخطاء تمنع إرسال الدفعة مثل صافي راتب سالب أو موظف منتهية خدمته في التشغيل.",
  "Got it": "فهمت", "Calculate salaries": "احتساب الرواتب", "Included": "يشمل",
  "Basic, housing and transport for every active and suspended employee of the branch": "الأساسي والسكن والمواصلات لكل موظف نشط أو موقوف في الفرع",
  "Approved financials, overtime, encashments and in-advance salaries in the month": "الطلبات المالية والعمل الإضافي وصرف الإجازات والرواتب المقدمة المعتمدة في الشهر",
  "Loan instalments due, unpaid leave, attendance and disciplinary deductions": "أقساط القروض المستحقة والإجازات بدون راتب وخصومات الحضور والجزاءات",
  "Branch social insurance and income tax (simplified demo)": "التأمينات الاجتماعية وضريبة الدخل للفرع (عرض مبسّط)",
  "This month already has a batch that is": "هذا الشهر لديه دفعة حالتها", "Revert it to draft to recalculate.": "أرجعها إلى مسودة لإعادة الاحتساب.",
  "Salaries calculated for": "تم احتساب الرواتب لـ", "employees": "موظفين", "Only HR can do this": "يمكن للموارد البشرية فقط القيام بذلك",
  "No employees in this branch for that month": "لا يوجد موظفون في هذا الفرع لذلك الشهر",
  "Fix the critical errors before submitting": "أصلح الأخطاء الحرجة قبل الإرسال", "Submit salary batch for approval?": "إرسال دفعة الرواتب للموافقة؟",
  "It goes to the Financial Officer, then the named admin.": "تذهب إلى المسؤول المالي ثم المسؤول المعيّن.", "Submit": "إرسال",
  "Salary batch submitted for approval": "تم إرسال دفعة الرواتب للموافقة", "Revert to draft?": "إرجاع إلى مسودة؟",
  "The batch goes back to Waiting / Draft so it can be recalculated. It will need approval again.": "تعود الدفعة إلى انتظار / مسودة لإعادة احتسابها وستحتاج إلى موافقة مجدداً.",
  "Batch reverted to draft": "تم إرجاع الدفعة إلى مسودة", "Send payslips to employees?": "إرسال قسائم الرواتب إلى الموظفين؟",
  "Each employee can then see their payslip in My Salaries. Loan instalments due this month are marked Paid.": "سيتمكن كل موظف من رؤية قسيمته في رواتبي، وتُسجّل أقساط القروض المستحقة هذا الشهر كمدفوعة.",
  "Send": "إرسال", "Payslips sent to employees": "تم إرسال قسائم الرواتب إلى الموظفين", "Your payslip is ready:": "قسيمة راتبك جاهزة:",
  "Payslip not found": "لم يتم العثور على القسيمة", "You can only see your own payslips after they are sent.": "يمكنك رؤية قسائمك فقط بعد إرسالها.",
  "Add bank account": "إضافة حساب بنكي", "Bank": "البنك", "IBAN": "رقم الآيبان", "IBAN format": "صيغة الآيبان", "The IBAN doesn't match the format for this country": "الآيبان لا يطابق صيغة هذه الدولة",
  "Bank account saved": "تم حفظ الحساب البنكي", "Add ID number": "إضافة رقم الهوية", "National ID": "رقم الهوية الوطنية", "Iqama number": "رقم الإقامة",
  "Enter 10 to 14 digits": "أدخل من 10 إلى 14 رقماً", "ID number saved": "تم حفظ رقم الهوية", "Save": "حفظ",
  "Removed from the batch": "تمت الإزالة من الدفعة", "Bank file exported": "تم تصدير ملف البنك", "WPS file exported": "تم تصدير ملف حماية الأجور",
  "Estimara 2 file exported": "تم تصدير ملف استمارة 2",
  "Journal entries exported for accounting integration": "تم تصدير القيود المحاسبية للتكامل مع المحاسبة",
  "Exports for accounting integration (in ZenHR: NetSuite, Odoo, QuickBooks, SAP, Xero, Dynamics).": "تصديرات للتكامل المحاسبي (في ZenHR: NetSuite وOdoo وQuickBooks وSAP وXero وDynamics).",
  "Your payslips appear here once HR sends them.": "تظهر قسائمك هنا بعد أن ترسلها الموارد البشرية.", "No payslips yet": "لا توجد قسائم بعد",
  "Search employee...": "ابحث عن موظف...", "Open batch in Payroll": "فتح الدفعة في الرواتب", "Submitted totals": "المجاميع المرسلة",
  "Calculate this month's payroll": "احتساب رواتب هذا الشهر", "Send approved payslips": "إرسال القسائم المعتمدة", "Submit the salary batch for approval": "إرسال دفعة الرواتب للموافقة",
  "Salary batch approved — ready to send to employees": "تمت الموافقة على دفعة الرواتب — جاهزة للإرسال للموظفين",
  "Salary batch was returned to draft": "أُعيدت دفعة الرواتب إلى مسودة", "Pay date": "تاريخ الصرف", "Status": "الحالة",
  "Batch is locked while in approval": "الدفعة مقفلة أثناء الموافقة", "View": "عرض", "Close": "إغلاق", "All branches": "كل الفروع",
  "January": "يناير", "February": "فبراير", "March": "مارس", "April": "أبريل", "May": "مايو", "June": "يونيو", "July": "يوليو", "August": "أغسطس",
  "No records found": "لا توجد سجلات", "Sent To Employee": "أُرسلت للموظف",
  "September": "سبتمبر", "October": "أكتوبر", "November": "نوفمبر", "December": "ديسمبر",
});

/* ---------------------------------------------------------------------------------------------- */
/* Branch data used only by payroll (statutory rules themselves come from BRANCHES)               */
/* ---------------------------------------------------------------------------------------------- */
const PAY_BANKS = {
  EG: ["National Bank of Egypt", "Banque Misr", "Commercial International Bank (CIB)", "QNB Alahli"],
  SA: ["Al Rajhi Bank", "Saudi National Bank (SNB)", "Riyad Bank"],
  IQ: ["Rafidain Bank", "Rasheed Bank", "Trade Bank of Iraq (TBI)"],
};
// IBAN shapes: Egypt 29 chars, Saudi Arabia 24, Iraq 23 (IQ + 2 check digits + 4-letter bank code + 15 digits).
const PAY_IBAN = { EG: { re: /^EG\d{27}$/, eg: "EG380003000156789012345180002" }, SA: { re: /^SA\d{22}$/, eg: "SA0380000000608010167519" }, IQ: { re: /^IQ\d{2}[A-Z]{4}\d{15}$/, eg: "IQ98NBIQ850123456789012" } };
const PAY_NATIONAL = { EG: "Egyptian", SA: "Saudi", IQ: "Iraqi" };   // nationals need a national ID number
const PAY_SAL_KEYS = { "Basic salary": "basic", "Housing allowance": "housing", "Transportation allowance": "transport" };
const PAY_DRAFT = "Waiting / Draft", PAY_SENT = "Sent To Employee";

/* ---------------------------------------------------------------------------------------------- */
/* Small helpers                                                                                   */
/* ---------------------------------------------------------------------------------------------- */
const P = () => (S.payroll ||= { bankAccounts: {}, nationalIds: {}, batches: [] });
const payR2 = (x) => Math.round((+x || 0) * 100) / 100;
const payCents = (x) => Math.round((+x || 0) * 100);
const paySum = (lines) => lines.reduce((s, l) => s + payCents(l.amount), 0) / 100;   // summed in cents: totals add up exactly
const payStaff = (u = me()) => isHR(u) || isFinance(u);
const payYM = () => [today().getFullYear(), today().getMonth()];
const payBranch = () => (BRANCHES[S.branch] ? S.branch : "EG");                      // branch shown on Manage Salaries
const brOf = (u) => branchOf(u).code;
const brName = (code) => (S.lang === "ar" ? BRANCHES[code].ar : BRANCHES[code].name);
const curOfBatch = (b) => BRANCHES[b.branch || "EG"].currency;
const monthStart = (y, m) => isoDate(new Date(y, m, 1));
const monthEnd = (y, m) => isoDate(new Date(y, m + 1, 0));
const monthLabel = (y, m) => `${t(MONTHS[m])} ${y}`;
const inMonth = (iso, y, m) => !!iso && String(iso).slice(0, 7) === `${y}-${pad(m + 1)}`;
const prevYM = (y, m) => (m === 0 ? [y - 1, 11] : [y, m - 1]);
const nextYM = (y, m) => (m === 11 ? [y + 1, 0] : [y, m + 1]);
const pct = (x) => `${+(x * 100).toFixed(2)}%`;
const approvedOf = (type, u) => S.requests.filter((r) => r.type === type && r.status === "Approved" && r.empId === u);
const batchOf = (y, m, br = payBranch()) => P().batches.find((b) => b.year === y && b.month === m && (b.branch || "EG") === br);
const batchById = (id) => P().batches.find((b) => b.id === id);
const sortedBatches = (br = null) => P().batches.filter((b) => !br || (b.branch || "EG") === br).sort((a, b) => b.year * 12 + b.month - (a.year * 12 + a.month) || (a.branch || "").localeCompare(b.branch || ""));
const empStatusOf = (u) => S.employment?.[u]?.status || "Active";
const termDateOf = (u) => { const e = S.employment?.[u] || {}; return e.terminationDate || e.terminatedOn || e.date || e.lastDay || ""; };
const maskIban = (iban) => (iban ? `${iban.slice(0, 2)}${"*".repeat(Math.max(iban.length - 6, 0))}${iban.slice(-4)}` : "");   // country code + last 4 only
const lineText = (l) => `${esc(t(l.label))}${l.note || l.unit ? ` <small class="muted">(${esc(l.note)}${l.unit ? ` ${esc(t(l.unit))}` : ""})</small>` : ""}`;
const idOf = (u) => P().nationalIds[u] || USERS[u]?.iqama || "";
// Iqama holders (non-Saudis in KSA) are identified by their iqama; nationals by a national ID; others need none here.
const idKind = (u) => (brOf(u) === "SA" && USERS[u]?.nationality !== "Saudi" ? "iqama" : (USERS[u]?.nationality || PAY_NATIONAL[brOf(u)]) === PAY_NATIONAL[brOf(u)] ? "national" : null);

// Salary components as of a month: current amounts (incl. approved salary adjustments), with raises that
// only start after that month undone, so past months use the old amount.
function salaryAsOf(u, y, m) {
  const cur = { ...USERS[u], ...(S.salaryOverrides?.[u] || {}) };
  const s = { basic: +cur.basic || 0, housing: +cur.housing || 0, transport: +cur.transport || 0 };
  const end = monthEnd(y, m);
  approvedOf("salaryadj", u).filter((r) => r.fields.effective > end)
    .sort((a, b) => b.fields.effective.localeCompare(a.fields.effective))
    .forEach((r) => { const k = PAY_SAL_KEYS[r.fields.component]; if (k) s[k] = +r.fields.old; });
  return s;
}

// Who is in a branch's run: active and suspended employees of that branch who had joined by the end of the month.
const runPeople = (y, m, br) => Object.keys(USERS).filter((u) => brOf(u) === br && empStatusOf(u) !== "Terminated" && (USERS[u].joined || "") <= monthEnd(y, m));

function hookLines(fn, u, y, m) {
  if (typeof fn !== "function") return [];
  try { return (fn(u, y, m) || []).filter((x) => x && +x.amount > 0); } catch (e) { console.warn("payroll hook failed", e); return []; }
}

/* ---------------------------------------------------------------------------------------------- */
/* Salary calculation for one employee and month (in the employee's branch currency)              */
/* history = true is used for seeded past months: all instalments count and module hooks are skipped */
/* ---------------------------------------------------------------------------------------------- */
function calcSalary(u, y, m, history = false) {
  const U = USERS[u], B = branchOf(u), from = monthStart(y, m), to = monthEnd(y, m), dim = +to.slice(8);
  const sal = salaryAsOf(u, y, m);
  const earn = [], ded = [], refs = { unpaid: [], unpaidDays: 0, raise: null, loans: [] };
  const add = (list, label, amount, kind, note = "", unit = "") => { const a = payR2(amount); if (a > 0) list.push({ label, amount: a, kind, note: String(note || ""), unit }); };

  // Joined during the month: basic, housing and transport are paid for the calendar days worked.
  const joined = U.joined || from;
  const days = joined > from ? Math.max(0, daysBetween(joined, to) + 1) : dim;
  // Part-time arrangement in force at month end (employee profile → Part Time Types) scales the fixed salary.
  const pt = (S.partTime?.[u] || []).filter((p) => p.effective <= to).sort((a, b) => (a.effective < b.effective ? -1 : 1)).pop();
  const ptPct = pt && +pt.pct > 0 && +pt.pct < 100 ? +pt.pct : 100;
  const factor = (days / dim) * (ptPct / 100);
  const pro = [days < dim ? `${days}/${dim}` : "", ptPct < 100 ? `${t("part-time")} ${ptPct}%` : ""].filter(Boolean).join(" · ");
  add(earn, "Basic Salary", sal.basic * factor, "basic", pro, days < dim ? "days" : "");
  add(earn, "Housing Allowance", sal.housing * factor, "taxable", pro, days < dim ? "days" : "");
  add(earn, "Transportation Allowance", sal.transport * factor, "taxable", pro, days < dim ? "days" : "");

  // Approved financial transactions effective this month ("Absence Deduction" is a deduction).
  for (const r of approvedOf("financial", u).filter((r) => inMonth(r.fields.effective, y, m))) {
    if (r.fields.name === "Absence Deduction") add(ded, "Absence Deduction", r.fields.amount, "pretax");
    else add(earn, r.fields.name, r.fields.amount, r.fields.name === "Expense Reimbursement" ? "nontax" : "taxable");
  }
  // Approved overtime worked this month (amount estimated on the request).
  const ots = approvedOf("overtime", u).filter((r) => inMonth(String(r.fields.from).slice(0, 10), y, m));
  if (ots.length) add(earn, "Overtime", ots.reduce((s, r) => s + (+r.fields.amount || 0), 0), "taxable", ots.reduce((s, r) => s + (+r.fields.hours || 0), 0), "hrs");
  // Approved vacation encashments.
  for (const r of approvedOf("encashment", u).filter((r) => inMonth(r.fields.effective, y, m))) add(earn, "Leave Encashment", r.fields.amount, "taxable", r.fields.days, "days");
  // In-advance salary: paid in the month the vacation starts, recovered from the next month's payroll.
  for (const r of approvedOf("inadvance", u)) {
    if (inMonth(r.fields.effective, y, m)) add(earn, "In-Advance Salary", r.fields.amount, "nontax");
    const [ny, nm] = nextYM(+r.fields.effective.slice(0, 4), +r.fields.effective.slice(5, 7) - 1);
    if (ny === y && nm === m) add(ded, "In-Advance Salary Recovery", r.fields.amount, "advance");
  }
  // Unpaid vacation: working days inside this month × basic / 30.
  for (const r of approvedOf("timeoff", u).filter((r) => r.fields.leaveType === "Unpaid Vacation" && r.fields.from <= to && r.fields.to >= from)) {
    const d = workDays(r.fields.from > from ? r.fields.from : from, r.fields.to < to ? r.fields.to : to);
    if (d > 0) { add(ded, "Unpaid Leave", (d * sal.basic) / 30, "pretax", d, "days"); refs.unpaid.push(r.id); refs.unpaidDays += d; }
  }
  // Attendance and disciplinary deductions come from other modules when they are loaded.
  if (!history) {
    hookLines(window.attendanceDeductions, u, y, m).forEach((x) => add(ded, x.label, x.amount, "pretax"));
    hookLines(window.disciplinaryDeductions, u, y, m).forEach((x) => add(ded, x.label, x.amount, "pretax"));
    // Earned Wage Access, business-trip per diem and expense claims (requests.js). EWA is taken from net pay
    // (like an advance); per diem and expenses are non-taxable reimbursements.
    hookLines(window.extraPayrollLines, u, y, m).forEach((x) => (x.kind === "deduction" ? add(ded, x.label, x.amount, "advance", x.note) : add(earn, x.label, x.amount, "nontax", x.note)));
  }
  // Loan instalments due this month (unpaid ones; marked Paid when payslips are sent).
  for (const r of approvedOf("loan", u)) (r.fields.schedule || []).forEach((p, i) => {
    if (inMonth(p.date, y, m) && (history || p.status === "Unpaid")) { add(ded, "Loan Instalment", p.amount, "loan", t(r.fields.loanType)); refs.loans.push({ reqId: r.id, idx: i }); }
  });

  // Social insurance on basic + housing (branch rates, wage clamped to the branch limits).
  const si = socialInsurance(u, (sal.basic + sal.housing) * factor);
  const national = !B.socialInsurance.nationality || U.nationality === B.socialInsurance.nationality;
  add(ded, si.label, si.employee, "si", pct(national ? B.socialInsurance.employee : B.socialInsurance.nonNationalEmployee || 0), "employee share");
  const employer = [];
  add(employer, si.label, si.employer, "si", pct(national ? B.socialInsurance.employer : B.socialInsurance.nonNationalEmployer || 0), "employer share");
  // Income tax on annualised taxable income, after social insurance and the branch exemption.
  const gross0 = paySum(earn), nontax = paySum(earn.filter((l) => l.kind === "nontax")), pretax = paySum(ded.filter((l) => l.kind === "pretax"));
  const taxableMonthly = Math.max(0, gross0 - nontax - pretax - si.employee);
  const tx = B.incomeTax, exemption = tx ? (U.married && tx.familyExemption ? tx.familyExemption : tx.exemption) : 0;
  if (tx) add(ded, tx.label, incomeTaxMonthly(u, taxableMonthly), "tax");

  // Salary adjustment of more than 20% effective this month -> pre-payroll warning.
  const raise = approvedOf("salaryadj", u).filter((r) => inMonth(r.fields.effective, y, m) && r.fields.old > 0)
    .map((r) => ({ reqId: r.id, pct: ((r.fields.amount - r.fields.old) / r.fields.old) * 100 })).find((x) => Math.abs(x.pct) > 20);
  if (raise) refs.raise = raise;

  const gross = paySum(earn), totalDed = paySum(ded), employerTotal = paySum(employer);
  return {
    u, no: U.no, name: U.name, branch: B.code, cur: B.currency, year: y, month: m, from, to, basic: sal.basic, earnings: earn, deductions: ded, employer,
    gross, totalDed, net: (payCents(gross) - payCents(totalDed)) / 100, employerTotal, employerCost: (payCents(gross) + payCents(employerTotal)) / 100,
    insurable: payR2(si.wage), annualTaxable: tx ? payR2(Math.max(0, taxableMonthly * 12 - exemption)) : null, refs, status: empStatusOf(u),
  };
}

function batchTotals(rows) {
  const c = (f) => rows.reduce((s, r) => s + payCents(f(r)), 0) / 100;
  const byKind = (kind) => c((r) => paySum(r.deductions.filter((l) => l.kind === kind)));
  return { headcount: rows.length, basic: c((r) => r.basic), gross: c((r) => r.gross), deductions: c((r) => r.totalDed), net: c((r) => r.net),
    employer: c((r) => r.employerTotal), employerCost: c((r) => r.employerCost), si: byKind("si"), tax: byKind("tax"), loan: byKind("loan"), advance: byKind("advance"), pretax: byKind("pretax") };
}

// Calculate creates (or recalculates) the month's batch for one branch: Level "Branch", Name = branch name.
function calcBatch(y, m, br) {
  const rows = runPeople(y, m, br).map((u) => calcSalary(u, y, m));
  let b = batchOf(y, m, br);
  if (b) { b.rows = rows; b.calculatedAt = now(); b.by = me(); }
  else { b = { id: uid("b"), branch: br, year: y, month: m, level: "Branch", name: BRANCHES[br].name, status: PAY_DRAFT, rows, createdAt: now(), calculatedAt: now(), by: me(), reqId: null }; P().batches.push(b); }
  return b;
}

/* ---------------------------------------------------------------------------------------------- */
/* Pre-payroll checks (Payroll Run Error Detector) and the simulated AI analysis                   */
/* ---------------------------------------------------------------------------------------------- */
function findings(rows, batch) {
  const out = [], pay = P();
  for (const row of rows) {
    const u = row.u; if (!USERS[u]) continue;
    const cur = row.cur || currencyOf(u), kind = idKind(u);
    if (!pay.bankAccounts[u]?.iban) out.push({ sev: "missing", u, text: "No bank account — salary can't go in the bank file", act: "pay-fix-bank", label: "Fix" });
    if (kind && !idOf(u)) out.push({ sev: "missing", u, text: kind === "iqama" ? "Iqama number is missing (needed for GOSI and WPS)" : "National ID number is missing (needed for social insurance)", act: "pay-fix-id", label: "Fix" });
    if (row.refs?.raise) out.push({ sev: "warning", u, text: "Salary changed by more than 20% this month", extra: `${row.refs.raise.pct > 0 ? "+" : ""}${row.refs.raise.pct.toFixed(1)}%`, act: "pay-open-req", id: row.refs.raise.reqId, label: "View" });
    if (row.refs?.unpaid?.length) out.push({ sev: "warning", u, text: "Unpaid leave this month", extra: `${row.refs.unpaidDays} ${t("days")}`, act: "pay-open-req", id: row.refs.unpaid[0], label: "View" });
    if (empStatusOf(u) === "Suspended") out.push({ sev: "warning", u, text: "Employee is suspended — confirm whether salary is paid" });
    if (row.net < 0) out.push({ sev: "critical", u, text: "Net pay is negative", extra: money(row.net, cur), act: "pay-slip", bid: batch ? batch.id : "preview", label: "View" });
    if (empStatusOf(u) === "Terminated" && (!batch || batch.status !== PAY_SENT))
      out.push({ sev: "critical", u, text: "Terminated employee is still in the payroll run", ...(batch && batch.status === PAY_DRAFT && isHR() ? { act: "pay-remove-row", bid: batch.id, label: "Remove" } : {}) });
  }
  return out;
}
const countSev = (list) => ({ missing: list.filter((f) => f.sev === "missing").length, warning: list.filter((f) => f.sev === "warning").length, critical: list.filter((f) => f.sev === "critical").length });

function anomalies(rows, y, m, br) {
  const [py, pm] = prevYM(y, m), prev = batchOf(py, pm, br), out = [];
  for (const row of rows) {
    const cur = row.cur || currencyOf(row.u), ot = paySum(row.earnings.filter((l) => l.label === "Overtime"));
    if (row.basic > 0 && ot > 0.3 * row.basic) out.push({ u: row.u, text: "Overtime is more than 30% of basic salary", extra: `${((ot / row.basic) * 100).toFixed(0)}%` });
    const p = prev?.rows.find((r) => r.u === row.u);
    if (p && p.net && Math.abs(row.net - p.net) / Math.abs(p.net) > 0.25) out.push({ u: row.u, text: "Net pay changed by more than 25% vs last month", extra: `${money(p.net, cur)} → ${money(row.net, cur)} (${row.net > p.net ? "+" : ""}${(((row.net - p.net) / Math.abs(p.net)) * 100).toFixed(1)}%)` });
    if (prev && !p) out.push({ u: row.u, text: "Not in last month's payroll" });
    if (row.gross > 0 && row.totalDed > row.gross / 2) out.push({ u: row.u, text: "Deductions are more than half of gross pay", extra: `${money(row.totalDed, cur)} / ${money(row.gross, cur)}` });
  }
  return out;
}

// The checks panel looks at this month's batch for the selected branch if it exists, otherwise at a live preview.
function currentRun(br = payBranch()) {
  const [y, m] = payYM(), b = batchOf(y, m, br);
  return { y, m, br, batch: b || null, rows: b ? b.rows : runPeople(y, m, br).map((u) => calcSalary(u, y, m)) };
}
function runForBatch(bid) {
  const b = bid && bid !== "preview" ? batchById(bid) : null;
  return b ? { y: b.year, m: b.month, br: b.branch || "EG", batch: b, rows: b.rows } : currentRun();
}

function donut(c) {
  const total = c.missing + c.warning + c.critical, r = 34, C = 2 * Math.PI * r;
  const segs = [[c.missing, "#4169b2"], [c.warning, "#e0a100"], [c.critical, "#c0392b"]];
  let off = 0;
  const arcs = total ? segs.filter(([n]) => n).map(([n, col]) => { const len = (n / total) * C, s = `<circle r="${r}" cx="44" cy="44" fill="none" stroke="${col}" stroke-width="12" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-off}"/>`; off += len; return s; }).join("")
    : `<circle r="${r}" cx="44" cy="44" fill="none" stroke="#1b7a46" stroke-width="12"/>`;
  return `<svg class="pay-donut" viewBox="0 0 88 88" width="88" height="88"><circle r="${r}" cx="44" cy="44" fill="none" stroke="#eef0f3" stroke-width="12"/><g transform="rotate(-90 44 44)">${arcs}</g><text x="44" y="49" text-anchor="middle" font-size="15" font-weight="700" fill="#1d2027">${total}</text></svg>`;
}

function checksPanel() {
  const run = currentRun(), c = countSev(findings(run.rows, run.batch));
  const status = c.critical ? "At risk" : c.missing || c.warning ? "Needs attention" : "Ready";
  const scope = run.batch ? `${t("batch status")}: ${t(run.batch.status)}` : t("live preview, not calculated yet");
  return `<section class="classic pay-checks">
    <div class="pay-checks-main"><h2>${t("Pre-Payroll Checks")}</h2><p class="muted">${t("Review payroll before processing")} · ${t("Checks for")} ${esc(brName(run.br))}, ${monthLabel(run.y, run.m)} (${esc(scope)})</p>
      <div class="pay-checks-btns"><button class="btn" data-act="pay-validations">${ic("check")} ${t("View Validations")}</button><button class="btn" data-act="pay-ai">${ic("ai")} ${t("View AI Analysis")}</button></div>
      <a data-act="pay-detector-help">${ic("help", 14)} ${t("What is the Payroll Run Error Detector?")}</a></div>
    <div class="pay-status">${donut(c)}<div><div class="pay-status-title">${t("Payroll Run Status")}: <b class="pay-st-${status === "Ready" ? "ok" : status === "At risk" ? "risk" : "warn"}">${t(status)}</b></div>
      <ul class="pay-legend"><li><i style="background:#4169b2"></i>${t("Missing information")} <b>(${c.missing})</b></li><li><i style="background:#e0a100"></i>${t("Warning")} <b>(${c.warning})</b></li><li><i style="background:#c0392b"></i>${t("Critical")} <b>(${c.critical})</b></li></ul></div></div>
  </section>`;
}

// Branch statutory rules from BRANCHES (rates, limits, notes), shown on Manage Salaries and on payslips.
function statutoryRows(code) {
  const B = BRANCHES[code], si = B.socialInsurance, tx = B.incomeTax, cur = B.currency;
  const lim = si.max === Infinity || !si.max ? (si.min ? `${money(si.min, cur)} – ${t("no limit")}` : t("no limit")) : `${money(si.min, cur)} – ${money(si.max, cur)}`;
  const siText = `${t(si.label)}: ${t("employee")} ${pct(si.employee)} · ${t("employer")} ${pct(si.employer)}${si.nationality ? ` (${t("non-nationals")}: ${t("employee")} ${pct(si.nonNationalEmployee || 0)} · ${t("employer")} ${pct(si.nonNationalEmployer || 0)})` : ""} · ${t("wage")} ${lim}`;
  const txText = tx ? `${t(tx.label)} · ${t("personal exemption")} ${money(tx.exemption, cur)}${tx.familyExemption ? ` · ${t("family exemption")} ${money(tx.familyExemption, cur)}` : ""} ${t("per year")}${tx.brackets.length > 1 ? ` · ${tx.brackets.map(([up, r]) => `${up === Infinity ? "∞" : up.toLocaleString("en-US")}: ${pct(r)}`).join(", ")}` : ""}` : t("No personal income tax");
  return [["Social insurance", siText, si.note || ""], ["Income tax", txText, ""], ["Overtime", B.overtime.label, ""], ["End of service", B.endOfService.label, ""]];
}
function statutoryPanel(code) {
  const B = BRANCHES[code];
  return `<section class="classic pay-stat"><div class="classic-head"><h2>${t("Statutory settings")} — ${esc(brName(code))} <span class="muted pay-cur">${esc(B.currency)}${B.secondCurrency ? ` + ${esc(B.secondCurrency)}` : ""}</span></h2></div>
    ${B.verify ? `<div class="banner warn">${ic("warn")}<span><b>${t("To verify")}:</b> ${esc(B.verify)}</span></div>` : ""}
    ${code === "IQ" ? `<div class="info">${t("ZenHR has no Iraq-specific reports or government links: only the bank export and journal entries below. Iraq is settings-only in ZenHR (rates and taxes).")}</div>` : ""}
    <div class="box"><dl class="kv pay-kv">${statutoryRows(code).map(([k, v, n]) => `<dt>${t(k)}</dt><dd>${esc(v)}${n ? `<div class="note">${esc(n)}</div>` : ""}</dd>`).join("")}
      <dt>${t("Government links")}</dt><dd>${B.gov.map((g) => `${esc(g.name)}: <b>${esc(g.status)}</b>${g.detail ? ` <span class="muted">— ${esc(g.detail)}</span>` : ""}`).join("<br>")}</dd>
      <dt>${t("Reports")}</dt><dd>${B.reports.map(esc).join(" · ")}</dd></dl></div></section>`;
}

/* ---------------------------------------------------------------------------------------------- */
/* Views                                                                                           */
/* ---------------------------------------------------------------------------------------------- */
function batchLinks(b, inTable) {
  const L = [], br = b.branch || "EG";
  const a = (act, label) => `<a data-act="${act}" data-batch="${b.id}">${t(label)}</a>`;
  if (b.reqId) L.push(a("pay-approvals", "Approvals"));
  if (inTable) L.push(a("pay-open-batch", "Batch"));
  L.push(a("pay-errors", "Errors"));
  if (isHR() && b.status === PAY_DRAFT) { L.push(a("pay-recalc", "Recalculate")); L.push(a("pay-submit", "Submit for approval")); }
  if (isHR() && b.status === "Approved") { L.push(a("pay-send", "Send to employees")); L.push(a("pay-revert", "Revert to Draft")); }
  if (["Approved", PAY_SENT].includes(b.status)) L.push(a("pay-journal", "Journal entries"));
  if (b.status === PAY_SENT) {
    L.push(a("pay-bankfile", "Bank file"));
    if (br === "SA") L.push(a("pay-wps", "WPS export (Mudad)"));
    if (br === "EG") L.push(a("pay-estimara", "Estimara 2 (NOSI)"));
  }
  return `<span class="pay-links">${L.join("")}</span>`;
}

function branchPills(cur, tab, withAll) {
  const items = [...(withAll ? [["all", t("All branches")]] : []), ...Object.keys(BRANCHES).map((k) => [k, brName(k)])];
  return `<div class="pay-branches">${items.map(([k, l]) => `<button class="pill ${cur === k ? "on" : ""}" data-act="pay-branch" data-code="${k}" data-tab="${tab}">${k !== "all" ? `<span class="flag" style="background:${BRANCHES[k].flag}"></span>` : ""}${esc(l)}</button>`).join("")}</div>`;
}

function batchesTable(q) {
  const bf = BRANCHES[q.bf] ? q.bf : q.bf === "all" || !q.bf ? "all" : "all";
  const rows = sortedBatches(bf === "all" ? null : bf).map((b) => [b.year, esc(t(MONTHS[b.month])), t(b.level), esc(brName(b.branch || "EG")), chip(b.status), batchLinks(b, true)]);
  return `${branchPills(bf, "batches", true)}${dataTable(["Year", "Month", "Level", "Name", "Status", "Details"], rows, "No salary batches yet")}`;
}

function salaryTable(rows, b, withActions = true) {
  const tot = batchTotals(rows), cur = curOfBatch(b);
  const head = ["Employment Number", "Employee Name", "Year", "Month", "From Date", "To Date", "Basic Salary", "Net Income", "Termination", ...(withActions ? ["Payslip"] : [])];
  const body = rows.map((r) => {
    const term = empStatusOf(r.u) === "Terminated" ? `${chip("Terminated")}${termDateOf(r.u) ? ` <small class="muted">${fmtDate(termDateOf(r.u))}</small>` : ""}` : "—";
    return `<tr data-name="${esc(`${USERS[r.u]?.name || r.name} ${USERS[r.u]?.ar || ""} ${r.no}`.toLowerCase())}"><td>#${esc(r.no)}</td><td>${USERS[r.u] ? empCell(r.u) : esc(r.name)}</td><td>${r.year}</td><td>${esc(t(MONTHS[r.month]))}</td>
      <td>${fmtDate(r.from)}</td><td>${fmtDate(r.to)}</td><td class="pay-num">${money(r.basic, cur)}</td><td class="pay-num"><b class="${r.net < 0 ? "pay-neg" : ""}">${money(r.net, cur)}</b></td><td>${term}</td>
      ${withActions ? `<td><a data-act="pay-slip" data-batch="${b.id}" data-u="${esc(r.u)}">${t("Payslip")}</a></td>` : ""}</tr>`;
  }).join("");
  return `<div class="dt-wrap"><table class="dt pay-table"><thead><tr>${head.map((h) => `<th>${esc(t(h))}</th>`).join("")}</tr></thead>
    <tbody>${body || `<tr><td colspan="${head.length}" class="no-rows">${t("No records found")}</td></tr>`}</tbody>
    ${rows.length ? `<tfoot><tr><td colspan="6"><b>${t("Total")}</b> <small class="muted">(${rows.length} ${t("employees")})</small></td><td class="pay-num"><b>${money(tot.basic, cur)}</b></td><td class="pay-num"><b>${money(tot.net, cur)}</b></td><td colspan="${withActions ? 2 : 1}"></td></tr></tfoot>` : ""}</table></div>
    <div class="pager"><span>${t("Showing")} ${rows.length ? 1 : 0} - ${rows.length} ${t("of")} ${rows.length} ${t("results")}</span><span class="pg">1</span></div>`;
}

function salariesBody(q) {
  const br = payBranch(), list = sortedBatches(br), [y, m] = payYM();
  const qb = batchById(q.batch);
  const b = (qb && (qb.branch || "EG") === br ? qb : null) || batchOf(y, m, br) || list[0];
  const pills = branchPills(br, "salaries", false);
  if (!b) return `${pills}<div class="empty-state pay-empty">${t("No salaries calculated yet for this branch. Click Calculate.")}</div>`;
  const tot = batchTotals(b.rows), cur = curOfBatch(b);
  return `${pills}<div class="pay-toolbar"><select data-paypick>${list.map((x) => `<option value="${x.id}" ${x.id === b.id ? "selected" : ""}>${monthLabel(x.year, x.month)} — ${esc(brName(x.branch || "EG"))} (${esc(t(x.status))})</option>`).join("")}</select>
      ${chip(b.status)}<span class="searchwrap">${ICON.search}<input type="search" data-paysearch placeholder="${t("Search employee...")}"></span><span class="grow"></span>${batchLinks(b, false)}</div>
    <div class="kpis pay-kpis"><div class="kpi"><small>${t("Headcount")}</small><b>${tot.headcount}</b></div><div class="kpi"><small>${t("Gross earnings")}</small><b>${money(tot.gross, cur)}</b></div>
      <div class="kpi"><small>${t("Total deductions")}</small><b>${money(tot.deductions, cur)}</b></div><div class="kpi"><small>${t("Net pay")}</small><b>${money(tot.net, cur)}</b></div><div class="kpi"><small>${t("Employer cost")}</small><b>${money(tot.employerCost, cur)}</b></div></div>
    <div class="note pay-eq">${t("Gross")} ${money(tot.gross, cur)} − ${t("Deductions")} ${money(tot.deductions, cur)} = ${t("Net")} ${money(tot.net, cur)} · <span class="muted">${t("Exports for accounting integration (in ZenHR: NetSuite, Odoo, QuickBooks, SAP, Xero, Dynamics).")}</span></div>
    ${salaryTable(b.rows, b)}`;
}

function manageView(q) {
  const tab = q.tab === "batches" ? "batches" : "salaries";
  const tabs = [{ label: "Salaries", href: "#/payroll?tab=salaries", on: tab === "salaries" }, { label: "Salary Batches", href: "#/payroll?tab=batches", on: tab === "batches", count: P().batches.length }, { label: "My Salaries", href: "#/payroll?tab=mine", on: false }];
  const actions = isHR() ? `<button class="btn primary" data-act="pay-calc">${ic("plus")} ${t("Calculate")}</button>` : "";
  return checksPanel() + classicCard({ title: "Manage Salaries", tabs, actions, body: tab === "batches" ? batchesTable(q) : salariesBody(q) }) + statutoryPanel(payBranch());
}

// Employees (and staff on the "My Salaries" tab) see only their own rows from sent batches.
function mySalariesView() {
  const u = me();
  const rows = sortedBatches().filter((b) => b.status === PAY_SENT).map((b) => ({ b, r: b.rows.find((r) => r.u === u) })).filter((x) => x.r);
  const tabs = payStaff() ? [{ label: "Salaries", href: "#/payroll?tab=salaries" }, { label: "Salary Batches", href: "#/payroll?tab=batches", count: P().batches.length }, { label: "My Salaries", href: "#/payroll?tab=mine", on: true }] : null;
  const table = dataTable(["Year", "Month", "From Date", "To Date", "Basic Salary", "Net Income", "Payslip"],
    rows.map(({ b, r }) => { const cur = curOfBatch(b); return [r.year, esc(t(MONTHS[r.month])), fmtDate(r.from), fmtDate(r.to), money(r.basic, cur), `<b>${money(r.net, cur)}</b>`, `<a data-act="pay-slip" data-batch="${b.id}" data-u="${esc(u)}">${t("Payslip")}</a>`]; }), "No payslips yet");
  return classicCard({ title: "My Salaries", tabs, intro: `<p class="muted pay-intro">${t("Your payslips appear here once HR sends them.")}</p>`, body: table });
}

registerPage("payroll", {
  label: "Payroll", icon: "payroll", order: 4,
  title: (q) => t(payStaff() && q.tab !== "mine" ? "Manage Salaries" : "My Salaries"),
  render: (q) => (payStaff() && q.tab !== "mine" ? manageView(q) : mySalariesView()),
});

/* ---------------------------------------------------------------------------------------------- */
/* Drawers: payslip, validations, AI analysis, help                                                */
/* ---------------------------------------------------------------------------------------------- */
const payUI = { reopen: null };   // which drawer to reopen after a fix

function payLinesTable(lines, totalLabel, total, cur) {
  return `<table class="schedule pay-lines">${lines.map((l) => `<tr><td>${lineText(l)}</td><td class="pay-num">${money(l.amount, cur)}</td></tr>`).join("") || `<tr><td class="muted">—</td><td></td></tr>`}
    <tr class="pay-sub"><td>${t(totalLabel)}</td><td class="pay-num">${money(total, cur)}</td></tr></table>`;
}

function openPayslip(bid, u) {
  let b = null, row;
  if (bid === "preview") { if (!payStaff() || !USERS[u]) return; const [y, m] = payYM(); row = calcSalary(u, y, m); }
  else { b = batchById(bid); row = b?.rows.find((r) => r.u === u); }
  if (!row) { toast(t("Payslip not found"), true); return; }
  // Strict: an employee only ever sees their own payslip, and only once it was sent.
  if (!payStaff() && !(u === me() && b && b.status === PAY_SENT)) { toast(t("You can only see your own payslips after they are sent."), true); return; }
  const U = USERS[u] || { name: row.name, no: row.no, title: "" }, acct = P().bankAccounts[u], code = row.branch || (b && b.branch) || "EG", cur = row.cur || BRANCHES[code].currency;
  payUI.reopen = null;
  openLayer(drawer({
    title: `${t("Payslip")} — ${monthLabel(row.year, row.month)}`, chipHtml: b ? chip(b.status) : "",
    body: `<div class="pay-slip"><div class="emp-card">${USERS[u] ? avatar(u) : ""}<div><b>${esc(USERS[u] ? userName(u) : row.name)}</b><small>#${esc(row.no)} • ${esc(t(U.title || ""))}</small><br><small>${esc(brName(code))}</small></div></div>
      <div class="box"><dl class="kv"><dt>${t("Period")}</dt><dd>${fmtDate(row.from)} → ${fmtDate(row.to)}</dd>${b?.sentAt ? `<dt>${t("Pay date")}</dt><dd>${fmtDate(b.sentAt)}</dd>` : ""}
        <dt>${t("Bank account")}</dt><dd>${acct ? `${esc(t(acct.bank))} · <span dir="ltr">${esc(maskIban(acct.iban))}</span>` : `<span class="pay-neg">${t("Not provided")}</span>`}</dd>
        <dt>${t("Insurable wage")}</dt><dd>${money(row.insurable, cur)}</dd>${row.annualTaxable != null ? `<dt>${t("Taxable income (annualised, after exemption)")}</dt><dd>${money(row.annualTaxable, cur)}</dd>` : ""}</dl></div>
      <div class="section-title">${t("Earnings")}</div>${payLinesTable(row.earnings, "Gross earnings", row.gross, cur)}
      <div class="section-title">${t("Deductions")}</div>${payLinesTable(row.deductions, "Total deductions", row.totalDed, cur)}
      <div class="pay-netbox"><span>${t("Net pay")}</span><b class="${row.net < 0 ? "pay-neg" : ""}">${money(row.net, cur)}</b><small>${money(row.gross, cur)} − ${money(row.totalDed, cur)}</small></div>
      <div class="section-title">${t("Employer contributions")}</div>${payLinesTable(row.employer, "Employer cost", row.employerCost, cur)}
      <div class="banner info pay-demo">${ic("info")}<span><b>${t("Simplified demo")}.</b> ${t("Social insurance and income tax are calculated here with the branch rules listed below, using simple formulas. In ZenHR these rates are dated settings per country (Settings → Social Security and Tax) that the product keeps and applies for you.")}</span></div>
      <div class="section-title">${t("Statutory settings")} — ${esc(brName(code))}</div><div class="box"><dl class="kv pay-kv">${statutoryRows(code).map(([k, v, n]) => `<dt>${t(k)}</dt><dd>${esc(v)}${n ? `<div class="note">${esc(n)}</div>` : ""}</dd>`).join("")}</dl></div></div>`,
    footer: `<button class="btn" data-act="print">${ic("print")} ${t("Print")}</button><span class="grow"></span><button class="btn" data-act="close">${t("Close")}</button>`,
  }));
}

function findingRow(f) {
  const link = f.act ? `<a data-act="${f.act}" data-u="${esc(f.u)}" ${f.id ? `data-rid="${f.id}"` : ""} ${f.bid ? `data-batch="${f.bid}"` : ""}>${t(f.label)}</a>` : "";
  return `<div class="pay-finding pay-f-${f.sev}"><span class="pay-dot"></span>${USERS[f.u] ? empCell(f.u) : esc(f.u)}<div class="grow">${esc(t(f.text))}${f.extra ? ` <b>${esc(f.extra)}</b>` : ""}</div>${link}</div>`;
}

function openValidations(bid) {
  if (!payStaff()) return;
  const run = runForBatch(bid), list = findings(run.rows, run.batch), c = countSev(list);
  payUI.reopen = { kind: "val", bid: run.batch ? run.batch.id : "preview" };
  const group = (sev, label) => { const g = list.filter((f) => f.sev === sev); return g.length ? `<div class="section-title">${t(label)} (${g.length})</div>${g.map(findingRow).join("")}` : ""; };
  openLayer(drawer({
    title: `${t("Validations")} — ${monthLabel(run.y, run.m)}`, chipHtml: run.batch ? chip(run.batch.status) : "",
    body: `<p class="muted pay-intro">${esc(brName(run.br))}</p><div class="pay-legend pay-legend-row"><span><i style="background:#4169b2"></i>${t("Missing information")} <b>${c.missing}</b></span><span><i style="background:#e0a100"></i>${t("Warning")} <b>${c.warning}</b></span><span><i style="background:#c0392b"></i>${t("Critical")} <b>${c.critical}</b></span></div>
      ${list.length ? group("critical", "Critical") + group("warning", "Warning") + group("missing", "Missing information") : `<div class="empty-state">${t("No issues found")}</div>`}`,
    footer: `<span class="grow"></span><button class="btn" data-act="close">${t("Close")}</button>`,
  }));
}

function openAI() {
  if (!payStaff()) return;
  const run = currentRun(), list = anomalies(run.rows, run.y, run.m, run.br);
  payUI.reopen = null;
  openLayer(drawer({
    title: `${t("AI Analysis")} — ${monthLabel(run.y, run.m)}`,
    body: `<p class="muted pay-intro">${esc(brName(run.br))}</p><p class="note pay-sim">${t("Simulated: simple rule-based checks in this offline demo, not ZenHR's AI model.")}</p>
      ${list.length ? list.map((a) => `<div class="pay-finding pay-f-warning"><span class="pay-dot"></span>${USERS[a.u] ? empCell(a.u) : esc(a.u)}<div class="grow">${esc(t(a.text))}${a.extra ? `<br><b>${esc(a.extra)}</b>` : ""}</div><span class="chip s-pending">${t("Review")}</span></div>`).join("") : `<div class="empty-state">${t("No anomalies found")}</div>`}`,
    footer: `<span class="grow"></span><button class="btn" data-act="close">${t("Close")}</button>`,
  }));
}

function reopenAfterFix() { save(); render(); if (payUI.reopen?.kind === "val") openValidations(payUI.reopen.bid); }

/* ---------------------------------------------------------------------------------------------- */
/* Salary batch approval (Settings > Approvals: "Salary Calculation" = Financial Officer -> admin) */
/* ---------------------------------------------------------------------------------------------- */
registerRequestType("salarybatch", {
  label: "Salary Batches", singular: "Salary Batch", prefix: "SB", detail: "Salary Batch Details", chain: ["finance", "admin"], addable: false,
  details: (r) => { const f = r.fields, cur = BRANCHES[f.branch || "EG"].currency; return [["Batch", `${monthLabel(f.year, f.month)} — ${brName(f.branch || "EG")}`], ["Headcount", f.headcount], ["Gross", money(f.gross, cur)], ["Deductions", money(f.deductions, cur)], ["Net", money(f.net, cur)], ["Employer cost", money(f.employerCost, cur)]]; },
  extra: (r) => {
    if (!payStaff()) return "";
    const s = r.fields.summary || [], cur = BRANCHES[r.fields.branch || "EG"].currency;
    return `<div class="section-title">${t("Submitted totals")}</div><div class="box"><table class="schedule pay-lines"><tr><th>${t("Employee")}</th><th class="pay-num">${t("Gross")}</th><th class="pay-num">${t("Deductions")}</th><th class="pay-num">${t("Net")}</th></tr>
      ${s.map((x) => `<tr><td>${esc(USERS[x.u] ? userName(x.u) : x.u)}</td><td class="pay-num">${money(x.gross, cur)}</td><td class="pay-num">${money(x.ded, cur)}</td><td class="pay-num">${money(x.net, cur)}</td></tr>`).join("")}
      <tr class="pay-sub"><td>${t("Total")}</td><td class="pay-num">${money(r.fields.gross, cur)}</td><td class="pay-num">${money(r.fields.deductions, cur)}</td><td class="pay-num">${money(r.fields.net, cur)}</td></tr></table></div>
      ${batchById(r.fields.batchId) ? `<div style="margin-top:10px"><a data-act="pay-open-batch" data-batch="${r.fields.batchId}">${t("Open batch in Payroll")} →</a></div>` : ""}`;
  },
  approveSummary: (r) => [["Batch", `${monthLabel(r.fields.year, r.fields.month)} — ${brName(r.fields.branch || "EG")}`], ["Headcount", r.fields.headcount], ["Net payroll", money(r.fields.net, BRANCHES[r.fields.branch || "EG"].currency)]],
  apply: (r) => { const b = batchById(r.fields.batchId); if (b && b.reqId === r.id) { b.status = "Approved"; b.approvedAt = now(); notify("salim", `${t("Salary batch approved — ready to send to employees")}: ${brName(b.branch || "EG")}, ${monthLabel(b.year, b.month)}`, r.id, "#/payroll?tab=batches"); } },
  onReject: (r) => { const b = batchById(r.fields.batchId); if (b && b.reqId === r.id && b.status === "Pending") b.status = PAY_DRAFT; },
});

function batchFields(b) {
  const tot = batchTotals(b.rows);
  return { batchId: b.id, branch: b.branch || "EG", year: b.year, month: b.month, headcount: tot.headcount, gross: tot.gross, deductions: tot.deductions, net: tot.net, employerCost: tot.employerCost,
    summary: b.rows.map((r) => ({ u: r.u, gross: r.gross, ded: r.totalDed, net: r.net })) };
}

/* ---------------------------------------------------------------------------------------------- */
/* Exports (CSV)                                                                                   */
/* ---------------------------------------------------------------------------------------------- */
const fileTag = (b) => `${(b.branch || "EG").toLowerCase()}-${b.year}-${pad(b.month + 1)}`;
function exportBankFile(b) {
  const cur = curOfBatch(b);
  const rows = b.rows.map((r) => { const a = P().bankAccounts[r.u]; return [USERS[r.u]?.name || r.name, r.no, a ? a.bank : "MISSING", a ? maskIban(a.iban) : "MISSING", r.net.toFixed(2)]; });
  downloadFile(`bank-file-${fileTag(b)}.csv`, toCsv([["Employee", "Employment No", "Bank", "IBAN", `Net Pay (${cur})`], ...rows, ["Total", "", "", "", batchTotals(b.rows).net.toFixed(2)]]));
  toast(t("Bank file exported"));
}
// KSA: Wage Protection System file for Mudad (one line per employee: ID/iqama, bank, basic, housing, other, deductions, net).
function exportWps(b) {
  const rows = b.rows.map((r) => { const a = P().bankAccounts[r.u], e = (lbl) => paySum(r.earnings.filter((l) => l.label === lbl));
    const other = (payCents(r.gross) - payCents(e("Basic Salary")) - payCents(e("Housing Allowance"))) / 100;
    return [USERS[r.u]?.name || r.name, idOf(r.u) || "MISSING", a ? a.bank : "MISSING", a ? maskIban(a.iban) : "MISSING", e("Basic Salary").toFixed(2), e("Housing Allowance").toFixed(2), other.toFixed(2), r.totalDed.toFixed(2), r.net.toFixed(2)]; });
  const tot = batchTotals(b.rows);
  downloadFile(`wps-mudad-${fileTag(b)}.csv`, toCsv([[`WPS payroll file (Mudad) — ${BRANCHES.SA.name} — ${MONTHS[b.month]} ${b.year} — SAR`], ["Employee", "National ID / Iqama", "Bank", "IBAN", "Basic", "Housing", "Other earnings", "Deductions", "Net Pay"], ...rows, ["Total", "", "", "", "", "", "", tot.deductions.toFixed(2), tot.net.toFixed(2)]]));
  toast(t("WPS file exported"));
}
// Egypt: Estimara 2 (NOSI) — insurable wage and the employee / employer shares per employee.
function exportEstimara(b) {
  const share = (r, list) => paySum(list.filter((l) => l.kind === "si"));
  const rows = b.rows.map((r) => [USERS[r.u]?.name || r.name, r.no, idOf(r.u) || (idKind(r.u) ? "MISSING" : "Not required (non-Egyptian)"), r.insurable.toFixed(2), share(r, r.deductions).toFixed(2), share(r, r.employer).toFixed(2)]);
  const tot = batchTotals(b.rows);
  downloadFile(`estimara2-nosi-${fileTag(b)}.csv`, toCsv([[`Estimara 2 (NOSI) — ${BRANCHES.EG.name} — ${MONTHS[b.month]} ${b.year} — EGP (demo format)`], ["Employee", "Employment No", "National ID", "Insurable Wage", "Employee Share", "Employer Share"], ...rows,
    ["Total", "", "", (b.rows.reduce((s, r) => s + payCents(r.insurable), 0) / 100).toFixed(2), tot.si.toFixed(2), tot.employer.toFixed(2)]]));
  toast(t("Estimara 2 file exported"));
}
function exportJournal(b) {
  const tot = batchTotals(b.rows), cur = curOfBatch(b);
  // Debits = gross + employer insurance; credits = everything withheld + employer insurance + net. They balance.
  const lines = [["Salaries & Wages Expense", tot.gross, 0], ["Employer Social Insurance Expense", tot.employer, 0],
    ["Social Insurance Payable (employee + employer)", 0, (payCents(tot.si) + payCents(tot.employer)) / 100], ["Income Tax Payable", 0, tot.tax],
    ["Employee Loans Receivable", 0, tot.loan], ["In-Advance Salaries Receivable", 0, tot.advance], ["Payroll Deductions (absence, unpaid leave, penalties)", 0, tot.pretax],
    ["Net Salaries Payable (bank)", 0, tot.net]].filter((l) => l[1] || l[2]);
  const dr = lines.reduce((s, l) => s + payCents(l[1]), 0) / 100, cr = lines.reduce((s, l) => s + payCents(l[2]), 0) / 100;
  downloadFile(`journal-entries-${fileTag(b)}.csv`, toCsv([[`Journal entries — ${BRANCHES[b.branch || "EG"].name} — ${MONTHS[b.month]} ${b.year} — ${cur} — export for accounting integration`], ["Account", "Debit", "Credit"],
    ...lines.map((l) => [l[0], l[1] ? l[1].toFixed(2) : "", l[2] ? l[2].toFixed(2) : ""]), ["Total", dr.toFixed(2), cr.toFixed(2)]]));
  toast(t("Journal entries exported for accounting integration"));
}

/* ---------------------------------------------------------------------------------------------- */
/* Actions                                                                                         */
/* ---------------------------------------------------------------------------------------------- */
const hrOnly = () => { if (isHR()) return true; toast(t("Only HR can do this"), true); return false; };
const selBatch = (el) => batchById(el.dataset.batch);

function calcModal() {
  const [y, m] = payYM(), br = payBranch();
  confirmModal({
    title: `${t("Calculate salaries")} — ${esc(brName(br))}`, okLabel: t("Calculate"),
    body: `<div class="form"><div class="row2">${field("Year", `<select id="payY">${opts([y - 1, y, y + 1].map(String), String(y), false)}</select>`, true)}${field("Month", `<select id="payM">${opts(MONTHS.map((n, i) => [String(i), n]), String(m), false)}</select>`, true)}</div>
      <div class="row2">${field("Level", `<input value="${esc(t("Branch"))}" disabled>`)}${field("Name", `<input value="${esc(brName(br))}" disabled>`)}</div>
      <div class="info"><b>${t("Included")}:</b><ul class="pay-ul"><li>${t("Basic, housing and transport for every active and suspended employee of the branch")}</li><li>${t("Approved financials, overtime, encashments and in-advance salaries in the month")}</li><li>${t("Loan instalments due, unpaid leave, attendance and disciplinary deductions")}</li><li>${t("Branch social insurance and income tax (simplified demo)")}</li></ul></div></div>`,
    onOk: (el) => {
      const yy = +$("#payY", el).value, mm = +$("#payM", el).value, ex = batchOf(yy, mm, br);
      if (ex && ex.status !== PAY_DRAFT) { toast(`${t("This month already has a batch that is")} “${t(ex.status)}”. ${ex.status === "Approved" ? t("Revert it to draft to recalculate.") : ""}`, true); return false; }
      if (!runPeople(yy, mm, br).length) { toast(t("No employees in this branch for that month"), true); return false; }
      const b = calcBatch(yy, mm, br); save(); go("payroll", { tab: "salaries", batch: b.id });
      toast(`${t("Salaries calculated for")} ${b.rows.length} ${t("employees")} — ${brName(br)}, ${monthLabel(yy, mm)}`);
    },
  });
}

function idModal(u) {
  const iq = idKind(u) === "iqama";
  confirmModal({ title: `${t("Add ID number")} — ${esc(userName(u))}`, okLabel: t("Save"),
    body: `<div class="form">${field(iq ? "Iqama number" : "National ID", `<input id="payNid" inputmode="numeric" maxlength="14" dir="ltr">`, true, t("Enter 10 to 14 digits"))}</div>`,
    onOk: (m) => { const v = $("#payNid", m).value.trim(); if (!/^\d{10,14}$/.test(v)) { toast(t("Enter 10 to 14 digits"), true); return false; }
      P().nationalIds[u] = v; toast(t("ID number saved")); setTimeout(reopenAfterFix, 0); } });
}
function bankModal(u) {
  const br = brOf(u), fmt = PAY_IBAN[br];
  confirmModal({ title: `${t("Add bank account")} — ${esc(userName(u))}`, okLabel: t("Save"),
    body: `<div class="form">${field("Bank", `<select id="payBank">${opts(PAY_BANKS[br], PAY_BANKS[br][0], false)}</select>`, true)}${field("IBAN", `<input id="payIban" placeholder="${fmt.eg}" dir="ltr">`, true, `${t("IBAN format")}: ${fmt.eg}`)}</div>`,
    onOk: (m) => { const iban = $("#payIban", m).value.replace(/\s+/g, "").toUpperCase(); if (!fmt.re.test(iban)) { toast(t("The IBAN doesn't match the format for this country"), true); return false; }
      P().bankAccounts[u] = { bank: $("#payBank", m).value, iban }; toast(t("Bank account saved")); setTimeout(reopenAfterFix, 0); } });
}

registerActions({
  "pay-calc": () => { if (hrOnly()) calcModal(); },
  "pay-branch": (el) => {
    const code = el.dataset.code, tab = el.dataset.tab;
    if (tab === "batches") { go("payroll", { tab, bf: code }); return; }
    S.branch = code; save(); go("payroll", { tab });   // same branch as the top-bar selector
  },
  "pay-recalc": (el) => { const b = selBatch(el); if (!b || !hrOnly()) return; if (b.status !== PAY_DRAFT) { toast(t("Batch is locked while in approval"), true); return; } calcBatch(b.year, b.month, b.branch || "EG"); save(); render(); toast(`${t("Salaries calculated for")} ${b.rows.length} ${t("employees")} — ${monthLabel(b.year, b.month)}`); },
  "pay-validations": () => openValidations("preview"),
  "pay-errors": (el) => openValidations(el.dataset.batch),
  "pay-ai": () => openAI(),
  "pay-detector-help": () => openLayer(drawer({ title: t("What is the Payroll Run Error Detector?"),
    body: `<p>${t("The Payroll Run Error Detector checks every employee in the run before you process payroll:")}</p><ul class="pay-ul pay-help"><li><i style="background:#4169b2"></i>${t("Missing information: data payroll needs, e.g. a bank account or national ID.")}</li><li><i style="background:#e0a100"></i>${t("Warning: unusual items to double-check, e.g. a big salary change or unpaid leave.")}</li><li><i style="background:#c0392b"></i>${t("Critical: errors that block submitting the batch, e.g. negative net pay or a terminated employee in the run.")}</li></ul>`,
    footer: `<span class="grow"></span><button class="btn primary" data-act="close">${t("Got it")}</button>` })),
  "pay-slip": (el) => openPayslip(el.dataset.batch, el.dataset.u),
  "pay-open-req": (el) => { if (payStaff()) window.openRequest?.(el.dataset.rid); },
  "pay-approvals": (el) => { const b = selBatch(el); if (b?.reqId) window.openRequest?.(b.reqId); },
  "pay-open-batch": (el) => { const b = selBatch(el); if (!b || !payStaff()) return; closeLayer(); if ((b.branch || "EG") !== payBranch()) S.branch = b.branch || "EG"; save(); go("payroll", { tab: "salaries", batch: b.id }); },
  "pay-fix-bank": (el) => { if (hrOnly() && USERS[el.dataset.u]) bankModal(el.dataset.u); },
  "pay-fix-id": (el) => { if (hrOnly() && USERS[el.dataset.u]) idModal(el.dataset.u); },
  "pay-remove-row": (el) => { const b = selBatch(el); if (!b || !hrOnly() || b.status !== PAY_DRAFT) return; b.rows = b.rows.filter((r) => r.u !== el.dataset.u); toast(t("Removed from the batch")); reopenAfterFix(); },
  "pay-submit": (el) => {
    const b = selBatch(el); if (!b || !hrOnly() || b.status !== PAY_DRAFT) return;
    if (countSev(findings(b.rows, b)).critical) { toast(t("Fix the critical errors before submitting"), true); openValidations(b.id); return; }
    const tot = batchTotals(b.rows), cur = curOfBatch(b);
    confirmModal({ title: t("Submit salary batch for approval?"), text: `${monthLabel(b.year, b.month)} — ${esc(brName(b.branch || "EG"))}. ${t("It goes to the Financial Officer, then the named admin.")}`,
      body: `<div class="box" style="margin-bottom:12px"><dl class="kv"><dt>${t("Headcount")}</dt><dd>${tot.headcount}</dd><dt>${t("Gross")}</dt><dd>${money(tot.gross, cur)}</dd><dt>${t("Deductions")}</dt><dd>${money(tot.deductions, cur)}</dd><dt>${t("Net")}</dt><dd>${money(tot.net, cur)}</dd><dt>${t("Employer cost")}</dt><dd>${money(tot.employerCost, cur)}</dd></dl></div>`,
      okLabel: t("Submit"),
      onOk: () => { b.status = "Pending"; const req = newRequest("salarybatch", me(), batchFields(b)); b.reqId = req.id; if (req.status === "Approved") TYPES.salarybatch.apply(req);
        save(); render(); toast(t("Salary batch submitted for approval")); } });
  },
  "pay-revert": (el) => {
    const b = selBatch(el); if (!b || !hrOnly() || b.status !== "Approved") return;
    confirmModal({ title: t("Revert to draft?"), text: t("The batch goes back to Waiting / Draft so it can be recalculated. It will need approval again."), okLabel: t("Revert to Draft"), okClass: "danger",
      onOk: () => { b.status = PAY_DRAFT; b.revertedAt = now(); notify("bahgat", `${t("Salary batch was returned to draft")}: ${brName(b.branch || "EG")}, ${monthLabel(b.year, b.month)}`, b.reqId, "#/payroll?tab=batches"); save(); render(); toast(t("Batch reverted to draft")); } });
  },
  "pay-send": (el) => {
    const b = selBatch(el); if (!b || !hrOnly() || b.status !== "Approved") return;
    confirmModal({ title: t("Send payslips to employees?"), text: `${monthLabel(b.year, b.month)} — ${esc(brName(b.branch || "EG"))} — ${b.rows.length} ${t("employees")}. ${t("Each employee can then see their payslip in My Salaries. Loan instalments due this month are marked Paid.")}`, okLabel: t("Send"),
      onOk: () => {
        b.status = PAY_SENT; b.sentAt = now();
        for (const row of b.rows) {
          // Mark the instalments this payroll deducted as Paid on the loan's schedule.
          for (const ref of row.refs?.loans || []) { const p = S.requests.find((r) => r.id === ref.reqId)?.fields.schedule?.[ref.idx]; if (p) p.status = "Paid"; }
          notify(row.u, `${t("Your payslip is ready:")} ${monthLabel(b.year, b.month)} — ${money(row.net, row.cur || curOfBatch(b))}`, null, "#/payroll?tab=mine");
        }
        save(); render(); toast(t("Payslips sent to employees"));
      } });
  },
  "pay-bankfile": (el) => { const b = selBatch(el); if (b && payStaff() && b.status === PAY_SENT) exportBankFile(b); },
  "pay-wps": (el) => { const b = selBatch(el); if (b && payStaff() && b.status === PAY_SENT && b.branch === "SA") exportWps(b); },
  "pay-estimara": (el) => { const b = selBatch(el); if (b && payStaff() && b.status === PAY_SENT && (b.branch || "EG") === "EG") exportEstimara(b); },
  "pay-journal": (el) => { const b = selBatch(el); if (b && payStaff() && ["Approved", PAY_SENT].includes(b.status)) exportJournal(b); },
});

document.addEventListener("change", (e) => { if (e.target.matches?.("[data-paypick]")) go("payroll", { tab: "salaries", batch: e.target.value }); });
document.addEventListener("input", (e) => {
  if (!e.target.matches?.("[data-paysearch]")) return;
  const s = e.target.value.trim().toLowerCase();
  $$(".pay-table tbody tr[data-name]").forEach((tr) => (tr.hidden = !!s && !tr.dataset.name.includes(s)));
});

/* Dashboard "My Tasks" for HR (all branches). */
registerTaskProvider((u) => {
  if (!isHR(u)) return [];
  const [y, m] = payYM(), out = [];
  for (const br of Object.keys(BRANCHES)) {
    if (!runPeople(y, m, br).length) continue;
    const b = batchOf(y, m, br);
    if (!b) out.push({ label: `${t("Calculate this month's payroll")} (${brName(br)}, ${monthLabel(y, m)})`, link: "#/payroll" });
    else if (b.status === PAY_DRAFT) out.push({ label: `${t("Submit the salary batch for approval")} (${brName(br)}, ${monthLabel(y, m)})`, link: `#/payroll?tab=salaries&batch=${b.id}` });
  }
  P().batches.filter((x) => x.status === "Approved").forEach((x) => out.push({ label: `${t("Send approved payslips")} (${brName(x.branch || "EG")}, ${monthLabel(x.year, x.month)})`, link: "#/payroll?tab=batches" }));
  return out;
});

/* ---------------------------------------------------------------------------------------------- */
/* Seed: bank accounts / ID numbers (two Egypt staff without a bank account, one without an ID),  */
/* a >20% raise and an unpaid leave this month, and past batches: Egypt two months ago "Sent To    */
/* Employee" + last month "Approved"; KSA and Iraq last month "Sent To Employee".                  */
/* ---------------------------------------------------------------------------------------------- */
registerSeed(() => {
  const pay = S.payroll = { bankAccounts: {}, nationalIds: {}, batches: [] };
  const digits = (seed, n) => { let s = ""; for (let k = 0; s.length < n; k++) s += String((seed * 7919 + k * 104729) % 1000).padStart(3, "0"); return s.slice(0, n); };
  Object.keys(USERS).forEach((u, i) => {
    const br = brOf(u), banks = PAY_BANKS[br];
    const iban = br === "SA" ? `SA${digits(i + 3, 22)}` : br === "IQ" ? `IQ${digits(i + 5, 2)}RAFB${digits(i + 7, 15)}` : `EG${digits(i + 1, 27)}`;
    if (!["amgad", "feryal"].includes(u)) pay.bankAccounts[u] = { bank: banks[i % banks.length], iban };
    if (u !== "sayed" && idKind(u) === "national") pay.nationalIds[u] = `${br === "EG" ? "2" : "1"}${digits(i + 11, br === "EG" ? 13 : 11)}`;
  });
  const [y, m] = payYM(), ms = monthStart(y, m), ts = (iso, h = 10) => parseDate(iso).getTime() + h * 3600000;

  // Feryal's raise (18,000 -> 25,000 EGP, +39%) effective the 1st of this month: >20% warning and a net-pay jump.
  if (USERS.feryal) {
    const adj = newRequest("salaryadj", "feryal", { component: "Basic salary", old: 18000, amount: 25000, effective: ms }, "Annual review and promotion", ts(addDays(ms, -6)), "salim");
    approveAll(adj, ts(addDays(ms, -4)));
  }
  // Two days of unpaid vacation for Amgad this month (first two consecutive working days from the 8th).
  if (USERS.amgad) {
    let d = 8; while (d < 25 && workDays(isoDate(new Date(y, m, d)), isoDate(new Date(y, m, d + 1))) < 2) d++;
    const from = isoDate(new Date(y, m, d)), to = isoDate(new Date(y, m, d + 1));
    const lv = newRequest("timeoff", "amgad", { leaveType: "Unpaid Vacation", from, to, days: workDays(from, to) }, "Personal matter", ts(addDays(from, -5)), "amgad");
    approveAll(lv, ts(addDays(from, -4)));
  }
  // Past batches, each approved by Bahgat (Financial Officer) then Magdy (named admin).
  const past = [["EG", 2, PAY_SENT], ["EG", 1, "Approved"], ["SA", 1, PAY_SENT], ["IQ", 1, PAY_SENT]];
  for (const [br, back, status] of past) {
    let [hy, hm] = [y, m]; for (let k = 0; k < back; k++) [hy, hm] = prevYM(hy, hm);
    const rows = runPeople(hy, hm, br).map((u) => calcSalary(u, hy, hm, true));
    if (!rows.length) continue;
    const end = monthEnd(hy, hm);
    const b = { id: uid("b"), branch: br, year: hy, month: hm, level: "Branch", name: BRANCHES[br].name, status: "Pending", rows, createdAt: ts(addDays(end, -4)), calculatedAt: ts(addDays(end, -4)), by: "salim", reqId: null };
    pay.batches.push(b);
    const req = newRequest("salarybatch", "salim", batchFields(b), "", ts(addDays(end, -4), 11), "salim");
    b.reqId = req.id;
    approveAll(req, ts(addDays(end, -2), 12));
    if (status === PAY_SENT) { b.status = PAY_SENT; b.sentAt = ts(addDays(end, -1), 9); }
  }
});
