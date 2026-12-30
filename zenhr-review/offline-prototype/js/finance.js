/* Finance module: Cost Centers (setup, allocations, reports), Monthly Provisions (end of service + leave),
   Timesheets (comparison + project summary), KSA government pages (GOSI Management, Muqeem Management,
   Vacation In-Advance Salary Batches), extra built-in reports and the Salary Components settings page.
   Everything here is a simulation for the walkthrough: ZenHR does the government steps through its live links. */
"use strict";

Object.assign(AR, {
  // Pages and navigation
  "Cost Centers": "مراكز التكلفة", "Monthly Provisions": "المخصصات الشهرية", "Timesheets": "سجلات الدوام", "GOSI Management": "إدارة التأمينات الاجتماعية (GOSI)",
  "Muqeem Management": "إدارة مقيم", "In-Advance Salary Batches": "دفعات الرواتب المقدمة", "Vacation In-Advance Salary Batches": "دفعات رواتب الإجازات المقدمة",
  "Finance tools": "أدوات المالية", "Setup": "الإعداد", "Allocations": "التوزيعات", "Comparison": "المقارنة", "Project Summary": "ملخص المشاريع",
  "This page is for HR and Finance": "هذه الصفحة للموارد البشرية والمالية",
  "Payroll and finance pages are only open to HR and the Financial Officer. Your own payslips are in Payroll → My Salaries.": "صفحات الرواتب والمالية متاحة فقط للموارد البشرية والمسؤول المالي. قسائم راتبك موجودة في الرواتب ← رواتبي.",
  "Back to Home Page": "العودة إلى الصفحة الرئيسية", "Open My Salaries": "فتح رواتبي",
  "KSA branch only": "لفرع السعودية فقط", "Show KSA Branch": "عرض فرع السعودية",
  "This page exists only in ZenHR's KSA branch, because it works with Saudi government platforms. Egypt and Iraq have no equivalent in ZenHR.": "هذه الصفحة موجودة فقط في فرع السعودية في ZenHR لأنها تعمل مع المنصات الحكومية السعودية. لا يوجد ما يعادلها لمصر والعراق في ZenHR.",
  "Branch selected:": "الفرع المحدد:",
  // Common
  "Code": "الرمز", "Cost center": "مركز التكلفة", "Employees": "الموظفون", "Employee": "الموظف", "Actions": "الإجراءات", "Edit": "تعديل", "Delete": "حذف", "Add": "إضافة",
  "Export CSV": "تصدير CSV", "CSV exported": "تم تصدير CSV", "Total": "المجموع", "Currency": "العملة", "Branch": "الفرع", "Month": "الشهر", "Status": "الحالة", "Save": "حفظ",
  "Cancel": "إلغاء", "Close": "إغلاق", "View": "عرض", "Yes": "نعم", "No": "لا", "Share": "النسبة", "Employee No.": "الرقم الوظيفي", "Date": "التاريخ", "By": "بواسطة",
  "Only HR can do this": "يمكن للموارد البشرية فقط القيام بذلك", "Only HR or Finance can do this": "يمكن للموارد البشرية أو المالية فقط القيام بذلك",
  "Only the Financial Officer can do this": "يمكن للمسؤول المالي فقط القيام بذلك", "Simulated": "محاكاة", "Not linked": "غير مربوط",
  "This cannot be undone.": "لا يمكن التراجع عن هذا الإجراء.", "Confirm": "تأكيد", "Read-only for Finance": "للعرض فقط للمالية",
  // Cost centers
  "Add cost center": "إضافة مركز تكلفة", "Edit cost center": "تعديل مركز التكلفة", "Delete cost center?": "حذف مركز التكلفة؟",
  "Cost center name": "اسم مركز التكلفة", "Cost center code": "رمز مركز التكلفة", "Allocated employees": "الموظفون الموزعون",
  "Cost centers group payroll cost by department, ward or project, per branch. Each employee's salary is split across cost centers by percentage.": "تجمع مراكز التكلفة تكلفة الرواتب حسب القسم أو الجناح أو المشروع لكل فرع. يُوزَّع راتب كل موظف على مراكز التكلفة بالنسب المئوية.",
  "Cost center saved": "تم حفظ مركز التكلفة", "Cost center deleted": "تم حذف مركز التكلفة", "This code is already used": "هذا الرمز مستخدم بالفعل",
  "Move its employees to another cost center first": "انقل موظفيه إلى مركز تكلفة آخر أولاً", "No cost centers in this branch yet": "لا توجد مراكز تكلفة في هذا الفرع بعد",
  "Split": "التوزيع", "Allocated": "الموزع", "Not allocated": "غير موزع", "Edit allocation": "تعديل التوزيع", "Allocation saved": "تم حفظ التوزيع",
  "Percentages must total 100%": "يجب أن يكون مجموع النسب 100%", "Each cost center can be used once": "يمكن استخدام كل مركز تكلفة مرة واحدة",
  "Choose at least one cost center": "اختر مركز تكلفة واحداً على الأقل", "Percent": "النسبة المئوية", "Total allocated": "إجمالي الموزع",
  "Only cost centers of the employee's own branch can be used. Leave a row empty to drop it.": "يمكن استخدام مراكز تكلفة فرع الموظف فقط. اترك السطر فارغاً لحذفه.",
  "Employees without a 100% allocation are reported under Unallocated.": "الموظفون الذين لا يبلغ توزيعهم 100% يظهرون تحت غير موزع.",
  "Unallocated": "غير موزع", "Gross salaries": "إجمالي الرواتب", "Employer contributions": "مساهمات صاحب العمل", "Employer cost": "تكلفة صاحب العمل",
  "Payroll cost per cost center": "تكلفة الرواتب لكل مركز تكلفة", "Per employee": "لكل موظف",
  "From the salary batch": "من دفعة الرواتب", "Live calculation (no salary batch for this month yet)": "احتساب مباشر (لا توجد دفعة رواتب لهذا الشهر بعد)",
  "Employer cost = gross salary + employer social insurance, split by each employee's allocation. Totals match the payroll batch exactly.": "تكلفة صاحب العمل = إجمالي الراتب + تأمينات صاحب العمل، موزعة حسب توزيع كل موظف. المجاميع تطابق دفعة الرواتب تماماً.",
  // Provisions
  "End-of-service provision": "مخصص نهاية الخدمة", "Leave provision": "مخصص الإجازات", "Post provisions": "ترحيل المخصصات", "Posted": "مُرحّل", "Not posted": "غير مُرحّل",
  "Journal CSV": "قيد اليومية CSV", "Posted months": "الأشهر المرحّلة", "Posted on": "تاريخ الترحيل", "Joined": "تاريخ الالتحاق", "Years of service": "سنوات الخدمة",
  "Monthly wage (basic + housing)": "الأجر الشهري (أساسي + سكن)", "Liability at previous month end": "الالتزام في نهاية الشهر السابق", "Liability at month end": "الالتزام في نهاية الشهر",
  "Accrual this month": "الاستحقاق هذا الشهر", "Unused annual leave (days)": "رصيد الإجازة السنوية غير المستخدم (أيام)", "Daily rate (basic / 30)": "الأجر اليومي (الأساسي / 30)",
  "Leave liability": "التزام الإجازات", "Movement since last posted month": "التغير منذ آخر شهر مُرحّل", "End-of-service accrual": "استحقاق نهاية الخدمة",
  "Total end-of-service liability": "إجمالي التزام نهاية الخدمة",
  "End-of-service provision: not applicable / not configured in the ZenHR demo for this branch.": "مخصص نهاية الخدمة: غير مطبق / غير مُعد في عرض ZenHR لهذا الفرع.",
  "KSA end-of-service award (Labour Law Art. 84): half a month's wage per year for the first 5 years, a full month after. Accrual = award at month end minus award at the previous month end. The provision uses the full Art. 84 award (termination by the employer).": "مكافأة نهاية الخدمة في السعودية (المادة 84 من نظام العمل): نصف شهر عن كل سنة من السنوات الخمس الأولى وشهر كامل بعدها. الاستحقاق = المكافأة في نهاية الشهر ناقص المكافأة في نهاية الشهر السابق. يستخدم المخصص كامل مكافأة المادة 84 (إنهاء من صاحب العمل).",
  "Leave provision = unused Annual Vacations - Regular balance × daily rate. The demo keeps today's balance only (no month-end balance history).": "مخصص الإجازات = الرصيد غير المستخدم من الإجازات السنوية - الاعتيادية × الأجر اليومي. يحتفظ العرض برصيد اليوم فقط (بدون سجل أرصدة نهاية الشهر).",
  "Post provisions?": "ترحيل المخصصات؟", "The month is locked with these amounts and a journal entry is created for accounting.": "يُقفل الشهر بهذه المبالغ ويُنشأ قيد يومية للمحاسبة.",
  "Provisions posted": "تم ترحيل المخصصات", "Journal entry exported": "تم تصدير قيد اليومية", "This month is posted; amounts are frozen.": "هذا الشهر مُرحّل؛ المبالغ مجمدة.",
  "No employees in this branch for that month": "لا يوجد موظفون في هذا الفرع لذلك الشهر", "Not applicable": "غير مطبق", "Post last month's provisions": "ترحيل مخصصات الشهر الماضي",
  "branches": "فروع",
  // Timesheets
  "Week starting": "بداية الأسبوع", "Logged hours": "الساعات المسجلة", "Scheduled hours": "الساعات المجدولة", "Difference": "الفرق", "Utilisation": "نسبة الاستغلال",
  "Approved": "معتمد", "Pending": "قيد الانتظار", "All": "الكل", "All branches": "كل الفروع", "Project": "المشروع", "Hours (estimated)": "الساعات (تقديرية)",
  "Approved hours": "الساعات المعتمدة", "Pending hours": "الساعات قيد الانتظار", "Total hours": "إجمالي الساعات", "estimated": "تقديري",
  "Hospital A rollout": "تشغيل المستشفى أ", "Internal / admin": "داخلي / إداري", "Timesheets submitted": "سجلات الدوام المقدمة",
  "Logged vs scheduled hours (40 h per week: Sunday–Thursday × 8 h), from approved and pending timesheet requests.": "الساعات المسجلة مقابل المجدولة (40 ساعة أسبوعياً: الأحد–الخميس × 8 ساعات) من طلبات سجلات الدوام المعتمدة وقيد الانتظار.",
  "The timesheet form has two projects, but the demo stores only the weekly total. Project hours are estimated with the form's default 75% / 25% split.": "يحتوي نموذج سجل الدوام على مشروعين لكن العرض يحفظ المجموع الأسبوعي فقط. ساعات المشاريع تقديرية بنسبة النموذج الافتراضية 75% / 25%.",
  "No timesheets found": "لم يتم العثور على سجلات دوام", "Over": "زيادة", "Under": "نقص",
  // GOSI
  "Saudis": "السعوديون", "Non-Saudis": "غير السعوديين", "Actions log": "سجل الإجراءات", "Sync salaries": "مزامنة الرواتب", "Link employee to contributor": "ربط الموظف بمشترك",
  "Update on GOSI": "تحديث في التأمينات", "Terminate on GOSI": "إنهاء في التأمينات", "Import GOSI contributors": "استيراد مشتركي التأمينات",
  "Simulated — ZenHR does this through its live GOSI (Masdr) link.": "محاكاة — يقوم ZenHR بذلك عبر ربطه المباشر مع التأمينات (مصدر).",
  "ZenHR salary (basic + housing)": "راتب ZenHR (أساسي + سكن)", "GOSI-registered salary": "الراتب المسجل في التأمينات", "GOSI status": "حالة التأمينات",
  "Contributor no.": "رقم المشترك", "Registered": "مسجل", "Terminated on GOSI": "منتهي في التأمينات", "Salaries match": "الرواتب متطابقة", "Mismatch": "عدم تطابق",
  "Last sync": "آخر مزامنة", "Never": "أبداً", "No employees in this tab": "لا يوجد موظفون في هذا التبويب",
  "Salaries synced from GOSI": "تمت مزامنة الرواتب من التأمينات", "mismatches": "حالات عدم تطابق", "Contributor": "المشترك",
  "Choose the GOSI contributor record that belongs to this employee.": "اختر سجل المشترك في التأمينات الخاص بهذا الموظف.",
  "No unlinked contributors left": "لا يوجد مشتركون غير مربوطين", "Employee linked to contributor": "تم ربط الموظف بالمشترك",
  "The ZenHR salary is sent to GOSI as the new contributory wage.": "يُرسل راتب ZenHR إلى التأمينات كأجر اشتراك جديد.", "Salary updated on GOSI": "تم تحديث الراتب في التأمينات",
  "The employee's GOSI registration is closed with this date and reason.": "يُغلق تسجيل الموظف في التأمينات بهذا التاريخ والسبب.", "Termination date": "تاريخ الإنهاء", "Reason": "السبب",
  "Contributors are read from GOSI and matched to employees by name and ID.": "تُقرأ بيانات المشتركين من التأمينات وتُطابق مع الموظفين بالاسم ورقم الهوية.", "Nurse": "ممرض", "Name": "الاسم", "Employment ended": "انتهاء العمل", "Resignation": "استقالة", "End of contract": "انتهاء العقد", "Termination": "إنهاء الخدمة",
  "Contributors imported": "تم استيراد المشتركين", "Action": "الإجراء", "Details": "التفاصيل", "No actions yet": "لا توجد إجراءات بعد",
  "Employee share": "حصة الموظف", "Employer share": "حصة صاحب العمل", "Saudi: 9.75% employee / 11.75% employer (incl. SANED). Non-Saudi: 2% employer only.": "السعودي: 9.75% الموظف / 11.75% صاحب العمل (شامل ساند). غير السعودي: 2% على صاحب العمل فقط.",
  "Choose a contributor": "اختر مشتركاً",
  // Muqeem
  "Iqamas": "الإقامات", "Exit Re-Entry Visa": "تأشيرة خروج وعودة", "Final Exit Visa": "تأشيرة خروج نهائي", "Passport": "جواز السفر", "Iqama": "الإقامة",
  "Iqama no.": "رقم الإقامة", "Occupation on iqama": "المهنة في الإقامة", "Border no.": "رقم الحدود", "Sponsor ID": "رقم المنشأة", "Expiry": "تاريخ الانتهاء",
  "Muqeem response": "رد مقيم", "Action taker": "منفذ الإجراء", "Action time": "وقت الإجراء", "Renew": "تجديد", "Issue Iqama": "إصدار إقامة",
  "Valid": "سارية", "Expiring soon": "تنتهي قريباً", "Expired": "منتهية", "Issued": "صادرة", "Used": "مستخدمة", "Cancelled": "ملغاة", "Success": "تم بنجاح",
  "Renew iqama": "تجديد الإقامة", "Renewal period": "مدة التجديد", "12 months": "12 شهراً", "24 months": "24 شهراً", "New expiry": "تاريخ الانتهاء الجديد",
  "Iqama and work-permit fees are paid through Muqeem (simulated).": "تُدفع رسوم الإقامة ورخصة العمل عبر مقيم (محاكاة).", "Iqama renewed": "تم تجديد الإقامة",
  "All non-Saudi KSA staff already have an iqama": "جميع الموظفين غير السعوديين في فرع السعودية لديهم إقامة", "Iqama issued": "تم إصدار الإقامة",
  "Enter 10 digits": "أدخل 10 أرقام", "is required": "مطلوب",
  "Issue Exit Re-Entry Visa": "إصدار تأشيرة خروج وعودة", "Visa no.": "رقم التأشيرة", "Visa type": "نوع التأشيرة", "Single": "مفردة", "Multiple": "متعددة",
  "Departure from": "المغادرة من", "Return by": "العودة قبل", "Duration (days)": "المدة (أيام)", "Visa issued": "تم إصدار التأشيرة", "Visa cancelled": "تم إلغاء التأشيرة",
  "The iqama must be valid until the return date — renew it first": "يجب أن تكون الإقامة سارية حتى تاريخ العودة — جددها أولاً", "The employee has no iqama": "ليس لدى الموظف إقامة",
  "Departure can't be in the past": "لا يمكن أن تكون المغادرة في الماضي", "Cancel visa?": "إلغاء التأشيرة؟", "Cancel visa": "إلغاء التأشيرة",
  "Only a visa that hasn't been used can be cancelled.": "يمكن إلغاء التأشيرة غير المستخدمة فقط.",
  "Issue Final Exit Visa": "إصدار تأشيرة خروج نهائي", "Last working day": "آخر يوم عمل", "Final exit visa issued": "تم إصدار تأشيرة الخروج النهائي",
  "The employee already has an open final exit visa": "لدى الموظف تأشيرة خروج نهائي قائمة",
  "A final exit visa ends the employee's residence in KSA. It is sent to Muqeem at once and can only be cancelled before the employee leaves.": "تنهي تأشيرة الخروج النهائي إقامة الموظف في السعودية. تُرسل إلى مقيم فوراً ولا يمكن إلغاؤها إلا قبل مغادرة الموظف.",
  "Passport no.": "رقم الجواز", "Nationality": "الجنسية", "Update passport": "تحديث الجواز", "Passport updated": "تم تحديث الجواز",
  "6 to 12 letters or digits": "من 6 إلى 12 حرفاً أو رقماً", "Expiry must be in the future": "يجب أن يكون تاريخ الانتهاء في المستقبل",
  "No final exit visas": "لا توجد تأشيرات خروج نهائي", "No exit re-entry visas": "لا توجد تأشيرات خروج وعودة", "Iqama PDF": "ملف الإقامة PDF", "In ZenHR": "في ZenHR",
  "Non-Saudi staff of the KSA branch (iqama holders).": "الموظفون غير السعوديين في فرع السعودية (حاملو الإقامة).",
  "Iqama renewal, visas and passport updates are sent to Muqeem in ZenHR. Here they are simulated and nothing leaves this computer.": "تُرسل تجديدات الإقامة والتأشيرات وتحديثات الجواز إلى مقيم في ZenHR. هنا هي محاكاة ولا يخرج شيء من هذا الجهاز.",
  // In-advance batches
  "Create batch": "إنشاء دفعة", "Approve": "اعتماد", "Mark as paid": "تسجيل كمدفوعة", "Revert to Draft": "إرجاع إلى مسودة", "Requests": "الطلبات", "Amount": "المبلغ",
  "Vacation starts": "بداية الإجازة", "Months": "الأشهر", "Created": "تاريخ الإنشاء", "Batch": "الدفعة", "Draft": "مسودة", "Paid": "مدفوعة",
  "Approved in-advance salaries not in a batch yet": "رواتب مقدمة معتمدة غير مدرجة في دفعة بعد", "Batches": "الدفعات", "No batches yet": "لا توجد دفعات بعد",
  "Nothing to batch: every approved in-advance salary is already in a batch.": "لا يوجد ما يُضاف: كل الرواتب المقدمة المعتمدة مدرجة في دفعات.",
  "in-advance salary requests are still waiting for approval.": "طلبات راتب مقدم ما زالت بانتظار الموافقة.", "Open Approvals": "فتح الموافقات",
  "Batch created": "تم إنشاء الدفعة", "Batch approved": "تم اعتماد الدفعة", "Batch reverted to draft": "تم إرجاع الدفعة إلى مسودة", "Batch marked as paid": "تم تسجيل الدفعة كمدفوعة",
  "Approve in-advance salary batch?": "اعتماد دفعة الرواتب المقدمة؟", "Mark the batch as paid?": "تسجيل الدفعة كمدفوعة؟",
  "Use this after the bank transfer (in ZenHR: WPS file through Mudad).": "استخدم هذا بعد التحويل البنكي (في ZenHR: ملف حماية الأجور عبر مُدد).",
  "Draft → Approved (Financial Officer) → Paid. In ZenHR the batch can have its own approval chain (Settings → Approvals: In-Advance Salary Batch); this demo uses one step.": "مسودة ← معتمدة (المسؤول المالي) ← مدفوعة. في ZenHR يمكن أن يكون للدفعة تسلسل موافقات خاص (الإعدادات ← الموافقات: دفعة الراتب المقدم)؛ يستخدم هذا العرض خطوة واحدة.",
  "Paid before a long vacation and recovered from the following payroll.": "تُدفع قبل إجازة طويلة وتُسترد من مسير الرواتب التالي.",
  "Approve the in-advance salary batch": "اعتماد دفعة الرواتب المقدمة", "Request": "الطلب",
  // Salary components
  "Salary Components": "مكونات الراتب", "Component": "المكون", "Type": "النوع", "Affects income tax": "يؤثر على ضريبة الدخل", "Affects social insurance": "يؤثر على التأمينات الاجتماعية",
  "Earning": "استحقاق", "Deduction": "استقطاع", "N/A (no income tax)": "غير مطبق (لا ضريبة دخل)",
  "Basic salary": "الراتب الأساسي", "Housing allowance": "بدل السكن", "Transportation allowance": "بدل المواصلات", "Overtime": "العمل الإضافي",
  "Social insurance": "التأمينات الاجتماعية", "Income tax": "ضريبة الدخل", "Loan instalment": "قسط القرض", "Disciplinary deduction": "خصم تأديبي", "Lateness / absence deduction": "خصم التأخير / الغياب",
  "Informational only: the salary calculation in this offline demo does not use these flags. Its rules come from Countries & statutory rules.": "للعلم فقط: احتساب الرواتب في هذا العرض لا يستخدم هذه الخيارات. قواعده تأتي من الدول والقواعد النظامية.",
  "Earnings and deductions per branch. For deductions, “affects income tax” means it is taken before tax.": "الاستحقاقات والاستقطاعات لكل فرع. في الاستقطاعات، «يؤثر على ضريبة الدخل» يعني أنه يُخصم قبل الضريبة.",
  "Component saved (informational only)": "تم حفظ المكون (للعلم فقط)", "Calculated by the branch rules": "يُحتسب بقواعد الفرع", "Edited": "معدل", "Default": "افتراضي",
  // Reports
  "Social insurance contributions by branch": "اشتراكات التأمينات الاجتماعية حسب الفرع",
  "Employee and employer social insurance for this month (salary batch if calculated, otherwise a live calculation).": "التأمينات الاجتماعية للموظف وصاحب العمل لهذا الشهر (من دفعة الرواتب إن احتُسبت وإلا احتساب مباشر).",
  "Income tax by branch": "ضريبة الدخل حسب الفرع", "Annualised taxable income and monthly income tax per employee, with each branch's rule.": "الدخل الخاضع للضريبة سنوياً وضريبة الدخل الشهرية لكل موظف حسب قاعدة كل فرع.",
  "Payroll cost by cost center": "تكلفة الرواتب حسب مركز التكلفة", "This month's employer cost split by cost center allocations.": "تكلفة صاحب العمل لهذا الشهر موزعة حسب مراكز التكلفة.",
  "Employer cost trend (salary batches)": "اتجاه تكلفة صاحب العمل (دفعات الرواتب)", "Gross, employer contributions and employer cost of every salary batch.": "الإجمالي ومساهمات صاحب العمل وتكلفة صاحب العمل لكل دفعة رواتب.",
  "End-of-service liability (KSA)": "التزام نهاية الخدمة (السعودية)", "End-of-service award per KSA employee as of today (Art. 84 and Art. 85).": "مكافأة نهاية الخدمة لكل موظف في السعودية حتى اليوم (المادة 84 والمادة 85).",
  "Leave liability by branch": "التزام الإجازات حسب الفرع", "Unused annual leave × daily rate (basic / 30), in each branch's currency.": "الإجازة السنوية غير المستخدمة × الأجر اليومي (الأساسي / 30) بعملة كل فرع.",
  "Loans by branch and currency": "القروض حسب الفرع والعملة", "Approved loans per branch: principal, paid and outstanding, in local currency.": "القروض المعتمدة لكل فرع: الأصل والمدفوع والمتبقي بالعملة المحلية.",
  "GOSI contributors (KSA)": "مشتركو التأمينات (السعودية)", "KSA staff with GOSI status, registered wage and monthly contributions (simulated GOSI data).": "موظفو السعودية مع حالة التأمينات والأجر المسجل والاشتراكات الشهرية (بيانات تأمينات محاكاة).",
  "Salary distribution bands per branch": "توزيع شرائح الرواتب حسب الفرع", "Headcount per monthly package band (basic + housing + transport), in local currency.": "عدد الموظفين لكل شريحة من الحزمة الشهرية (أساسي + سكن + مواصلات) بالعملة المحلية.",
  "Timesheets vs scheduled hours": "سجلات الدوام مقابل الساعات المجدولة", "Approved and pending timesheets against the 40-hour week.": "سجلات الدوام المعتمدة وقيد الانتظار مقابل أسبوع 40 ساعة.",
  "Insurable wage": "الأجر التأميني", "Taxable income (annual)": "الدخل الخاضع للضريبة (سنوي)", "Monthly income tax": "ضريبة الدخل الشهرية", "Rule": "القاعدة",
  "No personal income tax": "لا توجد ضريبة دخل على الأفراد", "Year": "السنة", "Headcount": "عدد الموظفين", "Gross": "الإجمالي",
  "Award – termination by employer (Art. 84)": "المكافأة – إنهاء من صاحب العمل (المادة 84)", "Award – resignation (Art. 85)": "المكافأة – استقالة (المادة 85)",
  "Loans": "القروض", "Principal": "أصل القرض", "Outstanding": "المتبقي", "Saudi / Non-Saudi": "سعودي / غير سعودي", "Saudi": "سعودي", "Non-Saudi": "غير سعودي",
  "Employee %": "نسبة الموظف", "Employer %": "نسبة صاحب العمل", "Band": "الشريحة", "Monthly package": "الحزمة الشهرية",
  "Totals per currency": "المجاميع لكل عملة", "Never mixed across currencies.": "لا تُجمع العملات المختلفة معاً.",
  "Egypt Branch": "فرع مصر", "KSA Branch": "فرع السعودية", "Iraq Branch": "فرع العراق",
});

/* ---------------------------------------------------------------------------------------------- */
/* Sample data                                                                                     */
/* ---------------------------------------------------------------------------------------------- */
const FIN_CC_SEED = [
  ["EG", "EG-MGT-100", "Cairo Head Office – Management"], ["EG", "EG-SAL-200", "Cairo Head Office – Sales"], ["EG", "EG-CS-300", "Cairo Head Office – Customer Success"],
  ["EG", "EG-OPS-400", "Cairo Head Office – Operations"], ["EG", "EG-FHR-500", "Cairo Head Office – Finance & HR"],
  ["SA", "SA-NUR-100", "Riyadh Clinic – Nursing"], ["SA", "SA-ADM-200", "Riyadh Clinic – Administration"],
  ["IQ", "IQ-MED-100", "Baghdad Hospital – Medical"], ["IQ", "IQ-NUR-200", "Baghdad Hospital – Nursing"], ["IQ", "IQ-PHA-300", "Baghdad Hospital – Pharmacy"], ["IQ", "IQ-ADM-400", "Baghdad Hospital – Administration"],
];
const FIN_ALLOC_SEED = {
  magdy: [["EG-MGT-100", 60], ["EG-SAL-200", 20], ["EG-OPS-400", 20]], ruba: [["EG-SAL-200", 100]], abdel: [["EG-CS-300", 100]], rua: [["EG-OPS-400", 100]],
  bahgat: [["EG-FHR-500", 70], ["EG-MGT-100", 30]], amgad: [["EG-OPS-400", 80], ["EG-CS-300", 20]], salim: [["EG-FHR-500", 100]], feryal: [["EG-SAL-200", 100]], sayed: [["EG-SAL-200", 100]],
  faisal: [["SA-NUR-100", 70], ["SA-ADM-200", 30]], joseph: [["SA-NUR-100", 100]],
  haider: [["IQ-MED-100", 60], ["IQ-NUR-200", 20], ["IQ-ADM-400", 20]], zainab: [["IQ-PHA-300", 100]], ali: [["IQ-NUR-200", 100]],
};
// The timesheet form has two projects; only the weekly total is stored, so the split is the form's default 6 h / 2 h a day.
const FIN_PROJECTS = [["Hospital A rollout", 0.75], ["Internal / admin", 0.25]];
const FIN_WEEK = 40; // scheduled hours: Sunday–Thursday × 8 h
// Salary components: key, label, type, affects income tax, affects social insurance (defaults; editable flags are informational).
const FIN_SC = [
  ["basic", "Basic salary", "Earning", true, true], ["housing", "Housing allowance", "Earning", true, true], ["transport", "Transportation allowance", "Earning", true, false],
  ["overtime", "Overtime", "Earning", true, false], ["si", "Social insurance", "Deduction", true, false], ["tax", "Income tax", "Deduction", false, false],
  ["loan", "Loan instalment", "Deduction", false, false], ["disc", "Disciplinary deduction", "Deduction", true, false], ["absence", "Lateness / absence deduction", "Deduction", true, false],
];
const FIN_BANDS = { EG: [20000, 35000, 50000], SA: [10000, 20000], IQ: [1500000, 3000000] }; // upper limits of the package bands

/* ---------------------------------------------------------------------------------------------- */
/* Small helpers                                                                                   */
/* ---------------------------------------------------------------------------------------------- */
const finR2 = (x) => Math.round((+x || 0) * 100) / 100;
const finC = (x) => Math.round((+x || 0) * 100);                       // cents: totals are summed in cents so they add up
const finN2 = (x) => Number(x || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const finStaff = (u = me()) => isHR(u) || isFinance(u);
const finBrOf = (u) => branchOf(u).code;
const finCur = (code) => BRANCHES[code].currency;
const finBrName = (code) => (S.lang === "ar" ? BRANCHES[code].ar : t(BRANCHES[code].name));
const finBr = (q) => (BRANCHES[q.b] ? q.b : curBranch().code);
const finPrev = (y, m) => (m === 0 ? [y - 1, 11] : [y, m - 1]);
const finMonthEnd = (y, m) => isoDate(new Date(y, m + 1, 0));
const finMonthLabel = (y, m) => `${t(MONTHS[m])} ${y}`;
const finYMKey = (y, m) => `${y}-${pad(m + 1)}`;
const finNowYM = () => [today().getFullYear(), today().getMonth()];
const finHash = (page, q) => { const qs = new URLSearchParams(Object.entries(q).filter(([, v]) => v !== "" && v != null)).toString(); return `#/${page}${qs ? "?" + qs : ""}`; };
const finNum = (html) => `<span class="fin-num">${html}</span>`;
const finChip = (label, cls) => `<span class="chip ${cls}">${esc(t(label))}</span>`;
const finActive = (u) => (S.employment?.[u]?.status || "Active") !== "Terminated";
const finSaPeople = () => Object.keys(USERS).filter((u) => finBrOf(u) === "SA");
const finSaudi = (u) => USERS[u]?.nationality === "Saudi";
const finAddMonths = (iso, n) => { const d = parseDate(iso); return isoDate(new Date(d.getFullYear(), d.getMonth() + n, d.getDate())); };
const finDigits = (n) => Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join("");
const finLog = (list, action, u, detail) => list.unshift({ at: now(), action, u: u || null, by: me(), detail: detail || "" });
// Sum [currency, amount] pairs per currency: never adds EGP to SAR.
const finByCur = (pairs) => { const m = {}; pairs.forEach(([c, v]) => (m[c] = (m[c] || 0) + finC(v))); return Object.entries(m).map(([c, v]) => money(v / 100, c)).join(" · ") || "—"; };
function finYM(q, back = 0) {
  const s = String(q.ym || "");
  if (/^\d{4}-\d{2}$/.test(s)) { const y = +s.slice(0, 4), m = +s.slice(5) - 1; if (m >= 0 && m < 12) return [y, m]; }
  let [y, m] = finNowYM(); for (let i = 0; i < back; i++) [y, m] = finPrev(y, m); return [y, m];
}
function finRecent(n = 7) { const out = []; let [y, m] = finNowYM(); for (let i = 0; i < n; i++) { out.push([y, m]); [y, m] = finPrev(y, m); } return out; }
// Split an amount (in cents) by percentages; the last part takes the rounding remainder.
function finSplit(cents, pcts) { let used = 0; return pcts.map((p, i) => { if (i === pcts.length - 1) return cents - used; const c = Math.round((cents * p) / 100); used += c; return c; }); }
// Rows of a branch's month: the salary batch if it was calculated, otherwise a live calculation (same formula as Payroll).
function finPayRows(y, m, br) {
  const b = batchOf(y, m, br);
  return b ? { rows: b.rows, batch: b } : { rows: runPeople(y, m, br).map((u) => calcSalary(u, y, m)), batch: null };
}
const finSalaryNow = (u) => { const [y, m] = finNowYM(); return salaryAsOf(u, y, m); };

/* ---------------------------------------------------------------------------------------------- */
/* State (lazy, so it also works on browsers that already had demo data before this module)      */
/* ---------------------------------------------------------------------------------------------- */
function finEnsure() {
  let changed = false;
  if (!S.costCenters) {
    S.costCenters = { centers: FIN_CC_SEED.map(([branch, code, name]) => ({ id: code, code, branch, name })), alloc: {} };
    for (const [u, parts] of Object.entries(FIN_ALLOC_SEED)) if (USERS[u]) S.costCenters.alloc[u] = parts.map(([cc, pct]) => ({ cc, pct }));
    changed = true;
  }
  if (!S.salaryComponents) { S.salaryComponents = {}; changed = true; }
  if (!S.gosi) { S.gosi = finSeedGosi(); changed = true; }
  if (!S.muqeem) { S.muqeem = finSeedMuqeem(); changed = true; }
  if (!S.finReqSeeded) { S.advBatches = finSeedRequests(); S.finReqSeeded = true; changed = true; }
  if (!S.advBatches) { S.advBatches = []; changed = true; }
  if (!S.provisions) {
    // Two months ago is already posted for every branch, so the history and the "movement" column have a base.
    S.provisions = {};
    let [y, m] = finNowYM(); [y, m] = finPrev(...finPrev(y, m));
    for (const br of Object.keys(BRANCHES)) { const p = finProvCompute(y, m, br); if (p.rows.length) S.provisions[`${br}-${finYMKey(y, m)}`] = finProvSnapshot(p, parseDate(addDays(finMonthEnd(y, m), 3)).getTime() + 10 * 3600000, "bahgat"); }
    changed = true;
  }
  if (changed) save();
}

function finSeedGosi() {
  const at = today().getTime() - 20 * DAY;
  const g = { lastSync: at, contributors: [], emps: {}, log: [] };
  if (USERS.faisal) { g.contributors.push({ id: "GOSI-4102331", name: USERS.faisal.name, nationality: "Saudi", salary: 21000, linked: "faisal" }); g.emps.faisal = { status: "Registered", contributor: "GOSI-4102331", since: USERS.faisal.joined }; }
  if (USERS.joseph) g.contributors.push({ id: "GOSI-4987120", name: USERS.joseph.name, nationality: "Indian", salary: 8750, linked: null });
  g.contributors.push({ id: "GOSI-4550918", name: "Nora Al Otaibi", nationality: "Saudi", salary: 9500, linked: null });
  g.log.push({ at, action: "Import GOSI contributors", u: null, by: "salim", detail: `${g.contributors.length}` });
  return g;
}
function finSeedMuqeem() {
  const at = today().getTime() - 30 * DAY, q = { iqamas: {}, exitReentry: [], finalExit: [], passports: {}, log: [] };
  if (USERS.joseph) {
    const num = (typeof idOf === "function" && idOf("joseph")) || USERS.joseph.iqama || "2468013579";
    q.iqamas.joseph = { number: num, occupation: "Nurse", border: "3021457896", sponsor: "7001234567", issued: relIso(-327), expiry: relIso(38), response: "Success", by: "salim", at };
    q.exitReentry.push({ id: uid("v"), u: "joseph", no: "ER-6120457781", type: "Single", from: relIso(-150), to: relIso(-120), days: 30, status: "Used", by: "salim", at: at - 130 * DAY });
    q.passports.joseph = { number: "Z4417025", country: "India", expiry: "2029-03-14", by: "salim", at: at - 300 * DAY };
  }
  return q;
}
// Sample timesheets (approved and pending) and KSA in-advance salaries. Returns the seeded in-advance batches.
function finSeedRequests() {
  const d = today(), sunday = (k) => isoDate(new Date(d.getFullYear(), d.getMonth(), d.getDate() - d.getDay() - 7 * k));
  const ts = (iso, h) => parseDate(iso).getTime() + h * 3600000;
  const sheets = [["faisal", 3, 42, 1], ["faisal", 2, 44, 1], ["faisal", 1, 40, 0], ["joseph", 3, 40, 1], ["joseph", 2, 46, 1], ["joseph", 1, 38, 0],
    ["haider", 3, 36, 1], ["haider", 2, 40, 1], ["haider", 1, 41, 0], ["zainab", 2, 40, 1], ["zainab", 1, 32, 0], ["ali", 3, 48, 1], ["ali", 2, 45, 1], ["amgad", 2, 39, 1], ["amgad", 1, 40, 0]];
  for (const [u, k, hours, ok] of sheets) {
    if (!USERS[u]) continue;
    const week = sunday(k), r = newRequest("timesheet", u, { week, hours }, "", ts(addDays(week, 4), 16), u);
    if (ok) approveAll(r, ts(addDays(week, 6), 10));
  }
  const batches = [];
  if (USERS.faisal) {
    // Faisal's in-advance salary two months ago, already paid in a batch.
    let [y, m] = finNowYM(); [y, m] = finPrev(...finPrev(y, m));
    const eff = isoDate(new Date(y, m, 12)), r = newRequest("inadvance", "faisal", { effective: eff, months: 1, amount: USERS.faisal.basic }, "Annual vacation", ts(addDays(eff, -15), 9), "faisal");
    approveAll(r, ts(addDays(eff, -13), 11));
    batches.push({ id: uid("ab"), branch: "SA", year: y, month: m, reqIds: [r.id], status: "Paid", createdAt: ts(addDays(eff, -10), 10), by: "salim", approvedAt: ts(addDays(eff, -9), 12), approvedBy: "bahgat", paidAt: ts(addDays(eff, -7), 9), paidBy: "bahgat" });
  }
  if (USERS.joseph) {
    const eff = relIso(18), r = newRequest("inadvance", "joseph", { effective: eff, months: 1, amount: USERS.joseph.basic }, "Home leave to Kerala", ts(relIso(-4), 9), "joseph");
    approveAll(r, ts(relIso(-2), 11));
  }
  return batches;
}
registerSeed(() => finEnsure());

/* ---------------------------------------------------------------------------------------------- */
/* Shared page parts                                                                               */
/* ---------------------------------------------------------------------------------------------- */
const FIN_PAGES = [["costcenters", "Cost Centers"], ["provisions", "Monthly Provisions"], ["timesheets", "Timesheets"], ["gosi", "GOSI Management"], ["muqeem", "Muqeem Management"], ["advbatches", "In-Advance Salary Batches"]];
const finNav = (cur) => `<div class="fin-nav" aria-label="${esc(t("Finance tools"))}">${FIN_PAGES.map(([k, l]) => `<a class="${k === cur ? "on" : ""}" href="#/${k}">${esc(t(l))}</a>`).join("")}</div>`;
function finNoAccess() {
  return `<section class="glass placeholder fin-noaccess"><h2>${ic("lock", 28)}<br>${t("This page is for HR and Finance")}</h2>
    <p>${t("Payroll and finance pages are only open to HR and the Financial Officer. Your own payslips are in Payroll → My Salaries.")}</p>
    <div class="fin-row"><button class="btn primary" data-act="goto" data-page="payroll" data-q="tab=mine">${t("Open My Salaries")}</button><button class="btn" data-act="goto" data-page="dashboard">${t("Back to Home Page")}</button></div></section>`;
}
function finPills(page, q, cur, withAll) {
  const items = [...(withAll ? [["", t("All branches")]] : []), ...Object.keys(BRANCHES).map((k) => [k, finBrName(k)])];
  return `<div class="fin-branches">${items.map(([k, l]) => `<a class="pill ${cur === k ? "on" : ""}" href="${finHash(page, { ...q, b: k || "all" })}">${k ? `<span class="flag" style="background:${BRANCHES[k].flag}"></span>` : ""}${esc(l)}</a>`).join("")}</div>`;
}
function finMonthSelect(page, q, y, m) {
  return `<select class="fin-select" data-fin-nav>${finRecent().map(([yy, mm]) => `<option value="${esc(finHash(page, { ...q, ym: finYMKey(yy, mm) }))}" ${yy === y && mm === m ? "selected" : ""}>${esc(finMonthLabel(yy, mm))}</option>`).join("")}</select>`;
}
function finKsaOnly(page, title) {
  return finNav(page) + classicCard({ title, body: `<div class="banner info">${ic("info")}<span><b>${t("KSA branch only")}.</b> ${t("This page exists only in ZenHR's KSA branch, because it works with Saudi government platforms. Egypt and Iraq have no equivalent in ZenHR.")}</span></div>
    <p class="muted">${t("Branch selected:")} <b>${esc(finBrName(curBranch().code))}</b></p><a class="btn primary" href="#/${page}?b=SA">${t("Show KSA Branch")}</a>` });
}
const finSim = () => `<div class="banner warn fin-sim">${ic("warn")}<span><b>${t("Simulated")}.</b> ${t("Simulated — ZenHR does this through its live GOSI (Masdr) link.")}</span></div>`;
// A table with an optional bold total row at the bottom (dataTable has no footer).
const finTable = (headers, rows, totalRow, empty) => {
  const html = dataTable(headers, rows, empty);
  return totalRow && rows.length ? html.replace("</tbody></table>", `</tbody><tfoot><tr class="fin-foot">${totalRow.map((c) => `<td><b>${c}</b></td>`).join("")}</tr></tfoot></table>`) : html;
};
const finKpis = (items) => `<div class="kpis fin-kpis">${items.map(([l, v]) => `<div class="kpi"><small>${esc(t(l))}</small><b>${v}</b></div>`).join("")}</div>`;
const finCsv = (name, rows) => { downloadFile(`${name}-${todayIso()}.csv`, toCsv(rows)); toast(t("CSV exported")); };

/* ---------------------------------------------------------------------------------------------- */
/* 1. Cost Centers                                                                                 */
/* ---------------------------------------------------------------------------------------------- */
const finCenters = (br) => S.costCenters.centers.filter((c) => !br || c.branch === br);
const finCenter = (id) => S.costCenters.centers.find((c) => c.id === id);
const finAlloc = (u) => (S.costCenters.alloc[u] || []).filter((a) => finCenter(a.cc) && finCenter(a.cc).branch === finBrOf(u));
const finAllocSum = (u) => finAlloc(u).reduce((s, a) => s + finC(a.pct), 0) / 100;
const finAllocOk = (u) => finAlloc(u).length > 0 && finC(finAllocSum(u)) === 10000;
const finCcName = (id) => (id === "UNALLOCATED" ? t("Unallocated") : finCenter(id)?.name || id);
const finCcCode = (id) => (id === "UNALLOCATED" ? "—" : finCenter(id)?.code || id);

function finCostReport(y, m, br) {
  const { rows, batch } = finPayRows(y, m, br), map = {}, lines = [];
  const slot = (id) => (map[id] ||= { id, emps: new Set(), gross: 0, er: 0 });
  finCenters(br).forEach((c) => slot(c.id));
  for (const r of rows) {
    const parts = finAllocOk(r.u) ? finAlloc(r.u) : [{ cc: "UNALLOCATED", pct: 100 }], pcts = parts.map((p) => p.pct);
    const g = finSplit(finC(r.gross), pcts), e = finSplit(finC(r.employerTotal), pcts);
    parts.forEach((p, i) => { const s = slot(p.cc); s.emps.add(r.u); s.gross += g[i]; s.er += e[i]; lines.push({ u: r.u, cc: p.cc, pct: p.pct, gross: g[i] / 100, er: e[i] / 100, total: (g[i] + e[i]) / 100 }); });
  }
  const centers = Object.values(map).filter((s) => s.id !== "UNALLOCATED" || s.emps.size).map((s) => ({ id: s.id, n: s.emps.size, gross: s.gross / 100, er: s.er / 100, total: (s.gross + s.er) / 100 }));
  const sum = (k) => centers.reduce((a, c) => a + finC(c[k]), 0) / 100;
  return { cur: finCur(br), centers, lines, batch, headcount: rows.length, tot: { gross: sum("gross"), er: sum("er"), total: sum("total") } };
}

function finCcSetup(q, br) {
  const rows = finCenters(br).map((c) => {
    const n = Object.keys(S.costCenters.alloc).filter((u) => USERS[u] && finAlloc(u).some((a) => a.cc === c.id)).length;
    return [`<b>${esc(c.code)}</b>`, esc(c.name), n, isHR() ? `<span class="fin-links"><a data-act="fin-cc-edit" data-id="${esc(c.id)}">${t("Edit")}</a><a data-act="fin-cc-del" data-id="${esc(c.id)}">${t("Delete")}</a></span>` : `<span class="muted">—</span>`];
  });
  return dataTable(["Code", "Cost center", "Allocated employees", "Actions"], rows, "No cost centers in this branch yet");
}
function finCcAllocations(q, br) {
  const people = Object.keys(USERS).filter((u) => finBrOf(u) === br && finActive(u));
  const rows = people.map((u) => {
    const a = finAlloc(u), ok = finAllocOk(u);
    return [`#${esc(USERS[u].no)}`, empCell(u), a.length ? `<span class="fin-split">${a.map((x) => `<span>${esc(finCcCode(x.cc))} · ${esc(finCcName(x.cc))} <b>${x.pct}%</b></span>`).join("")}</span>` : `<span class="muted">—</span>`,
      ok ? finChip("Allocated", "s-approved") : `${finChip("Not allocated", "s-rejected")} <small class="muted">${finAllocSum(u)}%</small>`,
      isHR() ? `<a data-act="fin-alloc-edit" data-u="${esc(u)}">${t("Edit allocation")}</a>` : `<span class="muted">—</span>`];
  });
  return `<p class="note">${t("Employees without a 100% allocation are reported under Unallocated.")}</p>${dataTable(["Employee No.", "Employee", "Split", "Status", "Actions"], rows)}`;
}
function finCcReports(q, br) {
  const [y, m] = finYM(q), d = finCostReport(y, m, br), c = d.cur;
  const rows = d.centers.map((x) => [esc(finCcCode(x.id)), esc(finCcName(x.id)), x.n, finNum(money(x.gross, c)), finNum(money(x.er, c)), finNum(money(x.total, c)), finNum(d.tot.total ? `${((x.total / d.tot.total) * 100).toFixed(1)}%` : "—")]);
  const detail = d.lines.map((l) => [empCell(l.u), esc(finCcName(l.cc)), finNum(`${l.pct}%`), finNum(money(l.gross, c)), finNum(money(l.er, c)), finNum(money(l.total, c))]);
  return `<div class="fin-toolbar">${finMonthSelect("costcenters", { tab: "reports", b: br }, y, m)}${d.batch ? `${chip(d.batch.status)} <span class="muted">${t("From the salary batch")}</span>` : `<span class="muted">${t("Live calculation (no salary batch for this month yet)")}</span>`}
      <span class="grow"></span><button class="btn" data-act="fin-cc-csv" data-b="${br}" data-ym="${finYMKey(y, m)}">${ic("export")} ${t("Export CSV")}</button></div>
    ${finKpis([["Headcount", d.headcount], ["Gross salaries", money(d.tot.gross, c)], ["Employer contributions", money(d.tot.er, c)], ["Employer cost", money(d.tot.total, c)]])}
    <p class="note">${t("Employer cost = gross salary + employer social insurance, split by each employee's allocation. Totals match the payroll batch exactly.")}</p>
    <div class="section-title">${t("Payroll cost per cost center")} — ${esc(finMonthLabel(y, m))}</div>
    ${finTable(["Code", "Cost center", "Employees", "Gross salaries", "Employer contributions", "Employer cost", "Share"], rows, ["", t("Total"), d.headcount, finNum(money(d.tot.gross, c)), finNum(money(d.tot.er, c)), finNum(money(d.tot.total, c)), finNum("100%")])}
    <div class="section-title">${t("Per employee")}</div>${finTable(["Employee", "Cost center", "Share", "Gross salaries", "Employer contributions", "Employer cost"], detail, ["", t("Total"), "", finNum(money(d.tot.gross, c)), finNum(money(d.tot.er, c)), finNum(money(d.tot.total, c))])}`;
}
function finCcCsvRows(y, m, br) {
  const d = finCostReport(y, m, br), c = d.cur;
  return [[`Payroll cost by cost center — ${BRANCHES[br].name} — ${MONTHS[m]} ${y} — ${c}`], ["Code", "Cost center", "Employees", "Gross salaries", "Employer contributions", "Employer cost"],
    ...d.centers.map((x) => [finCcCode(x.id), finCcName(x.id), x.n, x.gross.toFixed(2), x.er.toFixed(2), x.total.toFixed(2)]), ["", "Total", d.headcount, d.tot.gross.toFixed(2), d.tot.er.toFixed(2), d.tot.total.toFixed(2)], [],
    ["Employee", "Employee No.", "Cost center", "Percent", "Gross salaries", "Employer contributions", "Employer cost"],
    ...d.lines.map((l) => [USERS[l.u]?.name || l.u, USERS[l.u]?.no || "", finCcName(l.cc), l.pct, l.gross.toFixed(2), l.er.toFixed(2), l.total.toFixed(2)])];
}

registerPage("costcenters", {
  label: "Cost Centers", nav: false, title: () => t("Cost Centers"),
  render: (q) => {
    if (!finStaff()) return finNoAccess();
    finEnsure();
    const br = finBr(q), tab = ["setup", "allocations", "reports"].includes(q.tab) ? q.tab : "reports";
    const tabs = [["setup", "Setup"], ["allocations", "Allocations"], ["reports", "Reports"]].map(([k, l]) => ({ label: l, href: finHash("costcenters", { tab: k, b: br }), on: tab === k }));
    const actions = tab === "setup" && isHR() ? `<button class="btn primary" data-act="fin-cc-add" data-b="${br}">${ic("plus")} ${t("Add cost center")}</button>` : "";
    const body = finPills("costcenters", { tab }, br, false) + (tab === "setup" ? finCcSetup(q, br) : tab === "allocations" ? finCcAllocations(q, br) : finCcReports(q, br));
    return finNav("costcenters") + classicCard({ title: "Cost Centers", tabs, actions, intro: `<p class="muted fin-intro">${t("Cost centers group payroll cost by department, ward or project, per branch. Each employee's salary is split across cost centers by percentage.")}</p>`, body });
  },
});

function finCcModal(c, br) {
  confirmModal({
    title: t(c ? "Edit cost center" : "Add cost center"), okLabel: t("Save"),
    body: `<div class="form">${field("Branch", `<input value="${esc(finBrName(c ? c.branch : br))}" disabled>`)}${field("Cost center code", `<input id="finCcCode" maxlength="20" dir="ltr" value="${esc(c?.code || `${br}-`)}">`, true)}${field("Cost center name", `<input id="finCcName" maxlength="80" value="${esc(c?.name || "")}">`, true)}</div>`,
    onOk: (el) => {
      const code = $("#finCcCode", el).value.trim().toUpperCase(), name = $("#finCcName", el).value.trim();
      if (!code || !name) { toast(`${t(!code ? "Cost center code" : "Cost center name")} ${t("is required")}`, true); return false; }
      if (S.costCenters.centers.some((x) => x.code === code && x !== c)) { toast(t("This code is already used"), true); return false; }
      if (c) Object.assign(c, { code, name });
      else S.costCenters.centers.push({ id: uid("cc"), code, branch: br, name });
      save(); render(); toast(t("Cost center saved"));
    },
  });
}
function finAllocModal(u) {
  const centers = finCenters(finBrOf(u)), cur = finAlloc(u), n = Math.max(4, cur.length + 1);
  const row = (i) => { const a = cur[i] || {}; return `<div class="fin-alloc-row"><select data-fin-cc>${opts(centers.map((c) => [c.id, `${c.code} · ${c.name}`]), a.cc || "")}</select><input type="number" data-fin-pct min="0" max="100" step="0.5" value="${a.pct ?? ""}" dir="ltr"><span>%</span></div>`; };
  const el = confirmModal({
    title: `${t("Edit allocation")} — ${esc(userName(u))}`, okLabel: t("Save"), wide: true,
    body: `<div class="form"><p class="note">${t("Only cost centers of the employee's own branch can be used. Leave a row empty to drop it.")}</p>
      <div class="fin-alloc-head"><span>${t("Cost center")}</span><span>${t("Percent")}</span></div>${Array.from({ length: n }, (_, i) => row(i)).join("")}
      <div class="calc">${t("Total allocated")}: <b data-fin-sum>0</b>%</div></div>`,
    onOk: (m) => {
      const parts = $$(".fin-alloc-row", m).map((r) => ({ cc: $("[data-fin-cc]", r).value, pct: +$("[data-fin-pct]", r).value || 0 })).filter((p) => p.cc || p.pct);
      if (!parts.length || parts.some((p) => !p.cc || p.pct <= 0)) { toast(t("Choose at least one cost center"), true); return false; }
      if (new Set(parts.map((p) => p.cc)).size !== parts.length) { toast(t("Each cost center can be used once"), true); return false; }
      if (parts.reduce((s, p) => s + finC(p.pct), 0) !== 10000) { toast(t("Percentages must total 100%"), true); return false; }
      S.costCenters.alloc[u] = parts; save(); render(); toast(t("Allocation saved"));
    },
  });
  const upd = () => { const s = $$("[data-fin-pct]", el).reduce((a, x) => a + finC(x.value), 0) / 100; const b = $("[data-fin-sum]", el); b.textContent = s; b.className = finC(s) === 10000 ? "fin-ok" : "fin-bad"; };
  el.addEventListener("input", upd); upd();
}

/* ---------------------------------------------------------------------------------------------- */
/* 2. Monthly Provisions                                                                           */
/* ---------------------------------------------------------------------------------------------- */
const finYears = (from, to) => Math.max(0, (parseDate(to) - parseDate(from)) / (365.25 * DAY));
function finProvCompute(y, m, br) {
  const B = BRANCHES[br], ksa = B.endOfService.formula === "ksa", end = finMonthEnd(y, m), [py, pm] = finPrev(y, m), pend = finMonthEnd(py, pm);
  const rows = runPeople(y, m, br).map((u) => {
    const s = salaryAsOf(u, y, m), ps = salaryAsOf(u, py, pm), joined = USERS[u].joined || end;
    const yrs = finYears(joined, end), pyrs = joined > pend ? 0 : finYears(joined, pend);
    const after = ksa ? endOfServiceAward(u, yrs, s.basic + s.housing).amount : 0, before = ksa ? endOfServiceAward(u, pyrs, ps.basic + ps.housing).amount : 0;
    const bal = +(S.balances?.[u]?.["Annual Vacations - Regular"]?.available || 0), rate = finR2(s.basic / 30);
    return { u, joined, yrs: +yrs.toFixed(2), wage: s.basic + s.housing, before, after, eos: finR2(after - before), bal, rate, leave: finR2(bal * rate) };
  });
  const sum = (k) => rows.reduce((a, r) => a + finC(r[k]), 0) / 100;
  return { y, m, br, cur: B.currency, ksa, rows, eos: sum("eos"), eosLiability: sum("after"), eosBefore: sum("before"), leave: sum("leave") };
}
const finProvKey = (br, y, m) => `${br}-${finYMKey(y, m)}`;
// Latest posted month of a branch before (y, m): its leave liability is the base for this month's movement.
function finPrevPosted(br, y, m) {
  const k = finYMKey(y, m);
  return Object.values(S.provisions || {}).filter((p) => p.br === br && finYMKey(p.y, p.m) < k).sort((a, b) => finYMKey(b.y, b.m).localeCompare(finYMKey(a.y, a.m)))[0] || null;
}
function finProvSnapshot(p, at, by) {
  const prev = finPrevPosted(p.br, p.y, p.m);
  return { ...p, leaveMovement: (finC(p.leave) - finC(prev ? prev.leave : 0)) / 100, prevPosted: prev ? finYMKey(prev.y, prev.m) : null, postedAt: at, by };
}
// Journal lines: an increase is Dr expense / Cr provision; a decrease reverses it.
function finProvJournal(p) {
  const lines = [], pair = (exp, prov, amt) => { if (!finC(amt)) return; if (amt > 0) lines.push([exp, amt, 0], [prov, 0, amt]); else lines.push([prov, -amt, 0], [exp, 0, -amt]); };
  if (p.ksa) pair("End-of-service benefits expense", "End-of-service provision (liability)", p.eos);
  pair("Vacation (leave) expense", "Leave provision (liability)", p.leaveMovement);
  const dr = lines.reduce((s, l) => s + finC(l[1]), 0) / 100, cr = lines.reduce((s, l) => s + finC(l[2]), 0) / 100;
  return [[`Provisions journal — ${BRANCHES[p.br].name} — ${MONTHS[p.m]} ${p.y} — ${p.cur} — posted ${fmtDate(p.postedAt)}`], ["Account", "Debit", "Credit"],
    ...lines.map((l) => [l[0], l[1] ? l[1].toFixed(2) : "", l[2] ? l[2].toFixed(2) : ""]), ["Total", dr.toFixed(2), cr.toFixed(2)]];
}

function finProvView(q) {
  const br = finBr(q), [y, m] = finYM(q, 1), key = finProvKey(br, y, m), posted = S.provisions[key];
  const p = posted || finProvCompute(y, m, br), c = p.cur, prev = posted ? null : finPrevPosted(br, y, m);
  const movement = posted ? posted.leaveMovement : (finC(p.leave) - finC(prev ? prev.leave : 0)) / 100;
  const tools = `<div class="fin-toolbar">${finMonthSelect("provisions", { b: br }, y, m)}${posted ? `${finChip("Posted", "s-approved")} <span class="muted">${t("Posted on")} ${fmtDate(posted.postedAt)} · ${esc(userName(posted.by))}</span>` : finChip("Not posted", "s-waiting")}<span class="grow"></span>
    <button class="btn" data-act="fin-prov-csv" data-b="${br}" data-ym="${finYMKey(y, m)}">${ic("export")} ${t("Export CSV")}</button>
    ${posted ? `<button class="btn primary" data-act="fin-prov-journal" data-key="${esc(key)}">${ic("export")} ${t("Journal CSV")}</button>` : p.rows.length ? `<button class="btn primary" data-act="fin-prov-post" data-b="${br}" data-ym="${finYMKey(y, m)}">${t("Post provisions")}</button>` : ""}</div>`;
  if (!p.rows.length) return tools + `<div class="empty-state">${t("No employees in this branch for that month")}</div>`;
  const kp = [["End-of-service accrual", p.ksa ? money(p.eos, c) : t("Not applicable")], ["Total end-of-service liability", p.ksa ? money(p.eosLiability, c) : t("Not applicable")], ["Leave liability", money(p.leave, c)], ["Movement since last posted month", money(movement, c)]];
  const eos = p.ksa
    ? `<p class="note">${t("KSA end-of-service award (Labour Law Art. 84): half a month's wage per year for the first 5 years, a full month after. Accrual = award at month end minus award at the previous month end. The provision uses the full Art. 84 award (termination by the employer).")}</p>
      ${finTable(["Employee", "Joined", "Years of service", "Monthly wage (basic + housing)", "Liability at previous month end", "Liability at month end", "Accrual this month"],
        p.rows.map((r) => [empCell(r.u), fmtDate(r.joined), finNum(r.yrs.toFixed(2)), finNum(money(r.wage, c)), finNum(money(r.before, c)), finNum(money(r.after, c)), finNum(`<b>${money(r.eos, c)}</b>`)]),
        ["", "", "", "", finNum(money(p.eosBefore, c)), finNum(money(p.eosLiability, c)), finNum(money(p.eos, c))])}`
    : `<div class="banner info">${ic("info")}<span>${t("End-of-service provision: not applicable / not configured in the ZenHR demo for this branch.")} <small>(${esc(t(BRANCHES[br].endOfService.label))})</small></span></div>`;
  const leave = finTable(["Employee", "Unused annual leave (days)", "Daily rate (basic / 30)", "Leave liability"],
    p.rows.map((r) => [empCell(r.u), finNum(num3(r.bal)), finNum(money(r.rate, c)), finNum(`<b>${money(r.leave, c)}</b>`)]), ["", "", t("Total"), finNum(money(p.leave, c))]);
  const hist = Object.values(S.provisions).filter((x) => x.br === br).sort((a, b) => finYMKey(b.y, b.m).localeCompare(finYMKey(a.y, a.m)))
    .map((x) => [esc(finMonthLabel(x.y, x.m)), finNum(x.ksa ? money(x.eos, x.cur) : "—"), finNum(money(x.leave, x.cur)), finNum(money(x.leaveMovement, x.cur)), fmtDate(x.postedAt), esc(userName(x.by)),
      `<span class="fin-links"><a href="${finHash("provisions", { b: br, ym: finYMKey(x.y, x.m) })}">${t("View")}</a><a data-act="fin-prov-journal" data-key="${esc(finProvKey(br, x.y, x.m))}">${t("Journal CSV")}</a></span>`]);
  return `${tools}${posted ? `<div class="banner info">${ic("lock")}<span>${t("This month is posted; amounts are frozen.")}</span></div>` : ""}${finKpis(kp)}
    <div class="section-title">${t("End-of-service provision")} — ${esc(finMonthLabel(y, m))}</div>${eos}
    <div class="section-title">${t("Leave provision")}</div><p class="note">${t("Leave provision = unused Annual Vacations - Regular balance × daily rate. The demo keeps today's balance only (no month-end balance history).")}</p>${leave}
    <div class="section-title">${t("Posted months")}</div>${dataTable(["Month", "End-of-service accrual", "Leave liability", "Movement since last posted month", "Posted on", "By", "Actions"], hist)}`;
}
function finProvCsvRows(p) {
  return [[`Monthly provisions — ${BRANCHES[p.br].name} — ${MONTHS[p.m]} ${p.y} — ${p.cur}`], ["Employee", "Employee No.", "Joined", "Years of service", "Monthly wage (basic + housing)", "EOS liability previous month end", "EOS liability month end", "EOS accrual", "Unused annual leave (days)", "Daily rate", "Leave liability"],
    ...p.rows.map((r) => [USERS[r.u]?.name || r.u, USERS[r.u]?.no || "", r.joined, r.yrs.toFixed(2), r.wage.toFixed(2), p.ksa ? r.before.toFixed(2) : "N/A", p.ksa ? r.after.toFixed(2) : "N/A", p.ksa ? r.eos.toFixed(2) : "N/A", num3(r.bal), r.rate.toFixed(2), r.leave.toFixed(2)]),
    ["Total", "", "", "", "", p.ksa ? p.eosBefore.toFixed(2) : "N/A", p.ksa ? p.eosLiability.toFixed(2) : "N/A", p.ksa ? p.eos.toFixed(2) : "N/A", "", "", p.leave.toFixed(2)]];
}
registerPage("provisions", {
  label: "Monthly Provisions", nav: false, title: () => t("Monthly Provisions"),
  render: (q) => {
    if (!finStaff()) return finNoAccess();
    finEnsure();
    return finNav("provisions") + classicCard({ title: "Monthly Provisions", body: finPills("provisions", { ym: q.ym || "" }, finBr(q), false) + finProvView(q) });
  },
});

/* ---------------------------------------------------------------------------------------------- */
/* 3. Timesheets: comparison and project summary                                                   */
/* ---------------------------------------------------------------------------------------------- */
function finTsRows(br, st) {
  return S.requests.filter((r) => r.type === "timesheet" && ["Approved", "Pending"].includes(r.status) && USERS[r.empId] && (!br || finBrOf(r.empId) === br) && (!st || r.status === st))
    .sort((a, b) => String(b.fields.week).localeCompare(String(a.fields.week)) || userName(a.empId).localeCompare(userName(b.empId)))
    .map((r) => { const h = +r.fields.hours || 0, a = finR2(h * FIN_PROJECTS[0][1]); return { r, u: r.empId, week: r.fields.week, status: r.status, hours: h, diff: finR2(h - FIN_WEEK), util: (h / FIN_WEEK) * 100, proj: [a, finR2(h - a)] }; });
}
function finTsProjects(list) {
  return FIN_PROJECTS.map(([name], i) => {
    const ap = list.filter((x) => x.status === "Approved").reduce((s, x) => s + finC(x.proj[i]), 0) / 100, pe = list.filter((x) => x.status === "Pending").reduce((s, x) => s + finC(x.proj[i]), 0) / 100;
    return { name, ap, pe, total: finR2(ap + pe) };
  });
}
function finTsView(q) {
  const brs = BRANCHES[q.b] ? q.b : "", st = ["Approved", "Pending"].includes(q.st) ? q.st : "", tab = q.tab === "projects" ? "projects" : "comparison";
  const list = finTsRows(brs, st), sum = (f) => list.reduce((s, x) => s + finC(f(x)), 0) / 100, logged = sum((x) => x.hours), sched = list.length * FIN_WEEK;
  const stPills = `<div class="fin-branches fin-st">${[["", "All"], ["Approved", "Approved"], ["Pending", "Pending"]].map(([k, l]) => `<a class="pill ${st === k ? "on" : ""}" href="${finHash("timesheets", { tab, b: brs, st: k })}">${esc(t(l))}</a>`).join("")}</div>`;
  const tools = `<div class="fin-toolbar">${stPills}<span class="grow"></span><button class="btn" data-act="fin-ts-csv" data-tab="${tab}" data-b="${brs}" data-st="${st}">${ic("export")} ${t("Export CSV")}</button></div>`;
  let body;
  if (tab === "comparison") {
    body = `<p class="note">${t("Logged vs scheduled hours (40 h per week: Sunday–Thursday × 8 h), from approved and pending timesheet requests.")}</p>
      ${finKpis([["Timesheets submitted", list.length], ["Logged hours", finR2(logged)], ["Scheduled hours", sched], ["Difference", `${logged - sched > 0 ? "+" : ""}${finR2(logged - sched)}`]])}
      ${finTable(["Employee", "Branch", "Week starting", "Status", "Logged hours", "Scheduled hours", "Difference", "Utilisation"],
        list.map((x) => [empCell(x.u), esc(finBrName(finBrOf(x.u))), fmtDate(x.week), chip(x.status), finNum(x.hours), finNum(FIN_WEEK), finNum(`<span class="${x.diff > 0 ? "fin-over" : x.diff < 0 ? "fin-under" : ""}">${x.diff > 0 ? "+" : ""}${x.diff}</span>`), finNum(`${x.util.toFixed(0)}%`)]),
        ["", "", "", t("Total"), finNum(finR2(logged)), finNum(sched), finNum(`${logged - sched > 0 ? "+" : ""}${finR2(logged - sched)}`), finNum(sched ? `${((logged / sched) * 100).toFixed(0)}%` : "—")], "No timesheets found")}`;
  } else {
    const pr = finTsProjects(list), tot = pr.reduce((s, p) => s + finC(p.total), 0) / 100;
    const per = {}; list.forEach((x) => { const e = (per[x.u] ||= [0, 0]); e[0] += finC(x.proj[0]); e[1] += finC(x.proj[1]); });
    body = `<div class="banner warn">${ic("warn")}<span><b>${t("estimated")}.</b> ${t("The timesheet form has two projects, but the demo stores only the weekly total. Project hours are estimated with the form's default 75% / 25% split.")}</span></div>
      ${finTable(["Project", "Approved hours", "Pending hours", "Total hours", "Share"], pr.map((p) => [`<b>${esc(t(p.name))}</b> <small class="muted">(${t("estimated")})</small>`, finNum(p.ap), finNum(p.pe), finNum(p.total), finNum(tot ? `${((p.total / tot) * 100).toFixed(0)}%` : "—")]),
        [t("Total"), finNum(sum((x) => (x.status === "Approved" ? x.hours : 0))), finNum(sum((x) => (x.status === "Pending" ? x.hours : 0))), finNum(finR2(tot)), finNum(tot ? "100%" : "—")], "No timesheets found")}
      <div class="section-title">${t("Per employee")} <small class="muted">(${t("Hours (estimated)")})</small></div>
      ${finTable(["Employee", t(FIN_PROJECTS[0][0]), t(FIN_PROJECTS[1][0]), "Total hours"], Object.entries(per).map(([u, [a, b]]) => [empCell(u), finNum(a / 100), finNum(b / 100), finNum((a + b) / 100)]),
        ["", "", t("Total"), finNum(finR2(tot))], "No timesheets found")}`;
  }
  return tools + body;
}
function finTsCsv(tab, br, st) {
  const list = finTsRows(br, st);
  if (tab === "projects") {
    const pr = finTsProjects(list);
    return [["Timesheets — project summary (ESTIMATED: 75% / 25% split of the weekly total)"], ["Project", "Approved hours", "Pending hours", "Total hours"], ...pr.map((p) => [p.name, p.ap, p.pe, p.total]),
      ["Total", finR2(pr.reduce((s, p) => s + p.ap, 0)), finR2(pr.reduce((s, p) => s + p.pe, 0)), finR2(pr.reduce((s, p) => s + p.total, 0))]];
  }
  return [["Employee", "Employee No.", "Branch", "Week starting", "Status", "Logged hours", "Scheduled hours", "Difference", "Utilisation %", "Hospital A rollout (estimated)", "Internal / admin (estimated)"],
    ...list.map((x) => [USERS[x.u].name, USERS[x.u].no, branchOf(x.u).name, x.week, x.status, x.hours, FIN_WEEK, x.diff, x.util.toFixed(0), x.proj[0], x.proj[1]])];
}
registerPage("timesheets", {
  label: "Timesheets", nav: false, title: () => t("Timesheets"),
  render: (q) => {
    if (!finStaff()) return finNoAccess();
    finEnsure();
    const tab = q.tab === "projects" ? "projects" : "comparison", br = BRANCHES[q.b] ? q.b : "";
    const tabs = [["comparison", "Comparison"], ["projects", "Project Summary"]].map(([k, l]) => ({ label: l, href: finHash("timesheets", { tab: k, b: br, st: q.st || "" }), on: tab === k }));
    return finNav("timesheets") + classicCard({ title: "Timesheets", tabs, body: finPills("timesheets", { tab, st: q.st || "" }, br, true) + finTsView({ ...q, tab, b: br }) });
  },
});

/* ---------------------------------------------------------------------------------------------- */
/* 4a. GOSI Management (KSA)                                                                       */
/* ---------------------------------------------------------------------------------------------- */
const finGosiRec = (u) => S.gosi.emps[u] || { status: "Not linked" };
const finContributor = (id) => S.gosi.contributors.find((c) => c.id === id);
const finGosiSalary = (u) => { const r = finGosiRec(u); return r.contributor ? finContributor(r.contributor)?.salary ?? null : null; };
// ZenHR's contributory wage: basic + housing, clamped to the GOSI limits (1,500–45,000 SAR).
const finZenWage = (u) => { const s = finSalaryNow(u); return socialInsurance(u, s.basic + s.housing).wage; };
const finGosiChip = (st) => finChip(st, st === "Registered" ? "s-approved" : st === "Terminated on GOSI" ? "s-rejected" : "s-waiting");

function finGosiView(q) {
  const tab = ["nonsaudi", "log"].includes(q.tab) ? q.tab : "saudi", hr = isHR();
  const tabs = [["saudi", "Saudis"], ["nonsaudi", "Non-Saudis"], ["log", "Actions log"]].map(([k, l]) => ({ label: l, href: finHash("gosi", { b: "SA", tab: k }), on: tab === k,
    count: k === "log" ? S.gosi.log.length : finSaPeople().filter((u) => (k === "saudi") === finSaudi(u)).length }));
  const actions = hr ? `<button class="btn" data-act="fin-gosi-import">${ic("upload")} ${t("Import GOSI contributors")}</button><button class="btn primary" data-act="fin-gosi-sync">${t("Sync salaries")}</button>` : `<span class="chip s-info">${t("Read-only for Finance")}</span>`;
  let body;
  if (tab === "log") {
    body = dataTable(["Date", "Action", "Employee", "Details", "By"], S.gosi.log.map((l) => [fmtDateTime(l.at), esc(t(l.action)), l.u && USERS[l.u] ? empCell(l.u) : "—", esc(l.detail), esc(userName(l.by))]), "No actions yet");
  } else {
    const people = finSaPeople().filter((u) => (tab === "saudi") === finSaudi(u));
    body = dataTable(["Employee", "Nationality", "Contributor no.", "ZenHR salary (basic + housing)", "GOSI-registered salary", "Difference", "GOSI status", "Actions"], people.map((u) => {
      const r = finGosiRec(u), gs = finGosiSalary(u), zw = finZenWage(u), s = finSalaryNow(u), diff = gs == null ? null : finR2(zw - gs);
      const L = [];
      if (hr && r.status === "Not linked") L.push(`<a data-act="fin-gosi-link" data-u="${u}">${t("Link employee to contributor")}</a>`);
      if (hr && r.status === "Registered" && diff) L.push(`<a data-act="fin-gosi-update" data-u="${u}">${t("Update on GOSI")}</a>`);
      if (hr && r.status === "Registered") L.push(`<a data-act="fin-gosi-term" data-u="${u}">${t("Terminate on GOSI")}</a>`);
      return [empCell(u), esc(t(USERS[u].nationality)), esc(r.contributor || "—"), finNum(money(s.basic + s.housing, "SAR")), finNum(gs == null ? "—" : money(gs, "SAR")),
        diff == null ? "—" : diff ? `${finChip("Mismatch", "s-pending")} <small>${diff > 0 ? "+" : ""}${money(diff, "SAR")}</small>` : finChip("Salaries match", "s-approved"), finGosiChip(r.status), L.length ? `<span class="fin-links">${L.join("")}</span>` : "—"];
    }), "No employees in this tab");
  }
  return classicCard({ title: "GOSI Management", tabs, actions,
    intro: `${finSim()}<p class="muted fin-intro">${t("Last sync")}: <b>${S.gosi.lastSync ? fmtDateTime(S.gosi.lastSync) : t("Never")}</b> · ${t("Saudi: 9.75% employee / 11.75% employer (incl. SANED). Non-Saudi: 2% employer only.")}</p>`, body });
}
registerPage("gosi", {
  label: "GOSI Management", nav: false, title: () => t("GOSI Management"),
  render: (q) => {
    if (!finStaff()) return finNoAccess();
    finEnsure();
    if (finBr(q) !== "SA") return finKsaOnly("gosi", "GOSI Management");
    return finNav("gosi") + finGosiView(q);
  },
});
// Every GOSI action asks for confirmation that it cannot be undone (as in ZenHR).
function finGosiConfirm(title, text, body, okLabel, onOk, danger = false) {
  confirmModal({ title, text: `${text} <b>${t("This cannot be undone.")}</b><br><small class="muted">${t("Simulated — ZenHR does this through its live GOSI (Masdr) link.")}</small>`, body, okLabel, okClass: danger ? "danger" : "primary", onOk });
}

/* ---------------------------------------------------------------------------------------------- */
/* 4b. Muqeem Management (KSA)                                                                     */
/* ---------------------------------------------------------------------------------------------- */
const finMuqPeople = () => finSaPeople().filter((u) => !finSaudi(u) && finActive(u));
function finIqStatus(rec) { if (!rec) return "Not linked"; if (rec.expiry < todayIso()) return "Expired"; return daysBetween(todayIso(), rec.expiry) <= 60 ? "Expiring soon" : "Valid"; }
const finIqChip = (st) => finChip(st, st === "Valid" ? "s-approved" : st === "Expiring soon" ? "s-pending" : "s-rejected");
const finVisaStatus = (v) => (v.status === "Issued" && v.to < todayIso() ? "Expired" : v.status);
const finVisaChip = (st) => finChip(st, st === "Issued" ? "s-info" : st === "Used" ? "s-approved" : st === "Cancelled" ? "s-cancelled" : "s-waiting");
const finWho = (rec) => (rec?.by ? `${esc(userName(rec.by))}<br><small class="muted">${fmtDateTime(rec.at)}</small>` : "—");

function finMuqView(q) {
  const tab = ["exit", "final", "passport", "log"].includes(q.tab) ? q.tab : "iqamas", hr = isHR(), M = S.muqeem;
  const tabs = [["iqamas", "Iqamas"], ["exit", "Exit Re-Entry Visa"], ["final", "Final Exit Visa"], ["passport", "Passport"], ["log", "Actions log"]].map(([k, l]) => ({ label: l, href: finHash("muqeem", { b: "SA", tab: k }), on: tab === k }));
  const people = finMuqPeople();
  let body, actions = hr ? "" : `<span class="chip s-info">${t("Read-only for Finance")}</span>`;
  if (tab === "iqamas") {
    if (hr) actions = `<button class="btn primary" data-act="fin-muq-issue">${ic("plus")} ${t("Issue Iqama")}</button>`;
    body = dataTable(["Employee", "Iqama no.", "Occupation on iqama", "Border no.", "Sponsor ID", "Expiry", "Status", "Iqama PDF", "Muqeem response", "Action taker", "Actions"], people.map((u) => {
      const r = M.iqamas[u], st = finIqStatus(r);
      return [empCell(u), r ? `<span dir="ltr">${esc(r.number)}</span>` : "—", esc(r ? t(r.occupation) : "—"), r ? `<span dir="ltr">${esc(r.border)}</span>` : "—", r ? `<span dir="ltr">${esc(r.sponsor)}</span>` : "—",
        r ? fmtDate(r.expiry) : "—", r ? finIqChip(st) : "—", `<small class="muted">${t("In ZenHR")}</small>`, r ? finChip(r.response, "s-approved") : "—", finWho(r), hr && r ? `<a data-act="fin-muq-renew" data-u="${u}">${t("Renew")}</a>` : "—"];
    }));
  } else if (tab === "exit" || tab === "final") {
    const list = tab === "exit" ? M.exitReentry : M.finalExit;
    if (hr) actions = `<button class="btn primary" data-act="${tab === "exit" ? "fin-muq-er" : "fin-muq-fe"}">${ic("plus")} ${t(tab === "exit" ? "Issue Exit Re-Entry Visa" : "Issue Final Exit Visa")}</button>`;
    const cancelable = (v) => hr && v.status === "Issued" && v.from > todayIso();
    body = tab === "exit"
      ? dataTable(["Employee", "Visa no.", "Visa type", "Departure from", "Return by", "Duration (days)", "Status", "Action taker", "Actions"], list.map((v) => [empCell(v.u), `<span dir="ltr">${esc(v.no)}</span>`, esc(t(v.type)), fmtDate(v.from), fmtDate(v.to), v.days, finVisaChip(finVisaStatus(v)), finWho(v),
        cancelable(v) ? `<a data-act="fin-muq-cancel" data-kind="exit" data-id="${v.id}">${t("Cancel visa")}</a>` : "—"]), "No exit re-entry visas")
      : dataTable(["Employee", "Visa no.", "Reason", "Last working day", "Status", "Action taker", "Actions"], list.map((v) => [empCell(v.u), `<span dir="ltr">${esc(v.no)}</span>`, esc(t(v.reason)), fmtDate(v.from), finVisaChip(v.status), finWho(v),
        cancelable(v) ? `<a data-act="fin-muq-cancel" data-kind="final" data-id="${v.id}">${t("Cancel visa")}</a>` : "—"]), "No final exit visas");
  } else if (tab === "passport") {
    body = dataTable(["Employee", "Passport no.", "Nationality", "Expiry", "Action taker", "Actions"], people.map((u) => { const p = M.passports[u];
      return [empCell(u), p ? `<span dir="ltr">${esc(p.number)}</span>` : "—", esc(t(USERS[u].nationality)), p ? fmtDate(p.expiry) : "—", finWho(p), hr ? `<a data-act="fin-muq-pass" data-u="${u}">${t("Update passport")}</a>` : "—"]; }));
  } else {
    body = dataTable(["Date", "Action", "Employee", "Details", "By"], M.log.map((l) => [fmtDateTime(l.at), esc(t(l.action)), l.u && USERS[l.u] ? empCell(l.u) : "—", esc(l.detail), esc(userName(l.by))]), "No actions yet");
  }
  return classicCard({ title: "Muqeem Management", tabs, actions,
    intro: `<div class="banner warn fin-sim">${ic("warn")}<span><b>${t("Simulated")}.</b> ${t("Iqama renewal, visas and passport updates are sent to Muqeem in ZenHR. Here they are simulated and nothing leaves this computer.")}</span></div><p class="muted fin-intro">${t("Non-Saudi staff of the KSA branch (iqama holders).")}</p>`, body });
}
registerPage("muqeem", {
  label: "Muqeem Management", nav: false, title: () => t("Muqeem Management"),
  render: (q) => {
    if (!finStaff()) return finNoAccess();
    finEnsure();
    if (finBr(q) !== "SA") return finKsaOnly("muqeem", "Muqeem Management");
    return finNav("muqeem") + finMuqView(q);
  },
});

/* ---------------------------------------------------------------------------------------------- */
/* 4c. Vacation In-Advance Salary Batches (KSA): Draft -> Approved -> Paid                         */
/* ---------------------------------------------------------------------------------------------- */
const finAdvReqs = () => S.requests.filter((r) => r.type === "inadvance" && USERS[r.empId] && finBrOf(r.empId) === "SA");
const finAdvBatchOf = (reqId) => S.advBatches.find((b) => b.reqIds.includes(reqId));
const finAdvById = (id) => S.advBatches.find((b) => b.id === id);
const finAdvItems = (b) => b.reqIds.map((id) => S.requests.find((r) => r.id === id)).filter(Boolean);
const finAdvTotal = (b) => finAdvItems(b).reduce((s, r) => s + finC(r.fields.amount), 0) / 100;
const finAdvName = (b) => `${t("Vacation In-Advance Salary Batches")} — ${finMonthLabel(b.year, b.month)}`;

function finAdvView() {
  const open = finAdvReqs().filter((r) => r.status === "Approved" && !finAdvBatchOf(r.id)), pending = finAdvReqs().filter((r) => r.status === "Pending").length;
  const reqRows = (list) => list.map((r) => [`<a data-act="fin-open-req" data-rid="${r.id}">${esc(r.serial)}</a>`, empCell(r.empId), fmtDate(r.fields.effective), r.fields.months, finNum(money(r.fields.amount, "SAR")), chip(r.status)]);
  const openTotal = open.reduce((s, r) => s + finC(r.fields.amount), 0) / 100;
  const batches = [...S.advBatches].sort((a, b) => b.createdAt - a.createdAt).map((b) => {
    const L = [`<a data-act="fin-adv-view" data-id="${b.id}">${t("View")}</a>`, `<a data-act="fin-adv-csv" data-id="${b.id}">${t("Export CSV")}</a>`];
    if (b.status === "Draft" && isFinance()) L.push(`<a data-act="fin-adv-approve" data-id="${b.id}">${t("Approve")}</a>`);
    if (b.status === "Approved" && isFinance()) L.push(`<a data-act="fin-adv-revert" data-id="${b.id}">${t("Revert to Draft")}</a>`);
    if (b.status === "Approved" && finStaff()) L.push(`<a data-act="fin-adv-pay" data-id="${b.id}">${t("Mark as paid")}</a>`);
    return [esc(finAdvName(b)), b.reqIds.length, finNum(money(finAdvTotal(b), "SAR")), fmtDate(b.createdAt), chip(b.status), `<span class="fin-links">${L.join("")}</span>`];
  });
  return classicCard({ title: "Vacation In-Advance Salary Batches", actions: isHR() && open.length ? `<button class="btn primary" data-act="fin-adv-create">${ic("plus")} ${t("Create batch")}</button>` : "",
    intro: `<p class="muted fin-intro">${t("Paid before a long vacation and recovered from the following payroll.")} ${t("Draft → Approved (Financial Officer) → Paid. In ZenHR the batch can have its own approval chain (Settings → Approvals: In-Advance Salary Batch); this demo uses one step.")}</p>
      ${pending ? `<div class="banner info">${ic("info")}<span><b>${pending}</b> ${t("in-advance salary requests are still waiting for approval.")} <a href="#/approvals">${t("Open Approvals")}</a></span></div>` : ""}`,
    body: `<div class="section-title">${t("Approved in-advance salaries not in a batch yet")}</div>
      ${open.length ? finTable(["Request", "Employee", "Vacation starts", "Months", "Amount", "Status"], reqRows(open), ["", "", "", t("Total"), finNum(money(openTotal, "SAR")), ""]) : `<div class="empty-state">${t("Nothing to batch: every approved in-advance salary is already in a batch.")}</div>`}
      <div class="section-title">${t("Batches")}</div>${dataTable(["Name", "Requests", "Amount", "Created", "Status", "Actions"], batches, "No batches yet")}` });
}
registerPage("advbatches", {
  label: "In-Advance Salary Batches", nav: false, title: () => t("Vacation In-Advance Salary Batches"),
  render: (q) => {
    if (!finStaff()) return finNoAccess();
    finEnsure();
    if (finBr(q) !== "SA") return finKsaOnly("advbatches", "Vacation In-Advance Salary Batches");
    return finNav("advbatches") + finAdvView();
  },
});

/* ---------------------------------------------------------------------------------------------- */
/* 5. Extra built-in reports (Reports page)                                                        */
/* ---------------------------------------------------------------------------------------------- */
const finBrList = (f) => (f ? [f] : Object.keys(BRANCHES));
const finCurKpis = (items) => `<div class="kpis">${items.map(([l, v]) => `<div class="kpi"><small>${esc(t(l))}</small><b>${v}</b></div>`).join("")}</div><div class="note">${t("Totals per currency")} — ${t("Never mixed across currencies.")}</div>`;
const finMonthRows = (f) => { const [y, m] = finNowYM(); return finBrList(f).flatMap((br) => finPayRows(y, m, br).rows.map((r) => ({ r, br, cur: finCur(br) }))); };
const finSiOf = (r, list) => list.filter((l) => l.kind === "si").reduce((s, l) => s + finC(l.amount), 0) / 100;

Object.assign(REPORTS, {
  fin_si: { title: "Social insurance contributions by branch", desc: "Employee and employer social insurance for this month (salary batch if calculated, otherwise a live calculation).", branch: true, build: (f) => {
    const list = finMonthRows(f), rows = list.map(({ r, br, cur }) => { const e = finSiOf(r, r.deductions), er = finSiOf(r, r.employer); return [r.no, USERS[r.u] ? userName(r.u) : r.name, finBrName(br), cur, finN2(r.insurable), finN2(e), finN2(er), finN2(e + er), cur, e, er]; });
    return { headers: ["Employee No.", "Employee", "Branch", "Currency", "Insurable wage", "Employee share", "Employer share", "Total"], rows: rows.map((r) => r.slice(0, 8)),
      chart: rows.length ? finCurKpis([["Employee share", finByCur(rows.map((r) => [r[8], r[9]]))], ["Employer share", finByCur(rows.map((r) => [r[8], r[10]]))]]) : "" }; } },
  fin_tax: { title: "Income tax by branch", desc: "Annualised taxable income and monthly income tax per employee, with each branch's rule.", branch: true, build: (f) => {
    const list = finMonthRows(f), rows = list.map(({ r, br, cur }) => { const tx = r.deductions.filter((l) => l.kind === "tax").reduce((s, l) => s + finC(l.amount), 0) / 100;
      return [r.no, USERS[r.u] ? userName(r.u) : r.name, finBrName(br), cur, t(BRANCHES[br].incomeTax?.label || "No personal income tax"), r.annualTaxable == null ? "—" : finN2(r.annualTaxable), finN2(tx), cur, tx]; });
    return { headers: ["Employee No.", "Employee", "Branch", "Currency", "Rule", "Taxable income (annual)", "Monthly income tax"], rows: rows.map((r) => r.slice(0, 7)),
      chart: rows.length ? finCurKpis([["Monthly income tax", finByCur(rows.map((r) => [r[7], r[8]]))]]) : "" }; } },
  fin_cc: { title: "Payroll cost by cost center", desc: "This month's employer cost split by cost center allocations.", branch: true, build: (f) => {
    finEnsure(); const [y, m] = finNowYM(), rows = [];
    finBrList(f).forEach((br) => { const d = finCostReport(y, m, br); d.centers.forEach((x) => rows.push([finBrName(br), finCcCode(x.id), finCcName(x.id), x.n, finN2(x.gross), finN2(x.er), finN2(x.total), d.cur, x.total])); });
    return { headers: ["Branch", "Code", "Cost center", "Employees", "Gross salaries", "Employer contributions", "Employer cost", "Currency"], rows: rows.map((r) => r.slice(0, 8)),
      chart: rows.length ? finCurKpis([["Employer cost", finByCur(rows.map((r) => [r[7], r[8]]))]]) : "" }; } },
  fin_trend: { title: "Employer cost trend (salary batches)", desc: "Gross, employer contributions and employer cost of every salary batch.", branch: true, build: (f) => {
    const list = P().batches.filter((b) => !f || (b.branch || "EG") === f).sort((a, b) => a.year * 12 + a.month - (b.year * 12 + b.month) || (a.branch || "").localeCompare(b.branch || ""));
    const rows = list.map((b) => { const tt = batchTotals(b.rows), cur = finCur(b.branch || "EG"); return [finBrName(b.branch || "EG"), b.year, t(MONTHS[b.month]), t(b.status), tt.headcount, finN2(tt.gross), finN2(tt.employer), finN2(tt.employerCost), cur, tt.employerCost, b]; });
    const chart = !rows.length ? "" : f ? `<div class="note">${t("Employer cost")} (${finCur(f)})</div>${bars(rows.map((r) => [`${t(MONTHS[r[10].month])} ${r[1]}`, Math.round(r[9])]), ` ${finCur(f)}`)}` : finCurKpis([["Employer cost", finByCur(rows.map((r) => [r[8], r[9]]))]]);
    return { headers: ["Branch", "Year", "Month", "Status", "Headcount", "Gross", "Employer contributions", "Employer cost", "Currency"], rows: rows.map((r) => r.slice(0, 9)), chart }; } },
  fin_eos: { title: "End-of-service liability (KSA)", desc: "End-of-service award per KSA employee as of today (Art. 84 and Art. 85).", build: () => {
    const rows = finSaPeople().filter(finActive).map((u) => { const s = finSalaryNow(u), w = s.basic + s.housing, yrs = finYears(USERS[u].joined, todayIso());
      const a84 = endOfServiceAward(u, yrs, w).amount, a85 = endOfServiceAward(u, yrs, w, "Resignation").amount;
      return [USERS[u].no, userName(u), t(USERS[u].nationality), USERS[u].joined, yrs.toFixed(2), finN2(w), finN2(a84), finN2(a85), "SAR", a84, a85]; });
    return { headers: ["Employee No.", "Employee", "Nationality", "Joined", "Years of service", "Monthly wage (basic + housing)", "Award – termination by employer (Art. 84)", "Award – resignation (Art. 85)", "Currency"], rows: rows.map((r) => r.slice(0, 9)),
      chart: rows.length ? finCurKpis([["Award – termination by employer (Art. 84)", finByCur(rows.map((r) => ["SAR", r[9]]))], ["Award – resignation (Art. 85)", finByCur(rows.map((r) => ["SAR", r[10]]))]]) : "" }; } },
  fin_leave: { title: "Leave liability by branch", desc: "Unused annual leave × daily rate (basic / 30), in each branch's currency.", branch: true, build: (f) => {
    const rows = Object.keys(USERS).filter((u) => finActive(u) && (!f || finBrOf(u) === f)).map((u) => { const bal = +(S.balances?.[u]?.["Annual Vacations - Regular"]?.available || 0), rate = finR2(finSalaryNow(u).basic / 30), l = finR2(bal * rate), cur = currencyOf(u);
      return [USERS[u].no, userName(u), finBrName(finBrOf(u)), num3(bal), finN2(rate), finN2(l), cur, l]; });
    return { headers: ["Employee No.", "Employee", "Branch", "Unused annual leave (days)", "Daily rate (basic / 30)", "Leave liability", "Currency"], rows: rows.map((r) => r.slice(0, 7)),
      chart: rows.length ? finCurKpis([["Leave liability", finByCur(rows.map((r) => [r[6], r[7]]))]]) : "" }; } },
  fin_loans: { title: "Loans by branch and currency", desc: "Approved loans per branch: principal, paid and outstanding, in local currency.", branch: true, build: (f) => {
    const rows = finBrList(f).map((br) => { const ls = S.requests.filter((r) => r.type === "loan" && r.status === "Approved" && r.fields.schedule && USERS[r.empId] && finBrOf(r.empId) === br);
      const sumC = (fn) => ls.reduce((s, r) => s + r.fields.schedule.filter(fn).reduce((a, p) => a + finC(p.amount), 0), 0) / 100, principal = ls.reduce((s, r) => s + finC(r.fields.amount), 0) / 100;
      const paid = sumC((p) => p.status === "Paid"), out = sumC((p) => p.status !== "Paid");
      return [finBrName(br), finCur(br), ls.length, finN2(principal), finN2(paid), finN2(out), out]; });
    return { headers: ["Branch", "Currency", "Loans", "Principal", "Paid", "Outstanding"], rows: rows.map((r) => r.slice(0, 6)),
      chart: finCurKpis([["Outstanding", finByCur(rows.map((r) => [r[1], r[6]]))]]) }; } },
  fin_gosi: { title: "GOSI contributors (KSA)", desc: "KSA staff with GOSI status, registered wage and monthly contributions (simulated GOSI data).", build: () => {
    finEnsure(); const si = BRANCHES.SA.socialInsurance;
    const rows = finSaPeople().map((u) => { const r = finGosiRec(u), gs = finGosiSalary(u), sa = finSaudi(u), c = gs == null || r.status !== "Registered" ? null : socialInsurance(u, gs);
      return [USERS[u].no, userName(u), t(sa ? "Saudi" : "Non-Saudi"), t(r.status), r.contributor || "—", gs == null ? "—" : finN2(gs), `${+((sa ? si.employee : si.nonNationalEmployee) * 100).toFixed(2)}%`, c ? finN2(c.employee) : "—",
        `${+((sa ? si.employer : si.nonNationalEmployer) * 100).toFixed(2)}%`, c ? finN2(c.employer) : "—", c ? c.employee : 0, c ? c.employer : 0]; });
    return { headers: ["Employee No.", "Employee", "Saudi / Non-Saudi", "GOSI status", "Contributor no.", "GOSI-registered salary", "Employee %", "Employee share", "Employer %", "Employer share"], rows: rows.map((r) => r.slice(0, 10)),
      chart: rows.length ? finCurKpis([["Employee share", finByCur(rows.map((r) => ["SAR", r[10]]))], ["Employer share", finByCur(rows.map((r) => ["SAR", r[11]]))]]) : "" }; } },
  fin_bands: { title: "Salary distribution bands per branch", desc: "Headcount per monthly package band (basic + housing + transport), in local currency.", branch: true, build: (f) => {
    const rows = [];
    finBrList(f).forEach((br) => {
      const lim = FIN_BANDS[br], cur = finCur(br), n = (v) => Number(v).toLocaleString("en-US");
      const labels = [...lim.map((x, i) => `${i ? n(lim[i - 1]) : "0"} – ${n(x)}`), `> ${n(lim[lim.length - 1])}`], counts = labels.map(() => 0);
      Object.keys(USERS).filter((u) => finActive(u) && finBrOf(u) === br).forEach((u) => { const s = finSalaryNow(u), p = s.basic + s.housing + s.transport; let i = lim.findIndex((x) => p <= x); if (i < 0) i = lim.length; counts[i]++; });
      labels.forEach((l, i) => rows.push([finBrName(br), `${l} ${cur}`, counts[i], cur]));
    });
    return { headers: ["Branch", "Band", "Headcount", "Currency"], rows, chart: rows.length ? bars(rows.map((r) => [f ? r[1] : `${r[0]} · ${r[1]}`, r[2]])) : "" }; } },
  fin_ts: { title: "Timesheets vs scheduled hours", desc: "Approved and pending timesheets against the 40-hour week.", branch: true, build: (f) => {
    finEnsure(); const list = finTsRows(f, "");
    const rows = list.map((x) => [userName(x.u), finBrName(finBrOf(x.u)), x.week, t(x.status), x.hours, FIN_WEEK, x.diff, `${x.util.toFixed(0)}%`]);
    const per = {}; list.forEach((x) => (per[userName(x.u)] = finR2((per[userName(x.u)] || 0) + x.hours)));
    return { headers: ["Employee", "Branch", "Week starting", "Status", "Logged hours", "Scheduled hours", "Difference", "Utilisation"], rows, chart: rows.length ? bars(Object.entries(per), " h") : "" }; } },
});

/* ---------------------------------------------------------------------------------------------- */
/* 6. Settings: Salary Components (informational flags in S.salaryComponents)                     */
/* ---------------------------------------------------------------------------------------------- */
const finScLabel = (key, br) => (key === "si" ? BRANCHES[br].socialInsurance.label : FIN_SC.find((c) => c[0] === key)[1]);
function finScFlags(br, key) { const d = FIN_SC.find((c) => c[0] === key), o = S.salaryComponents?.[br]?.[key]; return { tax: o ? o.tax : d[3], ins: o ? o.ins : d[4], edited: !!o }; }
registerSettingsSection("salarycomponents", {
  label: "Salary Components",
  render: (q) => {
    finEnsure();
    const br = BRANCHES[q.b] ? q.b : curBranch().code, noTax = !BRANCHES[br].incomeTax;
    const yn = (v) => (v ? `<span class="chip s-approved">${t("Yes")}</span>` : `<span class="chip s-waiting">${t("No")}</span>`);
    const rows = FIN_SC.map(([key, , type]) => {
      const f = finScFlags(br, key), fixed = key === "tax";
      return [`<b>${esc(t(finScLabel(key, br)))}</b>`, esc(t(type)), fixed ? `<small class="muted">${t(noTax ? "No personal income tax" : "Calculated by the branch rules")}</small>` : noTax ? `<small class="muted">${t("N/A (no income tax)")}</small>` : yn(f.tax),
        fixed ? "—" : yn(f.ins), fixed ? "—" : f.edited ? `<span class="chip s-info">${t("Edited")}</span>` : `<span class="chip s-waiting">${t("Default")}</span>`, fixed ? "—" : `<a data-act="fin-sc-edit" data-b="${br}" data-key="${key}">${t("Edit")}</a>`];
    });
    const pills = `<div class="fin-branches">${Object.keys(BRANCHES).map((k) => `<a class="pill ${k === br ? "on" : ""}" href="#/settings?sec=salarycomponents&b=${k}"><span class="flag" style="background:${BRANCHES[k].flag}"></span>${esc(finBrName(k))} · ${BRANCHES[k].currency}</a>`).join("")}</div>`;
    return classicCard({ title: "Salary Components",
      intro: `<div class="banner warn">${ic("info")}<span>${t("Informational only: the salary calculation in this offline demo does not use these flags. Its rules come from Countries & statutory rules.")}</span></div><p class="muted fin-intro">${t("Earnings and deductions per branch. For deductions, “affects income tax” means it is taken before tax.")}</p>${pills}`,
      body: dataTable(["Component", "Type", "Affects income tax", "Affects social insurance", "Status", "Actions"], rows) });
  },
});

/* ---------------------------------------------------------------------------------------------- */
/* Actions                                                                                         */
/* ---------------------------------------------------------------------------------------------- */
const finHR = () => { if (isHR()) return true; toast(t("Only HR can do this"), true); return false; };
const finStaffOk = () => { if (finStaff()) return true; toast(t("Only HR or Finance can do this"), true); return false; };
const finFinOk = () => { if (isFinance()) return true; toast(t("Only the Financial Officer can do this"), true); return false; };
const finYMOf = (el) => finYM({ ym: el.dataset.ym });

registerActions({
  // Cost centers
  "fin-cc-add": (el) => { if (finHR()) finCcModal(null, BRANCHES[el.dataset.b] ? el.dataset.b : "EG"); },
  "fin-cc-edit": (el) => { const c = finCenter(el.dataset.id); if (c && finHR()) finCcModal(c, c.branch); },
  "fin-cc-del": (el) => {
    const c = finCenter(el.dataset.id); if (!c || !finHR()) return;
    if (Object.keys(S.costCenters.alloc).some((u) => USERS[u] && (S.costCenters.alloc[u] || []).some((a) => a.cc === c.id))) { toast(t("Move its employees to another cost center first"), true); return; }
    confirmModal({ title: t("Delete cost center?"), text: `${esc(c.code)} · ${esc(c.name)}`, okLabel: t("Delete"), okClass: "danger",
      onOk: () => { S.costCenters.centers = S.costCenters.centers.filter((x) => x !== c); save(); render(); toast(t("Cost center deleted")); } });
  },
  "fin-alloc-edit": (el) => { if (USERS[el.dataset.u] && finHR()) finAllocModal(el.dataset.u); },
  "fin-cc-csv": (el) => { if (!finStaffOk()) return; const [y, m] = finYMOf(el), br = el.dataset.b; finCsv(`cost-centers-${br.toLowerCase()}-${finYMKey(y, m)}`, finCcCsvRows(y, m, br)); },
  // Provisions
  "fin-prov-csv": (el) => { if (!finStaffOk()) return; const [y, m] = finYMOf(el), br = el.dataset.b, p = S.provisions[finProvKey(br, y, m)] || finProvCompute(y, m, br); finCsv(`provisions-${br.toLowerCase()}-${finYMKey(y, m)}`, finProvCsvRows(p)); },
  "fin-prov-post": (el) => {
    if (!finStaffOk()) return;
    const [y, m] = finYMOf(el), br = el.dataset.b, key = finProvKey(br, y, m);
    if (S.provisions[key]) return;
    const p = finProvCompute(y, m, br), prev = finPrevPosted(br, y, m), mov = (finC(p.leave) - finC(prev ? prev.leave : 0)) / 100, c = p.cur;
    confirmModal({ title: t("Post provisions?"), text: `${esc(finBrName(br))} — ${esc(finMonthLabel(y, m))}. ${t("The month is locked with these amounts and a journal entry is created for accounting.")} <b>${t("This cannot be undone.")}</b>`,
      body: `<div class="box fin-mb"><dl class="kv"><dt>${t("End-of-service accrual")}</dt><dd>${p.ksa ? money(p.eos, c) : t("Not applicable")}</dd><dt>${t("Leave liability")}</dt><dd>${money(p.leave, c)}</dd><dt>${t("Movement since last posted month")}</dt><dd>${money(mov, c)}</dd></dl></div>`,
      okLabel: t("Post provisions"),
      onOk: () => { S.provisions[key] = finProvSnapshot(p, now(), me()); save(); render(); toast(t("Provisions posted")); } });
  },
  "fin-prov-journal": (el) => { if (!finStaffOk()) return; const p = S.provisions[el.dataset.key]; if (!p) return; downloadFile(`provisions-journal-${el.dataset.key.toLowerCase()}.csv`, toCsv(finProvJournal(p))); toast(t("Journal entry exported")); },
  // Timesheets
  "fin-ts-csv": (el) => { if (!finStaffOk()) return; finCsv(`timesheets-${el.dataset.tab}${el.dataset.b ? "-" + el.dataset.b.toLowerCase() : ""}`, finTsCsv(el.dataset.tab, el.dataset.b || "", el.dataset.st || "")); },
  // GOSI
  "fin-gosi-import": () => {
    if (!finHR()) return;
    finGosiConfirm(t("Import GOSI contributors"), t("Contributors are read from GOSI and matched to employees by name and ID."), "", t("Import GOSI contributors"), () => {
      finLog(S.gosi.log, "Import GOSI contributors", null, `${S.gosi.contributors.length}`); S.gosi.lastSync = now(); save(); render(); toast(t("Contributors imported")); });
  },
  "fin-gosi-sync": () => {
    if (!finHR()) return;
    finGosiConfirm(t("Sync salaries"), t("Salaries synced from GOSI") + ".", "", t("Sync salaries"), () => {
      const mism = finSaPeople().filter((u) => finGosiRec(u).status === "Registered" && finGosiSalary(u) != null && finC(finGosiSalary(u)) !== finC(finZenWage(u))).length;
      S.gosi.lastSync = now(); finLog(S.gosi.log, "Sync salaries", null, `${mism} ${t("mismatches")}`); save(); render(); toast(`${t("Salaries synced from GOSI")} — ${mism} ${t("mismatches")}`); });
  },
  "fin-gosi-link": (el) => {
    const u = el.dataset.u; if (!USERS[u] || !finHR()) return;
    const free = S.gosi.contributors.filter((c) => !c.linked);
    if (!free.length) { toast(t("No unlinked contributors left"), true); return; }
    const guess = free.find((c) => c.name === USERS[u].name)?.id || "";
    finGosiConfirm(`${t("Link employee to contributor")} — ${esc(userName(u))}`, t("Choose the GOSI contributor record that belongs to this employee."),
      `<div class="form">${field("Contributor", `<select id="finGosiC">${opts(free.map((c) => [c.id, `${c.id} · ${c.name} · ${c.nationality} · ${money(c.salary, "SAR")}`]), guess)}</select>`, true)}</div>`, t("Link employee to contributor"), (m) => {
        const c = finContributor($("#finGosiC", m).value); if (!c) { toast(t("Choose a contributor"), true); return false; }
        c.linked = u; S.gosi.emps[u] = { status: "Registered", contributor: c.id, since: todayIso() }; finLog(S.gosi.log, "Link employee to contributor", u, c.id); save(); render(); toast(t("Employee linked to contributor")); });
  },
  "fin-gosi-update": (el) => {
    const u = el.dataset.u, r = finGosiRec(u), c = finContributor(r.contributor); if (!USERS[u] || !c || !finHR()) return;
    const zw = finZenWage(u);
    finGosiConfirm(`${t("Update on GOSI")} — ${esc(userName(u))}`, `${t("The ZenHR salary is sent to GOSI as the new contributory wage.")} ${money(c.salary, "SAR")} → <b>${money(zw, "SAR")}</b>.`, "", t("Update on GOSI"), () => {
      finLog(S.gosi.log, "Update on GOSI", u, `${money(c.salary, "SAR")} → ${money(zw, "SAR")}`); c.salary = zw; save(); render(); toast(t("Salary updated on GOSI")); });
  },
  "fin-gosi-term": (el) => {
    const u = el.dataset.u, r = finGosiRec(u); if (!USERS[u] || r.status !== "Registered" || !finHR()) return;
    finGosiConfirm(`${t("Terminate on GOSI")} — ${esc(userName(u))}`, t("The employee's GOSI registration is closed with this date and reason."),
      `<div class="form"><div class="row2">${field("Termination date", `<input type="date" id="finGosiD" value="${todayIso()}">`, true)}${field("Reason", `<select id="finGosiR">${opts(["Resignation", "End of contract", "Termination"], "Resignation", false)}</select>`, true)}</div></div>`, t("Terminate on GOSI"), (m) => {
        const d = $("#finGosiD", m).value; if (!d) { toast(`${t("Termination date")} ${t("is required")}`, true); return false; }
        Object.assign(r, { status: "Terminated on GOSI", endDate: d, reason: $("#finGosiR", m).value }); S.gosi.emps[u] = r;
        finLog(S.gosi.log, "Terminate on GOSI", u, `${fmtDate(d)} · ${t(r.reason)}`); save(); render(); toast(t("Terminated on GOSI")); }, true);
  },
  // Muqeem
  "fin-muq-renew": (el) => {
    const u = el.dataset.u, r = S.muqeem.iqamas[u]; if (!r || !finHR()) return;
    const base = r.expiry > todayIso() ? r.expiry : todayIso();
    confirmModal({ title: `${t("Renew iqama")} — ${esc(userName(u))}`, text: `${t("Iqama and work-permit fees are paid through Muqeem (simulated).")} <b>${t("This cannot be undone.")}</b>`,
      body: `<div class="form">${field("Renewal period", `<select id="finMqP">${opts([["12", "12 months"], ["24", "24 months"]], "12", false)}</select>`, true)}<div class="calc">${t("Expiry")}: ${fmtDate(r.expiry)} → <b data-fin-newexp>${fmtDate(finAddMonths(base, 12))}</b></div></div>`,
      okLabel: t("Renew"),
      onOk: (m) => { const n = +$("#finMqP", m).value, exp = finAddMonths(base, n);
        Object.assign(r, { expiry: exp, response: "Success", by: me(), at: now() }); finLog(S.muqeem.log, "Renew iqama", u, `${n} · ${fmtDate(exp)}`); save(); render(); toast(t("Iqama renewed")); } })
      .addEventListener("change", (e) => { if (e.target.id === "finMqP") $("[data-fin-newexp]", e.currentTarget).textContent = fmtDate(finAddMonths(base, +e.target.value)); });
  },
  "fin-muq-issue": () => {
    if (!finHR()) return;
    const cand = finMuqPeople().filter((u) => !S.muqeem.iqamas[u]);
    if (!cand.length) { toast(t("All non-Saudi KSA staff already have an iqama"), true); return; }
    confirmModal({ title: t("Issue Iqama"), text: `${t("Iqama and work-permit fees are paid through Muqeem (simulated).")} <b>${t("This cannot be undone.")}</b>`,
      body: `<div class="form">${field("Employee", `<select id="finMqU">${empOptions(cand)}</select>`, true)}<div class="row2">${field("Occupation on iqama", `<input id="finMqO" value="${esc(t("Nurse"))}">`, true)}${field("Border no.", `<input id="finMqB" maxlength="10" inputmode="numeric" dir="ltr">`, true, t("Enter 10 digits"))}</div></div>`,
      okLabel: t("Issue Iqama"),
      onOk: (m) => { const u = $("#finMqU", m).value, occ = $("#finMqO", m).value.trim(), border = $("#finMqB", m).value.trim();
        if (!u || !occ) { toast(`${t(!u ? "Employee" : "Occupation on iqama")} ${t("is required")}`, true); return false; }
        if (!/^\d{10}$/.test(border)) { toast(t("Enter 10 digits"), true); return false; }
        S.muqeem.iqamas[u] = { number: `2${finDigits(9)}`, occupation: occ, border, sponsor: "7001234567", issued: todayIso(), expiry: finAddMonths(todayIso(), 12), response: "Success", by: me(), at: now() };
        finLog(S.muqeem.log, "Issue Iqama", u, S.muqeem.iqamas[u].number); save(); render(); toast(t("Iqama issued")); } });
  },
  "fin-muq-er": () => {
    if (!finHR()) return;
    const people = finMuqPeople();
    if (!people.length) { toast(t("The employee has no iqama"), true); return; }
    confirmModal({ title: t("Issue Exit Re-Entry Visa"), text: `<b>${t("This cannot be undone.")}</b>`,
      body: `<div class="form">${field("Employee", `<select id="finErU">${empOptions(people, people[0])}</select>`, true)}<div class="row2">${field("Visa type", `<select id="finErT">${opts(["Single", "Multiple"], "Single", false)}</select>`, true)}${field("Duration (days)", `<select id="finErD">${opts(["30", "60", "90", "120", "180"], "30", false)}</select>`, true)}</div>
        ${field("Departure from", `<input type="date" id="finErF" min="${todayIso()}" value="${relIso(7)}">`, true)}</div>`,
      okLabel: t("Issue Exit Re-Entry Visa"),
      onOk: (m) => { const u = $("#finErU", m).value, from = $("#finErF", m).value, days = +$("#finErD", m).value, to = from ? addDays(from, days) : "", iq = S.muqeem.iqamas[u];
        if (!u || !from) { toast(`${t(!u ? "Employee" : "Departure from")} ${t("is required")}`, true); return false; }
        if (from < todayIso()) { toast(t("Departure can't be in the past"), true); return false; }
        if (!iq) { toast(t("The employee has no iqama"), true); return false; }
        if (iq.expiry < to) { toast(`${t("The iqama must be valid until the return date — renew it first")} (${fmtDate(iq.expiry)})`, true); return false; }
        const v = { id: uid("v"), u, no: `ER-${finDigits(10)}`, type: $("#finErT", m).value, from, to, days, status: "Issued", by: me(), at: now() };
        S.muqeem.exitReentry.unshift(v); finLog(S.muqeem.log, "Issue Exit Re-Entry Visa", u, `${v.no} · ${fmtDate(from)} → ${fmtDate(to)}`); save(); render(); toast(t("Visa issued")); } });
  },
  "fin-muq-fe": () => {
    if (!finHR()) return;
    const people = finMuqPeople();
    if (!people.length) { toast(t("The employee has no iqama"), true); return; }
    confirmModal({ title: t("Issue Final Exit Visa"), text: `${t("A final exit visa ends the employee's residence in KSA. It is sent to Muqeem at once and can only be cancelled before the employee leaves.")} <b>${t("This cannot be undone.")}</b>`, okClass: "danger",
      body: `<div class="form">${field("Employee", `<select id="finFeU">${empOptions(people, people[0])}</select>`, true)}<div class="row2">${field("Reason", `<select id="finFeR">${opts(["End of contract", "Resignation", "Termination"], "End of contract", false)}</select>`, true)}${field("Last working day", `<input type="date" id="finFeD" min="${todayIso()}" value="${relIso(30)}">`, true)}</div></div>`,
      okLabel: t("Issue Final Exit Visa"),
      onOk: (m) => { const u = $("#finFeU", m).value, d = $("#finFeD", m).value;
        if (!u || !d) { toast(`${t(!u ? "Employee" : "Last working day")} ${t("is required")}`, true); return false; }
        if (d < todayIso()) { toast(t("Departure can't be in the past"), true); return false; }
        if (S.muqeem.finalExit.some((v) => v.u === u && v.status === "Issued")) { toast(t("The employee already has an open final exit visa"), true); return false; }
        const v = { id: uid("v"), u, no: `FE-${finDigits(10)}`, reason: $("#finFeR", m).value, from: d, to: d, status: "Issued", by: me(), at: now() };
        S.muqeem.finalExit.unshift(v); finLog(S.muqeem.log, "Issue Final Exit Visa", u, `${v.no} · ${fmtDate(d)}`); save(); render(); toast(t("Final exit visa issued")); } });
  },
  "fin-muq-cancel": (el) => {
    if (!finHR()) return;
    const list = el.dataset.kind === "final" ? S.muqeem.finalExit : S.muqeem.exitReentry, v = list.find((x) => x.id === el.dataset.id);
    if (!v || v.status !== "Issued" || v.from <= todayIso()) { toast(t("Only a visa that hasn't been used can be cancelled."), true); return; }
    confirmModal({ title: t("Cancel visa?"), text: `${esc(v.no)} — ${esc(userName(v.u))}. <b>${t("This cannot be undone.")}</b>`, okLabel: t("Cancel visa"), okClass: "danger",
      onOk: () => { Object.assign(v, { status: "Cancelled", by: me(), at: now() }); finLog(S.muqeem.log, "Cancel visa", v.u, v.no); save(); render(); toast(t("Visa cancelled")); } });
  },
  "fin-muq-pass": (el) => {
    const u = el.dataset.u; if (!USERS[u] || !finHR()) return;
    const p = S.muqeem.passports[u] || {};
    confirmModal({ title: `${t("Update passport")} — ${esc(userName(u))}`, text: `<b>${t("This cannot be undone.")}</b>`,
      body: `<div class="form"><div class="row2">${field("Passport no.", `<input id="finPpN" maxlength="12" dir="ltr" value="${esc(p.number || "")}">`, true, t("6 to 12 letters or digits"))}${field("Expiry", `<input type="date" id="finPpE" value="${esc(p.expiry || "")}">`, true)}</div></div>`,
      okLabel: t("Save"),
      onOk: (m) => { const n = $("#finPpN", m).value.trim().toUpperCase(), e = $("#finPpE", m).value;
        if (!/^[A-Z0-9]{6,12}$/.test(n)) { toast(t("6 to 12 letters or digits"), true); return false; }
        if (!e || e <= todayIso()) { toast(t("Expiry must be in the future"), true); return false; }
        S.muqeem.passports[u] = { number: n, country: p.country || USERS[u].nationality, expiry: e, by: me(), at: now() }; finLog(S.muqeem.log, "Update passport", u, `${n} · ${fmtDate(e)}`); save(); render(); toast(t("Passport updated")); } });
  },
  // In-advance salary batches
  "fin-open-req": (el) => { if (finStaff()) window.openRequest?.(el.dataset.rid); },
  "fin-adv-create": () => {
    if (!finHR()) return;
    const open = finAdvReqs().filter((r) => r.status === "Approved" && !finAdvBatchOf(r.id));
    if (!open.length) { toast(t("Nothing to batch: every approved in-advance salary is already in a batch."), true); return; }
    const [y, m] = finNowYM(), total = open.reduce((s, r) => s + finC(r.fields.amount), 0) / 100;
    confirmModal({ title: t("Create batch"), text: `${open.length} ${t("Requests")} · ${money(total, "SAR")}`, okLabel: t("Create batch"),
      onOk: () => { S.advBatches.push({ id: uid("ab"), branch: "SA", year: y, month: m, reqIds: open.map((r) => r.id), status: "Draft", createdAt: now(), by: me() });
        notify(SLOT.finance({}), `${t("Approve the in-advance salary batch")} — ${money(total, "SAR")}`, null, "#/advbatches?b=SA"); save(); render(); toast(t("Batch created")); } });
  },
  "fin-adv-view": (el) => {
    const b = finAdvById(el.dataset.id); if (!b || !finStaff()) return;
    const items = finAdvItems(b);
    openLayer(drawer({ title: esc(finAdvName(b)), chipHtml: chip(b.status),
      body: `<div class="box fin-mb"><dl class="kv"><dt>${t("Created")}</dt><dd>${fmtDateTime(b.createdAt)} · ${esc(userName(b.by))}</dd>${b.approvedAt ? `<dt>${t("Approved")}</dt><dd>${fmtDateTime(b.approvedAt)} · ${esc(userName(b.approvedBy))}</dd>` : ""}${b.paidAt ? `<dt>${t("Paid")}</dt><dd>${fmtDateTime(b.paidAt)} · ${esc(userName(b.paidBy))}</dd>` : ""}</dl></div>
        <table class="schedule"><tr><th>${t("Request")}</th><th>${t("Employee")}</th><th>${t("Vacation starts")}</th><th class="fin-num">${t("Amount")}</th></tr>${items.map((r) => `<tr><td>${esc(r.serial)}</td><td>${esc(userName(r.empId))}</td><td>${fmtDate(r.fields.effective)}</td><td class="fin-num">${money(r.fields.amount, "SAR")}</td></tr>`).join("")}
        <tr class="fin-sub"><td colspan="3">${t("Total")}</td><td class="fin-num">${money(finAdvTotal(b), "SAR")}</td></tr></table>`,
      footer: `<button class="btn" data-act="fin-adv-csv" data-id="${b.id}">${ic("export")} ${t("Export CSV")}</button><span class="grow"></span><button class="btn" data-act="close">${t("Close")}</button>` }));
  },
  "fin-adv-csv": (el) => {
    const b = finAdvById(el.dataset.id); if (!b || !finStaffOk()) return;
    finCsv(`in-advance-batch-sa-${finYMKey(b.year, b.month)}`, [[`Vacation in-advance salary batch — KSA Branch — ${MONTHS[b.month]} ${b.year} — SAR — ${b.status}`], ["Request", "Employee", "Employee No.", "Vacation starts", "Months", "Amount"],
      ...finAdvItems(b).map((r) => [r.serial, USERS[r.empId]?.name || r.empId, USERS[r.empId]?.no || "", r.fields.effective, r.fields.months, (+r.fields.amount).toFixed(2)]), ["Total", "", "", "", "", finAdvTotal(b).toFixed(2)]]);
  },
  "fin-adv-approve": (el) => {
    const b = finAdvById(el.dataset.id); if (!b || b.status !== "Draft" || !finFinOk()) return;
    confirmModal({ title: t("Approve in-advance salary batch?"), text: `${esc(finAdvName(b))} · ${money(finAdvTotal(b), "SAR")}`, okLabel: t("Approve"),
      onOk: () => { Object.assign(b, { status: "Approved", approvedAt: now(), approvedBy: me() }); save(); render(); toast(t("Batch approved")); } });
  },
  "fin-adv-revert": (el) => {
    const b = finAdvById(el.dataset.id); if (!b || b.status !== "Approved" || !finFinOk()) return;
    Object.assign(b, { status: "Draft", approvedAt: null, approvedBy: null }); save(); render(); toast(t("Batch reverted to draft"));
  },
  "fin-adv-pay": (el) => {
    const b = finAdvById(el.dataset.id); if (!b || b.status !== "Approved" || !finStaffOk()) return;
    confirmModal({ title: t("Mark the batch as paid?"), text: `${esc(finAdvName(b))} · ${money(finAdvTotal(b), "SAR")}. ${t("Use this after the bank transfer (in ZenHR: WPS file through Mudad).")}`, okLabel: t("Mark as paid"),
      onOk: () => { Object.assign(b, { status: "Paid", paidAt: now(), paidBy: me() }); save(); render(); toast(t("Batch marked as paid")); } });
  },
  // Salary components (settings)
  "fin-sc-edit": (el) => {
    const br = el.dataset.b, key = el.dataset.key; if (!BRANCHES[br] || !FIN_SC.some((c) => c[0] === key) || key === "tax" || !finHR()) return;
    const f = finScFlags(br, key), noTax = !BRANCHES[br].incomeTax;
    confirmModal({ title: `${t("Edit")} — ${esc(t(finScLabel(key, br)))} (${esc(finBrName(br))})`, text: t("Informational only: the salary calculation in this offline demo does not use these flags. Its rules come from Countries & statutory rules."),
      body: `<div class="form fin-checks">${noTax ? `<p class="muted">${t("N/A (no income tax)")}</p>` : `<label class="set-check"><input type="checkbox" id="finScT" ${f.tax ? "checked" : ""}> ${t("Affects income tax")}</label>`}<label class="set-check"><input type="checkbox" id="finScI" ${f.ins ? "checked" : ""}> ${t("Affects social insurance")}</label></div>`,
      okLabel: t("Save"),
      onOk: (m) => { (S.salaryComponents[br] ||= {})[key] = { tax: noTax ? f.tax : $("#finScT", m).checked, ins: $("#finScI", m).checked }; save(); render(); toast(t("Component saved (informational only)")); } });
  },
});

// Month selectors navigate to their option's link.
document.addEventListener("change", (e) => { if (e.target.matches?.("[data-fin-nav]")) location.hash = e.target.value; });

/* Dashboard "My Tasks": the Financial Officer approves draft in-advance batches; HR/Finance post last month's provisions. */
registerTaskProvider((u) => {
  if (!finStaff(u) || !S) return [];
  finEnsure();
  const out = [], [y, m] = finPrev(...finNowYM());
  if (isFinance(u)) S.advBatches.filter((b) => b.status === "Draft").forEach((b) => out.push({ label: `${t("Approve the in-advance salary batch")} (${money(finAdvTotal(b), "SAR")})`, link: "#/advbatches?b=SA" }));
  const missing = Object.keys(BRANCHES).filter((br) => runPeople(y, m, br).length && !S.provisions[finProvKey(br, y, m)]);
  if (missing.length) out.push({ label: `${t("Post last month's provisions")} (${finMonthLabel(y, m)}: ${missing.length} ${t("branches")})`, link: finHash("provisions", { b: missing[0], ym: finYMKey(y, m) }) });
  return out;
});
