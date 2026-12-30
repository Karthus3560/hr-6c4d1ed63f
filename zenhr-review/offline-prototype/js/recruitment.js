/* Recruitment (ATS), Internal Job Board and Succession Planning (beta).
   ZenHR's recruitment screens weren't captured in the demo (see ../zenhr-workflow-report.html), so the layout follows
   ZenHR's older pages (white card, underline tabs, classic table) and ZenHR's Job Applicant workflow states.
   Anything marked "simulated" is invented for this offline demo.
   Data: S.rec = { openings, applicants, interviews, offers, succession, potential }.
   Approved "vacancy" requests (requests.js pushes them to S.jobOpenings) are imported as job openings.
   Permissions: HR / Super Admin / "recruiter" role manage everything; managers see openings of their department
   (and branch) or where they are the hiring manager, read-only, and give feedback when they are interviewers;
   employees only see the Internal Job Board and the status of their own applications. Salary offers: HR only. */
"use strict";

Object.assign(AR, {
  "Recruitment": "التوظيف", "Job Openings": "الوظائف الشاغرة", "Applicants": "المتقدمون", "Interviews": "المقابلات", "Offers": "عروض العمل",
  "Internal Job Board": "لوحة الوظائف الداخلية", "Succession Planning": "تخطيط التعاقب الوظيفي", "Beta": "تجريبي",
  "Shortlisted": "في القائمة المختصرة", "Interview Scheduled": "تمت جدولة المقابلة", "Interview Completed": "اكتملت المقابلة",
  "Selected": "تم الاختيار", "Hired": "تم التعيين", "Rejected": "مرفوض", "On hold": "معلّقة", "Closed": "مغلقة",
  "Scheduled": "مجدولة", "Accepted": "مقبول", "Declined": "مرفوض من المرشح", "Withdrawn": "مسحوب",
  "Website": "الموقع الإلكتروني", "LinkedIn": "لينكدإن", "Referral": "ترشيح", "Internal": "داخلي",
  "Ready now": "جاهز الآن", "1–2 years": "1–2 سنة", "3+ years": "3 سنوات فأكثر", 
  "Recruitment screens weren't captured from ZenHR. This page follows ZenHR's style and its Job Applicant workflow states; behaviour marked \"simulated\" is invented for the demo.":
    "لم يتم تصوير شاشات التوظيف من ZenHR. تتبع هذه الصفحة أسلوب ZenHR وحالات سير عمل المتقدمين للوظائف؛ السلوك المعلَّم بـ \"محاكاة\" مُختلق لأغراض العرض.",
  "You don't have access to Recruitment": "ليس لديك صلاحية الوصول إلى التوظيف",
  "Employees can see open positions and apply on the Internal Job Board.": "يمكن للموظفين رؤية الوظائف المفتوحة والتقديم عليها من لوحة الوظائف الداخلية.",
  "Open the Internal Job Board": "فتح لوحة الوظائف الداخلية", "Only HR can open Succession Planning.": "فقط الموارد البشرية يمكنها فتح تخطيط التعاقب الوظيفي.",
  "Back to Recruitment": "العودة إلى التوظيف",
  "Add Job Opening": "إضافة وظيفة شاغرة", "Edit Job Opening": "تعديل الوظيفة الشاغرة", "Job title": "المسمى الوظيفي", "Department": "القسم", "Branch": "الفرع",
  "Hiring manager": "مدير التوظيف", "Number of positions": "عدد الوظائف", "Salary from": "الراتب من", "Salary to": "الراتب إلى", "Description": "الوصف", "Status": "الحالة",
  "Publish on the Internal Job Board": "النشر في لوحة الوظائف الداخلية", "Employees can see and apply for it.": "يمكن للموظفين رؤيتها والتقديم عليها.",
  "Positions": "الوظائف", "Filled": "المشغولة", "Salary range": "نطاق الراتب", "Published internally": "منشورة داخلياً", "Opened": "تاريخ الفتح", "Source": "المصدر",
  "Actions": "الإجراءات", "Edit": "تعديل", "View applicants": "عرض المتقدمين", "Vacancy request": "طلب شاغر", "Created directly": "أُنشئت مباشرة", "Up to": "حتى",
  "Per month, in the branch currency": "شهرياً، بعملة الفرع", "Job opening saved": "تم حفظ الوظيفة الشاغرة", "Job opening added": "تمت إضافة الوظيفة الشاغرة",
  "Salary from can't be more than salary to": "لا يمكن أن يكون الراتب من أكبر من الراتب إلى", "Amount must be more than 0": "يجب أن يكون المبلغ أكبر من 0",
  "At least 1 position": "وظيفة واحدة على الأقل", "Positions can't be fewer than those already filled": "لا يمكن أن يكون عدد الوظائف أقل من المشغولة",
  "positions filled": "وظائف مشغولة", "Job opening": "الوظيفة الشاغرة", "Job Opening Details": "تفاصيل الوظيفة الشاغرة", "Applicants by stage": "المتقدمون حسب المرحلة",
  "No description": "لا يوجد وصف", "Approved vacancy request": "طلب شاغر معتمد", "Yes": "نعم", "No": "لا", "Close": "إغلاق", 
  "A new job opening was assigned to you as hiring manager": "تم تعيينك مدير توظيف لوظيفة شاغرة جديدة",
  "Add Applicant": "إضافة متقدم", "Edit Applicant": "تعديل المتقدم", "Full name": "الاسم الكامل", "Email": "البريد الإلكتروني", "Phone": "الهاتف",
  "Nationality": "الجنسية", "Gender": "الجنس", "Male": "ذكر", "Female": "أنثى", "CV": "السيرة الذاتية", "Notes": "ملاحظات", "No CV": "لا توجد سيرة ذاتية",
  "Only the file name is kept in this offline demo.": "يُحفظ اسم الملف فقط في هذا العرض بدون إنترنت.", "Current file": "الملف الحالي",
  
  "This person already applied for this opening": "هذا الشخص تقدم لهذه الوظيفة مسبقاً", "Applicant added": "تمت إضافة المتقدم", "Applicant saved": "تم حفظ المتقدم",
  "All openings": "كل الوظائف", "Job": "الوظيفة", "No applicants": "لا يوجد متقدمون", "Applied on": "تاريخ التقديم", "Internal employee": "موظف داخلي",
  "Move back": "إرجاع مرحلة", "Shortlist": "إضافة للقائمة المختصرة", "Schedule interview": "جدولة مقابلة",
  "Mark interview completed": "تعليم المقابلة كمكتملة", "Mark as selected": "تعليم كمختار", "Make offer": "تقديم عرض عمل", "Mark offer accepted": "تعليم العرض كمقبول", "Hire": "تعيين",
  "Reject": "رفض", "Restore": "استعادة", "Reject applicant": "رفض المتقدم", "Reason": "السبب", "Reason optional, as in ZenHR": "السبب اختياري، كما في ZenHR",
  "Applicant rejected": "تم رفض المتقدم", "Applicant restored": "تمت استعادة المتقدم", "Stage changed to": "تغيرت المرحلة إلى", "Stage updated": "تم تحديث المرحلة",
  "no reason given": "بدون ذكر سبب", "Rejected:": "مرفوض:", "Applicant": "المتقدم", "Activity": "النشاط", "Details": "التفاصيل",
  "Interview feedback": "تقييم المقابلة", "No interviews yet": "لا توجد مقابلات بعد", "No feedback yet": "لا يوجد تقييم بعد", "Offer": "عرض العمل",
  "Salary offers are visible to HR only.": "عروض الرواتب مرئية للموارد البشرية فقط.", "Applicant added to the pipeline": "تمت إضافة المتقدم إلى مسار التوظيف",
  "Applied through the Internal Job Board": "تقدّم عبر لوحة الوظائف الداخلية", "Interview scheduled": "تمت جدولة المقابلة", "Interview completed": "اكتملت المقابلة",
  "Interview cancelled": "تم إلغاء المقابلة", "Offer made": "تم تقديم عرض العمل", "Offer accepted": "تم قبول العرض", "Offer declined": "رفض المرشح العرض",
  "Offer withdrawn": "تم سحب العرض", "Feedback added": "تمت إضافة التقييم", "Applicant marked as hired": "تم تعليم المتقدم كمعيّن", "Details edited": "تم تعديل التفاصيل",
  "Schedule Interview": "جدولة مقابلة", "Date": "التاريخ", "Time": "الوقت", "Interviewers": "المقابِلون", "Where": "المكان", "In person": "حضورياً", "Online": "عبر الإنترنت",
  "Location or meeting link": "المكان أو رابط الاجتماع", "Choose at least one interviewer": "اختر مقابِلاً واحداً على الأقل", "Date can't be in the past": "لا يمكن أن يكون التاريخ في الماضي",
  "Interviewers are notified in ZenHR (simulated here with the bell).": "يتم إشعار المقابِلين في ZenHR (محاكاة هنا بالجرس).",
  "You were added as an interviewer for": "تمت إضافتك كمقابِل لـ", "Date & time": "التاريخ والوقت", "Feedback": "التقييم", "Add feedback": "إضافة تقييم",
  "Edit feedback": "تعديل التقييم", "Mark completed": "تعليم كمكتملة", "Cancel interview": "إلغاء المقابلة", "Cancel this interview?": "إلغاء هذه المقابلة؟",
  "The interviewers are notified.": "يتم إشعار المقابِلين.", "was cancelled": "تم إلغاؤها", "After the interview": "بعد المقابلة", "Interview": "المقابلة",
  "Comment": "تعليق", "1 – Poor": "1 – ضعيف", "2 – Fair": "2 – مقبول", "3 – Good": "3 – جيد", "4 – Very good": "4 – جيد جداً", "5 – Excellent": "5 – ممتاز",
  "One score from 1 to 5 per interviewer.": "تقييم واحد من 1 إلى 5 لكل مقابِل.", "Upcoming": "قادمة", "No interviews": "لا توجد مقابلات", "given": "مُقدَّم",
  "Make Offer": "تقديم عرض عمل", "Basic salary": "الراتب الأساسي", "Housing allowance": "بدل السكن", "Transportation allowance": "بدل المواصلات",
  "Total monthly salary": "إجمالي الراتب الشهري", "Start date": "تاريخ البدء", "Start date can't be in the past": "لا يمكن أن يكون تاريخ البدء في الماضي",
  "Amount must be 0 or more": "يجب أن يكون المبلغ 0 أو أكثر", "The basic salary is outside the opening's salary range.": "الراتب الأساسي خارج نطاق راتب الوظيفة.",
  "Only selected applicants can get an offer": "فقط المتقدمون المختارون يمكن تقديم عرض لهم", "Mark declined": "تعليم كمرفوض", "Mark offer declined?": "تعليم العرض كمرفوض؟",
  "The applicant moves to Rejected with the reason \"Offer declined\".": "ينتقل المتقدم إلى مرفوض بسبب \"رفض العرض\".", "No offers yet": "لا توجد عروض بعد",
  "Selected applicants without an offer": "متقدمون مختارون بلا عرض", "Open profile": "فتح الملف", "Total": "الإجمالي",
  "Hire applicant": "تعيين المتقدم", "Continue to Add New Employee": "المتابعة إلى إضافة موظف جديد",
  "The Add New Employee wizard opens pre-filled with this applicant and the accepted offer. Simulated: the applicant is marked Hired and the opening's filled count goes up now, when you click Hire.":
    "يفتح معالج إضافة موظف جديد معبأً ببيانات المتقدم والعرض المقبول. محاكاة: يُعلَّم المتقدم كمعيّن ويزداد عدد الوظائف المشغولة الآن عند الضغط على تعيين.",
  "This is an internal applicant (already an employee). Simulated: the move is recorded here; update the job information on the employee's profile.":
    "هذا متقدم داخلي (موظف حالياً). محاكاة: يُسجَّل النقل هنا؛ حدّث المعلومات الوظيفية في ملف الموظف.",
  "Record internal move": "تسجيل النقل الداخلي", "Internal move recorded": "تم تسجيل النقل الداخلي", "All positions are filled; the opening was closed.": "تم شغل كل الوظائف؛ أُغلقت الوظيفة.",
  "Only HR can hire": "فقط الموارد البشرية يمكنها التعيين", "Employee created": "تم إنشاء الموظف",
  "Your application for": "طلبك لوظيفة", "New internal application": "طلب داخلي جديد", "for": "لوظيفة",
  "Open positions": "الوظائف المفتوحة", "positions open": "وظائف مفتوحة", "My applications": "طلباتي",
  "No internal openings right now.": "لا توجد وظائف داخلية حالياً.", "You haven't applied for any internal opening.": "لم تتقدم لأي وظيفة داخلية.",
  "Apply for": "التقديم على", "Why are you interested? (optional)": "لماذا أنت مهتم؟ (اختياري)", "Application sent": "تم إرسال الطلب",
  "You already applied for this opening": "لقد تقدمت لهذه الوظيفة مسبقاً", "This opening is no longer open": "هذه الوظيفة لم تعد مفتوحة",
  "You can see the status of your own applications only. HR and the hiring manager see the details.": "يمكنك رؤية حالة طلباتك فقط. ترى الموارد البشرية ومدير التوظيف التفاصيل.",
  "Openings published internally by HR.": "وظائف نشرتها الموارد البشرية داخلياً.", "You're the hiring manager": "أنت مدير التوظيف",
  "New internal vacancy": "وظيفة داخلية جديدة", "Interview": "المقابلة", "Give interview feedback": "قدّم تقييم المقابلة", "Upcoming interview": "مقابلة قادمة",
  "Applicants to review": "متقدمون للمراجعة", "Accepted offers to hire": "عروض مقبولة بانتظار التعيين", "on": "في",
  "Key positions": "المناصب الرئيسية", "Add key position": "إضافة منصب رئيسي", "Edit key position": "تعديل المنصب الرئيسي", "Position": "المنصب", "Incumbent": "شاغل المنصب",
  "Risk of loss": "خطر الفقدان", "Impact of loss": "أثر الفقدان", "Successors": "الخلفاء", "Readiness": "الجاهزية", "Add successor": "إضافة خليفة",
  "No successor yet": "لا يوجد خليفة بعد", "With a ready-now successor": "لها خليفة جاهز الآن", "High risk of loss": "خطر فقدان مرتفع", "No successor": "بلا خليفة",
  "Remove successor?": "إزالة الخليفة؟", "Successor added": "تمت إضافة الخليفة", "Successor removed": "تمت إزالة الخليفة", "Key position saved": "تم حفظ المنصب الرئيسي",
  "Employee": "الموظف", "This person is already a successor": "هذا الشخص خليفة مسبقاً", "The incumbent can't be their own successor": "لا يمكن لشاغل المنصب أن يكون خليفة لنفسه",
  "Succession Planning is a beta feature in ZenHR (switched on per account). Screens weren't captured; this page is simulated.":
    "تخطيط التعاقب ميزة تجريبية في ZenHR (تُفعَّل لكل حساب). لم يتم تصوير الشاشات؛ هذه الصفحة محاكاة.",
  "9-box grid": "مصفوفة التسعة مربعات", "Performance": "الأداء", "Potential": "الإمكانات",
  "Performance = final score of the latest closed evaluation cycle (Performance module). Potential is set by HR below.":
    "الأداء = النتيجة النهائية لآخر دورة تقييم مغلقة (وحدة تقييم الأداء). تحدد الموارد البشرية الإمكانات أدناه.",
  "Not placed (no performance score or potential yet)": "غير مصنفين (لا توجد نتيجة أداء أو إمكانات بعد)", "No score": "لا توجد نتيجة",
  "Potential ratings": "تقييمات الإمكانات", "Performance score": "نتيجة الأداء", "Not set": "غير محدد", "Potential saved": "تم حفظ الإمكانات",
  "Performance scores aren't available yet.": "نتائج الأداء غير متاحة بعد.",
  "Future leader": "قائد مستقبلي", "High potential": "إمكانات عالية", "Rough diamond": "ماسة خام", "High performer": "أداء مرتفع", "Core player": "عنصر أساسي",
  "Inconsistent player": "أداء متذبذب", "Trusted professional": "محترف موثوق", "Effective employee": "موظف فعّال", "Talent risk": "خطر على المواهب",
  "Chief Executive Officer": "الرئيس التنفيذي", "Medical Director – Iraq": "المدير الطبي – العراق",
  "Staff Nurse – Baghdad": "ممرض – بغداد", "ICU Nurse – Riyadh": "ممرض عناية مركزة – الرياض", "Accountant – Cairo": "محاسب – القاهرة",
  "Nursing": "التمريض", "Finance": "المالية", "Medical": "الطبي", 
  "Egyptian": "مصري", "Iraqi": "عراقي", "Saudi": "سعودي", "Jordanian": "أردني", "Lebanese": "لبناني", "Indian": "هندي", "Other": "أخرى",
  "Save": "حفظ", "Cancel": "إلغاء", "is required": "مطلوب", "Name": "الاسم", "Opened on": "فُتحت في",
  "Hiring": "التوظيف", "Pipeline": "مسار التوظيف", "simulated": "محاكاة", "Offer declined by the applicant": "رفض المتقدم العرض", "Offer accepted by the applicant": "قبل المتقدم العرض",
  "Interviews to give feedback on": "مقابلات بانتظار تقييمك", "Only your own interviews are shown.": "تظهر مقابلاتك فقط.",
});

/* ===================================================================== */
/* Constants and small helpers                                            */
/* ===================================================================== */
ICON.recruit = I('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>');
// ZenHR's Job Applicant workflow states, plus the two end states.
const REC_STAGES = ["Applied", "Shortlisted", "Interview Scheduled", "Interview Completed", "Selected"];
const REC_ALL = [...REC_STAGES, "Hired", "Rejected"];
const REC_SOURCES = ["Website", "LinkedIn", "Referral", "Internal"];
const REC_OPEN_STATUS = ["Open", "On hold", "Closed"];
const REC_READY = ["Ready now", "1–2 years", "3+ years"];
const REC_LEVELS = ["Low", "Medium", "High"];
const REC_NATS = ["Egyptian", "Iraqi", "Saudi", "Jordanian", "Lebanese", "Indian", "Other"];
const REC_SCORES = [[1, "1 – Poor"], [2, "2 – Fair"], [3, "3 – Good"], [4, "4 – Very good"], [5, "5 – Excellent"]];
const REC_DEPTS = () => [...new Set([...Object.values(USERS).map((x) => x.dept), "Nursing", "Pharmacy", "Medical", "Radiology", "Laboratory", "Finance"])].filter(Boolean).sort();
const REC_CHIP = {
  "Applied": "s-waiting", "Shortlisted": "s-info", "Interview Scheduled": "s-pending", "Interview Completed": "s-reqcancel", "Selected": "s-approved", "Hired": "s-approved", "Rejected": "s-rejected",
  "Open": "s-approved", "On hold": "s-pending", "Closed": "s-withdrawn", "Scheduled": "s-info", "Completed": "s-approved", "Cancelled": "s-cancelled",
  "Pending": "s-pending", "Accepted": "s-approved", "Declined": "s-rejected", "Withdrawn": "s-withdrawn",
  "Ready now": "s-approved", "1–2 years": "s-pending", "3+ years": "s-waiting", "Low": "s-approved", "Medium": "s-pending", "High": "s-rejected",
};
// Words already in the shared dictionary with another meaning (e.g. "Applied" = rule applied); recruitment's own Arabic.
const REC_AR_OWN = { "Applied": "تم التقديم", "Open": "مفتوحة", "Pending": "قيد الانتظار", "Apply": "تقديم" };
const rt = (s) => (S.lang === "ar" && REC_AR_OWN[s]) || t(s);
const rchip = (s) => `<span class="chip ${REC_CHIP[s] || STATUS_CLASS[s] || "s-waiting"}">${esc(rt(s))}</span>`;
// Impact uses the opposite colours of risk only for readability: high impact is also red.
const recAdmin = (u = me()) => isHR(u) || hasRole("recruiter", u);
const recBranch = (code) => BRANCHES[code] || BRANCHES.EG;
const recBName = (code) => (S.lang === "ar" ? recBranch(code).ar : recBranch(code).name);
const recMoney = (n, code) => money(n, recBranch(code).currency);
const recJob = (id) => S.rec.openings.find((o) => o.id === id);
const recApp = (id) => S.rec.applicants.find((a) => a.id === id);
const recIv = (id) => S.rec.interviews.find((x) => x.id === id);
const recAppsOf = (jobId) => S.rec.applicants.filter((a) => a.openingId === jobId);
const recOfferOf = (a) => S.rec.offers.find((o) => o.applicantId === a.id && ["Pending", "Accepted"].includes(o.status));
const recIvsOf = (a) => S.rec.interviews.filter((x) => x.applicantId === a.id).sort((x, y) => (x.at < y.at ? 1 : -1));
const recStars = (n) => `<span class="rec-stars" title="${n} / 5">${"★".repeat(Math.round(n))}${"☆".repeat(5 - Math.round(n))}</span>`;
const recAvg = (a) => { const f = a.feedback || []; return f.length ? f.reduce((s, x) => s + x.score, 0) / f.length : null; };
const recRange = (o) => (o.salMin ? `${recMoney(o.salMin, o.branch)} – ${recMoney(o.salMax, o.branch)}` : `${t("Up to")} ${recMoney(o.salMax, o.branch)}`);
const recIvTime = (x) => new Date(x.at).getTime();
const recWho = (u) => (USERS[u] ? userName(u) : t("System"));
function recAv(name, cls = "sm") {
  const ini = String(name || "?").split(/\s+/).map((p) => p[0]).slice(0, 2).join("");
  let h = 0; for (const c of String(name)) h = (h * 31 + c.charCodeAt(0)) % 360;
  return `<span class="avatar ${cls}" style="background:hsl(${h} 40% 42%)">${esc(ini)}</span>`;
}
function recLog(a, text, arg = "") { (a.log ||= []).unshift({ at: now(), by: me(), text, arg }); }
const recLogText = (l) => `${t(l.text)}${l.arg ? `: ${esc(rt(l.arg))}` : ""}`;

// Managers: openings in their own department (or their team's departments) in their branch, or where they are hiring manager.
const recMgrDepts = (u) => new Set([USERS[u]?.dept, ...reportsOf(u).map((k) => USERS[k]?.dept)]);
function recSeesJob(o, u = me()) {
  if (recAdmin(u) || o.hm === u) return true;
  return reportsOf(u).length > 0 && recMgrDepts(u).has(o.dept) && (USERS[u]?.branch || "EG") === o.branch;
}
const recIsInterviewer = (a, u = me()) => S.rec.interviews.some((x) => x.applicantId === a.id && x.interviewers.includes(u) && x.status !== "Cancelled");
function recSeesApp(a, u = me()) {
  if (recAdmin(u)) return true;
  if (a.userKey === u) return false; // own application: status only, on the Job Board
  const o = recJob(a.openingId);
  return (o && recSeesJob(o, u)) || recIsInterviewer(a, u);
}
const recCanUse = (u = me()) => recAdmin(u) || S.rec.openings.some((o) => recSeesJob(o, u)) || S.rec.interviews.some((x) => x.interviewers.includes(u));
const recCanFeedback = (x, u = me()) => x.status !== "Cancelled" && (x.interviewers.includes(u) || recAdmin(u)) && recIvTime(x) <= now();

/* ===================================================================== */
/* Sample data                                                            */
/* ===================================================================== */
function recSeed() {
  const ts = (n, h = 10) => today().getTime() + n * DAY + h * 3600000;
  const R = (S.rec = { openings: [], applicants: [], interviews: [], offers: [], succession: [], potential: {} });
  R.openings.push(
    { id: "job-bgd-nurse", title: "Staff Nurse – Baghdad", dept: "Nursing", branch: "IQ", hm: "haider", count: 3, filled: 1, salMin: 1000000, salMax: 1400000, status: "Open", internal: true, publishedAt: relIso(-20), opened: relIso(-20), createdBy: "salim",
      desc: "Ward nurses for the Baghdad hospital, rotating shifts. Iraqi nursing licence required." },
    { id: "job-ryd-icu", title: "ICU Nurse – Riyadh", dept: "Nursing", branch: "SA", hm: "faisal", count: 2, filled: 0, salMin: 7000, salMax: 9500, status: "Open", internal: true, publishedAt: relIso(-3), opened: relIso(-3), createdBy: "salim",
      desc: "Intensive care nurses for the Riyadh clinic. SCFHS registration and 2+ years of ICU experience." },
    { id: "job-cai-acc", title: "Accountant – Cairo", dept: "Finance", branch: "EG", hm: "bahgat", count: 1, filled: 0, salMin: 14000, salMax: 20000, status: "Open", internal: false, opened: relIso(-30), createdBy: "salim",
      desc: "General ledger, month-end close and payroll journal entries for the group's Egypt entity." },
  );
  const mk = (id, job, name, email, phone, source, stage, daysAgo, x = {}) => {
    const a = { id, openingId: job, name, email, phone, source, stage, nationality: x.nat || "Other", gender: x.gender || "Female", cv: x.cv === undefined ? `${name.replace(/\s+/g, "_")}_CV.pdf` : x.cv,
      notes: x.notes || "", appliedAt: ts(-daysAgo, 9), feedback: [], log: [], rejectReason: x.reason || "", prev: x.prev || "" };
    a.log.push({ at: ts(-daysAgo, 9), by: "system", text: "Applicant added to the pipeline", arg: "" });
    if (stage !== "Applied") a.log.unshift({ at: ts(-Math.max(0, daysAgo - 2), 11), by: "salim", text: "Stage changed to", arg: stage });
    R.applicants.push(a); return a;
  };
  mk("app-01", "job-bgd-nurse", "Noor Abbas", "noor.abbas@example.com", "+964 770 123 4501", "Website", "Applied", 2, { nat: "Iraqi" });
  mk("app-02", "job-bgd-nurse", "Mustafa Jabbar", "mustafa.j@example.com", "+964 780 555 1202", "LinkedIn", "Shortlisted", 9, { nat: "Iraqi", gender: "Male", notes: "Five years in a private hospital in Erbil." });
  const hiba = mk("app-03", "job-bgd-nurse", "Hiba Salman", "hiba.salman@example.com", "+964 771 300 4403", "Referral", "Interview Scheduled", 12, { nat: "Iraqi", notes: "Referred by Zainab Kareem (Pharmacy)." });
  const karrar = mk("app-04", "job-bgd-nurse", "Karrar Hadi", "karrar.hadi@example.com", "+964 790 222 7704", "Website", "Hired", 25, { nat: "Iraqi", gender: "Male" });
  karrar.hiredAt = ts(-5, 12); karrar.log.unshift({ at: ts(-5, 12), by: "salim", text: "Applicant marked as hired", arg: "" });
  const maria = mk("app-05", "job-ryd-icu", "Maria Santos", "maria.santos@example.com", "+966 55 120 3305", "LinkedIn", "Interview Completed", 3, { notes: "Iqama transfer needed." });
  mk("app-06", "job-ryd-icu", "Ahmed Al Otaibi", "ahmed.otaibi@example.com", "+966 50 778 2206", "Website", "Applied", 1, { nat: "Saudi", gender: "Male" });
  mk("app-07", "job-ryd-icu", "Reem Al Dossary", "reem.d@example.com", "+966 54 610 9907", "LinkedIn", "Rejected", 3, { nat: "Saudi", reason: "Less than 2 years of ICU experience.", prev: "Applied" });
  const omar = mk("app-08", "job-cai-acc", "Omar Khaled", "omar.khaled@example.com", "+20 100 456 7808", "Referral", "Selected", 24, { nat: "Egyptian", gender: "Male", notes: "CMA candidate. Interviewed by the finance manager before the system was set up." });
  mk("app-09", "job-cai-acc", "Mona Fathy", "mona.fathy@example.com", "+20 112 300 9909", "Website", "Shortlisted", 15, { nat: "Egyptian" });
  mk("app-10", "job-cai-acc", "Youssef Adel", "youssef.adel@example.com", "+20 122 870 1010", "LinkedIn", "Rejected", 20, { nat: "Egyptian", gender: "Male", prev: "Shortlisted", cv: "" });

  R.interviews.push(
    { id: "iv-01", applicantId: hiba.id, at: `${relIso(2)}T10:00`, interviewers: ["haider", "salim"], mode: "In person", location: "Baghdad Hospital – HR meeting room", status: "Scheduled", createdBy: "salim", createdAt: ts(-2) },
    { id: "iv-02", applicantId: maria.id, at: `${relIso(-2)}T13:00`, interviewers: ["faisal", "salim"], mode: "Online", location: "Microsoft Teams (link sent by email)", status: "Completed", createdBy: "salim", createdAt: ts(-3) },
  );
  hiba.log.unshift({ at: ts(-2), by: "salim", text: "Interview scheduled", arg: fmtDateTime(new Date(`${relIso(2)}T10:00`)) });
  maria.feedback.push(
    { ivId: "iv-02", by: "faisal", score: 4, text: "Strong ICU background; confident with ventilator care.", at: ts(-2, 15) },
    { ivId: "iv-02", by: "salim", score: 4, text: "Good communication. Iqama transfer needs about 4 weeks.", at: ts(-2, 16) },
  );
  maria.log.unshift({ at: ts(-2, 16), by: "salim", text: "Interview completed", arg: "" });
  R.offers.push({ id: "of-01", applicantId: omar.id, basic: 15000, housing: 1500, transport: 800, start: relIso(21), status: "Pending", by: "salim", createdAt: ts(-1) });
  omar.log.unshift({ at: ts(-1), by: "salim", text: "Offer made", arg: "" });

  R.succession.push(
    { id: "kp-ceo", position: "Chief Executive Officer", holder: "magdy", risk: "Low", impact: "High", successors: [{ u: "rua", r: "Ready now" }, { u: "ruba", r: "1–2 years" }] },
    { id: "kp-hr", position: "Head of HR", holder: "salim", risk: "Medium", impact: "High", successors: [{ u: "abdel", r: "3+ years" }] },
    { id: "kp-fin", position: "Finance Manager", holder: "bahgat", risk: "High", impact: "Medium", successors: [] },
    { id: "kp-med", position: "Medical Director – Iraq", holder: "haider", risk: "Medium", impact: "High", successors: [{ u: "zainab", r: "1–2 years" }, { u: "ali", r: "3+ years" }] },
  );
  R.potential = { abdel: "High", ruba: "High", rua: "High", bahgat: "Medium", amgad: "Medium", salim: "High", feryal: "Medium", sayed: "Low", zainab: "High", ali: "Medium", haider: "High" };
}
registerSeed(recSeed);

// Older saved states have no S.rec; approved vacancy requests become job openings.
function recEnsure() {
  if (!S) return;
  let changed = false;
  if (!S.rec) { recSeed(); changed = true; }
  for (const j of S.jobOpenings || []) {
    if (S.rec.openings.some((o) => o.id === j.id)) continue;
    const r = S.requests.find((x) => x.id === j.reqId);
    S.rec.openings.push({ id: j.id, title: j.title, dept: j.dept, branch: USERS[r?.empId]?.branch || "EG", hm: r?.empId || "", count: j.count || 1, filled: 0,
      salMin: 0, salMax: r?.fields?.budget || 0, status: "Open", internal: false, opened: j.opened || todayIso(), reqId: j.reqId, serial: r?.serial || "", createdBy: r?.empId || "", desc: r?.notes || "" });
    changed = true;
  }
  if (changed) save();
}

/* ===================================================================== */
/* Recruitment page                                                       */
/* ===================================================================== */
const REC_TABS = [["openings", "Job Openings"], ["applicants", "Applicants"], ["interviews", "Interviews"], ["offers", "Offers"]];
function recNoAccess(msg) {
  return `<section class="classic rec-access">${ic("lock", 34)}<h2>${t(msg)}</h2><p class="muted">${t("Employees can see open positions and apply on the Internal Job Board.")}</p>
    <button class="btn primary" data-act="goto" data-page="jobboard">${t("Open the Internal Job Board")}</button></section>`;
}
function recPage(q) {
  recEnsure();
  if (!recCanUse()) return recNoAccess("You don't have access to Recruitment");
  const admin = recAdmin(), tabs = REC_TABS.filter(([k]) => k !== "offers" || admin);
  const tab = tabs.some(([k]) => k === q.tab) ? q.tab : "openings";
  const jobs = S.rec.openings.filter((o) => recSeesJob(o));
  const apps = S.rec.applicants.filter((a) => recSeesApp(a));
  const ivs = recVisibleIvs();
  const counts = { openings: jobs.filter((o) => o.status === "Open").length, applicants: apps.filter((a) => REC_STAGES.includes(a.stage)).length, interviews: ivs.filter((x) => x.status === "Scheduled").length, offers: S.rec.offers.filter((o) => o.status === "Pending").length };
  const head = `<div class="pills rec-links"><button class="pill" data-act="goto" data-page="jobboard">${ic("globe")} ${t("Internal Job Board")}</button>
    ${isHR() ? `<button class="pill" data-act="goto" data-page="succession">${ic("perf")} ${t("Succession Planning")} <span class="chip rec-beta">${t("Beta")}</span></button>` : ""}</div>`;
  const intro = `<div class="banner info">${ic("info")} ${t("Recruitment screens weren't captured from ZenHR. This page follows ZenHR's style and its Job Applicant workflow states; behaviour marked \"simulated\" is invented for the demo.")}</div>`;
  const body = tab === "openings" ? recOpeningsTab(jobs) : tab === "applicants" ? recApplicantsTab(q, jobs, apps) : tab === "interviews" ? recInterviewsTab(ivs) : recOffersTab();
  const actions = !admin ? "" : tab === "openings" ? `<button class="btn primary" data-act="rec-job-new">${ic("plus")} ${t("Add Job Opening")}</button>`
    : tab === "applicants" ? `<button class="btn primary" data-act="rec-app-new" data-j="${esc(q.job || "")}">${ic("plus")} ${t("Add Applicant")}</button>`
    : tab === "interviews" ? `<button class="btn primary" data-act="rec-iv-new">${ic("calendar")} ${t("Schedule Interview")}</button>` : "";
  return head + classicCard({ title: "Recruitment", actions, intro, body,
    tabs: tabs.map(([k, l]) => ({ label: l, href: `#/recruitment?tab=${k}`, on: k === tab, count: counts[k] })) });
}
registerPage("recruitment", {
  label: "Recruitment", icon: "recruit", order: 3.5, match: ["jobboard", "succession"],
  visible: () => { try { recEnsure(); return recCanUse(); } catch (e) { return false; } },
  render: recPage,
});

/* ---------------------------- Job openings ---------------------------- */
function recOpeningsTab(jobs) {
  const admin = recAdmin();
  const rows = jobs.slice().sort((a, b) => (a.opened < b.opened ? 1 : -1)).map((o) => {
    const n = recAppsOf(o.id).filter((a) => recSeesApp(a)).length, pct = Math.min(100, Math.round(((o.filled || 0) / (o.count || 1)) * 100));
    return [
      `<a data-act="rec-job" data-j="${esc(o.id)}">${esc(t(o.title))}</a><small class="rec-sub">${o.reqId ? `${t("Vacancy request")} ${esc(o.serial || "")}` : t("Created directly")}</small>`,
      esc(t(o.dept)), esc(recBName(o.branch)),
      `<div class="rec-fill"><b>${o.filled || 0} / ${o.count}</b> <small>${t("positions filled")}</small><div class="progress"><i style="inline-size:${pct}%"></i></div></div>`,
      esc(recRange(o)), rchip(o.status), o.internal ? `${ic("check", 14)} ${t("Yes")}` : t("No"),
      `<a href="#/recruitment?tab=applicants&job=${encodeURIComponent(o.id)}">${n}</a>`, fmtDate(o.opened),
      `<span class="rec-links-inline"><a data-act="rec-job" data-j="${esc(o.id)}">${t("Details")}</a>${admin ? `<a data-act="rec-job-edit" data-j="${esc(o.id)}">${t("Edit")}</a>` : ""}<a href="#/recruitment?tab=applicants&job=${encodeURIComponent(o.id)}">${t("View applicants")}</a></span>`,
    ];
  });
  return dataTable(["Job title", "Department", "Branch", "Positions", "Salary range", "Status", "Published internally", "Applicants", "Opened", "Actions"], rows);
}
function recJobDrawer(id) {
  const o = recJob(id); if (!o || !recSeesJob(o)) return;
  const apps = recAppsOf(o.id).filter((a) => recSeesApp(a));
  const byStage = REC_ALL.map((s) => [s, apps.filter((a) => a.stage === s).length]).filter(([, n]) => n);
  const kv = [["Department", esc(t(o.dept))], ["Branch", esc(recBName(o.branch))], ["Hiring manager", o.hm && USERS[o.hm] ? esc(userName(o.hm)) : "—"],
    ["Positions", `${o.filled || 0} / ${o.count} ${t("positions filled")}`], ["Salary range", esc(recRange(o))], ["Published internally", t(o.internal ? "Yes" : "No")],
    ["Opened on", fmtDate(o.opened)], ["Source", o.reqId ? `${t("Approved vacancy request")} ${esc(o.serial || "")}` : t("Created directly")]];
  const body = `<dl class="kv">${kv.map(([k, v]) => `<dt>${t(k)}</dt><dd>${v}</dd>`).join("")}</dl>
    <div class="section-title">${t("Description")}</div><div class="box rec-pre">${esc(o.desc) || `<span class="muted">${t("No description")}</span>`}</div>
    <div class="section-title">${t("Applicants by stage")}</div>${byStage.length ? `<div class="rec-stagecounts">${byStage.map(([s, n]) => `${rchip(s)} <b>${n}</b>`).join("")}</div>` : `<div class="muted">${t("No applicants")}</div>`}`;
  openLayer(drawer({ id: "recJobDrawer", title: esc(t(o.title)), chipHtml: rchip(o.status), body,
    footer: `<a href="#/recruitment?tab=applicants&job=${encodeURIComponent(o.id)}" data-act="close">${t("View applicants")}</a><span class="grow"></span>${recAdmin() ? `<button class="btn" data-act="rec-job-edit" data-j="${esc(o.id)}">${t("Edit")}</button>` : ""}<button class="btn primary" data-act="close">${t("Close")}</button>` }));
}
function recJobForm(o = {}) {
  const b = o.branch || curBranch().code, cur = recBranch(b).currency;
  return `<div class="rec-scroll"><form class="form" id="recJobForm" novalidate>
    ${field("Job title", `<input name="title" value="${esc(o.title || "")}" placeholder="${esc(t("e.g. Staff Nurse"))}">`, true)}
    <div class="row2">${field("Department", `<select name="dept">${opts(REC_DEPTS(), o.dept)}</select>`, true)}${field("Branch", `<select name="branch">${opts(Object.values(BRANCHES).map((x) => [x.code, `${x.name} (${x.currency})`]), b, false)}</select>`, true)}</div>
    <div class="row2">${field("Hiring manager", `<select name="hm">${empOptions(activePeople(), o.hm)}</select>`)}${field("Number of positions", `<input type="number" min="1" name="count" value="${esc(o.count || 1)}">`, true)}</div>
    <div class="row2">${field("Salary from", `<input type="number" min="0" name="salMin" value="${esc(o.salMin ?? "")}">`, true, `<span data-rec-cur>${esc(cur)}</span> · ${t("Per month, in the branch currency")}`)}
      ${field("Salary to", `<input type="number" min="0" name="salMax" value="${esc(o.salMax ?? "")}">`, true, `<span data-rec-cur>${esc(cur)}</span>`)}</div>
    ${field("Description", `<textarea name="desc">${esc(o.desc || "")}</textarea>`)}
    <div class="row2">${field("Status", `<select name="status">${opts(REC_OPEN_STATUS.map((x) => [x, rt(x)]), o.status || "Open", false)}</select>`, true)}
      <div class="field"><label class="rec-check"><input type="checkbox" name="internal" ${o.internal ? "checked" : ""}> ${t("Publish on the Internal Job Board")}</label><div class="note">${t("Employees can see and apply for it.")}</div></div></div>
  </form></div>`;
}
function recJobModal(id) {
  if (!recAdmin()) return;
  const o = id ? recJob(id) : null;
  confirmModal({ title: t(o ? "Edit Job Opening" : "Add Job Opening"), wide: true, body: recJobForm(o || {}), okLabel: t("Save"),
    onOk: (m) => {
      const f = $("#recJobForm", m), h = formErrors(f), { v, bad, need } = h;
      need("title", "Job title"); need("dept", "Department"); need("branch", "Branch"); need("count", "Number of positions"); need("salMin", "Salary from"); need("salMax", "Salary to");
      if (v("count") && +v("count") < 1) bad("count", t("At least 1 position"));
      else if (o && +v("count") < (o.filled || 0)) bad("count", t("Positions can't be fewer than those already filled"));
      if (v("salMin") && +v("salMin") <= 0) bad("salMin", t("Amount must be more than 0"));
      if (v("salMax") && +v("salMax") <= 0) bad("salMax", t("Amount must be more than 0"));
      if (v("salMin") && v("salMax") && +v("salMin") > +v("salMax")) bad("salMin", t("Salary from can't be more than salary to"));
      if (h.errors.length) return false;
      const internal = f.elements.internal.checked;
      const d = { title: v("title"), dept: v("dept"), branch: v("branch"), hm: v("hm"), count: +v("count"), salMin: +v("salMin"), salMax: +v("salMax"), desc: v("desc"), status: v("status"), internal };
      if (o) {
        if (internal && !o.internal) d.publishedAt = todayIso(); // newly published: employees get a dashboard task
        if (d.hm && d.hm !== o.hm && d.hm !== me()) notify(d.hm, `${t("A new job opening was assigned to you as hiring manager")}: ${d.title}`, null, "#/recruitment?tab=openings");
        Object.assign(o, d);
      } else {
        const n = { id: uid("job"), ...d, filled: 0, opened: todayIso(), createdBy: me(), publishedAt: internal ? todayIso() : "" };
        S.rec.openings.push(n);
        if (d.hm && d.hm !== me()) notify(d.hm, `${t("A new job opening was assigned to you as hiring manager")}: ${d.title}`, null, "#/recruitment?tab=openings");
      }
      save(); closeLayer(); render(); toast(t(o ? "Job opening saved" : "Job opening added"));
    } });
}

/* ---------------------------- Applicants (pipeline) ---------------------------- */
function recApplicantsTab(q, jobs, apps) {
  const job = jobs.some((o) => o.id === q.job) ? q.job : "";
  const list = apps.filter((a) => !job || a.openingId === job);
  const filter = `<div class="filters"><label class="fchip">${t("Job opening")}: <select data-rec-job>${`<option value="">${t("All openings")}</option>`}${jobs.map((o) => `<option value="${esc(o.id)}" ${o.id === job ? "selected" : ""}>${esc(t(o.title))}</option>`).join("")}</select></label>
    <span class="muted">${list.length} ${t("Applicants")}</span></div>`;
  const cols = REC_ALL.map((s) => {
    const cards = list.filter((a) => a.stage === s).sort((x, y) => y.appliedAt - x.appliedAt);
    return `<div class="rec-col"><h4>${rchip(s)} <span class="rec-n">${cards.length}</span></h4>${cards.map(recCard).join("") || `<div class="rec-empty">—</div>`}</div>`;
  }).join("");
  return `${filter}<div class="rec-board">${cols}</div>`;
}
function recCard(a) {
  const o = recJob(a.openingId), admin = recAdmin(), avg = recAvg(a), i = REC_STAGES.indexOf(a.stage);
  const btns = !admin ? "" : a.stage === "Rejected" ? `<button class="btn text" data-act="rec-restore" data-a="${a.id}">${t("Restore")}</button>`
    : a.stage === "Hired" ? "" : `<button class="rec-mini rec-flip" data-act="rec-prev" data-a="${a.id}" title="${esc(t("Move back"))}" ${i <= 0 ? "disabled" : ""}>‹</button>
      <button class="rec-mini rec-flip" data-act="rec-next" data-a="${a.id}" title="${esc(recNextLabel(a))}" ${recNextLabel(a) ? "" : "disabled"}>›</button>
      <span class="grow"></span><button class="rec-mini rec-no" data-act="rec-reject" data-a="${a.id}" title="${esc(t("Reject"))}">✕</button>`;
  return `<div class="rec-card"><div class="rec-card-top" data-act="rec-app" data-a="${a.id}">${recAv(a.name)}<div><b>${esc(a.name)}</b><small>${esc(t(o?.title || ""))}</small></div></div>
    <div class="rec-meta"><span class="rec-src">${esc(t(a.source))}</span>${avg != null ? recStars(avg) : ""}${a.cv ? `<span title="${esc(a.cv)}">${ic("file", 13)}</span>` : ""}</div>
    ${btns ? `<div class="rec-card-btns">${btns}</div>` : ""}</div>`;
}
function recNextLabel(a) {
  const of = recOfferOf(a);
  return { "Applied": t("Shortlist"), "Shortlisted": t("Schedule interview"), "Interview Scheduled": t("Mark interview completed"), "Interview Completed": t("Mark as selected"),
    "Selected": !of ? t("Make offer") : of.status === "Pending" ? t("Mark offer accepted") : t("Hire") }[a.stage] || "";
}
function recSetStage(a, stage) {
  if (a.stage === stage) return;
  a.prev = a.stage; a.stage = stage; recLog(a, "Stage changed to", stage);
  const o = recJob(a.openingId);
  if (a.userKey) notify(a.userKey, `${t("Your application for")} ${t(o?.title || "")}: ${rt(stage)}`, null, "#/jobboard");
}
// Cancels open interviews (and tells the interviewers) when the applicant leaves the interview stage.
function recCancelIvs(a) {
  S.rec.interviews.filter((x) => x.applicantId === a.id && x.status === "Scheduled").forEach((x) => {
    x.status = "Cancelled"; x.interviewers.forEach((u) => notify(u, `${t("Interview")}: ${a.name} (${fmtDateTime(new Date(x.at))}) ${t("was cancelled")}.`, null, "#/recruitment?tab=interviews"));
    recLog(a, "Interview cancelled", fmtDateTime(new Date(x.at)));
  });
}
function recWithdrawOffer(a) { const of = recOfferOf(a); if (of) { of.status = "Withdrawn"; recLog(a, "Offer withdrawn"); } }
function recRefresh(aId) { const reopen = !!$("#recAppDrawer"); save(); render(); if (reopen && aId) recAppDrawer(aId); }

function recNext(a) {
  if (!recAdmin()) return;
  if (a.stage === "Applied") { recSetStage(a, "Shortlisted"); recRefresh(a.id); toast(t("Stage updated")); return; }
  if (a.stage === "Shortlisted") return recIvModal(a.id);
  if (a.stage === "Interview Scheduled") {
    S.rec.interviews.filter((x) => x.applicantId === a.id && x.status === "Scheduled").forEach((x) => (x.status = "Completed"));
    recSetStage(a, "Interview Completed"); recRefresh(a.id); toast(t("Stage updated")); return;
  }
  if (a.stage === "Interview Completed") { recSetStage(a, "Selected"); recRefresh(a.id); toast(t("Stage updated")); return; }
  if (a.stage === "Selected") { const of = recOfferOf(a); if (!of) return recOfferModal(a.id); if (of.status === "Pending") return recAccept(of); return recHire(a); }
}
function recPrev(a) {
  if (!recAdmin()) return;
  const i = REC_STAGES.indexOf(a.stage); if (i <= 0) return;
  if (a.stage === "Interview Scheduled") recCancelIvs(a);
  if (a.stage === "Selected") recWithdrawOffer(a);
  recSetStage(a, REC_STAGES[i - 1]); recRefresh(a.id); toast(t("Stage updated"));
}
function recReject(a) {
  if (!recAdmin()) return;
  confirmModal({ title: `${t("Reject applicant")}: ${esc(a.name)}`, body: `<form class="form" id="recRejForm" novalidate>${field("Reason", `<textarea name="reason"></textarea>`, false, t("Reason optional, as in ZenHR"))}</form>`,
    okLabel: t("Reject"), okClass: "danger",
    onOk: (m) => {
      const reason = $("#recRejForm", m).elements.reason.value.trim();
      recCancelIvs(a); recWithdrawOffer(a);
      a.rejectReason = reason; recSetStage(a, "Rejected"); if (reason) a.log[0].arg = `${t("Rejected")} — ${reason}`;
      recRefresh(a.id); toast(t("Applicant rejected"));
    } });
}
function recRestore(a) {
  if (!recAdmin() || a.stage !== "Rejected") return;
  const back = a.prev === "Interview Scheduled" ? "Shortlisted" : REC_STAGES.includes(a.prev) ? a.prev : "Applied";
  a.rejectReason = ""; recSetStage(a, back); recRefresh(a.id); toast(t("Applicant restored"));
}

function recAppForm(a = {}, jobId = "") {
  const jobs = S.rec.openings.filter((o) => o.status !== "Closed" || o.id === a.openingId);
  return `<div class="rec-scroll"><form class="form" id="recAppForm" novalidate>
    ${field("Job opening", `<select name="job">${opts(jobs.map((o) => [o.id, `${t(o.title)} (${recBName(o.branch)})`]), a.openingId || jobId)}</select>`, true)}
    ${field("Full name", `<input name="name" value="${esc(a.name || "")}">`, true)}
    <div class="row2">${field("Email", `<input type="email" name="email" dir="ltr" value="${esc(a.email || "")}">`, true)}${field("Phone", `<input name="phone" dir="ltr" value="${esc(a.phone || "")}">`, true)}</div>
    <div class="row2">${field("Source", `<select name="source">${opts(REC_SOURCES, a.source)}</select>`, true)}${field("Nationality", `<select name="nat">${opts(REC_NATS, a.nationality)}</select>`, true)}${field("Gender", `<select name="gender">${opts(["Male", "Female"], a.gender)}</select>`, true)}</div>
    ${field("CV", `<input type="file" name="cv" accept=".pdf,.doc,.docx">`, false, `${t("Only the file name is kept in this offline demo.")}${a.cv ? ` ${t("Current file")}: ${esc(a.cv)}` : ""}`)}
    ${field("Notes", `<textarea name="notes">${esc(a.notes || "")}</textarea>`)}
  </form></div>`;
}
function recAppModal(id, jobId) {
  if (!recAdmin()) return;
  const a = id ? recApp(id) : null;
  confirmModal({ title: t(a ? "Edit Applicant" : "Add Applicant"), wide: true, body: recAppForm(a || {}, jobId), okLabel: t("Save"),
    onOk: (m) => {
      const f = $("#recAppForm", m), h = formErrors(f), { v, bad, need } = h;
      need("job", "Job opening"); need("name", "Full name"); need("email", "Email"); need("phone", "Phone"); need("source", "Source"); need("nat", "Nationality"); need("gender", "Gender");
      if (v("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) bad("email", t("Email is invalid"));
      else if (v("email") && S.rec.applicants.some((x) => x !== a && x.openingId === v("job") && x.email.toLowerCase() === v("email").toLowerCase())) bad("email", t("This person already applied for this opening"));
      if (v("phone") && !/^\+?[\d\s-]{8,}$/.test(v("phone"))) bad("phone", t("Phone number is invalid"));
      if (h.errors.length) return false;
      const cv = f.elements.cv.files?.[0]?.name;
      const d = { openingId: v("job"), name: v("name"), email: v("email"), phone: v("phone"), source: v("source"), nationality: v("nat"), gender: v("gender"), notes: v("notes") };
      if (a) { Object.assign(a, d); if (cv) a.cv = cv; recLog(a, "Details edited"); }
      else { const n = { id: uid("app"), ...d, cv: cv || "", stage: "Applied", appliedAt: now(), feedback: [], log: [], rejectReason: "", prev: "" }; recLog(n, "Applicant added to the pipeline"); S.rec.applicants.push(n); }
      const reopen = a && $("#recAppDrawer"); save(); render(); if (reopen) recAppDrawer(a.id);
      toast(t(a ? "Applicant saved" : "Applicant added"));
    } });
}

function recAppDrawer(id) {
  const a = recApp(id); if (!a || !recSeesApp(a)) return;
  const o = recJob(a.openingId), admin = recAdmin(), i = REC_STAGES.indexOf(a.stage), of = recOfferOf(a) || S.rec.offers.filter((x) => x.applicantId === a.id).slice(-1)[0];
  const bar = `<div class="steps-bar">${REC_STAGES.map((s, k) => `<div class="s ${a.stage === "Hired" || k < i ? "done" : k === i ? "now" : ""}"><b>${k + 1}. ${esc(rt(s))}</b></div>`).join("")}</div>`;
  const banner = a.stage === "Rejected" ? `<div class="banner risk">${ic("x")} ${t("Rejected:")} ${a.rejectReason ? esc(t(a.rejectReason)) : `<i>${t("no reason given")}</i>`}</div>`
    : a.stage === "Hired" ? `<div class="banner info">${ic("check")} ${t("Hired")}${a.hiredAt ? ` · ${fmtDate(a.hiredAt)}` : ""}${recHiredKey(a) ? ` · <a href="#/employees?id=${encodeURIComponent(recHiredKey(a))}" data-act="close">${t("Open profile")}</a>` : ""}</div>` : "";
  const kv = [["Job opening", `${esc(t(o?.title || "—"))} · ${esc(recBName(o?.branch))}`], ["Email", `<span dir="ltr">${esc(a.email)}</span>`], ["Phone", `<span dir="ltr">${esc(a.phone || "—")}</span>`],
    ["Source", esc(t(a.source))], ["Nationality", esc(t(a.nationality || "—"))], ["Gender", esc(t(a.gender || "—"))], ["Applied on", fmtDate(a.appliedAt)],
    ["CV", a.cv ? `${ic("file", 14)} ${esc(a.cv)}` : `<span class="muted">${t("No CV")}</span>`]];
  if (a.userKey && USERS[a.userKey]) kv.push(["Internal employee", empCell(a.userKey)]);
  const ivs = recIvsOf(a).map((x) => {
    const fb = (a.feedback || []).filter((f) => f.ivId === x.id);
    return `<div class="box rec-iv"><div class="rec-iv-head"><b>${fmtDateTime(new Date(x.at))}</b>${rchip(x.status)}<span class="grow"></span>
      ${recCanFeedback(x) ? `<button class="btn text" data-act="rec-fb" data-iv="${x.id}">${t(fb.some((f) => f.by === me()) ? "Edit feedback" : "Add feedback")}</button>` : ""}</div>
      <small class="muted">${t(x.mode)} · ${esc(x.location)} · ${t("Interviewers")}: ${x.interviewers.map((u) => esc(userName(u))).join(", ")}</small>
      ${fb.length ? fb.map((f) => `<div class="rec-fb">${avatar(f.by, "sm")}<div><b>${esc(userName(f.by))}</b> ${recStars(f.score)}<div>${esc(f.text) || ""}</div><small class="muted">${fmtDateTime(f.at)}</small></div></div>`).join("") : `<div class="muted rec-small">${t("No feedback yet")}</div>`}</div>`;
  }).join("");
  const avg = recAvg(a);
  const offer = !admin ? `<div class="muted rec-small">${ic("lock", 13)} ${t("Salary offers are visible to HR only.")}</div>`
    : of ? `<div class="box"><dl class="kv">${[["Basic salary", recMoney(of.basic, o?.branch)], ["Housing allowance", recMoney(of.housing, o?.branch)], ["Transportation allowance", recMoney(of.transport, o?.branch)],
        ["Total monthly salary", `<b>${recMoney(of.basic + of.housing + of.transport, o?.branch)}</b>`], ["Start date", fmtDate(of.start)], ["Status", rchip(of.status)]].map(([k, v]) => `<dt>${t(k)}</dt><dd>${v}</dd>`).join("")}</dl></div>`
    : `<div class="muted rec-small">—</div>`;
  const log = (a.log || []).slice(0, 12).map((l) => `<div class="step"><div class="who"><b>${recLogText(l)}</b><small>${esc(recWho(l.by))} · ${fmtDateTime(l.at)}</small></div></div>`).join("");
  const body = `<div class="emp-card">${recAv(a.name, "")}<div><b>${esc(a.name)}</b><small>${esc(t(o?.title || ""))}${avg != null ? ` · ${t("Average score")} ${avg.toFixed(1)} ${recStars(avg)}` : ""}</small></div></div>
    ${bar}${banner}<div class="section-title">${t("Details")}</div><dl class="kv">${kv.map(([k, v]) => `<dt>${t(k)}</dt><dd>${v}</dd>`).join("")}</dl>
    <div class="section-title">${t("Notes")}</div><div class="box rec-pre">${esc(a.notes) || "—"}</div>
    <div class="section-title">${t("Interview feedback")}</div>${ivs || `<div class="muted rec-small">${t("No interviews yet")}</div>`}
    <div class="section-title">${t("Offer")}</div>${offer}
    <div class="section-title">${t("Activity")}</div><div class="cycle">${log}</div>`;
  let footer = `<button class="btn" data-act="close">${t("Close")}</button><span class="grow"></span>`;
  if (admin && !["Hired", "Rejected"].includes(a.stage)) {
    footer += `<button class="btn text danger" data-act="rec-reject" data-a="${a.id}">${t("Reject")}</button><button class="btn" data-act="rec-app-edit" data-a="${a.id}">${t("Edit")}</button>`;
    if (i > 0) footer += `<button class="btn" data-act="rec-prev" data-a="${a.id}">${t("Move back")}</button>`;
    if (recNextLabel(a)) footer += `<button class="btn primary" data-act="rec-next" data-a="${a.id}">${esc(recNextLabel(a))}</button>`;
  }
  if (admin && a.stage === "Rejected") footer += `<button class="btn primary" data-act="rec-restore" data-a="${a.id}">${t("Restore")}</button>`;
  openLayer(drawer({ id: "recAppDrawer", title: t("Applicant"), chipHtml: rchip(a.stage), body, footer }));
}
// The employee created from this applicant in the onboarding wizard (matched by email), if any.
const recHiredKey = (a) => a.userKey || Object.keys(USERS).find((k) => (USERS[k].email || "").toLowerCase() === (a.email || "").toLowerCase()) || "";

/* ---------------------------- Interviews ---------------------------- */
function recVisibleIvs() {
  return S.rec.interviews.filter((x) => { const a = recApp(x.applicantId); return a && (recAdmin() || x.interviewers.includes(me()) || recSeesApp(a)); });
}
function recInterviewsTab(ivs) {
  const rows = ivs.slice().sort((x, y) => (x.at < y.at ? 1 : -1)).map((x) => {
    const a = recApp(x.applicantId), o = recJob(a.openingId), fb = (a.feedback || []).filter((f) => f.ivId === x.id);
    const acts = [];
    if (recCanFeedback(x)) acts.push(`<a data-act="rec-fb" data-iv="${x.id}">${t(fb.some((f) => f.by === me()) ? "Edit feedback" : "Add feedback")}</a>`);
    else if (x.status === "Scheduled" && x.interviewers.includes(me())) acts.push(`<span class="muted">${t("After the interview")}</span>`);
    if (recAdmin() && x.status === "Scheduled") acts.push(`<a data-act="rec-iv-done" data-iv="${x.id}">${t("Mark completed")}</a>`, `<a class="rec-danger" data-act="rec-iv-cancel" data-iv="${x.id}">${t("Cancel interview")}</a>`);
    return [`<a data-act="rec-app" data-a="${a.id}">${esc(a.name)}</a>`, esc(t(o?.title || "")), `${fmtDateTime(new Date(x.at))}${recIvTime(x) > now() && x.status === "Scheduled" ? ` <span class="chip s-info">${t("Upcoming")}</span>` : ""}`,
      x.interviewers.map((u) => esc(userName(u))).join(", "), `${t(x.mode)} · ${esc(x.location)}`, rchip(x.status), `${fb.length} / ${x.interviewers.length} ${t("given")}`, `<span class="rec-links-inline">${acts.join("")}</span>`];
  });
  return `${recAdmin() ? "" : `<div class="note rec-small">${t("Only your own interviews are shown.")}</div>`}${dataTable(["Applicant", "Job opening", "Date & time", "Interviewers", "Where", "Status", "Feedback", "Actions"], rows, "No interviews")}`;
}
function recIvModal(appId) {
  if (!recAdmin()) return;
  const cands = S.rec.applicants.filter((a) => ["Applied", "Shortlisted", "Interview Scheduled", "Interview Completed"].includes(a.stage));
  const people = activePeople();
  const body = `<div class="rec-scroll"><form class="form" id="recIvForm" novalidate>
    ${field("Applicant", `<select name="app">${opts(cands.map((a) => [a.id, `${a.name} — ${t(recJob(a.openingId)?.title || "")}`]), appId)}</select>`, true)}
    <div class="row2">${field("Date", `<input type="date" name="date" min="${todayIso()}" value="${relIso(1)}">`, true)}${field("Time", `<input type="time" name="time" value="10:00">`, true)}</div>
    <div class="field"><label>${t("Interviewers")}<i>*</i></label><div class="rec-checks">${people.map((u) => `<label class="rec-check"><input type="checkbox" name="iv" value="${u}" ${u === me() ? "checked" : ""}> ${esc(userName(u))} <small class="muted">${esc(t(USERS[u].title))}</small></label>`).join("")}</div></div>
    <div class="row2">${field("Where", `<select name="mode">${opts(["In person", "Online"], "In person", false)}</select>`, true)}${field("Location or meeting link", `<input name="loc">`, true)}</div>
    <div class="note">${t("Interviewers are notified in ZenHR (simulated here with the bell).")}</div></form></div>`;
  confirmModal({ title: t("Schedule Interview"), wide: true, body, okLabel: t("Schedule interview"),
    onOk: (m) => {
      const f = $("#recIvForm", m), h = formErrors(f), { v, bad, need } = h;
      need("app", "Applicant"); need("date", "Date"); need("time", "Time"); need("mode", "Where"); need("loc", "Location or meeting link");
      if (v("date") && v("date") < todayIso()) bad("date", t("Date can't be in the past"));
      const who = $$("input[name=iv]:checked", f).map((x) => x.value);
      if (!who.length) bad("iv", t("Choose at least one interviewer"));
      if (h.errors.length) return false;
      const a = recApp(v("app")), at = `${v("date")}T${v("time")}`;
      S.rec.interviews.push({ id: uid("iv"), applicantId: a.id, at, interviewers: who, mode: v("mode"), location: v("loc"), status: "Scheduled", createdBy: me(), createdAt: now() });
      who.forEach((u) => notify(u, `${t("You were added as an interviewer for")} ${a.name} (${t(recJob(a.openingId)?.title || "")}) — ${fmtDateTime(new Date(at))}.`, null, "#/recruitment?tab=interviews"));
      recLog(a, "Interview scheduled", fmtDateTime(new Date(at)));
      if (REC_STAGES.indexOf(a.stage) < 2) recSetStage(a, "Interview Scheduled");
      recRefresh(a.id); toast(t("Interview scheduled"));
    } });
}
function recFbModal(ivId) {
  const x = recIv(ivId); if (!x || !recCanFeedback(x)) return;
  const a = recApp(x.applicantId), mine = (a.feedback || []).find((f) => f.ivId === x.id && f.by === me());
  confirmModal({ title: `${t("Interview feedback")}: ${esc(a.name)}`, text: `${fmtDateTime(new Date(x.at))} · ${esc(t(recJob(a.openingId)?.title || ""))}`,
    body: `<form class="form" id="recFbForm" novalidate>${field("Score", `<select name="score">${opts(REC_SCORES, mine?.score)}</select>`, true, t("One score from 1 to 5 per interviewer."))}${field("Comment", `<textarea name="text">${esc(mine?.text || "")}</textarea>`)}</form>`,
    okLabel: t("Save"),
    onOk: (m) => {
      const f = $("#recFbForm", m), h = formErrors(f); h.need("score", "Score"); if (h.errors.length) return false;
      a.feedback = (a.feedback || []).filter((y) => !(y.ivId === x.id && y.by === me()));
      a.feedback.push({ ivId: x.id, by: me(), score: +h.v("score"), text: h.v("text"), at: now() });
      recLog(a, "Feedback added", `${h.v("score")} / 5`);
      // Once every interviewer has scored, the interview is complete (simulated rule).
      if (x.status === "Scheduled" && x.interviewers.every((u) => a.feedback.some((y) => y.ivId === x.id && y.by === u))) {
        x.status = "Completed"; recLog(a, "Interview completed");
        if (a.stage === "Interview Scheduled") recSetStage(a, "Interview Completed");
      }
      recRefresh(a.id); toast(t("Feedback added"));
    } });
}

/* ---------------------------- Offers + hire ---------------------------- */
function recOffersTab() {
  const rows = S.rec.offers.slice().sort((x, y) => y.createdAt - x.createdAt).map((of) => {
    const a = recApp(of.applicantId), o = recJob(a?.openingId) || {}, b = o.branch;
    const acts = of.status === "Pending" ? `<a data-act="rec-accept" data-o="${of.id}">${t("Mark offer accepted")}</a><a class="rec-danger" data-act="rec-decline" data-o="${of.id}">${t("Mark declined")}</a>`
      : of.status === "Accepted" && a.stage !== "Hired" ? `<a data-act="rec-hire" data-a="${a.id}">${t("Hire")}</a>`
      : a?.stage === "Hired" && recHiredKey(a) ? `<a href="#/employees?id=${encodeURIComponent(recHiredKey(a))}">${t("Open profile")}</a>` : "";
    return [`<a data-act="rec-app" data-a="${a.id}">${esc(a.name)}</a>`, esc(t(o.title || "")), esc(recBName(b)), recMoney(of.basic, b), recMoney(of.housing, b), recMoney(of.transport, b),
      `<b>${recMoney(of.basic + of.housing + of.transport, b)}</b>`, fmtDate(of.start), rchip(of.status), `<span class="rec-links-inline">${acts}</span>`];
  });
  const waiting = S.rec.applicants.filter((a) => a.stage === "Selected" && !recOfferOf(a));
  return `${waiting.length ? `<div class="banner warn">${ic("info")} ${t("Selected applicants without an offer")}: ${waiting.map((a) => `<a data-act="rec-offer" data-a="${a.id}">${esc(a.name)}</a>`).join(", ")}</div>` : ""}
    ${dataTable(["Applicant", "Job opening", "Branch", "Basic salary", "Housing allowance", "Transportation allowance", "Total", "Start date", "Status", "Actions"], rows, "No offers yet")}`;
}
function recOfferModal(appId) {
  if (!recAdmin()) return;
  const a = recApp(appId); if (!a) return;
  if (a.stage !== "Selected") return toast(t("Only selected applicants can get an offer"), true);
  const o = recJob(a.openingId), b = o.branch, cur = recBranch(b).currency;
  const body = `<form class="form" id="recOfferForm" novalidate><div class="info">${esc(t(o.title))} · ${esc(recBName(b))} · ${t("Salary range")}: ${esc(recRange(o))}</div>
    <div class="row2">${field(`${t("Basic salary")} (${cur})`, `<input type="number" min="0" name="basic" value="${o.salMin || ""}">`, true)}${field(`${t("Housing allowance")} (${cur})`, `<input type="number" min="0" name="housing" value="0">`)}</div>
    <div class="row2">${field(`${t("Transportation allowance")} (${cur})`, `<input type="number" min="0" name="transport" value="0">`)}${field("Start date", `<input type="date" name="start" min="${todayIso()}" value="${relIso(30)}">`, true)}</div>
    <div class="field calc"><span>${t("Total monthly salary")}</span><b data-rec-total data-b="${b}">—</b></div><div data-rec-range-warn data-min="${o.salMin || 0}" data-max="${o.salMax || 0}"></div></form>`;
  const el = confirmModal({ title: `${t("Make Offer")}: ${esc(a.name)}`, wide: true, body, okLabel: t("Make offer"),
    onOk: (m) => {
      const f = $("#recOfferForm", m), h = formErrors(f), { v, bad, need } = h;
      need("basic", "Basic salary"); need("start", "Start date");
      if (v("basic") && +v("basic") <= 0) bad("basic", t("Amount must be more than 0"));
      if (+v("housing") < 0) bad("housing", t("Amount must be 0 or more"));
      if (+v("transport") < 0) bad("transport", t("Amount must be 0 or more"));
      if (v("start") && v("start") < todayIso()) bad("start", t("Start date can't be in the past"));
      if (h.errors.length) return false;
      S.rec.offers.push({ id: uid("of"), applicantId: a.id, basic: +v("basic"), housing: +v("housing") || 0, transport: +v("transport") || 0, start: v("start"), status: "Pending", by: me(), createdAt: now() });
      recLog(a, "Offer made"); recRefresh(a.id); toast(t("Offer made"));
    } });
  recOfferCalc($("#recOfferForm", el));
}
function recOfferCalc(f) {
  if (!f) return;
  const tot = $("[data-rec-total]", f), w = $("[data-rec-range-warn]", f), basic = +f.elements.basic.value || 0;
  tot.textContent = recMoney(basic + (+f.elements.housing.value || 0) + (+f.elements.transport.value || 0), tot.dataset.b);
  const out = basic > 0 && (basic < +w.dataset.min || (+w.dataset.max && basic > +w.dataset.max));
  w.innerHTML = out ? `<div class="banner warn">${ic("warn")} ${t("The basic salary is outside the opening's salary range.")}</div>` : "";
}
function recAccept(of) {
  if (!recAdmin()) return;
  const a = recApp(of.applicantId); of.status = "Accepted"; of.decidedAt = now(); recLog(a, "Offer accepted by the applicant"); recRefresh(a.id); toast(t("Offer accepted"));
}
function recDecline(of) {
  if (!recAdmin()) return;
  const a = recApp(of.applicantId);
  confirmModal({ title: t("Mark offer declined?"), text: t("The applicant moves to Rejected with the reason \"Offer declined\"."), okLabel: t("Mark declined"), okClass: "danger",
    onOk: () => { of.status = "Declined"; of.decidedAt = now(); recLog(a, "Offer declined by the applicant"); a.rejectReason = "Offer declined"; recSetStage(a, "Rejected"); recRefresh(a.id); toast(t("Offer declined")); } });
}
function recHire(a) {
  if (!recAdmin()) return toast(t("Only HR can hire"), true);
  const of = recOfferOf(a), o = recJob(a.openingId);
  if (!of || of.status !== "Accepted") return;
  const internal = !!(a.userKey && USERS[a.userKey]);
  confirmModal({ title: `${t("Hire applicant")}: ${esc(a.name)}`,
    text: t(internal ? "This is an internal applicant (already an employee). Simulated: the move is recorded here; update the job information on the employee's profile."
      : "The Add New Employee wizard opens pre-filled with this applicant and the accepted offer. Simulated: the applicant is marked Hired and the opening's filled count goes up now, when you click Hire."),
    okLabel: t(internal ? "Record internal move" : "Continue to Add New Employee"),
    onOk: () => {
      a.stage = "Hired"; a.prev = "Selected"; a.hiredAt = now(); recLog(a, "Applicant marked as hired");
      o.filled = (o.filled || 0) + 1;
      const full = o.filled >= o.count; if (full) o.status = "Closed";
      if (a.userKey) notify(a.userKey, `${t("Your application for")} ${t(o.title)}: ${t("Hired")}`, null, "#/jobboard");
      save(); closeLayer();
      if (internal || typeof window.pplStartHire !== "function") { render(); toast(t(internal ? "Internal move recorded" : "Applicant marked as hired")); return; }
      const [first, ...rest] = a.name.trim().split(/\s+/);
      window.pplStartHire({ first, last: rest.join(" ") || first, email: a.email, mobile: a.phone, title: o.title.split(" – ")[0].trim(), dept: o.dept, branch: o.branch,
        dm: o.hm || "", nationality: a.nationality, gender: a.gender, basic: String(of.basic), housing: String(of.housing), transport: String(of.transport), firstDay: of.start, source: "Recruitment" });
      if (full) setTimeout(() => toast(t("All positions are filled; the opening was closed.")), 50);
    } });
}

/* ===================================================================== */
/* Internal Job Board (employees)                                         */
/* ===================================================================== */
registerPage("jobboard", {
  label: "Internal Job Board", nav: false,
  render: () => {
    recEnsure();
    const u = me(), list = S.rec.openings.filter((o) => o.internal && o.status === "Open");
    const mine = S.rec.applicants.filter((a) => a.userKey === u);
    const cards = list.map((o) => {
      const app = mine.find((a) => a.openingId === o.id), left = Math.max(0, o.count - (o.filled || 0));
      const btn = app ? `${t("Status")}: ${rchip(app.stage)}` : o.hm === u ? `<span class="muted">${t("You're the hiring manager")}</span>` : `<button class="btn primary" data-act="rec-apply" data-j="${esc(o.id)}">${rt("Apply")}</button>`;
      return `<div class="tile rec-job"><div class="rec-job-head">${ic("recruit", 20)}<div><b>${esc(t(o.title))}</b><small>${esc(t(o.dept))} · ${esc(recBName(o.branch))} · ${left} ${t("positions open")}</small></div></div>
        <p class="rec-pre">${esc(o.desc) || `<span class="muted">${t("No description")}</span>`}</p><div class="rec-job-foot"><small class="muted">${t("Opened on")} ${fmtDate(o.publishedAt || o.opened)}</small><span class="grow"></span>${btn}</div></div>`;
    }).join("");
    const rows = mine.map((a) => { const o = recJob(a.openingId) || {}; return [esc(t(o.title || "")), esc(recBName(o.branch)), fmtDate(a.appliedAt), rchip(a.stage)]; });
    return `${recCanUse() ? `<div class="pills"><button class="pill" data-act="goto" data-page="recruitment">${t("Back to Recruitment")}</button></div>` : ""}
      <section class="glass"><div class="panel-head"><h3>${t("Open positions")} (${list.length})</h3><small class="muted">${t("Openings published internally by HR.")}</small></div>
        ${list.length ? `<div class="rec-jobs">${cards}</div>` : `<div class="tile empty-state">${ic("recruit", 34)}<b>${t("No internal openings right now.")}</b></div>`}</section>
      ${classicCard({ title: "My applications", intro: `<div class="note rec-small">${t("You can see the status of your own applications only. HR and the hiring manager see the details.")}</div>`,
        body: dataTable(["Job opening", "Branch", "Applied on", "Status"], rows, "You haven't applied for any internal opening.") })}`;
  },
});
function recApplyModal(jobId) {
  const o = recJob(jobId), u = me();
  if (!o || !o.internal || o.status !== "Open") return toast(t("This opening is no longer open"), true);
  if (S.rec.applicants.some((a) => a.openingId === o.id && a.userKey === u)) return toast(t("You already applied for this opening"), true);
  confirmModal({ title: `${t("Apply for")} ${esc(t(o.title))}`, text: `${esc(t(o.dept))} · ${esc(recBName(o.branch))}`,
    body: `<form class="form" id="recApplyForm" novalidate>${field("CV", `<input type="file" name="cv" accept=".pdf,.doc,.docx">`, false, t("Only the file name is kept in this offline demo."))}${field("Why are you interested? (optional)", `<textarea name="notes"></textarea>`)}</form>`,
    okLabel: rt("Apply"),
    onOk: (m) => {
      const f = $("#recApplyForm", m), U = USERS[u];
      const a = { id: uid("app"), openingId: o.id, name: U.name, email: U.email || "", phone: S.empProfile?.[u]?.mobile || "", source: "Internal", userKey: u, stage: "Applied",
        nationality: U.nationality, gender: U.gender, cv: f.elements.cv.files?.[0]?.name || "", notes: f.elements.notes.value.trim(), appliedAt: now(), feedback: [], log: [], rejectReason: "", prev: "" };
      recLog(a, "Applied through the Internal Job Board"); S.rec.applicants.push(a);
      const link = `#/recruitment?tab=applicants&job=${encodeURIComponent(o.id)}`;
      new Set([roleHolder("hr", "salim", ["super"]), o.hm].filter((x) => x && x !== u)).forEach((to) => notify(to, `${t("New internal application")}: ${U.name} ${t("for")} ${t(o.title)}`, null, link));
      save(); render(); toast(t("Application sent"));
    } });
}

/* ===================================================================== */
/* Succession Planning (beta)                                             */
/* ===================================================================== */
// Final score of the latest closed evaluation cycle (performance.js); null if the module or score isn't there.
function recPerfScore(u) {
  try {
    if (!S.perf?.cycles || typeof perfFinal !== "function" || typeof perfTpl !== "function") return null;
    const c = S.perf.cycles.filter((x) => x.status === "Closed" && x.evals?.[u]).sort((x, y) => y.year - x.year)[0];
    if (!c) return null;
    const v = perfFinal(c.evals[u], perfTpl(c));
    return v == null || isNaN(v) ? null : +v;
  } catch (e) { return null; }
}
const recBand = (s) => (s < 2.75 ? 0 : s < 3.75 ? 1 : 2);
// 9-box labels: [potential][performance], potential 2 = High.
const REC_NINE = [["Talent risk", "Effective employee", "Trusted professional"], ["Inconsistent player", "Core player", "High performer"], ["Rough diamond", "High potential", "Future leader"]];
registerPage("succession", {
  label: "Succession Planning", nav: false,
  render: () => {
    recEnsure();
    if (!isHR()) return `<section class="classic rec-access">${ic("lock", 34)}<h2>${t("You don't have access to this page")}</h2><p class="muted">${t("Only HR can open Succession Planning.")}</p><button class="btn primary" data-act="goto" data-page="dashboard">${t("Back to Home Page")}</button></section>`;
    const P = S.rec.succession;
    const kpis = [["Key positions", P.length], ["With a ready-now successor", P.filter((p) => p.successors.some((s) => s.r === "Ready now")).length],
      ["High risk of loss", P.filter((p) => p.risk === "High").length], ["No successor", P.filter((p) => !p.successors.length).length]];
    const rows = P.map((p) => [`<b>${esc(t(p.position))}</b>`, USERS[p.holder] ? empCell(p.holder) : "—", rchip(p.risk), rchip(p.impact),
      p.successors.length ? `<div class="rec-succ">${p.successors.map((s, k) => `<span class="rec-succ-item">${avatar(s.u, "sm")} ${esc(userName(s.u))} ${rchip(s.r)}<button class="rec-mini rec-no" data-act="rec-succ-del" data-k="${p.id}" data-i="${k}" title="${esc(t("Remove"))}">✕</button></span>`).join("")}</div>` : `<span class="chip s-rejected">${t("No successor yet")}</span>`,
      `<span class="rec-links-inline"><a data-act="rec-succ-add" data-k="${p.id}">${t("Add successor")}</a><a data-act="rec-kp" data-k="${p.id}">${t("Edit")}</a></span>`]);
    const head = `<div class="classic-head"><h2>${t("Succession Planning")}</h2><span class="chip rec-beta">${t("Beta")}</span><span class="grow"></span>
      <button class="btn" data-act="goto" data-page="recruitment">${t("Back to Recruitment")}</button><button class="btn primary" data-act="rec-kp">${ic("plus")} ${t("Add key position")}</button></div>`;
    return `<section class="classic">${head}<div class="banner info">${ic("info")} ${t("Succession Planning is a beta feature in ZenHR (switched on per account). Screens weren't captured; this page is simulated.")}</div>
      <div class="kpis">${kpis.map(([k, n]) => `<div class="kpi"><small>${t(k)}</small><b>${n}</b></div>`).join("")}</div>
      <div class="section-title">${t("Key positions")}</div>${dataTable(["Position", "Incumbent", "Risk of loss", "Impact of loss", "Successors", "Actions"], rows)}</section>
      ${recNineBox()}`;
  },
});
function recNineBox() {
  const people = activePeople(), grid = [[[], [], []], [[], [], []], [[], [], []]], out = [];
  let anyScore = false;
  for (const u of people) {
    const s = recPerfScore(u), pot = S.rec.potential[u];
    if (s != null) anyScore = true;
    if (s == null || !pot) { out.push(u); continue; }
    grid[REC_LEVELS.indexOf(pot)][recBand(s)].push([u, s]);
  }
  let cells = "";
  for (let p = 2; p >= 0; p--) {
    cells += `<div class="rec-axis-y">${t(REC_LEVELS[p])}</div>`;
    for (let f = 0; f < 3; f++) cells += `<div class="rec-box rec-b${p}${f}"><small>${t(REC_NINE[p][f])}</small>${grid[p][f].map(([u, s]) => `<span class="rec-person" title="${esc(userName(u))}: ${s.toFixed(2)}">${avatar(u, "sm")} ${esc(userName(u))}</span>`).join("")}</div>`;
  }
  cells += `<div></div>${REC_LEVELS.map((l) => `<div class="rec-axis-x">${t(l)}</div>`).join("")}`;
  const potRows = people.map((u) => { const s = recPerfScore(u); return [empCell(u), s == null ? `<span class="muted">${t("No score")}</span>` : s.toFixed(2),
    `<select class="rec-pot" data-rec-pot="${u}"><option value="">${t("Not set")}</option>${REC_LEVELS.map((l) => `<option value="${l}" ${S.rec.potential[u] === l ? "selected" : ""}>${t(l)}</option>`).join("")}</select>`]; });
  return `<section class="classic"><div class="classic-head"><h2>${t("9-box grid")}</h2></div>
    <div class="note rec-small">${t("Performance = final score of the latest closed evaluation cycle (Performance module). Potential is set by HR below.")}</div>
    ${anyScore ? "" : `<div class="banner warn">${ic("warn")} ${t("Performance scores aren't available yet.")}</div>`}
    <div class="rec-nine-wrap"><div class="rec-ylabel">${t("Potential")}</div><div class="rec-nine">${cells}</div></div><div class="rec-xlabel">${t("Performance")}</div>
    ${out.length ? `<div class="section-title">${t("Not placed (no performance score or potential yet)")}</div><div class="rec-succ">${out.map((u) => `<span class="rec-succ-item">${avatar(u, "sm")} ${esc(userName(u))}</span>`).join("")}</div>` : ""}
    <div class="section-title">${t("Potential ratings")}</div>${dataTable(["Employee", "Performance score", "Potential"], potRows)}</section>`;
}
function recKpModal(id) {
  if (!isHR()) return;
  const p = id ? S.rec.succession.find((x) => x.id === id) : null;
  confirmModal({ title: t(p ? "Edit key position" : "Add key position"), wide: true, okLabel: t("Save"),
    body: `<form class="form" id="recKpForm" novalidate>${field("Position", `<input name="position" value="${esc(p ? t(p.position) : "")}">`, true)}${field("Incumbent", `<select name="holder">${empOptions(activePeople(), p?.holder)}</select>`, true)}
      <div class="row2">${field("Risk of loss", `<select name="risk">${opts(REC_LEVELS, p?.risk)}</select>`, true)}${field("Impact of loss", `<select name="impact">${opts(REC_LEVELS, p?.impact)}</select>`, true)}</div></form>`,
    onOk: (m) => {
      const h = formErrors($("#recKpForm", m)); h.need("position", "Position"); h.need("holder", "Incumbent"); h.need("risk", "Risk of loss"); h.need("impact", "Impact of loss");
      if (p && p.successors.some((s) => s.u === h.v("holder"))) h.bad("holder", t("The incumbent can't be their own successor"));
      if (h.errors.length) return false;
      const d = { position: p && h.v("position") === t(p.position) ? p.position : h.v("position"), holder: h.v("holder"), risk: h.v("risk"), impact: h.v("impact") };
      if (p) Object.assign(p, d); else S.rec.succession.push({ id: uid("kp"), ...d, successors: [] });
      save(); render(); toast(t("Key position saved"));
    } });
}
function recSuccModal(id) {
  const p = S.rec.succession.find((x) => x.id === id); if (!p || !isHR()) return;
  const cands = activePeople().filter((u) => u !== p.holder && !p.successors.some((s) => s.u === u));
  confirmModal({ title: `${t("Add successor")}: ${esc(t(p.position))}`, okLabel: t("Add successor"),
    body: `<form class="form" id="recSuccForm" novalidate>${field("Employee", `<select name="u">${empOptions(cands)}</select>`, true)}${field("Readiness", `<select name="r">${opts(REC_READY)}</select>`, true)}</form>`,
    onOk: (m) => {
      const h = formErrors($("#recSuccForm", m)); h.need("u", "Employee"); h.need("r", "Readiness");
      if (h.v("u") === p.holder) h.bad("u", t("The incumbent can't be their own successor"));
      else if (p.successors.some((s) => s.u === h.v("u"))) h.bad("u", t("This person is already a successor"));
      if (h.errors.length) return false;
      p.successors.push({ u: h.v("u"), r: h.v("r") }); save(); render(); toast(t("Successor added"));
    } });
}

/* ===================================================================== */
/* Actions, listeners, dashboard tasks                                    */
/* ===================================================================== */
const recA = (el) => recApp(el.dataset.a);
registerActions({
  "rec-job": (el) => recJobDrawer(el.dataset.j),
  "rec-job-new": () => recJobModal(null),
  "rec-job-edit": (el) => recJobModal(el.dataset.j),
  "rec-app": (el) => recAppDrawer(el.dataset.a),
  "rec-app-new": (el) => recAppModal(null, el.dataset.j || ""),
  "rec-app-edit": (el) => recAppModal(el.dataset.a),
  "rec-next": (el) => { const a = recA(el); if (a) recNext(a); },
  "rec-prev": (el) => { const a = recA(el); if (a) recPrev(a); },
  "rec-reject": (el) => { const a = recA(el); if (a) recReject(a); },
  "rec-restore": (el) => { const a = recA(el); if (a) recRestore(a); },
  "rec-iv-new": () => recIvModal(""),
  "rec-fb": (el) => recFbModal(el.dataset.iv),
  "rec-iv-done": (el) => { const x = recIv(el.dataset.iv); if (!x || !recAdmin()) return; const a = recApp(x.applicantId); x.status = "Completed"; recLog(a, "Interview completed");
    if (a.stage === "Interview Scheduled") recSetStage(a, "Interview Completed"); recRefresh(a.id); toast(t("Interview completed")); },
  "rec-iv-cancel": (el) => { const x = recIv(el.dataset.iv); if (!x || !recAdmin()) return; const a = recApp(x.applicantId);
    confirmModal({ title: t("Cancel this interview?"), text: t("The interviewers are notified."), okLabel: t("Cancel interview"), okClass: "danger",
      onOk: () => { x.status = "Cancelled"; x.interviewers.forEach((u) => notify(u, `${t("Interview")}: ${a.name} (${fmtDateTime(new Date(x.at))}) ${t("was cancelled")}.`, null, "#/recruitment?tab=interviews"));
        recLog(a, "Interview cancelled", fmtDateTime(new Date(x.at))); recRefresh(a.id); toast(t("Interview cancelled")); } }); },
  "rec-offer": (el) => recOfferModal(el.dataset.a),
  "rec-accept": (el) => { const of = S.rec.offers.find((o) => o.id === el.dataset.o); if (of) recAccept(of); },
  "rec-decline": (el) => { const of = S.rec.offers.find((o) => o.id === el.dataset.o); if (of) recDecline(of); },
  "rec-hire": (el) => { const a = recA(el); if (a) recHire(a); },
  "rec-apply": (el) => recApplyModal(el.dataset.j),
  "rec-kp": (el) => recKpModal(el.dataset.k || null),
  "rec-succ-add": (el) => recSuccModal(el.dataset.k),
  "rec-succ-del": (el) => { const p = S.rec.succession.find((x) => x.id === el.dataset.k), s = p?.successors[+el.dataset.i]; if (!s || !isHR()) return;
    confirmModal({ title: t("Remove successor?"), text: `${esc(userName(s.u))} — ${esc(t(p.position))}`, okLabel: t("Remove"), okClass: "danger",
      onOk: () => { p.successors.splice(+el.dataset.i, 1); save(); render(); toast(t("Successor removed")); } }); },
});
document.addEventListener("change", (e) => {
  const el = e.target;
  if (el.matches?.("[data-rec-job]")) go("recruitment", el.value ? { tab: "applicants", job: el.value } : { tab: "applicants" });
  if (el.matches?.("[data-rec-pot]") && isHR()) { if (el.value) S.rec.potential[el.dataset.recPot] = el.value; else delete S.rec.potential[el.dataset.recPot]; save(); render(); toast(t("Potential saved")); }
  if (el.closest?.("#recJobForm") && el.name === "branch") $$("[data-rec-cur]", el.form).forEach((s) => (s.textContent = recBranch(el.value).currency));
  if (el.closest?.("#recOfferForm")) recOfferCalc(el.form);
});
document.addEventListener("input", (e) => { if (e.target.closest?.("#recOfferForm")) recOfferCalc(e.target.form); });
window.addEventListener("DOMContentLoaded", () => { if (S && !S.rec) { recEnsure(); render(); } });

registerTaskProvider((u) => {
  if (!S) return [];
  recEnsure();
  const out = [];
  // Employees: openings published on the Internal Job Board in the last 14 days they haven't applied for.
  S.rec.openings.filter((o) => o.internal && o.status === "Open" && o.publishedAt && o.publishedAt >= relIso(-14) && o.hm !== u && !S.rec.applicants.some((a) => a.openingId === o.id && a.userKey === u))
    .forEach((o) => out.push({ label: `${t("New internal vacancy")}: ${t(o.title)}`, link: "#/jobboard" }));
  // Interviewers: upcoming interviews and feedback still to give.
  for (const x of S.rec.interviews.filter((y) => y.interviewers.includes(u) && y.status !== "Cancelled")) {
    const a = recApp(x.applicantId); if (!a) continue;
    if (recIvTime(x) > now()) out.push({ label: `${t("Upcoming interview")}: ${a.name} ${t("on")} ${fmtDateTime(new Date(x.at))}`, link: "#/recruitment?tab=interviews" });
    else if (!(a.feedback || []).some((f) => f.ivId === x.id && f.by === u)) out.push({ label: `${t("Give interview feedback")}: ${a.name}`, link: "#/recruitment?tab=interviews" });
  }
  if (recAdmin(u)) {
    const n = S.rec.applicants.filter((a) => a.stage === "Applied").length;
    if (n) out.push({ label: `${t("Applicants to review")}: ${n}`, link: "#/recruitment?tab=applicants" });
    const h = S.rec.offers.filter((o) => o.status === "Accepted" && recApp(o.applicantId)?.stage !== "Hired").length;
    if (h) out.push({ label: `${t("Accepted offers to hire")}: ${h}`, link: "#/recruitment?tab=offers" });
  }
  return out;
});
