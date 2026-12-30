/* Request types that go through approvals: forms, rules, what happens on approval.
   Chains, limits and wording follow the ZenHR demo (Egypt branch) unless noted. */
"use strict";

Object.assign(AR, {
  // Earned Wage Access
  "Earned Wage Access": "السحب المبكر من الأجر المكتسب", "Earned Wage Access request": "طلب سحب مبكر من الأجر", "Earned Wage Access Details": "تفاصيل السحب المبكر من الأجر",
  "Request Earned Wage Access": "طلب سحب مبكر من الأجر", "Working days elapsed this month": "أيام العمل المنقضية هذا الشهر", "Earned so far this month": "المكتسب حتى الآن هذا الشهر",
  "Available now (50% cap, minus EWA already taken)": "المتاح الآن (حد 50% مطروحاً منه ما سُحب)", "Service fee (demo value)": "رسوم الخدمة (قيمة تجريبية)", "Service fee": "رسوم الخدمة",
  "Net received": "الصافي المستلم", "Net Received": "الصافي المستلم", "Requested Amount": "المبلغ المطلوب", "Payroll Deduction": "الخصم من الراتب", "Month": "الشهر", "Payment": "الدفع",
  "Awaiting payment": "بانتظار الدفع", "Payment verification": "التحقق من الدفع", "Mark as paid": "تأكيد الدفع", "Payment reference": "مرجع الدفع", "Payment date": "تاريخ الدفع",
  "Payment method": "طريقة الدفع", "Bank transfer": "تحويل بنكي", "Cash": "نقداً", "Mobile wallet": "محفظة إلكترونية", "Marked as paid": "تم تأكيد الدفع", "Paid by": "دفع بواسطة",
  "EWA already taken this month": "ما سُحب هذا الشهر", "Earned to date": "المكتسب حتى تاريخه", "50% cap": "حد 50%",
  "Paid out before payday and deducted (amount + fee) from this month's payroll.": "يُصرف قبل يوم الراتب ويُخصم (المبلغ + الرسوم) من راتب هذا الشهر.",
  "Amount must be more than the service fee": "يجب أن يكون المبلغ أكبر من رسوم الخدمة", "Amount is more than the available earned wage": "المبلغ أكبر من الأجر المكتسب المتاح",
  "At most 2 Earned Wage Access requests per month": "طلبان كحد أقصى للسحب المبكر في الشهر", "Finance confirms the transfer and records its reference.": "يؤكد قسم المالية التحويل ويسجل مرجعه.",
  "Approved — waiting for Finance to pay and verify.": "معتمد — بانتظار قيام المالية بالدفع والتحقق.", "Your Earned Wage Access was paid": "تم صرف طلب السحب المبكر من الأجر",
  "Pay Earned Wage Access:": "صرف سحب مبكر من الأجر:", "Reference is required": "المرجع مطلوب", "Deducted in the payroll of": "يُخصم في راتب",
  // Per diem
  "Destination type": "نوع الوجهة", "Destination Type": "نوع الوجهة", "Domestic": "داخلية", "International": "دولية", "Per diem": "البدل اليومي", "Per Diem": "البدل اليومي",
  "Per Diem Breakdown": "تفصيل البدل اليومي", "Per diem breakdown": "تفصيل البدل اليومي", "Meals": "الوجبات", "Accommodation": "السكن", "Transport": "المواصلات", "Rate per day": "المعدل اليومي",
  "Total": "الإجمالي", "Component": "البند", "Business Trip Per Diem": "بدل رحلة العمل اليومي",
  "Daily per diem rates per branch and destination type are demo values to confirm.": "معدلات البدل اليومي لكل فرع ونوع وجهة قيم تجريبية للتأكيد.",
  "Paid with the payroll of the month the trip ends, once approved.": "يُصرف مع راتب الشهر الذي تنتهي فيه الرحلة بعد الاعتماد.",
  // Expenses
  "Expenses": "المصروفات", "Expense claim": "مطالبة مصروفات", "Expense Claim Details": "تفاصيل مطالبة المصروفات", "Request Expense Claim": "طلب مطالبة مصروفات",
  "Expense lines": "بنود المصروفات", "Add line": "إضافة بند", "Remove": "حذف", "Currency": "العملة", "Exchange rate": "سعر الصرف", "Receipt": "الإيصال",
  "Travel": "سفر", "Medical supplies": "مستلزمات طبية", "Training": "تدريب", "Other": "أخرى", "Total claimed": "إجمالي المطالبة", "Lines": "البنود", "Converted": "بعد التحويل",
  "Expense Reimbursement": "تعويض مصروفات", "Reimbursed in the payroll of": "يُعوَّض في راتب", "Add at least one expense line": "أضف بنداً واحداً على الأقل", "A receipt is required for each line": "الإيصال مطلوب لكل بند",
  "Exchange rate must be more than 0": "يجب أن يكون سعر الصرف أكبر من 0", "Expense date can't be in the future": "لا يمكن أن يكون تاريخ المصروف في المستقبل",
  "Expenses older than 90 days can't be claimed": "لا يمكن المطالبة بمصروفات أقدم من 90 يوماً", "Line": "البند",
  "Reimbursed with the payroll of the month the claim is approved (non-taxable).": "يُعوَّض مع راتب الشهر الذي تُعتمد فيه المطالبة (غير خاضع للضريبة).",
  "USD lines are converted to the branch currency at the rate entered (ZenHR has exchange-rate settings; demo default 1 USD = 1,310 IQD).": "تُحوَّل بنود الدولار إلى عملة الفرع بالسعر المُدخل (لدى ZenHR إعدادات لأسعار الصرف؛ القيمة التجريبية 1 دولار = 1,310 دينار).",
});

const LEAVES = {
  "Annual Vacations - Regular":   { icon: "✈️", attachment: false, eoy: 28 },
  "Annual Vacations - Emergency": { icon: "👋", attachment: false, eoy: 7 },
  "Sickness Vacation":            { icon: "🤒", attachment: true, eoy: 90 },
  "Overtime Compensatory":        { icon: "⏱️", attachment: false, eoy: 10 },
  "Maternity Leave":              { icon: "👶", attachment: true, eoy: 90, gender: "Female" },
  "Pilgrimage Leave":             { icon: "🕋", attachment: false, eoy: 30, afterYears: 5 },
  "Paternity Leave":              { icon: "👨‍🍼", attachment: true, eoy: 3, gender: "Male" },
  "Marriage Leave":               { icon: "💍", attachment: true, eoy: 5 },
  "Eddah Leave":                  { icon: "🕊️", attachment: true, eoy: 130, gender: "Female" },
  "Exam Leave":                   { icon: "📝", attachment: true, eoy: 10 },
  "Unpaid Vacation":              { icon: "📅", attachment: false, unlimited: true },
};
// Leave types offered to an employee = their branch's list (countries.js); entitlement can differ per country.
const leavesFor = (u) => branchOf(u).leaves.filter((k) => LEAVES[k]);
const entitlement = (u, lt) => branchOf(u).leaveRules?.[lt] ?? LEAVES[lt]?.eoy ?? 0;
const LOANS = {
  "Employee Loan": { min: 20000, max: 90000, maxPayments: 12, afterMonths: 3 },
  "Housing Loan":  { min: 50000, max: 150000, maxPayments: 12, afterMonths: 12 },
  "Personal Loan": { min: 5000,  max: 30000,  maxPayments: 6, afterMonths: 1 },
};
// Loan limits in the branch currency. Egypt matches the ZenHR demo; KSA and Iraq are demo values to confirm.
const LOANS_BRANCH = {
  SA: { "Employee Loan": { min: 5000, max: 30000, maxPayments: 12, afterMonths: 3 }, "Housing Loan": { min: 20000, max: 100000, maxPayments: 12, afterMonths: 12 } },
  IQ: { "Employee Loan": { min: 1000000, max: 10000000, maxPayments: 12, afterMonths: 3 }, "Personal Loan": { min: 250000, max: 3000000, maxPayments: 6, afterMonths: 1 } },
};
const loanRulesFor = (u) => (branchOf(u).code === "EG" ? LOANS : LOANS_BRANCH[branchOf(u).code] || LOANS);
const cur = (u) => currencyOf(u);
const FIN_NAMES = ["Bonus", "Mobile Allowance", "Transportation Allowance", "Expense Reimbursement", "Absence Deduction"];
const MISC_NAMES = ["Access Request", "Asset Request", "Business Card", "HR Letter Request", "Insurance Upgrade", "Course Request", "Resignation"];
const LETTER_TYPES = ["Experience Letter", "Salary Certificates", "End of Probation Form"];
const AIR_POLICIES = { "Annual Home Ticket": { slices: ["Economy – Cairo ↔ Amman", "Economy – Cairo ↔ Riyadh", "Economy – Cairo ↔ Dubai"], amount: 9500 }, "Business Travel Ticket": { slices: ["Economy – any route"], amount: 14000 } };
const SUSPENSION_REASONS = ["Disciplinary investigation", "Unpaid personal leave", "Legal case", "Other"];

const minDate = () => todayIso();
const reqForField = () => field("Requested for", `<select name="emp">${canRequestFor().map((u) => `<option value="${u}" ${u === me() ? "selected" : ""}>${esc(userName(u))}${u === me() ? ` (${t("Myself")})` : ""}</option>`).join("")}</select>`, true);
const notesField = (req = false) => field("Notes", `<textarea name="notes" placeholder="${t("Add Notes Here")}"></textarea>`, req);
const attachField = () => `<div class="field"><label>${t("Attachments")}</label><label class="drop" style="display:block;cursor:pointer;font-weight:400">${ic("upload", 22, 'style="color:#008483"')}<div><b>${t("Drag your file(s) or")} <a>${t("click to upload")}</a></b></div><div>${t("Accepted formats are pdf, doc, xls, xlsx, docx, txt, csv, jpeg, jpg and png (file must be 5MBs or less).")}</div><input type="file" name="files" multiple hidden></label><div class="note" data-files></div></div>`;
const calcBox = (label, attr = "data-calc") => `<div class="field calc"><span>${t(label)}</span><b ${attr}>—</b></div>`;
const yearsOfService = (u) => (now() - parseDate(USERS[u].joined).getTime()) / (365.25 * DAY);

// Egypt branch: Friday and Saturday are days off and aren't counted.
function workDays(from, to) {
  if (!from || !to || to < from) return 0;
  let n = 0;
  for (let d = parseDate(from); d <= parseDate(to); d = new Date(d.getTime() + DAY)) if (![5, 6].includes(d.getDay()) && !isHoliday(isoDate(d))) n++;
  return n;
}
const HOLIDAYS = () => S.holidays || [];
const isHoliday = (iso) => HOLIDAYS().some((h) => h.date === iso);
function otInfo(from, to, u = me()) {
  if (!from || !to) return { hours: 0, type: "", rate: 0 };
  const o = branchOf(u).overtime, a = new Date(from), b = new Date(to), hours = +((b - a) / 3600000).toFixed(2), dow = a.getDay(), h = a.getHours();
  const [type, rate] = branchOf(u).weekend.includes(dow) || isHoliday(isoDate(a)) ? [`Weekend / Holiday ${o.weekend}x`, o.weekend] : h >= 19 || h < 7 ? [`Weekday Night ${o.night}x`, o.night] : [`Weekday Day ${o.day}x`, o.day];
  return { hours, type, rate };
}
const hourlyRate = (u) => USERS[u].basic / 30 / 8;
const dailyRate = (u) => USERS[u].basic / 30;
function tripDays(f) { if (!f.from || !f.to) return { days: 0, nights: 0 }; const d = daysBetween(f.from, f.to) + 1; return { days: Math.max(d, 0), nights: Math.max(d - 1, 0) }; }
const balanceOf = (u, lt) => (S.balances[u] ||= {})[lt] ||= { available: LEAVES[lt]?.unlimited ? 0 : entitlement(u, lt), eoy: entitlement(u, lt) };

/* --------------------------------------------------------------------- */
registerRequestType("timeoff", {
  label: "Time Offs", singular: "Time off request", prefix: "LEAV", detail: "Time Off Details", form: "Request Time Off", chain: ["dm"], skipDays: 1, cancellable: true,
  formHtml: () => `${reqForField()}${field("Time off type", `<select name="leaveType">${opts(leavesFor(me()))}</select>`, true)}
    <div class="field"><label>${t("Date")}<i>*</i></label><div class="row2"><input type="date" name="from" min="${minDate()}"><span>${t("to")}</span><input type="date" name="to" min="${minDate()}"></div></div>
    ${calcBox("Amount")}<div class="note" data-bal></div>${notesField()}${attachField()}`,
  onInput: (f) => { const v = (n) => f.elements[n].value, sel = f.elements.leaveType;
    if (sel.dataset.emp !== v("emp")) { const keep = sel.value; sel.innerHTML = opts(leavesFor(v("emp")), keep); sel.dataset.emp = v("emp"); }
    $("[data-calc]", f).textContent = `${num3(workDays(v("from"), v("to")))} ${t("Days")}`;
    const lt = v("leaveType"), emp = v("emp"); $("[data-bal]", f).textContent = lt && !LEAVES[lt].unlimited ? `${t("Available balance")}: ${num3(balanceOf(emp, lt).available)} ${t("Days")}` : ""; },
  validate: (f, { v, bad, need }, emp, files) => {
    need("leaveType", "Time off type"); need("from", "Start date"); need("to", "End date");
    const lt = v("leaveType"), rule = LEAVES[lt], days = workDays(v("from"), v("to"));
    if (lt && !leavesFor(emp).includes(lt)) bad("leaveType", `${t(lt)} ${t("isn't available in this employee's branch")}`);
    if (v("from") && v("from") < todayIso()) bad("from", t("You can't request a time off in the past"));
    if (v("from") && v("to") && v("to") < v("from")) bad("to", t("End date must be after the start date"));
    if (v("from") && v("to") && v("to") >= v("from") && days === 0) bad("to", t("The selected dates are all days off or holidays"));
    if (rule?.attachment && !files.length) bad("files", `${t("An attachment is mandatory for")} ${t(lt)}`);
    if (rule?.gender && USERS[emp].gender !== rule.gender) bad("leaveType", `${t(lt)} ${t("isn't available for this employee")}`);
    if (rule?.afterYears && yearsOfService(emp) < rule.afterYears) bad("leaveType", `${t(lt)} ${t("is allowed after")} ${rule.afterYears} ${t("years of service")}`);
    if (rule && !rule.unlimited && days > balanceOf(emp, lt).available) bad("leaveType", `${t("Not enough balance")}: ${num3(balanceOf(emp, lt).available)} ${t("days available")}`);
    if (S.requests.some((r) => r.empId === emp && r.type === "timeoff" && ["Pending", "Approved", "Request to Cancel"].includes(r.status) && !(v("to") < r.fields.from || v("from") > r.fields.to))) bad("from", t("There is already a time off request in this period"));
    return { leaveType: lt, from: v("from"), to: v("to"), days };
  },
  details: (r) => [["Date Range", `${fmtDate(r.fields.from)} → ${fmtDate(r.fields.to)}`], ["No. of Days", `${num3(r.fields.days)} ${t("Days")}`], ["Time Off Type", t(r.fields.leaveType)]],
  extra: (r) => { const f = r.fields, b = balanceOf(r.empId, f.leaveType), un = LEAVES[f.leaveType]?.unlimited;
    return `<div class="section-title">${t("Time Off Balances")}</div><div class="box"><dl class="kv"><dt>${t("Available Balance")}</dt><dd>${un ? t("Unlimited (unpaid)") : `${num3(b.available)} ${t("Days")}`}</dd><dt>${t("Up to End of Year")}</dt><dd>${num3(b.eoy)} ${t("Days")}</dd>${r.status === "Pending" && !un ? `<dt>${t("After this request")}</dt><dd>${num3(b.available - f.days)} ${t("Days")}</dd>` : ""}</dl></div>`; },
  approveSummary: (r) => [["Amount", `${num3(r.fields.days)} ${t("Days")}`], ["Dates", `${fmtDate(r.fields.from)} → ${fmtDate(r.fields.to)}`], ["Balance to date", `${num3(balanceOf(r.empId, r.fields.leaveType).available)} ${t("Days")}`]],
  apply: (r) => { if (!LEAVES[r.fields.leaveType]?.unlimited) { const b = balanceOf(r.empId, r.fields.leaveType); b.available = +(b.available - r.fields.days).toFixed(3); } },
  reverse: (r) => { if (!LEAVES[r.fields.leaveType]?.unlimited) { const b = balanceOf(r.empId, r.fields.leaveType); b.available = +(b.available + r.fields.days).toFixed(3); } },
});

registerRequestType("financial", {
  label: "Financials", singular: "Financial request", prefix: "FIN", detail: "Financial Details", form: "Request Financial", chain: ["dm", "finance", "officer"], cancellable: true,
  formHtml: () => `${reqForField()}${field("Transaction name", `<select name="name">${opts(FIN_NAMES)}</select>`, true)}${field("Effective date", `<input type="date" name="effective">`, true)}${field("Amount", `<input type="number" name="amount" min="0">`, true)}${notesField()}${attachField()}`,
  validate: (f, { v, bad, need }) => { need("name", "Transaction name"); need("effective", "Effective date"); need("amount", "Amount"); if (v("amount") && +v("amount") <= 0) bad("amount", t("Amount must be more than 0")); return { name: v("name"), effective: v("effective"), amount: +v("amount") }; },
  details: (r) => [["Transaction", t(r.fields.name)], ["Effective Date", fmtDate(r.fields.effective)], ["Amount", money(r.fields.amount, cur(r.empId))]],
  approveSummary: (r) => [["Amount", money(r.fields.amount, cur(r.empId))]],
});

registerRequestType("overtime", {
  label: "Overtimes", singular: "Overtime request", prefix: "OT", detail: "Overtime Details", form: "Request Overtime", chain: ["dm", "officer"], cancellable: true,
  formHtml: () => `${reqForField()}${field("From", `<input type="datetime-local" name="from">`, true)}${field("To", `<input type="datetime-local" name="to">`, true)}
    <div class="row2">${calcBox("Overtime type", "data-ot-type")}${calcBox("Total hours")}</div><div class="info">${t("Rates for this branch")}: ${esc(branchOf(me()).overtime.label)}</div>${notesField()}${attachField()}`,
  onInput: (f) => { const o = otInfo(f.elements.from.value, f.elements.to.value, f.elements.emp.value); $("[data-calc]", f).textContent = o.hours > 0 ? o.hours : 0; $("[data-ot-type]", f).textContent = o.type ? t(o.type) : "—"; },
  validate: (f, { v, bad, need }, emp) => {
    need("from", "From"); need("to", "To"); const o = otInfo(v("from"), v("to"), emp);
    if (v("from") && v("to") && o.hours <= 0) bad("to", t("'To' must be after 'From'"));
    if (o.hours > 12) bad("to", t("Overtime can't be more than 12 hours in one request"));
    return { from: v("from"), to: v("to"), otType: o.type, rate: o.rate, hours: o.hours, amount: +(o.hours * o.rate * hourlyRate(emp)).toFixed(2) };
  },
  details: (r) => [["From", fmtDateTime(r.fields.from)], ["To", fmtDateTime(r.fields.to)], ["Overtime Type", t(r.fields.otType)], ["Total Hours", `${r.fields.hours} ${t("hrs")}`], ["Amount (estimated)", money(r.fields.amount, cur(r.empId))]],
});

registerRequestType("loan", {
  label: "Loans", singular: "Loan request", prefix: "LOAN", detail: "Loan Details", form: "Request Loan", chain: ["dm", "finance", "admin"], cancellable: true,
  formHtml: () => `${reqForField()}${field("Loan type", `<select name="loanType">${opts(Object.entries(loanRulesFor(me())).map(([k, x]) => [k, `${k} (${x.min.toLocaleString()}–${x.max.toLocaleString()} ${cur(me())}, ≤ ${x.maxPayments} ${t("payments")})`]))}</select>`, true)}
    ${field("Effective date", `<input type="date" name="effective" min="${minDate()}">`, true)}
    <div class="row2">${field("Amount", `<input type="number" name="amount" min="0" step="500">`, true)}${field("Number of payments", `<input type="number" name="payments" min="1" max="12" value="6">`, true)}</div>${calcBox("Installment")}${notesField()}${attachField()}`,
  onInput: (f) => { const a = +f.elements.amount.value, p = +f.elements.payments.value; $("[data-calc]", f).textContent = a > 0 && p > 0 ? money(a / p, cur(f.elements.emp.value)) : "—"; },
  validate: (f, { v, bad, need }, emp) => {
    need("loanType", "Loan type"); need("effective", "Effective date"); need("amount", "Amount");
    const rule = loanRulesFor(emp)[v("loanType")], amt = +v("amount"), pay = +v("payments"), c = cur(emp);
    if (v("loanType") && !rule) bad("loanType", t("This loan type isn't available in this employee's branch"));
    if (rule && amt && (amt < rule.min || amt > rule.max)) bad("amount", `${t("Loan amount must be between")} ${rule.min.toFixed(2)} ${c} ${t("and")} ${rule.max.toFixed(2)} ${c}`);
    if (rule && (pay < 1 || pay > rule.maxPayments)) bad("payments", `${t("Number of payments must be between 1 and")} ${rule.maxPayments}`);
    if (rule && yearsOfService(emp) * 12 < rule.afterMonths) bad("loanType", `${t("Eligible after")} ${rule.afterMonths} ${t("months of service")}`);
    const year = (v("effective") || todayIso()).slice(0, 4);
    if (rule && S.requests.some((r) => r.empId === emp && r.type === "loan" && r.fields.loanType === v("loanType") && ["Pending", "Approved", "Request to Cancel"].includes(r.status) && r.fields.effective.slice(0, 4) === year)) bad("loanType", `${t(v("loanType"))} ${t("can be requested once a year")}`);
    return { loanType: v("loanType"), effective: v("effective"), amount: amt, payments: pay };
  },
  details: (r) => [["Loan Type", t(r.fields.loanType)], ["Effective Date", fmtDate(r.fields.effective)], ["Loan Amount", money(r.fields.amount, cur(r.empId))], ["No. of Payments", r.fields.payments], ["Installment", money(r.fields.amount / r.fields.payments, cur(r.empId))]],
  extra: (r) => { const f = r.fields, sched = f.schedule || loanSchedule(f);
    return `<div class="section-title">${t("Repayment Schedule")} ${f.schedule ? "" : `<span class="note">(${t("preview — created when the loan is approved")})</span>`}</div><div class="box"><table class="schedule"><tr><th>#</th><th>${t("Date")}</th><th>${t("Amount")}</th><th>${t("Status")}</th></tr>${sched.map((p, i) => `<tr><td>${i + 1}</td><td>${fmtDate(p.date)}</td><td>${money(p.amount, cur(r.empId))}</td><td>${chip(p.status)}</td></tr>`).join("")}</table></div>`; },
  approveSummary: (r) => [["Amount", money(r.fields.amount, cur(r.empId))], ["Payments", `${r.fields.payments} × ${money(r.fields.amount / r.fields.payments, cur(r.empId))}`]],
  apply: (r) => { r.fields.schedule = loanSchedule(r.fields); },
  reverse: (r) => { delete r.fields.schedule; },
});
function loanSchedule(f) { const inst = +(f.amount / f.payments).toFixed(2), s = parseDate(f.effective); return Array.from({ length: f.payments }, (_, i) => ({ date: isoDate(new Date(s.getFullYear(), s.getMonth() + i, s.getDate())), amount: inst, status: "Unpaid" })); }

registerRequestType("misc", {
  label: "Miscellaneous", singular: "Miscellaneous request", prefix: "MISC", detail: "Miscellaneous Details", form: "Request Miscellaneous", chain: ["dm", "officer"],
  formHtml: () => `${reqForField()}${field("Transaction name", `<select name="name">${opts(MISC_NAMES)}</select>`, true)}${field("Effective date", `<input type="date" name="effective" min="${minDate()}">`, true)}
    <div data-show="HR Letter Request" hidden>${field("Letter Type", `<select name="letterType">${opts(LETTER_TYPES)}</select>`, true)}</div>
    <div data-show="Resignation" hidden>${field("Last working day", `<input type="date" name="lastDay" min="${minDate()}">`, true)}</div>
    <div data-show="Asset Request" hidden>${field("Asset", `<select name="asset">${opts(["Laptop", "Mobile phone", "Car", "Access card"])}</select>`, true)}</div>${notesField()}${attachField()}`,
  onInput: (f) => $$("[data-show]", f).forEach((el) => (el.hidden = el.dataset.show !== f.elements.name.value)),
  validate: (f, { v, need }) => {
    need("name", "Transaction name"); need("effective", "Effective date");
    if (v("name") === "HR Letter Request") need("letterType", "Letter Type");
    if (v("name") === "Resignation") { need("lastDay", "Last working day"); need("notes", "Notes"); }
    if (v("name") === "Asset Request") need("asset", "Asset");
    return { name: v("name"), effective: v("effective"), letterType: v("name") === "HR Letter Request" ? v("letterType") : "", lastDay: v("name") === "Resignation" ? v("lastDay") : "", asset: v("name") === "Asset Request" ? v("asset") : "" };
  },
  details: (r) => [["Transaction", t(r.fields.name)], ["Effective Date", fmtDate(r.fields.effective)], ...(r.fields.letterType ? [["Letter Type", t(r.fields.letterType)]] : []), ...(r.fields.lastDay ? [["Last Working Day", fmtDate(r.fields.lastDay)]] : []), ...(r.fields.asset ? [["Asset", t(r.fields.asset)]] : [])],
  extra: (r) => r.fields.name === "HR Letter Request" && r.status === "Approved" ? `<div class="info" style="margin-top:14px">📄 ${t("Approved. HR now issues the letter from Documents → Manage HR Letters; the employee sees it in My HR Letters.")}</div>`
    : r.fields.name === "Resignation" && r.status === "Approved" ? `<div class="info" style="margin-top:14px">${t("Resignation approved. HR completes it from Employees → profile → Terminate (reason: Resignation) and starts offboarding.")}</div>` : "",
  apply: (r) => {
    if (r.fields.name === "HR Letter Request") (S.letterQueue ||= []).push({ reqId: r.id, empId: r.empId, letterType: r.fields.letterType });
    if (r.fields.name === "Asset Request") (S.assets ||= []).push({ id: uid("a"), empId: r.empId, name: r.fields.asset, given: todayIso(), returned: null });
    if (r.fields.name === "Resignation") notify("salim", `${userName(r.empId)} — ${t("resignation approved; last working day")} ${fmtDate(r.fields.lastDay)}.`, r.id);
  },
});

registerRequestType("airticket", {
  label: "Air Tickets", singular: "Air ticket request", prefix: "AIR", detail: "Air Ticket Details", form: "Request Air Ticket", chain: ["dm", "finance", "officer"], cancellable: true,
  formHtml: () => `${reqForField()}${field("Policy", `<select name="policy">${opts(Object.keys(AIR_POLICIES))}</select>`, true)}${field("Eligible slice", `<select name="slice"><option value="">${t("Select")}</option></select>`, true)}
    ${field("Effective date", `<input type="date" name="effective" min="${minDate()}">`, true)}${field("Ticket owner(s)", `<select name="owners">${opts(["Employee only", "Employee + spouse", "Employee + family (up to 4)"], "Employee only", false)}</select>`, true)}
    ${calcBox("Ticket count")}${calcBox("Amount", "data-amt")}${notesField()}${attachField()}`,
  onInput: (f) => { const p = AIR_POLICIES[f.elements.policy.value]; const sl = f.elements.slice;
    if (p && sl.dataset.p !== f.elements.policy.value) { sl.innerHTML = opts(p.slices); sl.dataset.p = f.elements.policy.value; }
    const c = { "Employee only": 1, "Employee + spouse": 2, "Employee + family (up to 4)": 4 }[f.elements.owners.value] || 1;
    $("[data-calc]", f).textContent = c; $("[data-amt]", f).textContent = p ? money(p.amount * c) : "—"; },
  validate: (f, { v, bad, need }, emp) => {
    need("policy", "Policy"); need("slice", "Eligible slice"); need("effective", "Effective date");
    const c = { "Employee only": 1, "Employee + spouse": 2, "Employee + family (up to 4)": 4 }[v("owners")] || 1;
    if (v("policy") === "Annual Home Ticket" && S.requests.some((r) => r.empId === emp && r.type === "airticket" && r.fields.policy === "Annual Home Ticket" && ["Pending", "Approved"].includes(r.status) && r.fields.effective.slice(0, 4) === v("effective").slice(0, 4))) bad("policy", t("The annual home ticket was already used this year"));
    return { policy: v("policy"), slice: v("slice"), effective: v("effective"), owners: v("owners"), count: c, amount: (AIR_POLICIES[v("policy")]?.amount || 0) * c };
  },
  details: (r) => [["Policy", t(r.fields.policy)], ["Slice", r.fields.slice], ["Effective Date", fmtDate(r.fields.effective)], ["Ticket owner(s)", t(r.fields.owners)], ["Count", r.fields.count], ["Amount", money(r.fields.amount, cur(r.empId))]],
});

registerRequestType("businesstrip", {
  label: "Business Trips", singular: "Business trip request", prefix: "BT", detail: "Business Trip Details", form: "Request Business Trip", chain: ["dm"], cancellable: true,
  formHtml: () => `${reqForField()}<div class="row2">${field("Departure city", `<input name="fromCity" placeholder="Cairo">`, true)}${field("Arrival city", `<input name="toCity" placeholder="Alexandria">`, true)}</div>
    <div class="field"><label>${t("Dates")}<i>*</i></label><div class="row2"><input type="date" name="from" min="${minDate()}"><span>${t("to")}</span><input type="date" name="to" min="${minDate()}"></div></div>${calcBox("Days & nights")}
    <div class="row2">${field("Transportation type", `<select name="transport">${opts(["Flight", "Car", "Train", "Bus"])}</select>`, true)}${field("Accommodation needed", `<select name="accommodation">${opts(["No", "Yes"], "No", false)}</select>`)}</div>
    ${field("Destination type", `<select name="destType">${opts(PD_TYPES, "domestic", false)}</select>`, true)}${calcBox("Per diem", "data-pd")}<div class="note" data-pd-parts></div>
    <div class="field"><label>${t("Extra expenses")}</label><div data-expenses></div><button type="button" class="btn text" data-act="add-expense">${ic("plus")} ${t("Add expense")}</button></div>${notesField()}${attachField()}`,
  onInput: (f) => { const d = tripDays({ from: f.elements.from.value, to: f.elements.to.value }); $("[data-calc]", f).textContent = `${d.days} ${t("days")} / ${d.nights} ${t("nights")}`;
    const emp = f.elements.emp.value, pd = perDiemOf(emp, f.elements.destType.value, f.elements.from.value, f.elements.to.value), c = cur(emp);
    $("[data-pd]", f).textContent = pd && pd.days > 0 ? `${pd.days} × ${money(pd.rate, c)} = ${money(pd.total, c)}` : pd ? `${money(pd.rate, c)} / ${t("day")}` : "—";
    $("[data-pd-parts]", f).textContent = pd ? `${PD_PARTS.map((k) => `${t(PD_LABEL[k])} ${money(pd.rates[k], c)}`).join(" · ")} / ${t("day")}. ${t("Daily per diem rates per branch and destination type are demo values to confirm.")}` : ""; },
  validate: (f, { v, bad, need }, emp) => {
    need("fromCity", "Departure city"); need("toCity", "Arrival city"); need("from", "Start date"); need("to", "End date"); need("transport", "Transportation type"); need("destType", "Destination type");
    if (v("from") && v("to") && v("to") < v("from")) bad("to", t("End date must be after the start date"));
    const expenses = $$("[data-exp-row]", f).map((row) => ({ name: $("[data-exp-name]", row).value.trim(), amount: +$("[data-exp-amt]", row).value })).filter((e) => e.name && e.amount > 0);
    return { fromCity: v("fromCity"), toCity: v("toCity"), from: v("from"), to: v("to"), transport: v("transport"), accommodation: v("accommodation"), expenses, destType: v("destType"), perDiem: perDiemOf(emp, v("destType"), v("from"), v("to")) };
  },
  details: (r) => { const f = r.fields, d = tripDays(f), pd = f.perDiem, c = cur(r.empId);
    return [["Route", `${f.fromCity} → ${f.toCity}`], ["Dates", `${fmtDate(f.from)} → ${fmtDate(f.to)}`], ["Days / Nights", `${d.days} / ${d.nights}`], ["Transportation", t(f.transport)], ["Accommodation", t(f.accommodation)],
      ...(pd ? [["Destination Type", t(PD_LABEL[pd.destType])], ["Per Diem", `${pd.days} × ${money(pd.rate, c)} = ${money(pd.total, c)}`], ["Per Diem Breakdown", PD_PARTS.map((k) => `${t(PD_LABEL[k])} ${money(pd.parts[k], c)}`).join(" · ")]] : []),
      ["Extra Expenses", (f.expenses || []).map((e) => `${e.name}: ${money(e.amount, c)}`).join(", ") || "—"]]; },
  // per_diem_component_breakdown: meals / accommodation / transport, rate per day × days.
  extra: (r) => { const pd = r.fields.perDiem, c = cur(r.empId); if (!pd) return "";
    return `<div class="section-title">${t("Per diem breakdown")}</div><div class="box"><table class="schedule"><tr><th>${t("Component")}</th><th>${t("Rate per day")}</th><th>${t("Days")}</th><th>${t("Total")}</th></tr>
      ${PD_PARTS.map((k) => `<tr><td>${t(PD_LABEL[k])}</td><td>${money(pd.rates[k], c)}</td><td>${pd.days}</td><td>${money(pd.parts[k], c)}</td></tr>`).join("")}
      <tr><td><b>${t("Total")}</b></td><td><b>${money(pd.rate, c)}</b></td><td>${pd.days}</td><td><b>${money(pd.total, c)}</b></td></tr></table>
      <div class="note">${t("Paid with the payroll of the month the trip ends, once approved.")} (${t(MONTHS[+pd.payMonth.slice(5, 7) - 1])} ${pd.payMonth.slice(0, 4)})</div></div>`; },
});
// Daily per diem per branch and destination type, split into components (feature flags business_trip_daily_perdiem
// and per_diem_component_breakdown in ZenHR). Demo values in the branch currency — confirm with Finance.
const PERDIEM = {
  EG: { domestic: { meals: 350, accommodation: 900, transport: 150 }, international: { meals: 2500, accommodation: 6000, transport: 1000 } },
  SA: { domestic: { meals: 150, accommodation: 400, transport: 50 }, international: { meals: 300, accommodation: 900, transport: 100 } },
  IQ: { domestic: { meals: 40000, accommodation: 100000, transport: 15000 }, international: { meals: 100000, accommodation: 250000, transport: 40000 } },
};
const PD_PARTS = ["meals", "accommodation", "transport"];
const PD_LABEL = { meals: "Meals", accommodation: "Accommodation", transport: "Transport", domestic: "Domestic", international: "International" };
const PD_TYPES = [["domestic", "Domestic"], ["international", "International"]];
function perDiemOf(u, destType, from, to) {
  const rates = USERS[u] && PERDIEM[branchOf(u).code]?.[destType];
  if (!rates) return null;
  const days = from && to && to >= from ? tripDays({ from, to }).days : 0, rate = PD_PARTS.reduce((s, k) => s + rates[k], 0);
  return { destType, days, rate, total: rate * days, rates: { ...rates }, parts: Object.fromEntries(PD_PARTS.map((k) => [k, rates[k] * days])), payMonth: (to || todayIso()).slice(0, 7) };
}

registerRequestType("missingpunch", {
  label: "Missing Punches", singular: "Missing punch request", prefix: "MP", detail: "Missing Punch Details", form: "Request Missing Punch", chain: ["dm", "hradmin"],
  formHtml: () => `${reqForField()}<div class="row2">${field("Date", `<input type="date" name="date" max="${todayIso()}">`, true)}${field("Punch", `<select name="punchType">${opts(["Clock In", "Clock Out"], "Clock In", false)}</select>`, true)}${field("Time", `<input type="time" name="time">`, true)}</div>${field("Reason", `<input name="reason">`, true)}${notesField()}`,
  validate: (f, { v, bad, need }) => { need("date", "Date"); need("time", "Time"); need("reason", "Reason"); if (v("date") > todayIso()) bad("date", t("You can't request a missing punch for a future date")); return { date: v("date"), punchType: v("punchType"), time: v("time"), reason: v("reason") }; },
  details: (r) => [["Date", fmtDate(r.fields.date)], ["Punch", `${t(r.fields.punchType)} @ ${r.fields.time}`], ["Reason", r.fields.reason]],
  apply: (r) => { const k = `${r.empId}|${r.fields.date}`; (S.clock ||= {})[k] ||= {}; S.clock[k][r.fields.punchType === "Clock In" ? "in" : "out"] = r.fields.time; S.clock[k].fixed = true; },
});

registerRequestType("timesheet", {
  label: "Timesheets", singular: "Timesheet", prefix: "TS", detail: "Timesheet Details", form: "Submit Timesheet", chain: ["dm"],
  formHtml: () => `${reqForField()}${field("Week starting", `<input type="date" name="week">`, true)}
    <div class="field"><label>${t("Hours per project")}</label><table class="schedule"><tr><th>${t("Project")}</th><th>Sun</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th></tr>
    ${["Hospital A rollout", "Internal / admin"].map((p, i) => `<tr><td>${p}</td>${[0, 1, 2, 3, 4].map((d) => `<td><input type="number" min="0" max="12" step="0.5" name="h${i}_${d}" value="${i === 0 ? 6 : 2}" style="height:32px;width:58px"></td>`).join("")}</tr>`).join("")}</table></div>${calcBox("Total hours")}${notesField()}`,
  onInput: (f) => { let s = 0; $$("input[name^=h]", f).forEach((x) => (s += +x.value || 0)); $("[data-calc]", f).textContent = s; },
  validate: (f, { v, bad, need }) => { need("week", "Week starting"); let s = 0; $$("input[name^=h]", f).forEach((x) => (s += +x.value || 0)); if (s > 60) bad("week", t("More than 60 hours in a week")); if (s === 0) bad("week", t("Enter the hours worked")); return { week: v("week"), hours: s }; },
  details: (r) => [["Week starting", fmtDate(r.fields.week)], ["Total hours", r.fields.hours]],
});

registerRequestType("encashment", {
  label: "Encashments", singular: "Encashment request", prefix: "ENC", detail: "Encashment Details", form: "Request Encashment", chain: ["dm", "finance"],
  formHtml: () => `${reqForField()}${field("Encashment of", `<select name="kind">${opts(["Vacation balance"], "Vacation balance", false)}</select>`, true)}${field("Vacation type", `<select name="leaveType">${opts(["Annual Vacations - Regular"], "Annual Vacations - Regular", false)}</select>`, true)}
    ${field("Effective date", `<input type="date" name="effective" min="${minDate()}">`, true)}${field("Days to encash", `<input type="number" name="days" min="1" step="1">`, true)}${calcBox("Amount")}${notesField()}`,
  onInput: (f) => { const d = +f.elements.days.value; $("[data-calc]", f).textContent = d > 0 ? money(d * dailyRate(f.elements.emp.value), cur(f.elements.emp.value)) : "—"; },
  validate: (f, { v, bad, need }, emp) => { need("effective", "Effective date"); need("days", "Days to encash"); const d = +v("days"), b = balanceOf(emp, "Annual Vacations - Regular");
    if (d > 10) bad("days", t("At most 10 days can be encashed per year")); if (d > b.available) bad("days", `${t("Not enough balance")}: ${num3(b.available)} ${t("days available")}`);
    return { kind: v("kind"), leaveType: v("leaveType"), effective: v("effective"), days: d, amount: +(d * dailyRate(emp)).toFixed(2) }; },
  details: (r) => [["Encashment of", t(r.fields.kind)], ["Vacation type", t(r.fields.leaveType)], ["Days", r.fields.days], ["Amount", money(r.fields.amount, cur(r.empId))], ["Effective Date", fmtDate(r.fields.effective)]],
  apply: (r) => { const b = balanceOf(r.empId, r.fields.leaveType); b.available = +(b.available - r.fields.days).toFixed(3); },
});

registerRequestType("inadvance", {
  label: "In-Advance Salaries", singular: "In-advance salary", prefix: "ADV", detail: "In-Advance Salary Details", form: "Request In-Advance Salary", chain: ["dm", "finance"], cancellable: true,
  formHtml: () => `${reqForField()}${field("For the vacation starting", `<input type="date" name="effective" min="${minDate()}">`, true)}${field("Months in advance", `<select name="months">${opts(["1", "2"], "1", false)}</select>`, true)}${calcBox("Amount")}<div class="info">${t("Paid before a long vacation and recovered from the following payroll.")}</div>${notesField()}`,
  onInput: (f) => { $("[data-calc]", f).textContent = money(USERS[f.elements.emp.value].basic * +f.elements.months.value, cur(f.elements.emp.value)); },
  validate: (f, { v, need }, emp) => { need("effective", "Effective date"); return { effective: v("effective"), months: +v("months"), amount: USERS[emp].basic * +v("months") }; },
  details: (r) => [["Vacation starts", fmtDate(r.fields.effective)], ["Months", r.fields.months], ["Amount", money(r.fields.amount, cur(r.empId))]],
});

registerRequestType("salaryadj", {
  label: "Salary Adjustments", singular: "Salary adjustment", prefix: "SAL", detail: "Salary Adjustment Details", form: "Request Salary Adjustment", chain: ["dm", "finance", "admin"], adminOnly: true,
  formHtml: () => `${field("Employee", `<select name="emp">${empOptions(activePeople().filter((u) => u !== me() || isSuper()))}</select>`, true)}${field("Component", `<select name="component">${opts(["Basic salary", "Housing allowance", "Transportation allowance"], "Basic salary", false)}</select>`, true)}
    ${field("New amount (per month)", `<input type="number" name="amount" min="0">`, true)}${field("Effective date", `<input type="date" name="effective">`, true)}${calcBox("Current amount")}${notesField(true)}`,
  onInput: (f) => { const u = USERS[f.elements.emp.value], c = f.elements.component.value; $("[data-calc]", f).textContent = u ? money(c === "Basic salary" ? u.basic : c === "Housing allowance" ? u.housing : u.transport, cur(f.elements.emp.value)) : "—"; },
  validate: (f, { v, bad, need }, emp) => { need("amount", "New amount"); need("effective", "Effective date"); need("notes", "Notes"); if (+v("amount") <= 0) bad("amount", t("Amount must be more than 0"));
    const u = USERS[emp], c = v("component"), old = c === "Basic salary" ? u.basic : c === "Housing allowance" ? u.housing : u.transport; return { component: c, old, amount: +v("amount"), effective: v("effective") }; },
  details: (r) => [["Component", t(r.fields.component)], ["Current", money(r.fields.old, cur(r.empId))], ["New", money(r.fields.amount, cur(r.empId))], ["Change", `${r.fields.amount >= r.fields.old ? "+" : ""}${(((r.fields.amount - r.fields.old) / r.fields.old) * 100).toFixed(1)}%`], ["Effective Date", fmtDate(r.fields.effective)]],
  apply: (r) => { const key = { "Basic salary": "basic", "Housing allowance": "housing", "Transportation allowance": "transport" }[r.fields.component]; USERS[r.empId][key] = r.fields.amount; if (S.extraUsers[r.empId]) S.extraUsers[r.empId][key] = r.fields.amount; (S.salaryOverrides ||= {})[r.empId] = { ...(S.salaryOverrides[r.empId] || {}), [key]: r.fields.amount }; },
});

registerRequestType("suspension", {
  label: "Suspension & Resumption", singular: "Suspension", prefix: "SUSP", detail: "Suspension Details", form: "Request Suspension", chain: ["dm"], adminOnly: true,
  formHtml: () => `${field("Employee", `<select name="emp">${empOptions(activePeople().filter((u) => u !== me()))}</select>`, true)}${field("Reason", `<select name="reason">${opts(SUSPENSION_REASONS)}</select>`, true)}
    <div class="row2">${field("Suspension start", `<input type="date" name="from">`, true)}${field("Expected resumption", `<input type="date" name="to">`, true)}</div>${field("Salary during suspension", `<select name="paid">${opts(["Unpaid", "Paid"], "Unpaid", false)}</select>`)}${notesField(true)}`,
  validate: (f, { v, bad, need }) => { need("reason", "Reason"); need("from", "Suspension start"); need("to", "Expected resumption"); need("notes", "Notes"); if (v("to") && v("from") && v("to") <= v("from")) bad("to", t("Resumption must be after the start")); return { reason: v("reason"), from: v("from"), to: v("to"), paid: v("paid") }; },
  details: (r) => [["Reason", t(r.fields.reason)], ["From", fmtDate(r.fields.from)], ["Expected resumption", fmtDate(r.fields.to)], ["Salary", t(r.fields.paid)], ...(r.fields.resumedOn ? [["Resumed on", fmtDate(r.fields.resumedOn)]] : [])],
  extra: (r) => r.status === "Approved" && !r.fields.resumedOn && isHR() ? `<div class="info" style="margin-top:14px">${t("The employee is suspended.")} <a data-act="resume" data-id="${r.id}">${t("Record resumption")}</a></div>` : "",
  apply: (r) => { (S.employment[r.empId] ||= {}).status = "Suspended"; },
  reverse: (r) => { (S.employment[r.empId] ||= {}).status = "Active"; },
});

registerRequestType("vacres", {
  label: "Vacation Resumption", singular: "Vacation resumption", prefix: "RES", detail: "Vacation Resumption Details", form: "Confirm Vacation Resumption", chain: ["dm"],
  formHtml: () => { const opts2 = S.requests.filter((r) => r.type === "timeoff" && r.status === "Approved" && canRequestFor().includes(r.empId) && r.fields.from <= todayIso() && !r.fields.resumed);
    return `${field("Vacation", `<select name="leave">${opts(opts2.map((r) => [r.id, `${userName(r.empId)} — ${t(r.fields.leaveType)} (${fmtDate(r.fields.from)} → ${fmtDate(r.fields.to)})`]))}</select>`, true, opts2.length ? "" : t("No approved vacations have started yet."))}${field("Actual return date", `<input type="date" name="returned" value="${todayIso()}">`, true)}${notesField()}`; },
  validate: (f, { v, need, bad }) => { need("leave", "Vacation"); need("returned", "Actual return date"); const lv = S.requests.find((r) => r.id === v("leave")); if (lv && v("returned") < lv.fields.from) bad("returned", t("Return date is before the vacation started")); return { leave: v("leave"), returned: v("returned"), empOverride: lv?.empId, lateDays: lv ? Math.max(0, workDays(addDays(lv.fields.to, 1), addDays(v("returned"), -1))) : 0 }; },
  details: (r) => { const lv = S.requests.find((x) => x.id === r.fields.leave); return [["Vacation", lv ? `${lv.serial} (${fmtDate(lv.fields.from)} → ${fmtDate(lv.fields.to)})` : "—"], ["Returned on", fmtDate(r.fields.returned)], ["Late return (working days)", r.fields.lateDays]]; },
  apply: (r) => { const lv = S.requests.find((x) => x.id === r.fields.leave); if (lv) lv.fields.resumed = r.fields.returned; },
});

registerRequestType("vacancy", {
  label: "Vacancies", singular: "Vacancy request", prefix: "VAC", detail: "Vacancy Details", form: "Request New Vacancy", chain: ["dm", "admin"], adminOnly: false, managerOnly: true,
  formHtml: () => `${field("Job title", `<input name="title" placeholder="e.g. Staff Nurse">`, true)}${field("Department", `<select name="dept">${opts([...new Set(Object.values(USERS).map((u) => u.dept))])}</select>`, true)}
    <div class="row2">${field("Number of positions", `<input type="number" name="count" min="1" value="1">`, true)}${field("Budget per month (EGP)", `<input type="number" name="budget" min="0">`, true)}</div>${field("Reason", `<select name="reason">${opts(["New position", "Replacement", "Temporary"])}</select>`, true)}${notesField()}`,
  validate: (f, { v, need, bad }) => { need("title", "Job title"); need("dept", "Department"); need("budget", "Budget"); need("reason", "Reason"); if (+v("count") < 1) bad("count", t("At least 1 position")); return { title: v("title"), dept: v("dept"), count: +v("count"), budget: +v("budget"), reason: v("reason"), empOverride: me() }; },
  details: (r) => [["Job title", r.fields.title], ["Department", t(r.fields.dept)], ["Positions", r.fields.count], ["Budget per month", money(r.fields.budget, cur(r.empId))], ["Reason", t(r.fields.reason)]],
  apply: (r) => { (S.jobOpenings ||= []).push({ id: uid("j"), title: r.fields.title, dept: r.fields.dept, count: r.fields.count, opened: todayIso(), reqId: r.id }); },
});

/* --------------------------------------------------------------------- */
/* Earned Wage Access (EWA): an advance on salary already earned this month.
   available = (basic + housing + transport) / 30 × working days elapsed × 50%, minus EWA already taken this month.
   A flat service fee per request (demo values) is deducted with the amount in the same month's payroll. */
/* --------------------------------------------------------------------- */
const EWA_FEE = { EG: 25, SA: 10, IQ: 5000 };   // per request, branch currency — demo values to confirm
const EWA_CAP = 0.5, EWA_MAX_PER_MONTH = 2;
const nfmt = (n) => Number(n || 0).toLocaleString("en-US", { maximumFractionDigits: 4 });
const ymLabel = (ym) => `${t(MONTHS[+ym.slice(5, 7) - 1])} ${ym.slice(0, 4)}`;
const grossOf = (u) => { const s = { ...USERS[u], ...(S.salaryOverrides?.[u] || {}) }; return (+s.basic || 0) + (+s.housing || 0) + (+s.transport || 0); };
// Working days from the 1st of the month up to `iso` (branch weekend and holidays excluded).
function ewaDaysElapsed(u, iso = todayIso()) {
  const wk = branchOf(u).weekend; let n = 0;
  for (let d = parseDate(`${iso.slice(0, 7)}-01`); d <= parseDate(iso); d = new Date(d.getTime() + DAY)) if (!wk.includes(d.getDay()) && !isHoliday(isoDate(d))) n++;
  return n;
}
function ewaInfo(u, iso = todayIso(), skipId = null) {
  const month = iso.slice(0, 7), days = ewaDaysElapsed(u, iso), earned = (grossOf(u) / 30) * days, cap = earned * EWA_CAP;
  const others = S.requests.filter((r) => r.type === "ewa" && r.empId === u && r.id !== skipId && r.fields.month === month && ["Pending", "Approved"].includes(r.status));
  const taken = others.reduce((s, r) => s + (+r.fields.amount || 0), 0);
  return { month, days, earned: +earned.toFixed(2), cap: +cap.toFixed(2), taken, count: others.length, available: Math.max(0, Math.floor(cap - taken)), fee: EWA_FEE[branchOf(u).code] ?? 0 };
}

registerRequestType("ewa", {
  label: "Earned Wage Access", singular: "Earned Wage Access request", prefix: "EWA", detail: "Earned Wage Access Details", form: "Request Earned Wage Access", chain: ["finance"],
  formHtml: () => `${reqForField()}${field("Amount", `<input type="number" name="amount" min="0" step="1">`, true)}
    <div class="row2">${calcBox("Working days elapsed this month", "data-ewa-days")}${calcBox("Earned so far this month", "data-ewa-earned")}</div>
    ${calcBox("Available now (50% cap, minus EWA already taken)", "data-ewa-avail")}
    <div class="row2">${calcBox("Service fee (demo value)", "data-ewa-fee")}${calcBox("Net received", "data-ewa-net")}</div>
    <div class="info">${t("Paid out before payday and deducted (amount + fee) from this month's payroll.")}</div>${notesField()}`,
  onInput: (f) => { const emp = f.elements.emp.value, i = ewaInfo(emp), c = cur(emp), a = +f.elements.amount.value || 0;
    $("[data-ewa-days]", f).textContent = `${i.days} ${t("Days")}`; $("[data-ewa-earned]", f).textContent = money(i.earned, c);
    $("[data-ewa-avail]", f).textContent = money(i.available, c); $("[data-ewa-fee]", f).textContent = money(i.fee, c);
    $("[data-ewa-net]", f).textContent = a > i.fee ? money(a - i.fee, c) : "—"; },
  validate: (f, { v, bad, need }, emp) => {
    need("amount", "Amount"); const a = +v("amount"), i = ewaInfo(emp), c = cur(emp);
    if (v("amount") && a <= 0) bad("amount", t("Amount must be more than 0"));
    else if (a > 0 && a <= i.fee) bad("amount", `${t("Amount must be more than the service fee")} (${money(i.fee, c)})`);
    else if (a > i.available) bad("amount", `${t("Amount is more than the available earned wage")}: ${money(i.available, c)}`);
    if (i.count >= EWA_MAX_PER_MONTH) bad("amount", t("At most 2 Earned Wage Access requests per month"));
    return { month: i.month, amount: a, fee: i.fee, net: +(a - i.fee).toFixed(2), days: i.days, earned: i.earned, cap: i.cap, takenBefore: i.taken, available: i.available };
  },
  details: (r) => { const f = r.fields, c = cur(r.empId);
    return [["Month", ymLabel(f.month)], ["Requested Amount", money(f.amount, c)], ["Service Fee", money(f.fee, c)], ["Net Received", money(f.net, c)], ["Payroll Deduction", `${money(f.amount + f.fee, c)} (${t("Deducted in the payroll of")} ${ymLabel(f.month)})`],
      ...(r.status === "Approved" ? [["Payment", f.payment ? `${t("Paid")} · ${f.payment.ref}` : t("Awaiting payment")]] : [])]; },
  extra: (r) => { const f = r.fields, c = cur(r.empId), p = f.payment;
    const calc = `<div class="section-title">${t("Earned Wage Access")}</div><div class="box"><dl class="kv"><dt>${t("Working days elapsed this month")}</dt><dd>${f.days} ${t("Days")}</dd><dt>${t("Earned to date")}</dt><dd>${money(f.earned, c)}</dd><dt>${t("50% cap")}</dt><dd>${money(f.cap, c)}</dd><dt>${t("EWA already taken this month")}</dt><dd>${money(f.takenBefore, c)}</dd><dt>${t("Service fee")}</dt><dd>${money(f.fee, c)}</dd><dt>${t("Net received")}</dt><dd><b>${money(f.net, c)}</b></dd></dl></div>`;
    if (r.status !== "Approved") return calc;
    const pay = p ? `<div class="box"><dl class="kv"><dt>${t("Status")}</dt><dd>${chip("Paid")}</dd><dt>${t("Payment reference")}</dt><dd>${esc(p.ref)}</dd><dt>${t("Payment date")}</dt><dd>${fmtDate(p.date)}</dd><dt>${t("Payment method")}</dt><dd>${esc(t(p.method))}</dd><dt>${t("Paid by")}</dt><dd>${esc(userName(p.by))} · ${fmtDateTime(p.at)}</dd></dl></div>`
      : `<div class="banner warn" style="margin:0">${t("Approved — waiting for Finance to pay and verify.")} ${t("Finance confirms the transfer and records its reference.")}${isFinance() ? ` <button class="btn primary" style="margin-inline-start:10px" data-act="ewa-paid" data-id="${r.id}">${ic("check")} ${t("Mark as paid")}</button>` : ""}</div>`;
    return `${calc}<div class="section-title">${t("Payment verification")}</div>${pay}`; },
  approveSummary: (r) => [["Requested Amount", money(r.fields.amount, cur(r.empId))], ["Service Fee", money(r.fields.fee, cur(r.empId))], ["Net Received", money(r.fields.net, cur(r.empId))], ["Available", money(ewaInfo(r.empId, todayIso(), r.id).available, cur(r.empId))]],
});

/* --------------------------------------------------------------------- */
/* Expense claims: several lines with a receipt each. A line can be in the branch's second currency (USD in Iraq)
   with an exchange rate; the claim total is always in the branch currency. */
/* --------------------------------------------------------------------- */
const EXP_CATS = ["Travel", "Meals", "Medical supplies", "Training", "Other"];
const EXP_RATES = { USD: { IQD: 1310, EGP: 48.5, SAR: 3.75 } };   // demo defaults (ZenHR has exchange-rate settings)
const expCurrencies = (u) => [currencyOf(u), ...(branchOf(u).secondCurrency ? [branchOf(u).secondCurrency] : [])];
let expLineSeq = 0;
function expLineHtml(u) {
  const i = expLineSeq++;
  return `<div class="exp-line" data-exp-line="${i}">
    ${field("Date", `<input type="date" name="exp_date_${i}" max="${todayIso()}">`, true)}${field("Category", `<select name="exp_cat_${i}">${opts(EXP_CATS)}</select>`, true)}
    ${field("Amount", `<input type="number" name="exp_amt_${i}" min="0" step="0.01">`, true)}${field("Currency", `<select name="exp_cur_${i}" data-exp-cur>${opts(expCurrencies(u), currencyOf(u), false)}</select>`, true)}
    <div data-exp-rate hidden>${field("Exchange rate", `<input type="number" name="exp_rate_${i}" min="0" step="0.0001">`, true)}</div>
    ${field("Receipt", `<input type="file" name="exp_rcpt_${i}" accept=".pdf,.jpg,.jpeg,.png">`, true)}
    <button type="button" class="btn text danger exp-del" data-act="exp-del-line" title="${t("Remove")}">${ic("x")} ${t("Remove")}</button></div>`;
}
const expLineVals = (f, el) => { const i = el.dataset.expLine, g = (k) => f.elements[`exp_${k}_${i}`]; return { i, date: g("date").value, category: g("cat").value, amount: +g("amt").value || 0, currency: g("cur").value, rate: +g("rate").value || 0, receiptEl: g("rcpt") }; };

registerRequestType("expense", {
  label: "Expenses", singular: "Expense claim", prefix: "EXP", detail: "Expense Claim Details", form: "Request Expense Claim", chain: ["dm", "finance"], cancellable: true,
  formHtml: () => `${reqForField()}<div class="field"><label>${t("Expense lines")}<i>*</i></label><div data-exp-lines data-br="${branchOf(me()).code}">${expLineHtml(me())}</div>
    <button type="button" class="btn text" data-act="exp-add-line">${ic("plus")} ${t("Add line")}</button></div>${calcBox("Total claimed", "data-exp-total")}
    ${branchOf(me()).secondCurrency || isHR() ? `<div class="note">${t("USD lines are converted to the branch currency at the rate entered (ZenHR has exchange-rate settings; demo default 1 USD = 1,310 IQD).")}</div>` : ""}
    <div class="info">${t("Reimbursed with the payroll of the month the claim is approved (non-taxable).")}</div>${notesField()}`,
  onInput: (f) => {
    const emp = f.elements.emp.value, base = currencyOf(emp), wrap = $("[data-exp-lines]", f);
    if (wrap.dataset.br !== branchOf(emp).code) { // requested-for changed branch: currency options follow the employee
      wrap.dataset.br = branchOf(emp).code; $$("[data-exp-cur]", wrap).forEach((s) => (s.innerHTML = opts(expCurrencies(emp), base, false)));
    }
    let total = 0;
    $$("[data-exp-line]", f).forEach((el) => { const x = expLineVals(f, el), foreign = x.currency !== base, rateEl = f.elements[`exp_rate_${x.i}`];
      $("[data-exp-rate]", el).hidden = !foreign;
      if (foreign && !rateEl.value) rateEl.value = EXP_RATES[x.currency]?.[base] || "";
      total += foreign ? x.amount * (+rateEl.value || 0) : x.amount; });
    $("[data-exp-total]", f).textContent = money(total, base);
  },
  validate: (f, { bad }, emp) => {
    const base = currencyOf(emp), lines = [], els = $$("[data-exp-line]", f);
    if (!els.length) bad("emp", t("Add at least one expense line"));
    els.forEach((el) => { const x = expLineVals(f, el), n = (k) => `exp_${k}_${x.i}`, file = x.receiptEl.files[0];
      if (!x.date) bad(n("date"), `${t("Date")} ${t("is required")}`);
      else if (x.date > todayIso()) bad(n("date"), t("Expense date can't be in the future"));
      else if (daysBetween(x.date, todayIso()) > 90) bad(n("date"), t("Expenses older than 90 days can't be claimed"));
      if (!x.category) bad(n("cat"), `${t("Category")} ${t("is required")}`);
      if (x.amount <= 0) bad(n("amt"), t("Amount must be more than 0"));
      if (!expCurrencies(emp).includes(x.currency)) bad(n("cur"), `${t("Currency")} ${t("is required")}`);
      const foreign = x.currency !== base;
      if (foreign && x.rate <= 0) bad(n("rate"), t("Exchange rate must be more than 0"));
      if (!file) bad(n("rcpt"), t("A receipt is required for each line"));
      else if (file.size > 5 * 1024 * 1024) bad(n("rcpt"), `${file.name}: ${t("file must be 5MBs or less")}`);
      lines.push({ date: x.date, category: x.category, amount: x.amount, currency: x.currency, rate: foreign ? x.rate : 1, base: +(x.amount * (foreign ? x.rate : 1)).toFixed(2), receipt: file?.name || "" }); });
    return { lines, currency: base, total: +lines.reduce((s, l) => s + l.base, 0).toFixed(2) };
  },
  details: (r) => [["Lines", r.fields.lines.length], ["Total claimed", money(r.fields.total, cur(r.empId))], ...(r.status === "Approved" ? [["Reimbursed in the payroll of", ymLabel(approvedMonth(r))]] : [])],
  extra: (r) => { const c = cur(r.empId);
    return `<div class="section-title">${t("Expense lines")}</div><div class="box"><table class="schedule"><tr><th>${t("Date")}</th><th>${t("Category")}</th><th>${t("Amount")}</th><th>${t("Exchange rate")}</th><th>${t("Converted")}</th><th>${t("Receipt")}</th></tr>
      ${r.fields.lines.map((l) => `<tr><td>${fmtDate(l.date)}</td><td>${esc(t(l.category))}</td><td>${money(l.amount, l.currency)}</td><td>${l.currency === c ? "—" : `1 ${esc(l.currency)} = ${nfmt(l.rate)} ${c}`}</td><td>${money(l.base, c)}</td><td>${l.receipt ? `📎 ${esc(l.receipt)}` : "—"}</td></tr>`).join("")}
      <tr><td colspan="4"><b>${t("Total claimed")}</b></td><td colspan="2"><b>${money(r.fields.total, c)}</b></td></tr></table></div>`; },
  approveSummary: (r) => [["Total claimed", money(r.fields.total, cur(r.empId))], ["Lines", r.fields.lines.length]],
});
// Month (YYYY-MM) in which the approval cycle finished.
function approvedMonth(r) { const at = Math.max(0, ...(r.cycles[0]?.steps || []).map((s) => s.actionAt || 0)) || r.createdAt; return isoDate(new Date(at)).slice(0, 7); }

/* Payroll lines from EWA, business-trip per diem and expense claims, for one employee and month (m is 0-based like
   payroll.js). Amounts are in the employee's branch currency. kind: "earning" | "deduction"; tax: "nontax". */
window.extraPayrollLines = (u, y, m) => {
  const ym = `${y}-${String(m + 1).padStart(2, "0")}`, out = [];
  const approved = (type) => S.requests.filter((r) => r.type === type && r.empId === u && r.status === "Approved");
  approved("ewa").filter((r) => r.fields.month === ym).forEach((r) => out.push({ label: "Earned Wage Access", amount: +(r.fields.amount + r.fields.fee).toFixed(2), kind: "deduction", tax: "nontax", note: `${r.serial}: ${nfmt(r.fields.amount)} + ${t("Service fee")} ${nfmt(r.fields.fee)}`, reqId: r.id }));
  approved("businesstrip").filter((r) => r.fields.perDiem?.total > 0 && String(r.fields.to).slice(0, 7) === ym).forEach((r) => out.push({ label: "Business Trip Per Diem", amount: r.fields.perDiem.total, kind: "earning", tax: "nontax", note: `${r.serial}: ${r.fields.perDiem.days} × ${nfmt(r.fields.perDiem.rate)}`, reqId: r.id }));
  approved("expense").filter((r) => approvedMonth(r) === ym).forEach((r) => out.push({ label: "Expense Reimbursement", amount: r.fields.total, kind: "earning", tax: "nontax", note: r.serial, reqId: r.id }));
  return out;
};

registerActions({
  "exp-add-line": (el) => { const f = el.closest("form"); $("[data-exp-lines]", f).insertAdjacentHTML("beforeend", expLineHtml(f.elements.emp.value || me())); TYPES.expense.onInput(f); },
  "exp-del-line": (el) => { const f = el.closest("form"); if ($$("[data-exp-line]", f).length > 1) el.closest("[data-exp-line]").remove(); TYPES.expense.onInput(f); },
  // Payment verification: Finance records the transfer reference after paying an approved EWA.
  "ewa-paid": (el, e, req) => {
    if (!req || !isFinance() || req.status !== "Approved" || req.fields.payment) return;
    confirmModal({ title: t("Mark as paid"), text: `${userName(req.empId)} — ${req.serial} · ${t("Net received")}: ${money(req.fields.net, cur(req.empId))}`, okLabel: t("Mark as paid"),
      body: `<form class="form" id="ewaPayForm">${field("Payment reference", `<input name="ref" placeholder="TRX-…">`, true)}<div class="row2">${field("Payment date", `<input type="date" name="date" value="${todayIso()}" max="${todayIso()}">`, true)}${field("Payment method", `<select name="method">${opts(["Bank transfer", "Mobile wallet", "Cash"], "Bank transfer", false)}</select>`, true)}</div></form>`,
      onOk: (m) => { const f = $("#ewaPayForm", m), h = formErrors(f); h.need("ref", "Payment reference"); h.need("date", "Payment date"); if (h.errors.length) return false;
        req.fields.payment = { ref: h.v("ref"), date: h.v("date"), method: h.v("method"), by: me(), at: now() };
        notify(req.empId, `${t("Your Earned Wage Access was paid")}: ${money(req.fields.net, cur(req.empId))} (${req.serial}, ${h.v("ref")}).`, req.id);
        save(); render(); window.openRequest?.(req.id); toast(t("Marked as paid")); } });
  },
});
registerTaskProvider((u) => (isFinance(u) ? S.requests.filter((r) => r.type === "ewa" && r.status === "Approved" && !r.fields.payment).map((r) => ({ label: `${t("Pay Earned Wage Access:")} ${userName(r.empId)} — ${money(r.fields.net, cur(r.empId))}`, link: "#/approvals?tab=approvals" })) : []));

/* --------------------------------------------------------------------- */
/* Seed balances + sample requests                                        */
/* --------------------------------------------------------------------- */
registerSeed(() => {
  S.balances = {};
  const set = (u, reg, emerg, sick, comp) => { S.balances[u] = { "Annual Vacations - Regular": { available: reg, eoy: 28 }, "Annual Vacations - Emergency": { available: emerg, eoy: 7 }, "Sickness Vacation": { available: sick, eoy: 90 }, "Overtime Compensatory": { available: comp, eoy: comp } }; };
  set("magdy", 25.814, 6, 90, 10); set("abdel", 22.159, 6, 90, 2); set("ruba", 18.5, 7, 88, 0); set("bahgat", 21, 7, 90, 1); set("salim", 14, 5, 90, 3);
  set("rua", 19, 7, 90, 0); set("amgad", 12, 7, 85, 0); set("feryal", 9.5, 4, 90, 0); set("sayed", 6, 7, 90, 0);
  set("faisal", 26, 0, 30, 0); set("joseph", 21, 0, 30, 0); set("haider", 24, 0, 30, 0); set("zainab", 17, 0, 30, 0); set("ali", 10, 0, 30, 0);
  for (const u of ["faisal", "joseph", "haider", "zainab", "ali"]) { delete S.balances[u]["Annual Vacations - Emergency"]; delete S.balances[u]["Overtime Compensatory"]; S.balances[u]["Sickness Vacation"].eoy = 30; }
  S.holidays = [{ date: relIso(17), name: "National Holiday" }];
  const ts = (n, h = 9) => today().getTime() + n * DAY + h * 3600000;
  const mk = (type, emp, f, ago, notes = "") => newRequest(type, emp, f, notes, ts(-ago), emp);
  mk("timeoff", "abdel", { leaveType: "Annual Vacations - Regular", from: relIso(7), to: relIso(9), days: workDays(relIso(7), relIso(9)) }, 0, "Family trip");
  mk("loan", "abdel", { loanType: "Employee Loan", effective: relIso(8), amount: 30000, payments: 6 }, 0, "Car repair");
  mk("misc", "ruba", { name: "HR Letter Request", effective: relIso(1), letterType: "Salary Certificates" }, 1, "For bank account opening");
  mk("businesstrip", "ruba", { fromCity: "Cairo", toCity: "Alexandria", from: relIso(10), to: relIso(12), transport: "Car", accommodation: "Yes", expenses: [{ name: "Fuel", amount: 1500 }], destType: "domestic", perDiem: perDiemOf("ruba", "domestic", relIso(10), relIso(12)) }, 2, "Client workshop");
  mk("financial", "bahgat", { name: "Expense Reimbursement", effective: relIso(0), amount: 4200 }, 1, "Team lunch receipts");
  mk("timeoff", "feryal", { leaveType: "Annual Vacations - Emergency", from: relIso(2), to: relIso(2), days: workDays(relIso(2), relIso(2)) }, 0, "Family matter");
  mk("airticket", "rua", { policy: "Annual Home Ticket", slice: "Economy – Cairo ↔ Amman", effective: relIso(20), owners: "Employee only", count: 1, amount: 9500 }, 1, "");
  const ot = mk("overtime", "ruba", { from: `${relIso(-6)}T17:00`, to: `${relIso(-6)}T21:00`, otType: "Weekday Night 1.7x", rate: 1.7, hours: 4, amount: +(4 * 1.7 * hourlyRate("ruba")).toFixed(2) }, 6, "Payroll closing"); approveAll(ot, ts(-5, 11));
  const sl = mk("timeoff", "salim", { leaveType: "Annual Vacations - Regular", from: relIso(-1), to: relIso(1), days: workDays(relIso(-1), relIso(1)) }, 9); approveAll(sl, ts(-8, 12));
  const mp = mk("missingpunch", "abdel", { date: relIso(-3), punchType: "Clock In", time: "08:55", reason: "Badge reader was offline" }, 3); actOn(mp, "magdy", "reject", "", ts(-2, 15));
  mk("timeoff", "zainab", { leaveType: "Annual Vacations - Regular", from: relIso(5), to: relIso(6), days: workDays(relIso(5), relIso(6)) }, 0, "Family visit in Basra");
  mk("loan", "ali", { loanType: "Employee Loan", effective: relIso(10), amount: 2000000, payments: 10 }, 1, "Wedding");
  mk("overtime", "joseph", { from: `${relIso(-2)}T17:00`, to: `${relIso(-2)}T20:00`, otType: "Weekday Day 1.5x", rate: 1.5, hours: 3, amount: +(3 * 1.5 * hourlyRate("joseph")).toFixed(2) }, 1, "Night shift cover");
  const ln = mk("loan", "sayed", { loanType: "Personal Loan", effective: relIso(-60), amount: 12000, payments: 6 }, 65, ""); approveAll(ln, ts(-63, 10));
  ln.fields.schedule[0].status = "Paid"; ln.fields.schedule[1].status = "Paid";
  // Earned Wage Access (Iraq), pending with Finance.
  const ew = ewaInfo("zainab"), ewAmt = Math.max(Math.min(300000, Math.floor((ew.available * 0.6) / 1000) * 1000), ew.fee + 1000);
  mk("ewa", "zainab", { month: ew.month, amount: ewAmt, fee: ew.fee, net: ewAmt - ew.fee, days: ew.days, earned: ew.earned, cap: ew.cap, takenBefore: ew.taken, available: ew.available }, 0, "Pharmacy course fee");
  // Expense claims: one approved (Egypt), one pending with a USD line (Iraq).
  const expLines = (list) => list.map(([date, category, amount, currency, rate, receipt]) => ({ date, category, amount, currency, rate, base: +(amount * rate).toFixed(2), receipt }));
  const egL = expLines([[relIso(-6), "Travel", 850, "EGP", 1, "taxi-receipt.jpg"], [relIso(-5), "Meals", 420, "EGP", 1, "lunch-invoice.pdf"]]);
  const ex1 = mk("expense", "abdel", { lines: egL, currency: "EGP", total: egL.reduce((s, l) => s + l.base, 0) }, 4, "Supplier visit in Giza"); approveAll(ex1, ts(-2, 13));
  const iqL = expLines([[relIso(-3), "Medical supplies", 250, "USD", 1310, "supplies-invoice.pdf"], [relIso(-3), "Meals", 45000, "IQD", 1, "dinner.jpg"]]);
  mk("expense", "haider", { lines: iqL, currency: "IQD", total: iqL.reduce((s, l) => s + l.base, 0) }, 1, "Urgent supplies for the Baghdad ER");
});

/* Resume a suspended employee (closes the suspension). */
registerActions({
  resume: (el, e, req) => confirmModal({ title: t("Record resumption"), text: `${userName(req.empId)} ${t("returns to work and becomes Active again.")}`, body: `<div class="form">${field("Resumption date", `<input type="date" id="resDate" value="${todayIso()}">`, true)}</div>`, okLabel: t("Save"),
    onOk: (m) => { req.fields.resumedOn = $("#resDate", m).value; (S.employment[req.empId] ||= {}).status = "Active"; notify(req.empId, `${t("Your resumption was recorded on")} ${fmtDate(req.fields.resumedOn)}.`, req.id); save(); render(); window.openRequest?.(req.id); toast(t("Resumption recorded")); } }),
});
