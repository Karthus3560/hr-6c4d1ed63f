/* People: Employee Management, employee profile, onboarding (new hire wizard + employee portal),
   offboarding, termination (2-step wizard) and workflow templates.
   Wording follows the ZenHR demo (23 Nov 2026). Sample data only. */
"use strict";

// Arabic for this module's strings (anything missing falls back to English).
Object.assign(AR, {
  "Employee Management": "إدارة الموظفين",
  "Onboarding & Offboarding": "التعيين وإنهاء الخدمة",
  "Add New Employee": "إضافة موظف جديد",
  "Import Employees": "استيراد الموظفين",
  "Profile": "الملف الشخصي",
  "Bank Accounts": "الحسابات البنكية",
  "Family Info": "معلومات العائلة",
  "Assets": "العهد",
  "Disciplinary Actions": "الإجراءات التأديبية",
  "Requests": "الطلبات",
  "Workflow Templates": "قوالب سير العمل",
  "Onboarding": "التعيين",
  "Offboarding": "إنهاء الخدمة",
  "Clearance": "إخلاء الطرف",
  "Resumption": "العودة للعمل",
  "Onboarding template": "قالب التعيين",
  "Offboarding template": "قالب إنهاء الخدمة",
  "Clearance template": "قالب إخلاء الطرف",
  "Resumption template": "قالب العودة للعمل",
  "Personal Information": "المعلومات الشخصية",
  "Professional Information": "المعلومات المهنية",
  "Job Information": "معلومات الوظيفة",
  "First Day & Onboarding": "اليوم الأول والتعيين",
  "Review": "مراجعة",
  "Salary": "الراتب",
  "Summary": "الملخص",
  "Task": "مهمة",
  "tasks": "مهام",
  "Your tasks": "مهامك",
  "Your first day": "يومك الأول",
  "Need help?": "تحتاج مساعدة؟",
  "Muqeem (Iqama)": "مقيم (الإقامة)",
  "Background check": "الفحص المسبق",
  "Clearance status": "حالة إخلاء الطرف",
  "Automations on ZenHR": "الأتمتة في ZenHR",
  "Employment No.": "الرقم الوظيفي",
  "Employee Name": "اسم الموظف",
  "Arabic Name": "الاسم بالعربية",
  "Job Role": "المسمى الوظيفي",
  "Work Location": "موقع العمل",
  "Department": "القسم",
  "Section": "الشعبة",
  "Branch": "الفرع",
  "Country": "الدولة",
  "Currency": "العملة",
  "Head Office": "المكتب الرئيسي",
  "Employee status": "حالة الموظف",
  "All branches": "كل الفروع",
  "Active - Not suspended, Active - Suspended": "نشط - غير موقوف، نشط - موقوف",
  "Active - Not suspended": "نشط - غير موقوف",
  "Active - Suspended": "نشط - موقوف",
  "Pending (new hires)": "قيد الانتظار (موظفون جدد)",
  "Full name (English)": "الاسم الكامل (بالإنجليزية)",
  "Full name (Arabic)": "الاسم الكامل (بالعربية)",
  "First name (English)": "الاسم الأول (بالإنجليزية)",
  "Last name (English)": "اسم العائلة (بالإنجليزية)",
  "First name": "الاسم الأول",
  "Last name": "اسم العائلة",
  "Gender": "الجنس",
  "Male": "ذكر",
  "Female": "أنثى",
  "Nationality": "الجنسية",
  "Date of birth": "تاريخ الميلاد",
  "Marital status": "الحالة الاجتماعية",
  "Single": "أعزب",
  "Married": "متزوج",
  "Mobile number": "رقم الجوال",
  "Home address": "عنوان السكن",
  "Emergency contact": "جهة اتصال للطوارئ",
  "Emergency contact name": "اسم جهة اتصال الطوارئ",
  "Emergency contact phone": "هاتف جهة اتصال الطوارئ",
  "Joining date": "تاريخ الالتحاق",
  "Employment status": "حالة التوظيف",
  "Termination date": "تاريخ إنهاء الخدمة",
  "Termination reason": "سبب إنهاء الخدمة",
  "Basic salary": "الراتب الأساسي",
  "Housing allowance": "بدل السكن",
  "Transportation allowance": "بدل المواصلات",
  "Total": "المجموع",
  "Basic salary (per month)": "الراتب الأساسي (شهرياً)",
  "Housing allowance (per month)": "بدل السكن (شهرياً)",
  "Transportation allowance (per month)": "بدل المواصلات (شهرياً)",
  "Total monthly salary": "إجمالي الراتب الشهري",
  "Egyptian": "مصري",
  "Iraqi": "عراقي",
  "Saudi": "سعودي",
  "Jordanian": "أردني",
  "Lebanese": "لبناني",
  "Indian": "هندي",
  "Other": "أخرى",
  "Egypt": "مصر",
  "Saudi Arabia": "السعودية",
  "Iraq": "العراق",
  "Bank name": "اسم البنك",
  "Account holder name": "اسم صاحب الحساب",
  "IBAN": "رقم الآيبان",
  "Added on": "تاريخ الإضافة",
  "Name": "الاسم",
  "Relationship": "صلة القرابة",
  "Spouse": "زوج/زوجة",
  "Son": "ابن",
  "Daughter": "ابنة",
  "Father": "أب",
  "Mother": "أم",
  "National Bank of Egypt": "البنك الأهلي المصري",
  "Banque Misr": "بنك مصر",
  "CIB": "البنك التجاري الدولي",
  "QNB Alahli": "QNB الأهلي",
  "Document": "المستند",
  "Document type": "نوع المستند",
  "Document number": "رقم المستند",
  "Number": "الرقم",
  "Issue date": "تاريخ الإصدار",
  "Expiry date": "تاريخ الانتهاء",
  "File": "الملف",
  "National ID card": "بطاقة الرقم القومي",
  "Passport": "جواز السفر",
  "Employment Contract": "عقد العمل",
  "Work Permit": "تصريح العمل",
  "Nursing License": "ترخيص مزاولة التمريض",
  "Manpower Sheet": "استمارة القوى العاملة",
  "Valid": "ساري",
  "Expires soon": "ينتهي قريباً",
  "Expired": "منتهي",
  "No expiry": "بدون انتهاء",
  "Not recorded": "غير مسجل",
  "Asset": "العهدة",
  "Serial number": "الرقم التسلسلي",
  "Given on": "تاريخ التسليم",
  "Returned on": "تاريخ الإرجاع",
  "Date given": "تاريخ التسليم",
  "Return date": "تاريخ الإرجاع",
  "Laptop": "حاسوب محمول",
  "Mobile phone": "هاتف محمول",
  "Access card": "بطاقة دخول",
  "Uniform": "زي موحد",
  "Car": "سيارة",
  "Returned": "تم الإرجاع",
  "With employee": "لدى الموظف",
  "Effective date": "تاريخ السريان",
  "Disciplinary Action rule": "مخالفة الإجراء التأديبي",
  "Disciplinary Action Type": "نوع الإجراء التأديبي",
  "Deduction Type": "نوع الخصم",
  "Drop After": "يسقط بعد",
  "Iqama number": "رقم الإقامة",
  "Iqama expiry": "انتهاء الإقامة",
  "KSA": "السعودية",
  "Category": "الفئة",
  "Template": "القالب",
  "% Done": "% الإنجاز",
  "Template Name": "اسم القالب",
  "Sent": "الإرسال",
  "Created by": "أنشأه",
  "Created on": "تاريخ الإنشاء",
  "First working day": "أول يوم عمل",
  "Last working day": "آخر يوم عمل",
  "Welcome Email": "بريد الترحيب",
  "Sent to employee": "أُرسل للموظف",
  "Started by": "بدأه",
  "Arrival time": "وقت الوصول",
  "Location": "الموقع",
  "Contact person": "الشخص المسؤول",
  "Description": "الوصف",
  "When, where, who": "متى، أين، مع من",
  "Template Details": "تفاصيل القالب",
  "Task title": "عنوان المهمة",
  "Task type": "نوع المهمة",
  "Days to complete": "أيام الإنجاز",
  "Assigned to": "مسندة إلى",
  "Assigned to you": "مسندة إليك",
  "Document name": "اسم المستند",
  "Collected from the employee": "تُجمع من الموظف",
  "Send": "الإرسال",
  "Select template by": "اختيار القالب حسب",
  "Task types available": "أنواع المهام المتاحة",
  "Vacation Type": "نوع الإجازة",
  "Main Project": "المشروع الرئيسي",
  "Position": "المنصب",
  "Business Unit": "وحدة العمل",
  "Division": "القطاع",
  "Hierarchy Group": "المجموعة الهرمية",
  "Segment": "الشريحة",
  "Work Type": "نوع العمل",
  "Item": "البند",
  "Basis": "الأساس",
  "Amount (EGP)": "المبلغ",
  "Reason": "السبب",
  "Bank Commitment": "التزام بنكي",
  "Include end date": "تضمين تاريخ الانتهاء",
  "Termination": "إنهاء الخدمة",
  "Resignation": "استقالة",
  "Retirement": "تقاعد",
  "Early Retirement": "تقاعد مبكر",
  "Death": "وفاة",
  "Yes": "نعم",
  "No": "لا",
  "Yes (simulated)": "نعم (محاكاة)",
  "Complete profile": "إكمال الملف الشخصي",
  "Document upload": "رفع مستند",
  "Document download": "تنزيل مستند",
  "Give asset": "تسليم عهدة",
  "Add bank account": "إضافة حساب بنكي",
  "Add family member": "إضافة فرد من العائلة",
  "Custom task": "مهمة مخصصة",
  "HR": "الموارد البشرية",
  "IT": "تقنية المعلومات",
  "Complete Profile": "إكمال الملف الشخصي",
  "Add Bank Account": "إضافة حساب بنكي",
  "Add Family Member": "إضافة فرد من العائلة",
  "Upload Document (National ID card)": "رفع مستند (بطاقة الرقم القومي)",
  "Upload Document (Manpower Sheet)": "رفع مستند (استمارة القوى العاملة)",
  "Upload Document (Signed clearance form)": "رفع مستند (نموذج إخلاء الطرف موقعاً)",
  "Download Document (Experience letter)": "تنزيل مستند (شهادة الخبرة)",
  "Signed clearance form": "نموذج إخلاء الطرف موقعاً",
  "Experience letter": "شهادة الخبرة",
  "Hand over open work to the manager": "تسليم الأعمال المفتوحة للمدير",
  "Return laptop and access card": "إرجاع الحاسوب وبطاقة الدخول",
  "Revoke system and building access": "إلغاء صلاحيات الأنظمة والدخول للمبنى",
  "Exit interview": "مقابلة الخروج",
  "Hospital staff onboarding": "تعيين طاقم المستشفى",
  "Standard offboarding": "إنهاء الخدمة القياسي",
  "Example Company": "الشركة النموذجية",
  "Head Office – Reception, ground floor": "المكتب الرئيسي – الاستقبال، الطابق الأرضي",
  "Bring your original National ID and two photos. Orientation with HR, then a tour of the wards with your manager.": "أحضر بطاقة الرقم القومي الأصلية وصورتين. تعريف مع الموارد البشرية ثم جولة في الأقسام مع مديرك.",
  "List open cases and passwords to shared mailboxes; agree the handover with your manager.": "اذكر الحالات المفتوحة وكلمات مرور صناديق البريد المشتركة واتفق على التسليم مع مديرك.",
  "No 'return asset' task type exists for offboarding in ZenHR, so this is a custom task.": "لا يوجد نوع مهمة \"إرجاع عهدة\" في إنهاء الخدمة في ZenHR، لذا هذه مهمة مخصصة.",
  "Staff Nurse": "ممرض/ة",
  "Pharmacist": "صيدلي",
  "Pharmacy": "الصيدلية",
  "Nursing": "التمريض",
  "Inpatient Ward": "قسم التنويم",
  "Radiology": "الأشعة",
  "Operations": "العمليات",
  "New hire": "موظف جديد",
  "Moved to another city. Resignation approved by the department head.": "انتقل إلى مدينة أخرى. وافق رئيس القسم على الاستقالة.",
  "Completed": "مكتمل",
  "In Progress": "قيد التنفيذ",
  "Not Started": "لم يبدأ",
  "Overdue": "متأخر",
  "Cleared": "تم إخلاء الطرف",
  "Not cleared": "لم يتم إخلاء الطرف",
  "Paid add-on": "إضافة مدفوعة",
  "Offboard Employee": "بدء إجراءات إنهاء الخدمة",
  "Terminate Employee": "إنهاء خدمة الموظف",
  "View Offboarding": "عرض إنهاء الخدمة",
  "Edit": "تعديل",
  "Delete": "حذف",
  "Add Document": "إضافة مستند",
  "Give Asset": "تسليم عهدة",
  "Mark as returned": "تحديد كمُرجع",
  "Open Task": "فتح المهمة",
  "Mark as Completed": "تحديد كمكتمل",
  "Upload": "رفع",
  "Download": "تنزيل",
  "Open profile": "فتح الملف",
  "Employee view": "عرض الموظف",
  "Close": "إغلاق",
  "Back": "رجوع",
  "Next": "التالي",
  "Create Employee": "إنشاء الموظف",
  "Save Template": "حفظ القالب",
  "Add Template": "إضافة قالب",
  "Add Task": "إضافة مهمة",
  "Remove task": "حذف المهمة",
  "Start Offboarding": "بدء إنهاء الخدمة",
  "Open Workflows": "فتح سير العمل",
  "Discard": "تجاهل",
  "Terminate": "إنهاء خدمة",
  "Mass-Onboard Employees": "تعيين جماعي للموظفين",
  "Back to Dashboard": "العودة للوحة التحكم",
  "Back to Employees": "العودة للموظفين",
  "View final settlement": "عرض المخالصة النهائية",
  "Open Disciplinary Actions": "فتح الإجراءات التأديبية",
  "Open the HR view": "فتح عرض الموارد البشرية",
  "Set up automations": "إعداد الأتمتة",
  "Click to show or hide": "انقر للإظهار أو الإخفاء",
  "New": "جديد",
  "Termination Details": "تفاصيل إنهاء الخدمة",
  "Employee Final Settlement": "المخالصة النهائية للموظف",
  "Date, reason and background check": "التاريخ والسبب والفحص المسبق",
  "Review and adjust the amounts": "مراجعة المبالغ وتعديلها",
  "Joined": "التحق في",
  "the termination date counts as a worked day": "يُحتسب تاريخ الإنهاء يوم عمل",
  "Terminate on GOSI": "إنهاء الخدمة في التأمينات الاجتماعية (GOSI)",
  "ZenHR does this through its live GOSI link; simulated here": "يقوم ZenHR بذلك عبر الربط المباشر مع GOSI؛ هنا محاكاة",
  "Custom field shown at termination in the ZenHR demo.": "حقل مخصص ظهر عند إنهاء الخدمة في عرض ZenHR.",
  "These items don't block the termination. Review them before you continue.": "هذه البنود لا تمنع إنهاء الخدمة. راجعها قبل المتابعة.",
  "No pending items found.": "لا توجد بنود معلقة.",
  "Salary for days worked": "راتب أيام العمل",
  "days of": "أيام من",
  "Leave balance encashment": "صرف رصيد الإجازات",
  "End-of-service award": "مكافأة نهاية الخدمة",
  "full years of service": "سنوات خدمة كاملة",
  "basic + housing": "الأساسي + السكن",
  "Unpaid loan balance": "رصيد القروض غير المسدد",
  "Deducted": "يُخصم",
  "loan(s)": "قرض/قروض",
  "Other additions / deductions": "إضافات / خصومات أخرى",
  "e.g. bonus (+) or damages (−)": "مثال: مكافأة (+) أو أضرار (−)",
  "Total final settlement": "إجمالي المخالصة النهائية",
  "Final settlement": "المخالصة النهائية",
  "HR can edit the amounts. The total is recalculated: salary + encashment + end-of-service award − loans + other.": "يمكن للموارد البشرية تعديل المبالغ. يُعاد حساب الإجمالي: الراتب + صرف الرصيد + مكافأة نهاية الخدمة − القروض + الأخرى.",
  "In ZenHR, termination has no approval step: any HR admin can complete it alone (risk from the evaluation report).": "في ZenHR لا توجد خطوة موافقة على إنهاء الخدمة: يمكن لأي مسؤول موارد بشرية إتمامه بمفرده (خطر وارد في تقرير التقييم).",
  "No one else approves this. In ZenHR it takes effect as soon as you confirm.": "لا أحد غيرك يوافق على هذا. في ZenHR يسري فور التأكيد.",
  "Open loan": "قرض مفتوح",
  "unpaid instalments": "أقساط غير مسددة",
  "Pending request": "طلب معلق",
  "Unreturned asset": "عهدة لم تُرجع",
  "Onboarding still in progress": "التعيين ما زال قيد التنفيذ",
  "direct report(s) still report to this employee; assign them a new manager": "مرؤوس/ون ما زالوا يتبعون هذا الموظف؛ عيّن لهم مديراً جديداً",
  "Recorded by": "سجّله",
  "Amounts were edited by HR.": "عدّلت الموارد البشرية المبالغ.",
  "Terminated on": "انتهت الخدمة في",
  "Employee terminated": "تم إنهاء خدمة الموظف",
  "Your employment ends on": "تنتهي خدمتك في",
  "termination recorded, effective": "تم تسجيل إنهاء الخدمة، اعتباراً من",
  "Retirement only (end of service is mostly through social insurance)": "عند التقاعد فقط (نهاية الخدمة غالباً عبر التأمينات الاجتماعية)",
  "Not reviewed in the ZenHR demo": "لم تتم مراجعته في عرض ZenHR",
  "Art. 84 award": "مكافأة المادة 84",
  "Start offboarding now?": "بدء إنهاء الخدمة الآن؟",
  "No offboarding template": "لا يوجد قالب لإنهاء الخدمة",
  "Create an offboarding template first in Workflows.": "أنشئ أولاً قالب إنهاء خدمة في سير العمل.",
  "The checklist is sent to the employee, HR, IT and the manager. Offboarding templates in ZenHR only offer Document upload, Document download and Custom task.": "تُرسل قائمة المهام للموظف والموارد البشرية وتقنية المعلومات والمدير. قوالب إنهاء الخدمة في ZenHR توفر فقط رفع مستند وتنزيل مستند ومهمة مخصصة.",
  "Offboarding started": "بدأ إنهاء الخدمة",
  "Welcome to": "مرحباً بك في",
  "Your account is officially created. Complete these tasks so everything is ready for your first day.": "تم إنشاء حسابك رسمياً. أكمل هذه المهام ليكون كل شيء جاهزاً ليومك الأول.",
  "Please complete these tasks before your last working day.": "يرجى إكمال هذه المهام قبل آخر يوم عمل.",
  "Offboarding checklist": "قائمة إنهاء الخدمة",
  "days until your first day": "أيام حتى يومك الأول",
  "Your first day is tomorrow!": "يومك الأول غداً!",
  "Today is your first day!": "اليوم هو يومك الأول!",
  "You joined on": "التحقت في",
  "days until your last working day": "أيام حتى آخر يوم عمل",
  "Your tasks will be sent on": "سيتم إرسال مهامك في",
  "Available from": "متاح من",
  "Completed by": "يُنجزها",
  "Completed on": "اكتملت في",
  "Due": "الاستحقاق",
  "You don't have an onboarding in progress.": "لا يوجد لديك تعيين قيد التنفيذ.",
  "When HR adds you as a new employee, your onboarding tasks appear here.": "عندما تضيفك الموارد البشرية كموظف جديد تظهر مهام التعيين هنا.",
  "You are viewing the employee's portal as": "أنت تشاهد بوابة الموظف بصفتك",
  "manager": "المدير",
  "tasks completed": "مهام مكتملة",
  "in progress": "قيد التنفيذ",
  "Your onboarding tasks are ready.": "مهام التعيين الخاصة بك جاهزة.",
  "Your offboarding checklist has been sent to you.": "تم إرسال قائمة إنهاء الخدمة إليك.",
  "you have tasks to complete.": "لديك مهام لإنجازها.",
  "task completed": "تم إنجاز المهمة",
  "all tasks are done.": "تم إنجاز كل المهام.",
  "Welcome aboard! Today is your first day at": "أهلاً بك! اليوم هو يومك الأول في",
  "starts today and is now Active.": "يبدأ اليوم وأصبح نشطاً.",
  "will join your team on": "سينضم إلى فريقك في",
  "Sent on": "أُرسل في",
  "Scheduled for": "مجدول في",
  "done by": "أنجزها",
  "open tasks": "مهام مفتوحة",
  "unreturned assets": "عهد لم تُرجع",
  "mark them as returned in the profile's Assets tab.": "حددها كمُرجعة في تبويب العهد في الملف.",
  "starts": "يبدأ",
  "Each boarding is a task list sent to the employee, HR, IT or the manager from a workflow template.": "كل عملية تعيين أو إنهاء خدمة هي قائمة مهام تُرسل للموظف أو الموارد البشرية أو تقنية المعلومات أو المدير من قالب سير عمل.",
  "No onboarding tasks will be sent. You can start one later from the boardings list.": "لن تُرسل مهام تعيين. يمكنك بدء ذلك لاحقاً من قائمة التعيين.",
  "sent today when you create the employee": "يُرسل اليوم عند إنشاء الموظف",
  "days before the hire date": "أيام قبل تاريخ التعيين",
  "on the hire date": "في تاريخ التعيين",
  "days to complete": "أيام للإنجاز",
  "On the hire date": "في تاريخ التعيين",
  "On the termination date": "في تاريخ إنهاء الخدمة",
  "days before the termination date": "أيام قبل تاريخ إنهاء الخدمة",
  "When HR starts the offboarding": "عندما تبدأ الموارد البشرية إنهاء الخدمة",
  "On the return date": "في تاريخ العودة",
  "Don't send an onboarding": "عدم إرسال مهام تعيين",
  "Used to log in and to receive the Welcome Email.": "يُستخدم لتسجيل الدخول واستلام بريد الترحيب.",
  "e.g. Staff Nurse": "مثال: ممرض/ة",
  "The employee stays Pending until this date.": "يبقى الموظف قيد الانتظار حتى هذا التاريخ.",
  "Read the document, then mark the task as completed.": "اقرأ المستند ثم حدد المهمة كمكتملة.",
  "Sample document from the offline demo.": "مستند تجريبي من العرض بدون إنترنت.",
  "Document downloaded": "تم تنزيل المستند",
  "The ZenHR demo had no workflow templates built. The two templates here are samples for this walkthrough.": "لم تكن في عرض ZenHR أي قوالب سير عمل. القالبان هنا نماذج لهذا العرض.",
  "Tasks reach the new hire through the Welcome Email and the onboarding portal. Each task has its own days to complete.": "تصل المهام للموظف الجديد عبر بريد الترحيب وبوابة التعيين. لكل مهمة عدد أيام للإنجاز.",
  "Finding: offboarding templates in ZenHR offer only three task types (Document upload, Document download, Custom task). Asset return, exit interview and access removal must be written as custom tasks.": "ملاحظة: قوالب إنهاء الخدمة في ZenHR توفر ثلاثة أنواع مهام فقط (رفع مستند، تنزيل مستند، مهمة مخصصة). إرجاع العهد ومقابلة الخروج وإلغاء الصلاحيات يجب كتابتها كمهام مخصصة.",
  "Sent on the termination date or N days before. ZenHR picks the template by: Vacation Type > Main Project > Position > Section > Department > Work Location > Business Unit > Division > Hierarchy Group > Segment > Work Type > Nationality.": "يُرسل في تاريخ إنهاء الخدمة أو قبله بعدد أيام. يختار ZenHR القالب حسب: نوع الإجازة > المشروع الرئيسي > المنصب > الشعبة > القسم > موقع العمل > وحدة العمل > القطاع > المجموعة الهرمية > الشريحة > نوع العمل > الجنسية.",
  "Sent when an employee returns from vacation.": "يُرسل عند عودة الموظف من الإجازة.",
  "Delivered to the new hire through the Welcome Email.": "يصل للموظف الجديد عبر بريد الترحيب.",
  "Sent when HR starts the offboarding from the employee profile or after a termination.": "يُرسل عندما تبدأ الموارد البشرية إنهاء الخدمة من ملف الموظف أو بعد إنهاء الخدمة.",
  "Only Document upload, Document download and Custom task are available here (ZenHR limitation).": "المتاح هنا فقط رفع مستند وتنزيل مستند ومهمة مخصصة (قيد في ZenHR).",
  "e.g. Head Office – Reception": "مثال: المكتب الرئيسي – الاستقبال",
  "Post-approval tasks, updating employee fields, and conditions on amount, type and dates.": "مهام بعد الموافقة، وتحديث حقول الموظف، وشروط على المبلغ والنوع والتواريخ.",
  "Automations are a separate paid module in ZenHR. The demo only showed a marketing page; nothing could be configured or tested.": "الأتمتة وحدة مدفوعة منفصلة في ZenHR. أظهر العرض صفحة تسويقية فقط؛ لم يكن بالإمكان إعداد أو تجربة أي شيء.",
  "Not available in the demo: paid add-on in ZenHR": "غير متاح في العرض: إضافة مدفوعة في ZenHR",
  "You don't have access to this page": "ليس لديك صلاحية لهذه الصفحة",
  "You don't have access to this employee's profile": "ليس لديك صلاحية لملف هذا الموظف",
  "Employees see only their own profile; managers see their team; HR sees everyone.": "يرى الموظف ملفه فقط، ويرى المدير فريقه، وترى الموارد البشرية الجميع.",
  "Manage your employees' information, add new employees and keep their records up to date.": "أدر معلومات موظفيك وأضف موظفين جدداً وحافظ على تحديث سجلاتهم.",
  "You can see your own record and the people who report to you.": "يمكنك رؤية سجلك وسجلات من يتبعونك.",
  "You can see your own record only.": "يمكنك رؤية سجلك فقط.",
  "Personal information is visible to HR and the employee only.": "المعلومات الشخصية مرئية للموارد البشرية والموظف فقط.",
  "Salary information is visible to HR, finance and the employee only.": "معلومات الراتب مرئية للموارد البشرية والمالية والموظف فقط.",
  "Salary is blurred. Click to show or hide.": "الراتب مموّه. انقر للإظهار أو الإخفاء.",
  "In ZenHR's KSA branch these come from the live Muqeem link (iqamas, exit/re-entry and final exit visas). Shown here for information only.": "في فرع السعودية في ZenHR تأتي هذه البيانات من الربط المباشر مع مقيم (الإقامات وتأشيرات الخروج والعودة والخروج النهائي). معروضة هنا للعلم فقط.",
  "New hire: Pending until the first working day": "موظف جديد: قيد الانتظار حتى أول يوم عمل",
  "Employee not found": "الموظف غير موجود",
  "Not found": "غير موجود",
  "You can't offboard yourself": "لا يمكنك إنهاء خدمتك بنفسك",
  "You can't terminate yourself": "لا يمكنك إنهاء خدمتك بنفسك",
  "This employee is already terminated": "تم إنهاء خدمة هذا الموظف مسبقاً",
  "You don't have access to this action": "ليس لديك صلاحية لهذا الإجراء",
  "You don't have access to this task": "ليس لديك صلاحية لهذه المهمة",
  "This task isn't available yet": "هذه المهمة غير متاحة بعد",
  "No employees found": "لا يوجد موظفون",
  "No bank accounts yet": "لا توجد حسابات بنكية بعد",
  "No family members yet": "لا يوجد أفراد عائلة بعد",
  "No documents yet": "لا توجد مستندات بعد",
  "No assets yet": "لا توجد عهد بعد",
  "No disciplinary actions": "لا توجد إجراءات تأديبية",
  "No boardings found": "لا توجد عمليات تعيين أو إنهاء خدمة",
  "No templates found": "لا توجد قوالب",
  "Please upload a file": "يرجى رفع ملف",
  "file must be 5MBs or less": "يجب ألا يتجاوز حجم الملف 5 ميجابايت",
  "Accepted formats are pdf, doc, xls, xlsx, docx, txt, csv, jpeg, jpg and png (file must be 5MBs or less).": "الصيغ المقبولة: pdf وdoc وxls وxlsx وdocx وtxt وcsv وjpeg وjpg وpng (بحد أقصى 5 ميجابايت).",
  "Mobile number is invalid": "رقم الجوال غير صحيح",
  "Phone number is invalid": "رقم الهاتف غير صحيح",
  "Date of birth must be in the past": "يجب أن يكون تاريخ الميلاد في الماضي",
  "IBAN is invalid": "رقم الآيبان غير صحيح",
  "IBAN must start with the country code": "يجب أن يبدأ الآيبان برمز الدولة",
  "Expiry date must be in the future": "يجب أن يكون تاريخ الانتهاء في المستقبل",
  "Task not found": "المهمة غير موجودة",
  "This task is already completed": "هذه المهمة مكتملة مسبقاً",
  "Task completed successfully": "تم إنجاز المهمة بنجاح",
  "Email is invalid": "البريد الإلكتروني غير صحيح",
  "Email has already been taken": "البريد الإلكتروني مستخدم مسبقاً",
  "Employee must be at least 18 years old": "يجب ألا يقل عمر الموظف عن 18 سنة",
  "Employment number has already been taken": "الرقم الوظيفي مستخدم مسبقاً",
  "Amount must be more than 0": "يجب أن يكون المبلغ أكبر من 0",
  "Amount must be 0 or more": "يجب أن يكون المبلغ 0 أو أكثر",
  "First working day can't be more than a year ago": "لا يمكن أن يكون أول يوم عمل قبل أكثر من سنة",
  "Employee added successfully": "تمت إضافة الموظف بنجاح",
  "Enter an amount (0 if none)": "أدخل مبلغاً (0 إن لم يوجد)",
  "Termination date can't be before the joining date": "لا يمكن أن يكون تاريخ إنهاء الخدمة قبل تاريخ الالتحاق",
  "Number of days must be at least 1": "يجب أن يكون عدد الأيام 1 على الأقل",
  "Template Name has already been taken": "اسم القالب مستخدم مسبقاً",
  "Add at least one task": "أضف مهمة واحدة على الأقل",
  "Days to complete must be at least 1": "يجب أن تكون أيام الإنجاز 1 على الأقل",
  "Template saved successfully": "تم حفظ القالب بنجاح",
  "Template deleted": "تم حذف القالب",
  "Saved successfully": "تم الحفظ بنجاح",
  "Delete template?": "حذف القالب؟",
  "boardings already started keep their tasks.": "العمليات التي بدأت تحتفظ بمهامها.",
  "Delete document?": "حذف المستند؟",
  "Document deleted": "تم حذف المستند",
  "Asset marked as returned": "تم تحديد العهدة كمُرجعة",
  "Discard new employee?": "تجاهل الموظف الجديد؟",
  "What you entered will be lost.": "ستفقد ما أدخلته.",
  "added to your profile by": "أُضيف إلى ملفك بواسطة",
  "Export downloaded (salaries are not included)": "تم تنزيل الملف (دون الرواتب)",
  "Are you sure? You will not be able to revert this action.": "هل أنت متأكد؟ لن تتمكن من التراجع عن هذا الإجراء.",
  "In ZenHR you download an Excel template, fill in one row per employee and upload it. Bulk import isn't part of the offline demo: use Add New Employee instead.": "في ZenHR تنزّل قالب Excel وتملأ صفاً لكل موظف ثم ترفعه. الاستيراد الجماعي ليس جزءاً من العرض: استخدم إضافة موظف جديد.",
  "In ZenHR this sends one onboarding template to many new hires at once. Not part of the offline demo: add hires one by one with Add New Employee.": "في ZenHR يرسل هذا قالب تعيين واحداً لعدة موظفين جدد دفعة واحدة. ليس جزءاً من العرض: أضف الموظفين واحداً تلو الآخر.",
  "Egyptian IBANs start with EG followed by 27 digits.": "يبدأ الآيبان المصري بـ EG ثم 27 رقماً.",
  "KSA Branch": "فرع السعودية", "Iraq Branch": "فرع العراق", "Management Section": "شعبة الإدارة", "Sales Section": "شعبة المبيعات", "Customer Success Section": "شعبة نجاح العملاء",
  "Operations Section": "شعبة العمليات", "Finance Section": "شعبة المالية", "Solution Delivery": "تسليم الحلول", "Human Resource": "الموارد البشرية", "Nursing Manager": "مدير التمريض",
  "Riyadh Clinic": "عيادة الرياض", "Medical Director": "المدير الطبي", "Medical": "الطبي", "Baghdad Hospital": "مستشفى بغداد", "Chief Executive Officer": "الرئيس التنفيذي",
  "VP of Sales": "نائب الرئيس للمبيعات", "VP of Customer Success": "نائب الرئيس لنجاح العملاء", "VP of Operations": "نائب الرئيس للعمليات", "Finance Manager": "مدير المالية",
  "Solution Delivery Manager": "مدير تسليم الحلول", "Head of HR": "رئيس الموارد البشرية", "Senior Account Executive": "مسؤول حسابات أول", "Account Executive": "مسؤول حسابات",
  "Management": "الإدارة", "Sales": "المبيعات", "Customer Success": "نجاح العملاء", "Finance": "المالية", "Human Resources": "الموارد البشرية", "Amount": "المبلغ",
});

/* ===================================================================== */
/* Constants                                                              */
/* ===================================================================== */
const PPL_COMPANY = "Example Company";
const PPL_TASK_TYPES = { profile: "Complete profile", upload: "Document upload", download: "Document download", asset: "Give asset", bank: "Add bank account", family: "Add family member", custom: "Custom task" };
// ZenHR: onboarding templates offer 7 task types; offboarding templates ONLY 3 (finding).
// Clearance / resumption task types were not opened in the demo; shown with the offboarding set.
const PPL_TYPES_FOR = { Onboarding: ["profile", "upload", "download", "asset", "bank", "family", "custom"], Offboarding: ["upload", "download", "custom"], Clearance: ["upload", "download", "custom"], Resumption: ["upload", "download", "custom"] };
const PPL_CATS = ["Onboarding", "Offboarding", "Clearance", "Resumption"];
const PPL_ASSIGNEES = { employee: "Employee", hr: "HR", it: "IT", manager: "Direct Manager" };
const PPL_REASONS = ["Termination", "Resignation", "Retirement", "Early Retirement", "Death", "Other"];
const PPL_ASSETS = ["Laptop", "Mobile phone", "Access card", "Uniform", "Car"];
const PPL_BANKS = ["National Bank of Egypt", "Banque Misr", "CIB", "QNB Alahli"];
const PPL_DOC_TYPES = ["National ID card", "Passport", "Employment Contract", "Work Permit", "Nursing License", "Manpower Sheet", "Other"];
const PPL_RELATIONS = ["Spouse", "Son", "Daughter", "Father", "Mother"];
const PPL_EXT = ["pdf", "doc", "xls", "xlsx", "docx", "txt", "csv", "jpeg", "jpg", "png"];
const PPL_CLEARANCE_BY = ["Vacation Type", "Main Project", "Position", "Section", "Department", "Work Location", "Business Unit", "Division", "Hierarchy Group", "Segment", "Work Type", "Nationality"];
const PPL_COLORS = ["#0f7c7b", "#6a4bbf", "#b25d8c", "#4169b2", "#a2650a", "#3f8f6b", "#c2577a", "#d0743c"];
const PPL_STATUS_FILTERS = [["current", "Active - Not suspended, Active - Suspended"], ["Active", "Active - Not suspended"], ["Suspended", "Active - Suspended"], ["Pending", "Pending (new hires)"], ["Terminated", "Terminated"], ["all", "All"]];
const PPL_FORMATS_MSG = "Accepted formats are pdf, doc, xls, xlsx, docx, txt, csv, jpeg, jpg and png (file must be 5MBs or less).";

const pplUi = { search: "", status: "current", branch: "", bcat: "", bstatus: "" };
let pplHire = null, pplTerm = null, pplTpl = null, pplOpenBid = null;

/* ===================================================================== */
/* Permissions and small helpers                                          */
/* ===================================================================== */
const pplStatus = (u) => S.employment?.[u]?.status || "Active";
// Direct and indirect reports (walks up the manager chain).
function pplIsManagerOf(v, u) { let x = USERS[u]?.dm, g = 0; while (x && g++ < 12) { if (x === v) return true; x = USERS[x]?.dm; } return false; }
// Employees see only their own profile; managers their team; HR (and Super Admin) everyone.
const pplCanView = (u, v = me()) => !!USERS[u] && (u === v || isHR(v) || pplIsManagerOf(v, u));
// Personal details, bank and family: the employee and HR only (not the manager).
const pplCanSeePersonal = (u, v = me()) => u === v || isHR(v);
// Salary: HR, finance and the employee (and only where the profile itself is visible).
const pplCanSeeSalary = (u, v = me()) => pplCanView(u, v) && (u === v || isHR(v) || isFinance(v));
const pplVisiblePeople = () => Object.keys(USERS).filter((u) => pplCanView(u));
const pplFirst = (u) => userName(u).split(" ")[0];
const pplLink = (u) => (pplCanView(u) ? `<a href="#/employees?id=${encodeURIComponent(u)}">${esc(userName(u))}</a>` : esc(userName(u)));
// Country (branch) helpers from js/countries.js; guarded so the module still works without it.
const pplBranch = (u) => (typeof branchOf === "function" ? branchOf(u) : { code: "EG", name: "Egypt Branch", ar: "فرع مصر", country: "Egypt", currency: "EGP" });
const pplBranchByCode = (c) => (typeof BRANCHES !== "undefined" && BRANCHES[c]) || pplBranch(null);
const pplBranchName = (b) => (S?.lang === "ar" && b.ar ? b.ar : t(b.name));
const pplMoney = (n, u) => money(n, pplBranch(u).currency);
const pplMoneyB = (n, code) => money(n, pplBranchByCode(code || "EG").currency);
const pplBranchList = () => (typeof BRANCHES !== "undefined" ? Object.values(BRANCHES) : [pplBranch(null)]);
const pplEmpCell = (u) => `<div class="emp">${avatar(u, "sm")}<div>${pplLink(u)}<small>#${esc(USERS[u]?.no)} • ${esc(pplBranchName(pplBranch(u)))}</small></div></div>`;
const pplNoAccess = (msg = "You don't have access to this page") => `<section class="classic ppl-access">${ic("lock", 34)}<h2>${t(msg)}</h2>
  <p>${t("Employees see only their own profile; managers see their team; HR sees everyone.")}</p><button class="btn primary" data-act="goto" data-page="dashboard">${t("Back to Dashboard")}</button></section>`;
const pplChip = (text, cls) => `<span class="chip ${cls}">${esc(t(text))}</span>`;
const pplNextNo = () => pad(Math.max(0, ...Object.values(USERS).map((x) => +x.no || 0)) + 1);
const pplR2 = (n) => Math.round((+n || 0) * 100) / 100;
const pplReplaceHash = (h) => { try { history.replaceState(null, "", h); } catch (e) { /* file:// in some browsers */ } };
function pplReadInto(obj, form) {
  for (const el of form.elements) {
    if (!el.name || el.type === "file") continue;
    if (el.type === "radio") { if (el.checked) obj[el.name] = el.value; }
    else if (el.type === "checkbox") obj[el.name] = el.checked;
    else obj[el.name] = el.value.trim();
  }
  return obj;
}
function pplCheckFile(h, form, name, required = true) {
  const file = form.elements[name]?.files?.[0];
  if (!file) { if (required) h.bad(name, t("Please upload a file")); return ""; }
  const ext = file.name.split(".").pop().toLowerCase();
  if (!PPL_EXT.includes(ext)) h.bad(name, t(PPL_FORMATS_MSG));
  else if (file.size > 5 * 1024 * 1024) h.bad(name, `${file.name}: ${t("file must be 5MBs or less")}`);
  return file.name;
}
const pplFileField = (label = "File") => field(label, `<input type="file" name="file" accept=".${PPL_EXT.join(",.")}">`, true, esc(t(PPL_FORMATS_MSG)));

/* ===================================================================== */
/* Boardings (onboarding / offboarding instances)                         */
/* ===================================================================== */
const pplBoardings = () => (S.boardings ||= []);
const pplTemplates = (cat) => (S.wfTemplates ||= []).filter((x) => !cat || x.category === cat);
const pplB = (id) => pplBoardings().find((b) => b.id === id);
const pplDone = (b) => b.tasks.filter((x) => x.status === "Completed").length;
const pplPct = (b) => (b.tasks.length ? Math.round((pplDone(b) / b.tasks.length) * 100) : 100);
const pplBStatus = (b) => { const d = pplDone(b); return d === b.tasks.length ? "Completed" : d ? "In Progress" : "Not Started"; };
const pplSent = (b) => (b.sentOn || "") <= todayIso();
const pplOpenOf = (u, cat) => pplBoardings().find((b) => b.empId === u && (!cat || b.category === cat) && pplBStatus(b) !== "Completed");
// HR and IT tasks go to the HR admin: the demo company has no separate IT user.
const pplAssigneeUser = (b, task) => (task.assignee === "employee" ? b.empId : task.assignee === "manager" ? USERS[b.empId]?.dm : "salim");
const pplAssigneeLabel = (b, task) => `${t(PPL_ASSIGNEES[task.assignee] || task.assignee)}${task.assignee === "employee" ? "" : ` (${userName(pplAssigneeUser(b, task))})`}`;
const pplCanDo = (b, task, v = me()) => task.status !== "Completed" && (isHR(v) || (pplSent(b) && pplAssigneeUser(b, task) === v));
const pplTaskChip = (task) => (task.status === "Completed" ? chip("Completed") : task.due && task.due < todayIso() ? chip("Overdue") : chip("Pending"));
const pplPctBar = (b) => `<div class="ppl-pct"><div class="progress"><i style="width:${pplPct(b)}%"></i></div><b>${pplPct(b)}%</b></div>`;
function pplDefaultName(x) {
  return { profile: "Complete Profile", bank: "Add Bank Account", family: "Add Family Member", asset: "Give asset",
    upload: `Upload Document (${x.doc || "…"})`, download: `Download Document (${x.doc || "…"})`, custom: "" }[x.type] ?? "";
}
// When the Welcome Email (and the tasks) go out.
const pplSendDate = (tpl, day) => { if (!day) return todayIso(); const d = tpl.sendWhen === "before" ? addDays(day, -(+tpl.daysBefore || 0)) : day; return d < todayIso() ? todayIso() : d; };

function pplMakeBoarding(category, empId, tpl, date, sentOn, by = me()) {
  const b = { id: uid("b"), category, empId, templateId: tpl.id, templateName: tpl.name, date, sentOn, createdAt: now(), createdBy: by, when: tpl.when ? { ...tpl.when } : null, notified: false,
    tasks: tpl.tasks.map((x) => ({ id: uid("t"), type: x.type, name: x.name || pplDefaultName(x), doc: x.doc || "", description: x.description || "", assignee: x.assignee || "employee", due: addDays(sentOn, +x.days || 1), status: "Pending" })) };
  pplBoardings().unshift(b);
  return b;
}
function pplNotifyBoarding(b) {
  if (!pplSent(b) || b.notified) return;
  b.notified = true;
  const link = `#/welcome?b=${b.id}`;
  if (b.category === "Onboarding") notify(b.empId, `${t("Welcome to")} ${t(PPL_COMPANY)}! ${t("Your onboarding tasks are ready.")}`, null, link);
  else notify(b.empId, t("Your offboarding checklist has been sent to you."), null, link);
  const others = new Set(b.tasks.filter((x) => x.assignee !== "employee").map((x) => pplAssigneeUser(b, x)));
  others.forEach((u) => u && u !== me() && notify(u, `${userName(b.empId)} — ${t(b.category)}: ${t("you have tasks to complete.")}`, null, isHR(u) ? `#/employees?tab=boardings&b=${b.id}` : link));
}
function pplCompleteTask(b, task, data) {
  Object.assign(task, { status: "Completed", completedAt: now(), by: me(), data });
  if (me() !== "salim") notify("salim", `${userName(b.empId)} — ${t(task.name)}: ${t("task completed")} (${t(b.category)}).`, null, `#/employees?tab=boardings&b=${b.id}`);
  if (pplBStatus(b) === "Completed") {
    b.completedAt = now();
    notify(b.empId, `${t(b.category)}: ${t("all tasks are done.")}`, null, `#/welcome?b=${b.id}`);
    notify("salim", `${userName(b.empId)} — ${t(b.category)}: ${t("all tasks are done.")}`, null, `#/employees?tab=boardings&b=${b.id}`);
  }
}

/* ---------- task forms (used by onboarding/offboarding tasks and the profile tabs) ---------- */
function pplTaskFields(type, u, task = null) {
  const p = S.empProfile?.[u] || {};
  if (type === "profile") return `${field("Mobile number", `<input name="mobile" value="${esc(p.mobile || "")}" placeholder="+20 100 000 0000">`, true)}
    <div class="row2">${field("Date of birth", `<input type="date" name="dob" value="${esc(p.dob || "")}" max="${todayIso()}">`, true)}${field("Marital status", `<select name="marital">${opts(["Single", "Married"], p.marital || "")}</select>`)}</div>
    ${field("Home address", `<input name="address" value="${esc(p.address || "")}">`, true)}
    <div class="row2">${field("Emergency contact name", `<input name="emName" value="${esc(p.emName || "")}">`, true)}${field("Emergency contact phone", `<input name="emPhone" value="${esc(p.emPhone || "")}">`, true)}</div>`;
  if (type === "bank") return `${field("Bank name", `<select name="bank">${opts(PPL_BANKS)}</select>`, true)}${field("Account holder name", `<input name="holder" value="${esc(USERS[u]?.name || "")}">`, true)}
    ${field("IBAN", `<input name="iban" placeholder="${pplBranch(u).code === "EG" ? "EG" : pplBranch(u).code === "SA" ? "SA" : "IQ"}00 …" dir="ltr">`, true, `${t("IBAN must start with the country code")} ${pplBranch(u).code === "SA" ? "SA" : pplBranch(u).code === "IQ" ? "IQ" : "EG"}.`)}`;
  if (type === "family") return `${field("Name", `<input name="fname">`, true)}<div class="row2">${field("Relationship", `<select name="relation">${opts(PPL_RELATIONS)}</select>`, true)}${field("Date of birth", `<input type="date" name="fdob" max="${todayIso()}">`, true)}</div>`;
  if (type === "upload") return `${task ? field("Document", `<input value="${esc(t(task.doc || task.name))}" disabled>`) : field("Document type", `<select name="docType">${opts(PPL_DOC_TYPES)}</select>`, true)}
    ${pplFileField()}<div class="row2">${field("Document number", `<input name="number">`)}${field("Expiry date", `<input type="date" name="expiry" min="${addDays(todayIso(), 1)}">`, !!(task && /ID/.test(task.doc)))}</div>`;
  if (type === "download") return `<div class="box ppl-dlbox">${ic("file", 22)}<div class="grow"><b>${esc(t(task?.doc || "Document"))}</b><small>${t("Read the document, then mark the task as completed.")}</small></div><button type="button" class="btn" data-act="ppl-dl" data-doc="${esc(task?.doc || "Document")}">${ic("export")} ${t("Download")}</button></div>`;
  if (type === "asset") return `${field("Asset", `<select name="asset">${opts(PPL_ASSETS, task?.doc && PPL_ASSETS.includes(task.doc) ? task.doc : "")}</select>`, true)}<div class="row2">${field("Serial number", `<input name="serial">`, true)}${field("Date given", `<input type="date" name="given" value="${todayIso()}">`, true)}</div>`;
  return `${task?.description ? `<div class="box" style="margin-bottom:14px;font-size:13px">${esc(t(task.description))}</div>` : ""}${field("Notes", `<textarea name="note" placeholder="${t("Add Notes Here")}"></textarea>`)}`;
}
function pplTaskValidate(type, form, h, task = null) {
  const { v, bad, need } = h;
  if (type === "profile") {
    ["mobile:Mobile number", "dob:Date of birth", "address:Home address", "emName:Emergency contact name", "emPhone:Emergency contact phone"].forEach((x) => { const [n, l] = x.split(":"); need(n, l); });
    if (v("mobile") && !/^\+?[\d\s-]{8,}$/.test(v("mobile"))) bad("mobile", t("Mobile number is invalid"));
    if (v("emPhone") && !/^\+?[\d\s-]{8,}$/.test(v("emPhone"))) bad("emPhone", t("Phone number is invalid"));
    if (v("dob") && v("dob") >= todayIso()) bad("dob", t("Date of birth must be in the past"));
    return { mobile: v("mobile"), dob: v("dob"), marital: v("marital"), address: v("address"), emName: v("emName"), emPhone: v("emPhone") };
  }
  if (type === "bank") {
    need("bank", "Bank name"); need("holder", "Account holder name"); need("iban", "IBAN");
    const iban = v("iban").replace(/\s/g, "").toUpperCase();
    // Lengths: Egypt EG + 27 digits, KSA SA + 22, Iraq IQ + 2 digits + 4-letter bank code + 15 digits.
    const fmt = { EG: /^EG\d{27}$/, SA: /^SA\d{22}$/, IQ: /^IQ\d{2}[A-Z]{4}\d{15}$/ };
    if (iban && !(fmt[h.cc || "EG"] || fmt.EG).test(iban)) bad("iban", t("IBAN is invalid"));
    return { bank: v("bank"), holder: v("holder"), iban };
  }
  if (type === "family") {
    need("fname", "Name"); need("relation", "Relationship"); need("fdob", "Date of birth");
    if (v("fdob") && v("fdob") > todayIso()) bad("fdob", t("Date of birth must be in the past"));
    return { name: v("fname"), relation: v("relation"), dob: v("fdob") };
  }
  if (type === "upload") {
    if (!task) need("docType", "Document type");
    const file = pplCheckFile(h, form, "file");
    if (task && /ID/.test(task.doc)) need("expiry", "Expiry date");
    if (v("expiry") && v("expiry") <= todayIso()) bad("expiry", t("Expiry date must be in the future"));
    return { docType: task ? task.doc : v("docType"), file, number: v("number"), expiry: v("expiry") };
  }
  if (type === "asset") { need("asset", "Asset"); need("serial", "Serial number"); need("given", "Date given"); return { asset: v("asset"), serial: v("serial"), given: v("given") }; }
  if (type === "download") return { downloaded: true };
  return { note: v("note") };
}
// Writes what the task collected into the employee's record.
function pplApplyData(type, u, d) {
  if (type === "profile") (S.empProfile ||= {})[u] = { ...(S.empProfile[u] || {}), ...d };
  if (type === "bank") ((S.empBank ||= {})[u] ||= []).push({ id: uid("k"), ...d, added: todayIso() });
  if (type === "family") ((S.empFamily ||= {})[u] ||= []).push({ id: uid("f"), ...d });
  if (type === "upload") (S.empDocs ||= []).push({ id: uid("d"), empId: u, name: d.docType, number: d.number, issued: todayIso(), expiry: d.expiry, file: d.file, by: me(), at: now() });
  if (type === "asset") (S.assets ||= []).push({ id: uid("a"), empId: u, name: d.asset, serial: d.serial, given: d.given, returned: null, by: me() });
}
// A small form in a modal; onDone(data) runs after validation.
function pplFormModal({ title, text = "", type, u, task = null, okLabel, onDone }) {
  confirmModal({ title: esc(title), text: esc(text), body: `<form class="form" id="pplModalForm" novalidate>${pplTaskFields(type, u, task)}</form>`, okLabel: esc(okLabel),
    onOk: (m) => {
      const f = $("#pplModalForm", m), h = formErrors(f);
      h.cc = pplBranch(u).code; // IBAN format depends on the employee's country
      const data = pplTaskValidate(type, f, h, task);
      if (h.errors.length) { toast(h.errors[0], true); return false; }
      onDone(data);
    } });
}
function pplOpenTask(bid, tid) {
  const b = pplB(bid), task = b?.tasks.find((x) => x.id === tid);
  if (!b || !task) { toast(t("Task not found"), true); return; }
  if (task.status === "Completed") { toast(t("This task is already completed")); return; }
  if (!pplCanDo(b, task)) { toast(t(pplSent(b) ? "You don't have access to this task" : "This task isn't available yet"), true); return; }
  const done = ["download", "custom"].includes(task.type) ? "Mark as Completed" : task.type === "asset" ? "Give Asset" : task.type === "upload" ? "Upload" : "Save";
  pplFormModal({ title: t(task.name), text: `${userName(b.empId)} · ${t("Due")} ${fmtDate(task.due)}`, type: task.type, u: b.empId, task, okLabel: t(done),
    onDone: (data) => { pplApplyData(task.type, b.empId, data); pplCompleteTask(b, task, data); save(); pplRefresh(); toast(t("Task completed successfully")); } });
}
function pplRefresh() { render(); if (pplOpenBid && $("#pplBoarding")) pplOpenBoarding(pplOpenBid); }

/* ===================================================================== */
/* Seed                                                                   */
/* ===================================================================== */
registerSeed(() => {
  const addPerson = (k, o) => { S.extraUsers[k] = o; USERS[k] = o; };
  addPerson("omar", { name: "Omar Nabil", ar: "عمر نبيل", no: "10", title: "Pharmacist", dept: "Operations", section: "Pharmacy", dm: "rua", color: "#8a6d3b", roles: [], login: false, email: "omar@egyptdemo.com", basic: 16000, housing: 1600, transport: 800, joined: "2021-07-01", nationality: "Egyptian", gender: "Male" });
  addPerson("lina", { name: "Lina Farouk", ar: "لينا فاروق", no: "11", title: "Staff Nurse", dept: "Nursing", section: "Inpatient Ward", dm: "abdel", color: "#d0743c", roles: [], login: true, label: "New hire", email: "lina@egyptdemo.com", basic: 12000, housing: 1200, transport: 600, joined: relIso(5), nationality: "Egyptian", gender: "Female" });

  // Workflow templates. NOTE: the ZenHR demo had none built; these two are samples.
  S.wfTemplates = [
    { id: "wt-onb", category: "Onboarding", name: "Hospital staff onboarding", sendWhen: "before", daysBefore: 7, createdBy: "salim", createdAt: now() - 30 * DAY,
      when: { time: "08:30", location: "Head Office – Reception, ground floor", contact: "salim", description: "Bring your original National ID and two photos. Orientation with HR, then a tour of the wards with your manager." },
      tasks: [
        { type: "profile", name: "Complete Profile", days: 2, assignee: "employee" },
        { type: "bank", name: "Add Bank Account", days: 3, assignee: "employee" },
        { type: "family", name: "Add Family Member", days: 5, assignee: "employee" },
        { type: "upload", name: "Upload Document (National ID card)", doc: "National ID card", days: 5, assignee: "employee" },
        { type: "upload", name: "Upload Document (Manpower Sheet)", doc: "Manpower Sheet", days: 7, assignee: "employee" },
        { type: "asset", name: "Give asset", doc: "Laptop", days: 7, assignee: "hr" },
      ] },
    { id: "wt-off", category: "Offboarding", name: "Standard offboarding", createdBy: "salim", createdAt: now() - 30 * DAY,
      tasks: [
        { type: "upload", name: "Upload Document (Signed clearance form)", doc: "Signed clearance form", days: 3, assignee: "employee" },
        { type: "download", name: "Download Document (Experience letter)", doc: "Experience letter", days: 5, assignee: "employee" },
        { type: "custom", name: "Hand over open work to the manager", description: "List open cases and passwords to shared mailboxes; agree the handover with your manager.", days: 5, assignee: "manager" },
        { type: "custom", name: "Return laptop and access card", description: "No 'return asset' task type exists for offboarding in ZenHR, so this is a custom task.", days: 5, assignee: "it" },
        { type: "custom", name: "Revoke system and building access", days: 1, assignee: "it" },
        { type: "custom", name: "Exit interview", days: 5, assignee: "hr" },
      ] },
  ];

  // Assets (only if no other module created them).
  if (!S.assets) {
    S.assets = [];
    const A = (empId, name, serial, given, returned = null) => S.assets.push({ id: uid("a"), empId, name, serial, given, returned });
    A("abdel", "Laptop", "DL-5440-1187", "2020-06-01"); A("abdel", "Access card", "AC-0003", "2020-06-01");
    A("ruba", "Laptop", "DL-5440-0932", "2019-03-10"); A("ruba", "Mobile phone", "SM-A55-2231", "2023-01-15");
    A("sayed", "Laptop", "HP-840-7719", "2023-08-01"); A("sayed", "Access card", "AC-0009", "2023-08-01");
    A("feryal", "Access card", "AC-0008", "2022-04-10"); A("salim", "Laptop", "DL-5440-0457", "2019-05-05");
    A("omar", "Laptop", "HP-840-5512", "2021-07-01", relIso(-21)); A("omar", "Access card", "AC-0010", "2021-07-01", relIso(-20));
  }

  // Employee documents (expiry dates drive the Valid / Expires soon / Expired chips).
  S.empDocs = [];
  const D = (empId, name, number, issued, expiry, file) => S.empDocs.push({ id: uid("d"), empId, name, number, issued, expiry, file, by: "salim", at: now() - 90 * DAY });
  const ids = { magdy: 900, ruba: 400, abdel: 610, rua: 520, bahgat: 300, amgad: 250, salim: 700, feryal: 365, sayed: 18, omar: 200 };
  Object.entries(ids).forEach(([u, exp], i) => {
    D(u, "National ID card", `2${8 + (i % 2)}${String(1000000000000 + i * 7919031).slice(1)}`, addDays(relIso(exp), -7 * 365), relIso(exp), `national-id-${u}.pdf`);
    D(u, "Employment Contract", `CNT-${USERS[u].no}-${USERS[u].joined.slice(0, 4)}`, USERS[u].joined, u === "feryal" ? relIso(-4) : relIso(120 + i * 60), `contract-${u}.pdf`);
  });
  S.empProfile = { abdel: { mobile: "+20 100 555 0103", dob: "1986-04-12", marital: "Married", address: "New Cairo, Cairo", emName: "Mona Gamal", emPhone: "+20 100 555 0199" } };
  S.empBank = { abdel: [{ id: uid("k"), bank: "CIB", holder: "Abdel Galeel Gamal", iban: "EG380019000500000000263180002", added: "2020-06-01" }] };
  S.empFamily = { abdel: [{ id: uid("f"), name: "Mona Gamal", relation: "Spouse", dob: "1989-09-03" }] };

  // Omar Nabil: already terminated (resignation), with final settlement and a completed offboarding.
  const offDate = relIso(-20);
  S.employment.omar = { status: "Terminated", terminatedOn: offDate, includeEnd: true, reason: "Resignation", notes: "Moved to another city. Resignation approved by the department head.",
    bankCommitment: "No", settlement: pplSettlement("omar", offDate, true, "Resignation", 7.5), by: "salim", at: now() - 20 * DAY };
  const ob = pplMakeBoarding("Offboarding", "omar", S.wfTemplates[1], offDate, relIso(-34), "salim");
  ob.notified = true; ob.tasks.forEach((x, i) => Object.assign(x, { status: "Completed", completedAt: now() - (33 - i * 2) * DAY, by: x.assignee === "employee" ? "omar" : x.assignee === "manager" ? "rua" : "salim" }));
  ob.completedAt = now() - 21 * DAY;

  // Lina Farouk: new nurse, starts in 5 days; 2 of her 5 tasks are done (+ the HR asset task).
  S.employment.lina = { status: "Pending", hiredOn: relIso(-2), hiredBy: "salim" };
  const lb = pplMakeBoarding("Onboarding", "lina", S.wfTemplates[0], relIso(5), relIso(-2), "salim");
  lb.notified = true;
  const doneAt = now() - DAY;
  Object.assign(lb.tasks[0], { status: "Completed", completedAt: doneAt, by: "lina" });
  Object.assign(lb.tasks[1], { status: "Completed", completedAt: doneAt + 3600000, by: "lina" });
  S.empProfile.lina = { mobile: "+20 111 555 0142", dob: "1998-02-20", marital: "Single", address: "Nasr City, Cairo", emName: "Hany Farouk", emPhone: "+20 111 555 0177" };
  S.empBank.lina = [{ id: uid("k"), bank: "National Bank of Egypt", holder: "Lina Farouk", iban: "EG800003000100000000123456789", added: relIso(-1) }];
});

/* Demo clock: new hires become Active on their first day; scheduled welcome emails go out. */
DAY_HOOKS.push(() => {
  for (const u of Object.keys(USERS)) {
    if (pplStatus(u) === "Pending" && USERS[u].joined <= todayIso()) {
      S.employment[u].status = "Active";
      pplHist(u, "status", "Pending", "Active", "First working day", "", { by: null });
      notify(u, `${t("Welcome aboard! Today is your first day at")} ${t(PPL_COMPANY)}.`, null, "#/welcome");
      if (USERS[u].dm) notify(USERS[u].dm, `${userName(u)} ${t("starts today and is now Active.")}`, null, `#/employees?id=${u}`);
      notify("salim", `${userName(u)} ${t("starts today and is now Active.")}`, null, `#/employees?id=${u}`);
    }
  }
  pplBoardings().forEach(pplNotifyBoarding);
});

/* Dashboard "My Tasks": open onboarding/offboarding tasks assigned to this user. */
registerTaskProvider((u) => pplBoardings().filter((b) => pplSent(b) && pplStatus(b.empId) !== "Terminated" || (pplSent(b) && b.empId !== u))
  .flatMap((b) => b.tasks.filter((x) => x.status !== "Completed" && pplAssigneeUser(b, x) === u).map((x) => ({
    label: `${t(x.name)}${b.empId !== u ? ` — ${userName(b.empId)}` : ""} (${t(b.category)})`,
    link: isHR(u) && b.empId !== u ? `#/employees?tab=boardings&b=${b.id}&task=${x.id}` : `#/welcome?b=${b.id}&task=${x.id}`,
  }))));

/* ===================================================================== */
/* Employees page (list, profile, new hire, boardings)                    */
/* ===================================================================== */
registerPage("employees", {
  label: "Employees", icon: "employees", order: 3,
  title: (q) => (q.id && pplCanView(q.id) ? userName(q.id) : q.tab === "new" ? t("Add New Employee") : q.tab === "boardings" ? t("Onboarding & Offboarding") : t("Employees")),
  render: (q) => (q.id ? pplProfile(q.id, q.tab || "profile") : q.tab === "new" ? pplHirePage() : q.tab === "boardings" ? pplBoardingsPage() : pplListPage()),
  after: (q) => {
    if (q.tab === "boardings" && q.b && isHR()) {
      pplReplaceHash("#/employees?tab=boardings");
      pplOpenBoarding(q.b);
      if (q.task) pplOpenTask(q.b, q.task);
    }
  },
});
const pplTopTabs = (on) => (isHR() ? [{ label: "Employee Management", href: "#/employees", on: on === "list" },
  { label: "Onboarding & Offboarding", href: "#/employees?tab=boardings", on: on === "boardings", count: pplBoardings().filter((b) => pplBStatus(b) !== "Completed").length }] : null);
function pplStatusMatch(u, f) { const s = pplStatus(u); return f === "all" || (f === "current" ? s === "Active" || s === "Suspended" : s === f); }

function pplListPage() {
  const hr = isHR(), s = pplUi.search.trim().toLowerCase();
  const rows = pplVisiblePeople().filter((u) => pplStatusMatch(u, pplUi.status) && (!pplUi.branch || pplBranch(u).code === pplUi.branch))
    .filter((u) => !s || `${USERS[u].name} ${USERS[u].ar} ${USERS[u].no} ${USERS[u].title} ${USERS[u].dept} ${USERS[u].section}`.toLowerCase().includes(s))
    .sort((a, b) => (+USERS[a].no || 0) - (+USERS[b].no || 0));
  const scope = hr ? "Manage your employees' information, add new employees and keep their records up to date."
    : reportsOf(me()).length ? "You can see your own record and the people who report to you." : "You can see your own record only.";
  const toolbar = `<div class="toolbar ppl-toolbar"><span class="searchwrap">${ICON.search}<input type="search" data-act="ppl-search" placeholder="${t("Search...")}" value="${esc(pplUi.search)}"></span>
    <span class="fchip">${t("Employee status")}: <select data-act="ppl-status">${opts(PPL_STATUS_FILTERS, pplUi.status, false)}</select></span>
    <span class="fchip">${t("Branch")}: <select data-act="ppl-branch">${opts([["", "All branches"], ...pplBranchList().map((b) => [b.code, b.name])], pplUi.branch, false)}</select></span>
    ${pplUi.search || pplUi.status !== "current" || pplUi.branch ? `<a data-act="ppl-reset">${t("Reset")}</a>` : ""}<span class="grow"></span>
    <button class="btn text" data-act="ppl-export">${t("Export")} ${ic("export")}</button></div>`;
  const table = dataTable(["Employment No.", "Employee Name", "Job Role", "Branch", "Work Location", "Department", "Section", "Status"], rows.map((u) => [
    esc(USERS[u].no), pplEmpCell(u), esc(t(USERS[u].title)), esc(pplBranchName(pplBranch(u))), t("Head Office"), esc(t(USERS[u].dept)), esc(t(USERS[u].section || "—")),
    `${chip(pplStatus(u))}${pplStatus(u) === "Pending" ? `<small class="muted ppl-block">${t("starts")} ${fmtDate(USERS[u].joined)}</small>` : ""}`]), "No employees found");
  const actions = hr ? `<button class="btn" data-act="ppl-import">${ic("upload")} ${t("Import Employees")}</button><button class="btn primary" data-act="ppl-new">${ic("plus")} ${t("Add New Employee")}</button>` : "";
  return classicCard({ title: "Employee Management", actions, intro: `<p class="ppl-intro">${t(scope)}</p>`, tabs: pplTopTabs("list"), body: toolbar + table });
}

/* ---------------------------- Profile ---------------------------- */
// ZenHR's tab order (raw-notes "Employee profile"); History = the professional-info audit trail; Requests is the demo's own extra.
const PPL_TABS = [["profile", "Profile"], ["bank", "Bank Accounts"], ["family", "Family Info"], ["docs", "Documents"], ["comp", "Competencies"], ["succ", "Succession Plan"], ["ins", "Insurance"],
  ["air", "Air Ticket Allowances"], ["timeoff", "Timeoff Setup"], ["assets", "Assets"], ["parttime", "Part Time Types"], ["disc", "Disciplinary Actions"], ["sched", "Schedules"], ["contracts", "Contracts"],
  ["addl", "Additional Info"], ["history", "History"], ["requests", "Requests"]];
// Tab access rules live in pplCanTab (bank, family, insurance, air tickets, contracts: HR + the employee only).
function pplTabsFor(u) { return PPL_TABS.filter(([k]) => pplCanTab(u, k)); }
function pplProfile(u, tab) {
  if (!USERS[u]) return `<section class="classic ppl-access"><h2>${t("Employee not found")}</h2><a href="#/employees">${t("Back to Employees")}</a></section>`;
  if (!pplCanView(u)) return pplNoAccess("You don't have access to this employee's profile");
  pplEnsure();
  const U = USERS[u], st = pplStatus(u), self = u === me(), emp = S.employment?.[u] || {};
  const tabs = pplTabsFor(u);
  if (!tabs.some(([k]) => k === tab)) tab = "profile";
  const off = pplOpenOf(u, "Offboarding"), onb = pplOpenOf(u, "Onboarding");
  const wrap = (btn, why) => (why ? `<span title="${esc(t(why))}">${btn.replace("<button", "<button disabled")}</span>` : btn);
  const menu = ui.menu === "ppl-actions" ? `<div class="menu">
      ${off ? `<button data-act="ppl-open-b" data-b="${off.id}">${t("View Offboarding")}</button>` : wrap(`<button data-act="ppl-offboard" data-u="${u}">${t("Offboard Employee")}</button>`, self ? "You can't offboard yourself" : "")}
      ${wrap(`<button data-act="ppl-terminate" data-u="${u}">${t("Terminate Employee")}</button>`, self ? "You can't terminate yourself" : st === "Terminated" ? "This employee is already terminated" : "")}</div>` : "";
  const actions = isHR() ? `<span class="rel"><button class="btn" data-act="ppl-actions">${t("Actions")} ${ic("chev")}</button>${menu}</span>` : "";
  const head = `<section class="classic ppl-head">${avatar(u, "ppl-big")}
    <div class="ppl-id"><h2>${esc(U.name)} <small>#${esc(U.no)}</small></h2><div class="ppl-ar">${esc(U.ar || "")}</div>
      <div class="ppl-meta"><span>${esc(t(U.title))}</span><span>${esc(t(U.dept))}${U.section ? ` · ${esc(t(U.section))}` : ""}</span><span>${t("Direct Manager")}: ${U.dm ? pplLink(U.dm) : "—"}</span></div></div>
    <div class="ppl-side">${chip(st)}${actions}</div></section>`;
  let banners = "";
  if (st === "Pending") banners += `<div class="banner info">${ic("info")} ${t("New hire: Pending until the first working day")} (${fmtDate(U.joined)}).</div>`;
  if (st === "Terminated") banners += `<div class="banner risk">${ic("warn")} ${t("Terminated on")} <b>${fmtDate(emp.terminatedOn)}</b> · ${t("Reason")}: ${esc(t(emp.reason || "—"))}${emp.settlement && (isHR() || self) ? ` · <a data-act="ppl-settlement" data-u="${u}">${t("View final settlement")}</a>` : ""}</div>`;
  [onb, off].filter(Boolean).forEach((b) => (banners += `<div class="banner info">${ic("tasks")} ${t(b.category)} ${t("in progress")}: ${pplDone(b)} / ${b.tasks.length} ${t("tasks completed")} · <a ${isHR() ? `data-act="ppl-open-b" data-b="${b.id}"` : `href="#/welcome?b=${b.id}"`}>${t("View")}</a></div>`));
  const body = { profile: pplTabProfile, bank: pplTabBank, family: pplTabFamily, docs: pplTabDocs, comp: pplTabComp, succ: pplTabSucc, ins: pplTabIns, air: pplTabAir, timeoff: pplTabTimeoff, assets: pplTabAssets,
    parttime: pplTabPart, disc: pplTabDisc, sched: pplTabSched, contracts: pplTabContracts, addl: pplTabAddl, history: pplTabHistory, requests: pplTabRequests }[tab](u);
  return `<div class="ppl-back"><a href="#/employees">‹ ${t("Employees")}</a></div>${head}${banners}<div class="ppl-profile">${classicCard({ tabs: tabs.map(([k, l]) => ({ label: l, href: `#/employees?id=${encodeURIComponent(u)}&tab=${k}`, on: k === tab })), body })}</div>`;
}
const pplKv = (rows) => `<div class="box"><dl class="kv">${rows.map(([k, v]) => `<dt>${esc(t(k))}</dt><dd>${v}</dd>`).join("")}</dl></div>`;
function pplTabProfile(u) {
  const U = USERS[u], p = S.empProfile?.[u] || {}, emp = S.employment?.[u] || {};
  const personal = pplCanSeePersonal(u) ? pplKv([["Full name (English)", esc(U.name)], ["Full name (Arabic)", esc(U.ar || "—")], ["Gender", esc(t(U.gender || "—"))], ["Nationality", esc(t(U.nationality || "—"))],
    ["Date of birth", p.dob ? fmtDate(p.dob) : "—"], ["Marital status", esc(t(p.marital || "—"))], ["Mobile number", esc(p.mobile || "—")], ["Home address", esc(p.address || "—")],
    ["Emergency contact", p.emName ? `${esc(p.emName)} (${esc(p.emPhone)})` : "—"]])
    : `<div class="box ppl-locked">${ic("lock")} ${t("Personal information is visible to HR and the employee only.")}</div>`;
  const prof = pplKv([["Employment No.", esc(U.no)], ["Job Role", esc(t(U.title))], ["Department", esc(t(U.dept))], ["Section", esc(t(U.section || "—"))], ["Work Location", t("Head Office")], ["Branch", esc(pplBranchName(pplBranch(u)))], ["Country", esc(t(pplBranch(u).country))], ["Currency", esc(pplBranch(u).currency)],
    ["Direct Manager", U.dm ? pplLink(U.dm) : "—"], ["Joining date", fmtDate(U.joined)], ["Email", esc(U.email || "—")], ["Employment status", chip(pplStatus(u))],
    ...(emp.terminatedOn ? [["Termination date", fmtDate(emp.terminatedOn)], ["Termination reason", esc(t(emp.reason))]] : [])]);
  // Salary numbers are not even put in the page for people who may not see them.
  const salary = pplCanSeeSalary(u)
    ? `<div class="box ppl-salary ppl-blur" data-act="ppl-reveal" title="${t("Click to show or hide")}"><dl class="kv"><dt>${t("Basic salary")}</dt><dd>${pplMoney(U.basic, u)}</dd><dt>${t("Housing allowance")}</dt><dd>${pplMoney(U.housing, u)}</dd>
        <dt>${t("Transportation allowance")}</dt><dd>${pplMoney(U.transport, u)}</dd><dt><b>${t("Total")}</b></dt><dd><b>${pplMoney((U.basic || 0) + (U.housing || 0) + (U.transport || 0), u)}</b></dd></dl></div><div class="note">${ic("lock", 12)} ${t("Salary is blurred. Click to show or hide.")}</div>`
    : `<div class="box ppl-locked">${ic("lock")} ${t("Salary information is visible to HR, finance and the employee only.")}</div>`;
  const histLink = pplCanTab(u, "history") ? `<a href="#/employees?id=${encodeURIComponent(u)}&tab=history">${t("History")}</a>` : "";
  const editBtn = isHR() ? `<a data-act="ppl-job-edit" data-u="${u}">${t("Edit")}</a>` : "";
  return `<div class="two-col"><div><div class="section-title">${t("Personal Information")}</div>${personal}${pplMuqeem(u)}</div><div><div class="section-title ppl-st">${t("Professional Information")}<span class="grow"></span>${editBtn}${histLink}</div>${prof}
    <div class="section-title">${t("Salary")}</div>${salary}</div></div>`;
}
// KSA non-Saudis: Muqeem (iqama) card. ZenHR's KSA branch has a live Muqeem link; here it's informational.
function pplMuqeem(u) {
  const U = USERS[u];
  if (pplBranch(u).code !== "SA" || U.nationality === "Saudi" || !pplCanSeePersonal(u)) return "";
  const exp = U.iqamaExpiry, [s, c] = exp ? pplDocState(exp) : ["Not recorded", "s-waiting"];
  return `<div class="section-title">${t("Muqeem (Iqama)")} ${pplChip("KSA", "s-info")}</div>${pplKv([["Iqama number", esc(U.iqama || "—")], ["Iqama expiry", exp ? fmtDate(exp) : "—"], ["Status", pplChip(s, c)], ["Nationality", esc(t(U.nationality))]])}
    <div class="note">${t("In ZenHR's KSA branch these come from the live Muqeem link (iqamas, exit/re-entry and final exit visas). Shown here for information only.")}</div>`;
}
const pplMaskIban = (iban) => `${iban.slice(0, 4)} •••• •••• ${iban.slice(-4)}`;
function pplTabBank(u) {
  const list = S.empBank?.[u] || [];
  return `<div class="classic-head"><h2>${t("Bank Accounts")}</h2><span class="grow"></span><button class="btn primary" data-act="ppl-add" data-kind="bank" data-u="${u}">${ic("plus")} ${t("Add Bank Account")}</button></div>
    ${dataTable(["Bank name", "Account holder name", "IBAN", "Added on"], list.map((k) => [esc(t(k.bank)), esc(k.holder), `<span class="ppl-iban" dir="ltr" data-act="ppl-iban" data-full="${esc(k.iban)}" title="${t("Click to show or hide")}">${esc(pplMaskIban(k.iban))}</span>`, fmtDate(k.added)]), "No bank accounts yet")}`;
}
function pplTabFamily(u) {
  const list = S.empFamily?.[u] || [];
  return `<div class="classic-head"><h2>${t("Family Info")}</h2><span class="grow"></span><button class="btn primary" data-act="ppl-add" data-kind="family" data-u="${u}">${ic("plus")} ${t("Add Family Member")}</button></div>
    ${dataTable(["Name", "Relationship", "Date of birth"], list.map((f) => [esc(f.name), esc(t(f.relation)), fmtDate(f.dob)]), "No family members yet")}`;
}
const pplDocState = (exp) => (!exp ? ["No expiry", "s-waiting"] : exp < todayIso() ? ["Expired", "s-rejected"] : daysBetween(todayIso(), exp) <= 30 ? ["Expires soon", "s-pending"] : ["Valid", "s-approved"]);
function pplTabDocs(u) {
  const list = (S.empDocs || []).filter((d) => d.empId === u);
  const canAdd = isHR() || u === me();
  return `<div class="classic-head"><h2>${t("Documents")}</h2><span class="grow"></span>${canAdd ? `<button class="btn primary" data-act="ppl-add" data-kind="upload" data-u="${u}">${ic("plus")} ${t("Add Document")}</button>` : ""}</div>
    ${dataTable(["Document", "Number", "Issue date", "Expiry date", "Status", "File", ...(isHR() ? ["Actions"] : [])], list.map((d) => { const [s, c] = pplDocState(d.expiry);
      return [`<b>${esc(t(d.name))}</b>`, esc(d.number || "—"), fmtDate(d.issued), d.expiry ? fmtDate(d.expiry) : "—", pplChip(s, c), `<span class="muted">📎 ${esc(d.file || "—")}</span>`,
        ...(isHR() ? [`<a class="ppl-danger" data-act="ppl-doc-del" data-d="${d.id}">${t("Delete")}</a>`] : [])]; }), "No documents yet")}`;
}
function pplTabAssets(u) {
  const list = (S.assets || []).filter((a) => a.empId === u);
  const hr = isHR();
  return `<div class="classic-head"><h2>${t("Assets")}</h2><span class="grow"></span>${hr ? `<button class="btn primary" data-act="ppl-add" data-kind="asset" data-u="${u}">${ic("plus")} ${t("Give Asset")}</button>` : ""}</div>
    ${dataTable(["Asset", "Serial number", "Given on", "Returned on", "Status", ...(hr ? ["Actions"] : [])], list.map((a) => [`<b>${esc(t(a.name))}</b>`, esc(a.serial || "—"), fmtDate(a.given), a.returned ? fmtDate(a.returned) : "—",
      a.returned ? pplChip("Returned", "s-approved") : pplChip("With employee", "s-info"), ...(hr ? [a.returned ? "" : `<a data-act="ppl-return" data-a="${a.id}">${t("Mark as returned")}</a>`] : [])]), "No assets yet")}`;
}
// Disciplinary actions belong to another module (S.disciplinary); we only list this person's entries.
function pplTabDisc(u) {
  const list = (Array.isArray(S.disciplinary) ? S.disciplinary : []).filter((d) => d && d.empId === u);
  const d8 = (x) => (/^\d{4}-\d{2}-\d{2}/.test(String(x || "")) ? fmtDate(x) : esc(x || "—"));
  return `<div class="classic-head"><h2>${t("Disciplinary Actions")}</h2><span class="grow"></span>${PAGES.disciplinary && isHR() ? `<a href="#/disciplinary">${t("Open Disciplinary Actions")}</a>` : ""}</div>
    ${dataTable(["Effective date", "Disciplinary Action rule", "Disciplinary Action Type", "Deduction Type", "Drop After", "Status"], list.map((d) => [d8(d.effective || d.effectiveDate || d.date), esc(t(d.rule || d.ruleName || "—")),
      esc(t(d.actionType || d.type || "—")), esc(t(d.deductionType || d.deduction || "—")), d8(d.dropAfter), d.status ? chip(d.status) : "—"]), "No disciplinary actions")}`;
}
function pplTabRequests(u) {
  const list = S.requests.filter((r) => r.empId === u).sort((a, b) => b.createdAt - a.createdAt);
  return `<div class="classic-head"><h2>${t("Requests")}</h2></div>${dataTable(["Serial Number", "Type", "Date Requested", "Status", "Actions"],
    list.map((r) => [esc(r.serial), typeLabel(r.type), fmtDateTime(r.createdAt), chip(r.status), `<a data-act="view" data-id="${r.id}">${t("View")}</a>`]), "No requests found")}`;
}
function pplShowSettlement(u) {
  const e = S.employment?.[u], s = e?.settlement;
  if (!s || !(isHR() || u === me())) return;
  confirmModal({ title: `${t("Employee Final Settlement")} — ${esc(userName(u))}`, okLabel: t("Close"), onOk: () => {},
    body: `${pplKv([["Termination date", fmtDate(e.terminatedOn)], ["Reason", esc(t(e.reason))], ["Salary for days worked", `${pplMoney(s.salary, u)} <small class="muted">(${s.days} ${t("days")})</small>`],
      ["Leave balance encashment", `${pplMoney(s.encash, u)} <small class="muted">(${num3(s.balDays)} ${t("days")})</small>`], ["End-of-service award", `${pplMoney(s.eos || 0, u)}${s.eosNote ? ` <small class="muted">(${esc(t(s.eosNote))})</small>` : ""}`], ["Unpaid loan balance", `− ${pplMoney(s.loans, u)}`], ["Other additions / deductions", pplMoney(s.other, u)],
      ["Total", `<b>${pplMoney(s.total, u)}</b>`], ["Recorded by", `${esc(userName(e.by))} · ${fmtDateTime(e.at)}`]])}${s.edited ? `<div class="note">${t("Amounts were edited by HR.")}</div>` : ""}` });
}

/* ---------------------------- Boardings list + drawer ---------------------------- */
function pplBoardingsPage() {
  if (!isHR()) return pplNoAccess();
  const list = pplBoardings().filter((b) => USERS[b.empId] && (!pplUi.bcat || b.category === pplUi.bcat) && (!pplUi.bstatus || pplBStatus(b) === pplUi.bstatus));
  const filters = `<div class="filters"><span class="fchip">${t("Category")}: <select data-act="ppl-bcat">${opts([["", "All"], ["Onboarding", "Onboarding"], ["Offboarding", "Offboarding"]], pplUi.bcat, false)}</select></span>
    <span class="fchip">${t("Status")}: <select data-act="ppl-bstatus">${opts([["", "All"], ["Not Started", "Not Started"], ["In Progress", "In Progress"], ["Completed", "Completed"]], pplUi.bstatus, false)}</select></span></div>`;
  const rows = list.map((b) => [pplEmpCell(b.empId), t(b.category), esc(t(b.templateName)),
    `${fmtDate(b.date)}<small class="muted ppl-block">${t(b.category === "Onboarding" ? "First working day" : "Last working day")}</small>`, chip(pplBStatus(b)), pplPctBar(b), `<a data-act="ppl-open-b" data-b="${b.id}">${t("View")}</a>`]);
  const actions = `<button class="btn" data-act="ppl-mass">${ic("upload")} ${t("Mass-Onboard Employees")}</button><button class="btn primary" data-act="ppl-new">${ic("plus")} ${t("Add New Employee")}</button>`;
  return classicCard({ title: "Onboarding & Offboarding", actions, tabs: pplTopTabs("boardings"),
    intro: `<p class="ppl-intro">${t("Each boarding is a task list sent to the employee, HR, IT or the manager from a workflow template.")} <a href="#/workflows">${t("Workflow Templates")}</a></p>`,
    body: filters + dataTable(["Employee", "Category", "Template", "Date", "Status", "% Done", "Actions"], rows, "No boardings found") });
}
function pplClearance(b) {
  const open = b.tasks.filter((x) => x.status !== "Completed").length;
  const assets = (S.assets || []).filter((a) => a.empId === b.empId && !a.returned);
  return `<div class="section-title">${t("Clearance status")}</div><div class="box ppl-clear">${!open && !assets.length ? pplChip("Cleared", "s-approved") : pplChip("Not cleared", "s-pending")}
    <span>${open} ${t("open tasks")} · ${assets.length} ${t("unreturned assets")}</span></div>
    ${assets.length ? `<div class="note">${assets.map((a) => `${esc(t(a.name))} (${esc(a.serial || "—")})`).join(", ")} — ${t("mark them as returned in the profile's Assets tab.")}</div>` : ""}`;
}
function pplWhenBox(b) {
  const w = b.when;
  if (!w) return "";
  return pplKv([["Arrival time", esc(w.time || "—")], ["Location", esc(t(w.location || "—"))], ["Contact person", w.contact && USERS[w.contact] ? `${esc(userName(w.contact))} · ${esc(USERS[w.contact].email)}` : "—"], ["Description", esc(t(w.description || "—"))]]);
}
function pplOpenBoarding(id) {
  const b = pplB(id);
  if (!b) { toast(t("Not found"), true); return; }
  if (!isHR()) { go("welcome", { b: id }); return; }
  ui.menu = null; pplOpenBid = id;
  const on = b.category === "Onboarding";
  const items = b.tasks.map((x, i) => `<div class="item ppl-titem"><span class="ppl-num">${i + 1}</span><div class="grow"><b>${esc(t(x.name))}</b>
      <small>${t(PPL_TASK_TYPES[x.type])} · ${t("Assigned to")}: ${esc(pplAssigneeLabel(b, x))} · ${t("Due")} ${fmtDate(x.due)}${x.status === "Completed" ? ` · ${t("done by")} ${esc(userName(x.by))}, ${fmtDate(x.completedAt)}` : ""}</small></div>
      ${pplTaskChip(x)}${pplCanDo(b, x) ? `<button class="btn ppl-sm" data-act="ppl-task" data-b="${b.id}" data-t="${x.id}">${t("Open Task")}</button>` : ""}</div>`).join("");
  const body = `<div class="emp-card">${avatar(b.empId)}<div><b>${pplLink(b.empId)}</b><small>#${esc(USERS[b.empId].no)} · ${esc(t(USERS[b.empId].title))} · ${chip(pplStatus(b.empId))}</small></div></div>
    <div class="section-title">${t("Details")}</div>${pplKv([["Template", esc(t(b.templateName))], [on ? "First working day" : "Last working day", fmtDate(b.date)],
      [on ? "Welcome Email" : "Sent to employee", pplSent(b) ? `${t("Sent on")} ${fmtDate(b.sentOn)}` : `${t("Scheduled for")} ${fmtDate(b.sentOn)}`], ["Started by", esc(userName(b.createdBy))]])}
    ${on && b.when ? `<div class="section-title">${t("When, where, who")}</div>${pplWhenBox(b)}` : ""}
    <div class="section-title">${t("Tasks")} — ${pplDone(b)} / ${b.tasks.length}</div>${pplPctBar(b)}<div class="checklist" style="margin-top:10px">${items}</div>${on ? "" : pplClearance(b)}`;
  openLayer(drawer({ id: "pplBoarding", title: t(b.category), chipHtml: chip(pplBStatus(b)), body,
    footer: `<a href="#/employees?id=${encodeURIComponent(b.empId)}" data-act="close">${t("Open profile")}</a><span class="grow"></span><button class="btn" data-act="ppl-portal" data-b="${b.id}">${t("Employee view")}</button><button class="btn primary" data-act="close">${t("Close")}</button>` }));
}

/* ---------------------------- Add New Employee (onboarding wizard) ---------------------------- */
const PPL_HIRE_STEPS = ["Personal Information", "Job Information", "First Day & Onboarding", "Review"];
const pplDepts = () => [...new Set([...Object.values(USERS).map((x) => x.dept), "Nursing", "Pharmacy", "Radiology"])].sort();
function pplHireNew() { pplHire = { step: 1, d: { no: pplNextNo(), branch: (typeof curBranch === "function" ? curBranch()?.code : "") || "EG", nationality: "Egyptian", location: "Head Office", housing: "0", transport: "0", firstDay: relIso(14), tpl: pplTemplates("Onboarding")[0]?.id || "none" } }; }
function pplTplPreview(tpl, day) {
  if (!tpl) return `<div class="info">${t("No onboarding tasks will be sent. You can start one later from the boardings list.")}</div>`;
  const sent = pplSendDate(tpl, day);
  return `<div class="box ppl-preview"><b>${esc(t(tpl.name))}</b> · ${tpl.tasks.length} ${t("tasks")}<div class="note">${t("Welcome Email")}: ${sent <= todayIso() ? t("sent today when you create the employee") : `${t("Scheduled for")} ${fmtDate(sent)}`}
    (${tpl.sendWhen === "before" ? `${tpl.daysBefore} ${t("days before the hire date")}` : t("on the hire date")})</div>
    <ol>${tpl.tasks.map((x) => `<li>${esc(t(x.name || pplDefaultName(x)))} <small class="muted">· ${t(PPL_ASSIGNEES[x.assignee] || "Employee")} · ${x.days} ${t("days to complete")}</small></li>`).join("")}</ol></div>`;
}
// Open the Add New Employee wizard pre-filled (used by Recruitment when an applicant is hired).
// prefill keys: first, last, ar, email, mobile, title, dept, section, dm, branch, nationality, gender, basic, housing, transport, firstDay, source.
function pplStartHire(prefill = {}) { if (!isHR()) return; pplHireNew(); Object.assign(pplHire.d, prefill); go("employees", { tab: "new" }); }
window.pplStartHire = pplStartHire;
function pplHirePage() {
  if (!isHR()) return pplNoAccess();
  if (!pplHire) pplHireNew();
  const { step, d } = pplHire, val = (k) => esc(d[k] ?? "");
  const bar = `<div class="steps-bar">${PPL_HIRE_STEPS.map((x, i) => `<div class="s ${i + 1 < step ? "done" : i + 1 === step ? "now" : ""}"><b>${i + 1}. ${t(x)}</b></div>`).join("")}</div>`;
  let body = "";
  if (step === 1) body = `<div class="ppl-grid">${field("First name (English)", `<input name="first" value="${val("first")}">`, true)}${field("Last name (English)", `<input name="last" value="${val("last")}">`, true)}
    ${field("Full name (Arabic)", `<input name="ar" dir="rtl" value="${val("ar")}">`)}${field("Gender", `<select name="gender">${opts(["Male", "Female"], d.gender)}</select>`, true)}
    ${field("Nationality", `<select name="nationality">${opts(["Egyptian", "Iraqi", "Saudi", "Jordanian", "Lebanese", "Indian", "Other"], d.nationality)}</select>`, true)}${field("Date of birth", `<input type="date" name="dob" max="${todayIso()}" value="${val("dob")}">`)}
    ${field("Email", `<input type="email" name="email" value="${val("email")}" dir="ltr">`, true, t("Used to log in and to receive the Welcome Email."))}${field("Mobile number", `<input name="mobile" value="${val("mobile")}" dir="ltr">`)}</div>`;
  if (step === 2) body = `<div class="ppl-grid">${field("Employment No.", `<input name="no" value="${val("no")}">`, true)}${field("Job Role", `<input name="title" value="${val("title")}" placeholder="${t("e.g. Staff Nurse")}">`, true)}
    ${field("Department", `<select name="dept">${opts(pplDepts(), d.dept)}</select>`, true)}${field("Section", `<input name="section" value="${val("section")}">`)}
    ${field("Branch", `<select name="branch">${opts(pplBranchList().map((b) => [b.code, `${b.name} (${b.currency})`]), d.branch, false)}</select>`, true)}
    ${field("Direct Manager", `<select name="dm">${empOptions(activePeople(), d.dm)}</select>`, true)}${field("Work Location", `<select name="location">${opts(["Head Office"], d.location, false)}</select>`, true)}
    ${field("Basic salary (per month)", `<input type="number" min="0" name="basic" value="${val("basic")}">`, true)}${field("Housing allowance (per month)", `<input type="number" min="0" name="housing" value="${val("housing")}">`)}
    ${field("Transportation allowance (per month)", `<input type="number" min="0" name="transport" value="${val("transport")}">`)}<div class="field calc"><span>${t("Total monthly salary")}</span><b data-ppl-hiretotal>—</b></div></div>`;
  if (step === 3) {
    const tpl = pplTemplates("Onboarding").find((x) => x.id === d.tpl);
    body = `<div class="ppl-grid">${field("First working day", `<input type="date" name="firstDay" value="${val("firstDay")}">`, true, t("The employee stays Pending until this date."))}
      ${field("Onboarding template", `<select name="tpl">${opts([...pplTemplates("Onboarding").map((x) => [x.id, x.name]), ["none", "Don't send an onboarding"]], d.tpl, false)}</select>`, true)}</div>${pplTplPreview(tpl, d.firstDay)}`;
  }
  if (step === 4) {
    const tpl = pplTemplates("Onboarding").find((x) => x.id === d.tpl);
    body = `<div class="two-col"><div><div class="section-title">${t("Personal Information")}</div>${pplKv([["Name", esc(`${d.first} ${d.last}`)], ["Full name (Arabic)", esc(d.ar || "—")], ["Gender", esc(t(d.gender))], ["Nationality", esc(t(d.nationality))], ["Email", esc(d.email)], ["Mobile number", esc(d.mobile || "—")]])}</div>
      <div><div class="section-title">${t("Job Information")}</div>${pplKv([["Employment No.", esc(d.no)], ["Branch", esc(pplBranchName(pplBranchByCode(d.branch)))], ["Job Role", esc(d.title)], ["Department", esc(t(d.dept))], ["Section", esc(d.section || "—")], ["Direct Manager", esc(userName(d.dm))],
        ["Total monthly salary", pplMoneyB(+d.basic + +(d.housing || 0) + +(d.transport || 0), pplHire.d.branch)], ["First working day", fmtDate(d.firstDay)], ["Onboarding template", esc(t(tpl?.name || "Don't send an onboarding"))]])}</div></div>`;
  }
  const foot = `<div class="ppl-foot"><button class="btn" data-act="ppl-hire-cancel">${t("Cancel")}</button><span class="grow"></span>${step > 1 ? `<button class="btn" data-act="ppl-hire-back">${t("Back")}</button>` : ""}
    <button class="btn primary" data-act="ppl-hire-next">${t(step === 4 ? "Create Employee" : "Next")}</button></div>`;
  return classicCard({ title: "Add New Employee", body: `${bar}<form class="form" id="pplHireForm" novalidate>${body}</form>${foot}` });
}
function pplHireCalc(form) { const el = $("[data-ppl-hiretotal]", form); if (el) el.textContent = pplMoneyB(+form.elements.basic.value + +form.elements.housing.value + +form.elements.transport.value, pplHire.d.branch); }
function pplHireValidate(step, form) {
  const h = formErrors(form), { v, bad, need } = h;
  if (step === 1) {
    need("first", "First name"); need("last", "Last name"); need("gender", "Gender"); need("nationality", "Nationality"); need("email", "Email");
    if (v("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) bad("email", t("Email is invalid"));
    else if (v("email") && Object.values(USERS).some((x) => (x.email || "").toLowerCase() === v("email").toLowerCase())) bad("email", t("Email has already been taken"));
    if (v("dob") && daysBetween(v("dob"), todayIso()) < 18 * 365.25) bad("dob", t("Employee must be at least 18 years old"));
    if (v("mobile") && !/^\+?[\d\s-]{8,}$/.test(v("mobile"))) bad("mobile", t("Mobile number is invalid"));
  }
  if (step === 2) {
    need("no", "Employment No."); need("branch", "Branch"); need("title", "Job Role"); need("dept", "Department"); need("dm", "Direct Manager"); need("basic", "Basic salary");
    if (v("no") && Object.values(USERS).some((x) => x.no === v("no"))) bad("no", t("Employment number has already been taken"));
    if (v("basic") && +v("basic") <= 0) bad("basic", t("Amount must be more than 0"));
    if (+v("housing") < 0) bad("housing", t("Amount must be 0 or more"));
    if (+v("transport") < 0) bad("transport", t("Amount must be 0 or more"));
  }
  if (step === 3) { need("firstDay", "First working day"); need("tpl", "Onboarding template"); if (v("firstDay") && v("firstDay") < relIso(-365)) bad("firstDay", t("First working day can't be more than a year ago")); }
  return h.errors;
}
function pplHireCreate() {
  const d = pplHire.d;
  let base = d.first.toLowerCase().replace(/[^a-z]/g, "") || "emp", key = base, n = 2;
  while (USERS[key]) key = base + n++;
  const o = { name: `${d.first} ${d.last}`, ar: d.ar || `${d.first} ${d.last}`, no: d.no, title: d.title, dept: d.dept, section: d.section || `${d.dept} Section`, dm: d.dm,
    color: PPL_COLORS[Object.keys(USERS).length % PPL_COLORS.length], roles: [], login: true, label: "New hire", email: d.email, basic: +d.basic, housing: +(d.housing || 0), transport: +(d.transport || 0),
    joined: d.firstDay, nationality: d.nationality, gender: d.gender, branch: d.branch || "EG" };
  S.extraUsers[key] = o; USERS[key] = o;
  S.employment[key] = { status: d.firstDay > todayIso() ? "Pending" : "Active", hiredOn: todayIso(), hiredBy: me() };
  pplEnsure(); (S.contracts[key] || []).forEach((c) => { c.by = me(); c.at = now(); });
  pplHist(key, "status", "", S.employment[key].status, "Hired", `${t("First working day")} ${fmtDate(d.firstDay)}`);
  if (d.dob || d.mobile) (S.empProfile ||= {})[key] = { dob: d.dob, mobile: d.mobile };
  const tpl = pplTemplates("Onboarding").find((x) => x.id === d.tpl);
  if (tpl) pplNotifyBoarding(pplMakeBoarding("Onboarding", key, tpl, d.firstDay, pplSendDate(tpl, d.firstDay)));
  if (d.dm !== me()) notify(d.dm, `${o.name} ${t("will join your team on")} ${fmtDate(d.firstDay)}.`, null, `#/employees?id=${key}`);
  pplHire = null; save();
  go("employees", { id: key });
  toast(t("Employee added successfully"));
}

/* ---------------------------- Termination (2-step wizard) ---------------------------- */
function pplUnpaidLoans(u) {
  const list = S.requests.filter((r) => r.empId === u && r.type === "loan" && r.status === "Approved" && r.fields.schedule)
    .map((r) => ({ r, unpaid: r.fields.schedule.filter((p) => p.status !== "Paid") })).filter((x) => x.unpaid.length);
  return { list, total: list.reduce((s, x) => s + x.unpaid.reduce((a, p) => a + p.amount, 0), 0) };
}
// Final settlement: salary for days worked in the final month (monthly gross / 30), Annual Regular balance x basic / 30,
// plus the end-of-service award by country (KSA Art. 84/85 only; see countries.js), minus unpaid loans.
function pplSettlement(u, date, includeEnd, reason, balOverride) {
  const U = USERS[u], d = parseDate(date);
  const days = Math.min(30, Math.max(0, d.getDate() - (includeEnd ? 0 : 1)));
  const gross = (U.basic || 0) + (U.housing || 0) + (U.transport || 0);
  const bal = balOverride ?? (S.balances?.[u]?.["Annual Vacations - Regular"]?.available || 0);
  const salary = pplR2((gross / 30) * days), encash = pplR2((bal * (U.basic || 0)) / 30), loans = pplR2(pplUnpaidLoans(u).total);
  const years = Math.max(0, Math.floor(daysBetween(U.joined, date) / 365.25));
  const award = typeof endOfServiceAward === "function" ? endOfServiceAward(u, years, (U.basic || 0) + (U.housing || 0), reason) : { amount: 0, note: "" };
  const eos = pplR2(award.amount);
  return { days, month: `${MONTHS[d.getMonth()]} ${d.getFullYear()}`, gross, salary, balDays: bal, encash, years, eos, eosNote: award.note || "", loans, other: 0,
    currency: pplBranch(u).currency, total: pplR2(salary + encash + eos - loans) };
}
function pplBackgroundCheck(u) {
  const items = [];
  pplUnpaidLoans(u).list.forEach(({ r, unpaid }) => items.push(`${t("Open loan")} ${esc(r.serial)}: ${unpaid.length} ${t("unpaid instalments")} (${pplMoney(unpaid.reduce((a, p) => a + p.amount, 0), u)})`));
  S.requests.filter((r) => r.empId === u && isOpen(r)).forEach((r) => items.push(`${t("Pending request")} ${esc(r.serial)} (${typeLabel(r.type)}, ${t(r.status)})`));
  (S.assets || []).filter((a) => a.empId === u && !a.returned).forEach((a) => items.push(`${t("Unreturned asset")}: ${esc(t(a.name))} (${esc(a.serial || "—")})`));
  const onb = pplOpenOf(u, "Onboarding");
  if (onb) items.push(`${t("Onboarding still in progress")} (${pplPct(onb)}%)`);
  const reps = reportsOf(u).filter((x) => x !== u);
  if (reps.length) items.push(`${reps.length} ${t("direct report(s) still report to this employee; assign them a new manager")}: ${reps.map((x) => esc(userName(x))).join(", ")}`);
  return items;
}
function pplOpenTerm(u) {
  if (!isHR()) { toast(t("You don't have access to this action"), true); return; }
  ui.menu = null;
  pplTerm = { u, step: 1, d: { date: todayIso(), includeEnd: true, reason: "", notes: "", bank: "", gosi: false }, s: null };
  render(); pplTermRender();
}
function pplTermRender() {
  const { u, step, d } = pplTerm, U = USERS[u];
  const bar = `<div class="steps-bar"><div class="s ${step === 1 ? "now" : "done"}"><b>1. ${t("Termination Details")}</b>${t("Date, reason and background check")}</div><div class="s ${step === 2 ? "now" : ""}"><b>2. ${t("Employee Final Settlement")}</b>${t("Review and adjust the amounts")}</div></div>`;
  const risk = `<div class="banner risk">${ic("warn")} ${t("In ZenHR, termination has no approval step: any HR admin can complete it alone (risk from the evaluation report).")}</div>`;
  const emp = `<div class="emp-card" style="margin-bottom:14px">${avatar(u)}<div><b>${esc(userName(u))}</b><small>#${esc(U.no)} · ${esc(t(U.title))} · ${esc(t(U.dept))} · ${t("Joined")} ${fmtDate(U.joined)}</small></div></div>`;
  let body;
  if (step === 1) {
    const checks = pplBackgroundCheck(u);
    body = `<form class="form" id="pplTermForm" novalidate>
      ${field("Termination date", `<input type="date" name="date" value="${esc(d.date)}" min="${esc(U.joined)}">`, true)}
      <label class="ppl-check"><input type="checkbox" name="includeEnd" ${d.includeEnd ? "checked" : ""}> ${t("Include end date")} <small class="muted">(${t("the termination date counts as a worked day")})</small></label>
      ${field("Reason", `<select name="reason">${opts(PPL_REASONS, d.reason)}</select>`, true)}
      ${pplBranch(u).code === "SA" ? `<label class="ppl-check"><input type="checkbox" name="gosi" ${d.gosi ? "checked" : ""}> ${t("Terminate on GOSI")} <small class="muted">(${t("ZenHR does this through its live GOSI link; simulated here")})</small></label>` : ""}
      ${field("Bank Commitment", `<select name="bank">${opts(["No", "Yes"], d.bank)}</select>`, false, t("Custom field shown at termination in the ZenHR demo."))}
      ${field("Notes", `<textarea name="notes" placeholder="${t("Add Notes Here")}">${esc(d.notes)}</textarea>`)}</form>
      <div class="section-title">${t("Background check")}</div>
      ${checks.length ? `<div class="checklist">${checks.map((x) => `<div class="item ppl-warnitem">${ic("warn")}<span class="grow">${x}</span></div>`).join("")}</div><div class="note">${t("These items don't block the termination. Review them before you continue.")}</div>`
        : `<div class="banner info">${ic("check")} ${t("No pending items found.")}</div>`}`;
  } else {
    const s = pplTerm.s;
    const inp = (n, v) => `<input type="number" step="0.01" name="${n}" value="${v}" dir="ltr">`;
    body = `<form class="form" id="pplSettle" novalidate><table class="schedule ppl-settle"><tr><th>${t("Item")}</th><th>${t("Basis")}</th><th>${t("Amount")} (${esc(pplBranch(u).currency)})</th></tr>
      <tr><td>${t("Salary for days worked")}</td><td>${s.days} ${t("days of")} ${t(s.month.split(" ")[0])} ${s.month.split(" ")[1]} × ${pplMoney(s.gross, u)} / 30</td><td>${inp("salary", s.salary)}</td></tr>
      <tr><td>${t("Leave balance encashment")}</td><td>${num3(s.balDays)} ${t("days")} (${t("Annual Vacations - Regular")}) × ${pplMoney(U.basic, u)} / 30</td><td>${inp("encash", s.encash)}</td></tr>
      <tr><td>${t("End-of-service award")}</td><td>${s.years} ${t("full years of service")} · ${pplMoney((U.basic || 0) + (U.housing || 0), u)} (${t("basic + housing")})<small class="muted ppl-block">${esc(t(s.eosNote))}</small></td><td>${inp("eos", s.eos)}</td></tr>
      <tr><td>${t("Unpaid loan balance")}</td><td>${t("Deducted")} (${pplUnpaidLoans(u).list.length} ${t("loan(s)")})</td><td>${inp("loans", s.loans)}</td></tr>
      <tr><td>${t("Other additions / deductions")}</td><td>${t("e.g. bonus (+) or damages (−)")}</td><td>${inp("other", s.other)}</td></tr>
      <tr class="ppl-total"><td colspan="2">${t("Total final settlement")}</td><td><b data-ppl-total>${pplMoney(s.total, u)}</b></td></tr></table>
      <div class="note">${t("HR can edit the amounts. The total is recalculated: salary + encashment + end-of-service award − loans + other.")}</div></form>
      <div class="section-title">${t("Summary")}</div>${pplKv([["Termination date", fmtDate(d.date)], ["Include end date", t(d.includeEnd ? "Yes" : "No")], ["Reason", esc(t(d.reason))], ["Bank Commitment", esc(t(d.bank || "—"))], ...(pplBranch(u).code === "SA" ? [["Terminate on GOSI", t(d.gosi ? "Yes (simulated)" : "No")]] : []), ["Notes", esc(d.notes || "—")]])}`;
  }
  openLayer(drawer({ id: "pplTerm", title: t("Terminate Employee"), body: `${risk}${bar}${emp}${body}`,
    footer: `<button class="btn" data-act="close">${t("Cancel")}</button><span class="grow"></span>${step === 2 ? `<button class="btn" data-act="ppl-term-back">${t("Back")}</button><button class="btn danger" data-act="ppl-term-confirm">${t("Terminate Employee")}</button>` : `<button class="btn primary" data-act="ppl-term-next">${t("Next")}</button>`}` }));
}
function pplSettleRead() {
  const f = $("#pplSettle"); if (!f) return null;
  const g = (n) => pplR2(f.elements[n].value);
  const x = { salary: g("salary"), encash: g("encash"), eos: g("eos"), loans: g("loans"), other: g("other") };
  x.total = pplR2(x.salary + x.encash + x.eos - x.loans + x.other);
  return x;
}
function pplSettleTotal() { const x = pplSettleRead(); const el = $("[data-ppl-total]"); if (x && el) el.textContent = pplMoney(x.total, pplTerm.u); }
function pplTermConfirm() {
  const f = $("#pplSettle"), h = formErrors(f);
  ["salary", "encash", "eos", "loans"].forEach((n) => { if (f.elements[n].value === "" || +f.elements[n].value < 0) h.bad(n, t("Amount must be 0 or more")); });
  if (f.elements.other.value === "" || isNaN(+f.elements.other.value)) h.bad("other", t("Enter an amount (0 if none)"));
  if (h.errors.length) { toast(h.errors[0], true); return; }
  const x = pplSettleRead(), base = pplTerm.s, { u, d } = pplTerm;
  const edited = ["salary", "encash", "eos", "loans", "other"].some((k) => pplR2(x[k]) !== pplR2(base[k]));
  confirmModal({ title: `${t("Terminate")} ${esc(userName(u))}?`, okLabel: t("Terminate Employee"), okClass: "danger",
    text: `${t("Are you sure? You will not be able to revert this action.")} ${t("Final settlement")}: <b>${pplMoney(x.total, u)}</b>.`,
    body: `<div class="banner risk">${ic("warn")} ${t("No one else approves this. In ZenHR it takes effect as soon as you confirm.")}</div>`,
    onOk: () => {
      pplHist(u, "status", pplStatus(u), "Terminated", "Termination", `${t(d.reason)} · ${t("Termination date")} ${fmtDate(d.date)}`);
      S.employment[u] = { ...(S.employment[u] || {}), status: "Terminated", terminatedOn: d.date, includeEnd: d.includeEnd, reason: d.reason, notes: d.notes, bankCommitment: d.bank, gosi: pplBranch(u).code === "SA" ? !!d.gosi : undefined,
        settlement: { ...base, ...x, edited }, by: me(), at: now() };
      notify(u, `${t("Your employment ends on")} ${fmtDate(d.date)} (${t(d.reason)}). ${t("Final settlement")}: ${pplMoney(x.total, u)}.`, null, `#/employees?id=${u}`);
      const dm = USERS[u].dm;
      if (dm && dm !== me()) notify(dm, `${userName(u)} — ${t("termination recorded, effective")} ${fmtDate(d.date)} (${t(d.reason)}).`, null, `#/employees?id=${u}`);
      pplTerm = null; save(); closeLayer(); render();
      toast(t("Employee terminated"));
      setTimeout(() => (pplOpenOf(u, "Offboarding") ? null : pplOffboardModal(u, d.date, true)), 0);
    } });
}

/* ---------------------------- Offboarding ---------------------------- */
function pplOffboardModal(u, defDate = relIso(14), afterTerm = false) {
  if (!isHR()) return;
  ui.menu = null;
  const tpls = pplTemplates("Offboarding");
  if (!tpls.length) { confirmModal({ title: t("No offboarding template"), text: t("Create an offboarding template first in Workflows."), okLabel: t("Open Workflows"), onOk: () => go("workflows", { tab: "Offboarding" }) }); return; }
  confirmModal({ title: `${t(afterTerm ? "Start offboarding now?" : "Offboard Employee")} — ${esc(userName(u))}`, okLabel: t("Start Offboarding"),
    text: t("The checklist is sent to the employee, HR, IT and the manager. Offboarding templates in ZenHR only offer Document upload, Document download and Custom task."),
    body: `<form class="form" id="pplOffForm" novalidate>${field("Offboarding template", `<select name="tpl">${opts(tpls.map((x) => [x.id, x.name]), tpls[0].id)}</select>`, true)}${field("Last working day", `<input type="date" name="date" value="${esc(defDate)}">`, true)}</form>`,
    onOk: (m) => {
      const f = $("#pplOffForm", m), h = formErrors(f);
      h.need("tpl", "Offboarding template"); h.need("date", "Last working day");
      if (h.errors.length) { toast(h.errors[0], true); return false; }
      const b = pplMakeBoarding("Offboarding", u, tpls.find((x) => x.id === h.v("tpl")), h.v("date"), todayIso());
      pplHist(u, "status", pplStatus(u), "Offboarding started", "Offboarding", `${t("Last working day")} ${fmtDate(h.v("date"))}`);
      pplNotifyBoarding(b); save();
      toast(t("Offboarding started"));
      go("employees", { tab: "boardings", b: b.id });
    } });
}

/* ===================================================================== */
/* Employee onboarding / offboarding portal (#/welcome)                   */
/* ===================================================================== */
registerPage("welcome", {
  label: "Onboarding", nav: false, match: [],
  title: () => t("Onboarding"),
  render: (q) => pplWelcome(q),
  after: (q) => { if (q.task && q.b) { pplReplaceHash(`#/welcome?b=${q.b}`); pplOpenTask(q.b, q.task); } },
});
function pplWelcome(q) {
  let b = q.b ? pplB(q.b) : null;
  if (!b) {
    const target = q.id && USERS[q.id] ? q.id : me();
    b = pplOpenOf(target, "Onboarding") || pplOpenOf(target) || pplBoardings().find((x) => x.empId === target);
  }
  if (!b) return `<section class="glass"><div class="tile empty-state">${ic("box", 34)}<b>${t("You don't have an onboarding in progress.")}</b><p>${t("When HR adds you as a new employee, your onboarding tasks appear here.")}</p>
    <button class="btn primary" data-act="goto" data-page="dashboard">${t("Back to Dashboard")}</button></div></section>`;
  if (!pplCanView(b.empId)) return pplNoAccess();
  const u = b.empId, on = b.category === "Onboarding", left = daysBetween(todayIso(), b.date), sent = pplSent(b);
  const preview = u !== me() ? `<div class="banner info">${ic("info")} ${t("You are viewing the employee's portal as")} ${t(isHR() ? "HR" : "manager")}. ${isHR() ? `<a data-act="ppl-open-b" data-b="${b.id}">${t("Open the HR view")}</a>` : ""}</div>` : "";
  const count = on ? (left > 1 ? `<b>${left}</b> ${t("days until your first day")}` : left === 1 ? t("Your first day is tomorrow!") : left === 0 ? t("Today is your first day!") : `${t("You joined on")} ${fmtDate(b.date)}`)
    : left > 0 ? `<b>${left}</b> ${t("days until your last working day")}` : `${t("Last working day")}: ${fmtDate(b.date)}`;
  const hero = `<div class="tile ppl-hero"><div class="ppl-hero-top"><div><h2>${on ? `${t("Welcome to")} ${esc(t(PPL_COMPANY))}, ${esc(pplFirst(u))}! 👋` : `${t("Offboarding checklist")}, ${esc(pplFirst(u))}`}</h2>
      <p>${t(on ? "Your account is officially created. Complete these tasks so everything is ready for your first day." : "Please complete these tasks before your last working day.")}</p></div>
      <div class="ppl-count">${ic("calendar", 20)}<span>${count}</span><small>${fmtDate(b.date)}</small></div></div>
    <div class="ppl-prog"><div class="progress"><i style="width:${pplPct(b)}%"></i></div><b>${pplPct(b)}%</b></div><small class="muted">${pplDone(b)} ${t("of")} ${b.tasks.length} ${t("tasks completed")}</small>
    ${sent ? "" : `<div class="banner warn" style="margin-top:12px">${ic("info")} ${t("Your tasks will be sent on")} ${fmtDate(b.sentOn)}.</div>`}</div>`;
  const cards = b.tasks.map((x, i) => {
    const mine = pplAssigneeUser(b, x) === me();
    let btn = "";
    if (x.status !== "Completed") {
      if (pplCanDo(b, x)) btn = `<button class="btn primary ppl-sm" data-act="ppl-task" data-b="${b.id}" data-t="${x.id}">${t("Open Task")}</button>`;
      else btn = `<span title="${esc(!sent ? `${t("Available from")} ${fmtDate(b.sentOn)}` : `${t("Completed by")} ${pplAssigneeLabel(b, x)}`)}"><button class="btn ppl-sm" disabled>${t("Open Task")}</button></span>`;
    }
    return `<div class="ppl-tcard ${x.status === "Completed" ? "done" : ""}"><span class="ppl-num">${x.status === "Completed" ? "✓" : i + 1}</span><div class="grow"><b>${esc(t(x.name))}</b>
      <small>${x.status === "Completed" ? `${t("Completed on")} ${fmtDate(x.completedAt)}` : `${t("Due")} ${fmtDate(x.due)}`}${x.assignee !== "employee" ? ` · ${t(mine ? "Assigned to you" : "Assigned to")}${mine ? "" : `: ${esc(pplAssigneeLabel(b, x))}`}` : ""}</small></div>
      ${pplTaskChip(x)}${btn}</div>`;
  }).join("");
  const side = on && b.when ? `<section class="glass"><div class="panel-head"><h3>${t("Your first day")}</h3></div><div class="tile">${pplWhenBox(b)}</div></section>`
    : on ? "" : `<section class="glass"><div class="panel-head"><h3>${t("Clearance status")}</h3></div><div class="tile">${pplClearance(b)}</div></section>`;
  return `${preview}<div class="ppl-portal"><div class="col"><section class="glass">${hero}</section><section class="glass"><div class="panel-head"><h3>${t("Your tasks")}</h3></div>${cards}</section></div>
    <div class="col">${side}<section class="glass"><div class="panel-head"><h3>${t("Need help?")}</h3></div><div class="tile ppl-help">${avatar(b.when?.contact || "salim", "sm")}<div><b>${esc(userName(b.when?.contact || "salim"))}</b><small>${esc(USERS[b.when?.contact || "salim"]?.email || "")}</small></div></div></section></div></div>`;
}

/* ===================================================================== */
/* Workflow templates (#/workflows)                                       */
/* ===================================================================== */
registerPage("workflows", {
  label: "Workflows", icon: "workflows", order: 9, dot: true, visible: () => isHR(),
  title: () => t("Workflow Templates"),
  render: (q) => (isHR() ? pplWorkflows(PPL_CATS.includes(q.tab) ? q.tab : "Onboarding") : pplNoAccess()),
});
const PPL_CAT_NOTES = {
  Onboarding: ["info", "Tasks reach the new hire through the Welcome Email and the onboarding portal. Each task has its own days to complete."],
  Offboarding: ["warn", "Finding: offboarding templates in ZenHR offer only three task types (Document upload, Document download, Custom task). Asset return, exit interview and access removal must be written as custom tasks."],
  Clearance: ["info", "Sent on the termination date or N days before. ZenHR picks the template by: Vacation Type > Main Project > Position > Section > Department > Work Location > Business Unit > Division > Hierarchy Group > Segment > Work Type > Nationality."],
  Resumption: ["info", "Sent when an employee returns from vacation."],
};
function pplSendLabel(x) {
  if (x.category === "Onboarding") return x.sendWhen === "before" ? `${x.daysBefore} ${t("days before the hire date")}` : t("On the hire date");
  if (x.category === "Clearance") return x.sendWhen === "before" ? `${x.daysBefore} ${t("days before the termination date")}` : t("On the termination date");
  return t(x.category === "Offboarding" ? "When HR starts the offboarding" : "On the return date");
}
function pplWorkflows(cat) {
  const list = pplTemplates(cat);
  const [kind, note] = PPL_CAT_NOTES[cat];
  const rows = list.map((x) => [`<a data-act="ppl-tpl-edit" data-id="${x.id}">${esc(t(x.name))}</a>`, pplSendLabel(x), `${x.tasks.length}`, esc(userName(x.createdBy)), fmtDate(x.createdAt),
    `<a data-act="ppl-tpl-edit" data-id="${x.id}">${t("Edit")}</a> &nbsp; <a class="ppl-danger" data-act="ppl-tpl-del-tpl" data-id="${x.id}">${t("Delete")}</a>`]);
  const types = `<div class="ppl-types"><span class="muted">${t("Task types available")}:</span> ${PPL_TYPES_FOR[cat].map((k) => `<span class="fchip">${t(PPL_TASK_TYPES[k])}</span>`).join("")}</div>`;
  const card = classicCard({ title: "Workflow Templates", actions: `<button class="btn primary" data-act="ppl-tpl-new" data-cat="${cat}">${ic("plus")} ${t("Add Template")}</button>`,
    tabs: PPL_CATS.map((c) => ({ label: c, href: `#/workflows?tab=${c}`, on: c === cat, count: pplTemplates(c).length })),
    intro: `<div class="banner info">${ic("info")} ${t("The ZenHR demo had no workflow templates built. The two templates here are samples for this walkthrough.")}</div>`,
    body: `<div class="banner ${kind}">${ic(kind === "warn" ? "warn" : "info")} ${t(note)}</div>${types}${dataTable(["Template Name", "Sent", "Tasks", "Created by", "Created on", "Actions"], rows, "No templates found")}` });
  const auto = `<section class="glass ppl-auto"><div class="tile"><div class="ppl-auto-head">${ic("ai", 22)}<h3>${t("Automations on ZenHR")}</h3>${pplChip("Paid add-on", "s-pending")}</div>
    <p>${t("Post-approval tasks, updating employee fields, and conditions on amount, type and dates.")}</p>
    <p class="note">${t("Automations are a separate paid module in ZenHR. The demo only showed a marketing page; nothing could be configured or tested.")}</p>
    <span title="${t("Not available in the demo: paid add-on in ZenHR")}"><button class="btn" disabled>${t("Set up automations")}</button></span></div></section>`;
  return card + auto;
}

/* ---------- template wizard (drawer) ---------- */
const pplTplSteps = (cat) => (cat === "Onboarding" ? ["details", "where", "tasks"] : ["details", "tasks"]);
const PPL_TPL_STEP_LABEL = { details: "Template Details", where: "When, where, who", tasks: "Tasks" };
function pplTplStart(cat, id) {
  const ex = id ? pplTemplates().find((x) => x.id === id) : null;
  if (id && !ex) { toast(t("Not found"), true); return; }
  const d = ex ? JSON.parse(JSON.stringify(ex)) : { category: cat, name: "", sendWhen: cat === "Onboarding" || cat === "Clearance" ? "hire" : "", daysBefore: "", selectBy: "", when: { time: "08:30", location: "", contact: "", description: "" },
    tasks: [cat === "Onboarding" ? { type: "profile", name: "Complete Profile", days: 2, assignee: "employee" } : { type: "custom", name: "", days: 3, assignee: "hr" }] };
  d.when ||= { time: "08:30", location: "", contact: "", description: "" };
  pplTpl = { cat: d.category, step: 0, editId: ex ? ex.id : null, d };
  pplTplRender();
}
function pplTplRow(x, i, cat) {
  const docLike = ["upload", "download", "asset"].includes(x.type);
  const fixed = x.type === "asset" ? "HR" : "Employee";
  return `<div class="ppl-trow" data-ppl-row><div class="ppl-trow-top"><span class="ppl-num">${i + 1}</span>
      <select data-k="type" title="${t("Task type")}">${opts(PPL_TYPES_FOR[cat].map((k) => [k, PPL_TASK_TYPES[k]]), x.type, false)}</select>
      <input data-k="name" value="${esc(x.name || "")}" placeholder="${t("Task title")}">
      <button type="button" class="x" data-act="ppl-tpl-del" data-i="${i}" title="${t("Remove task")}">×</button></div>
    <div class="ppl-trow-bot">${docLike ? `<label>${t(x.type === "asset" ? "Asset" : "Document name")}<input data-k="doc" value="${esc(x.doc || "")}"></label>` : x.type === "custom" ? `<label>${t("Description")}<input data-k="description" value="${esc(x.description || "")}"></label>` : `<label>${t("Collected from the employee")}<input value="${esc(t(PPL_TASK_TYPES[x.type]))}" disabled></label>`}
      <label>${t("Days to complete")}<input type="number" min="1" data-k="days" value="${esc(x.days ?? "")}"></label>
      <label>${t("Assigned to")}${x.type === "custom" ? `<select data-k="assignee">${opts(Object.entries(PPL_ASSIGNEES), x.assignee || "employee", false)}</select>` : `<input value="${t(fixed)}" disabled>`}</label></div></div>`;
}
function pplTplRender() {
  const { cat, step, d } = pplTpl, steps = pplTplSteps(cat), cur = steps[step];
  const bar = `<div class="steps-bar">${steps.map((s, i) => `<div class="s ${i < step ? "done" : i === step ? "now" : ""}"><b>${i + 1}. ${t(PPL_TPL_STEP_LABEL[s])}</b></div>`).join("")}</div>`;
  let html = "";
  if (cur === "details") {
    html = field("Template Name", `<input name="name" value="${esc(d.name)}">`, true);
    if (cat === "Onboarding" || cat === "Clearance") {
      const on = cat === "Onboarding";
      html += `<div class="field"><label>${t("Send")}<i>*</i></label><label class="ppl-check"><input type="radio" name="sendWhen" value="hire" ${d.sendWhen !== "before" ? "checked" : ""}> ${t(on ? "On the hire date" : "On the termination date")}</label>
        <label class="ppl-check"><input type="radio" name="sendWhen" value="before" ${d.sendWhen === "before" ? "checked" : ""}> <input type="number" min="1" name="daysBefore" value="${esc(d.daysBefore)}" class="ppl-days" ${d.sendWhen === "before" ? "" : "disabled"}> ${t(on ? "days before the hire date" : "days before the termination date")}</label></div>`;
      if (!on) html += field("Select template by", `<select name="selectBy">${opts(PPL_CLEARANCE_BY, d.selectBy)}</select>`, true);
      if (on) html += `<div class="info">${t("Delivered to the new hire through the Welcome Email.")}</div>`;
    } else html += `<div class="info">${t(cat === "Offboarding" ? "Sent when HR starts the offboarding from the employee profile or after a termination." : "Sent when an employee returns from vacation.")}</div>`;
  }
  if (cur === "where") html = `<div class="row2">${field("Arrival time", `<input type="time" name="time" value="${esc(d.when.time)}">`, true)}${field("Contact person", `<select name="contact">${empOptions(activePeople(), d.when.contact)}</select>`, true)}</div>
    ${field("Location", `<input name="location" value="${esc(d.when.location)}" placeholder="${t("e.g. Head Office – Reception")}">`, true)}${field("Description", `<textarea name="description">${esc(d.when.description)}</textarea>`)}`;
  if (cur === "tasks") html = `${cat === "Onboarding" ? "" : `<div class="banner warn">${ic("warn")} ${t("Only Document upload, Document download and Custom task are available here (ZenHR limitation).")}</div>`}
    <div data-ppl-rows>${d.tasks.map((x, i) => pplTplRow(x, i, cat)).join("")}</div><button type="button" class="btn text" data-act="ppl-tpl-add">${ic("plus")} ${t("Add Task")}</button>`;
  openLayer(drawer({ id: "pplTplDrawer", title: `${t(pplTpl.editId ? "Edit" : "New")} — ${t(`${cat} template`)}`, body: `${bar}<form class="form" id="pplTplForm" novalidate>${html}</form>`,
    footer: `<button class="btn" data-act="close">${t("Cancel")}</button><span class="grow"></span>${step > 0 ? `<button class="btn" data-act="ppl-tpl-back">${t("Back")}</button>` : ""}
      <button class="btn primary" data-act="ppl-tpl-next">${t(step === steps.length - 1 ? "Save Template" : "Next")}</button>` }));
}
function pplTplRead() {
  const f = $("#pplTplForm"); if (!f) return;
  const { d } = pplTpl, cur = pplTplSteps(pplTpl.cat)[pplTpl.step];
  if (cur === "details") { const o = pplReadInto({}, f); d.name = o.name; if ("sendWhen" in o) { d.sendWhen = o.sendWhen; d.daysBefore = o.daysBefore ?? d.daysBefore; } if ("selectBy" in o) d.selectBy = o.selectBy; }
  if (cur === "where") { const o = pplReadInto({}, f); Object.assign(d.when, { time: o.time, contact: o.contact, location: o.location, description: o.description }); }
  if (cur === "tasks") d.tasks = $$("[data-ppl-row]", f).map((row) => {
    const g = (k) => row.querySelector(`[data-k="${k}"]`)?.value.trim() ?? "";
    const type = g("type");
    const x = { type, name: g("name"), doc: g("doc"), description: g("description"), days: g("days"), assignee: type === "custom" ? g("assignee") : type === "asset" ? "hr" : "employee" };
    if (["upload", "download"].includes(type) && x.doc && (!x.name || x.name.endsWith("(…)"))) x.name = pplDefaultName(x); // fill the default title once the document is named
    return x;
  });
}
function pplTplValidate() {
  const f = $("#pplTplForm"), h = formErrors(f), { d, cat } = pplTpl, cur = pplTplSteps(cat)[pplTpl.step];
  if (cur === "details") {
    h.need("name", "Template Name");
    if (d.name && pplTemplates(cat).some((x) => x.id !== pplTpl.editId && x.name.toLowerCase() === d.name.toLowerCase())) h.bad("name", t("Template Name has already been taken"));
    if (d.sendWhen === "before" && !(+d.daysBefore >= 1)) h.bad("daysBefore", t("Number of days must be at least 1"));
    if (cat === "Clearance") h.need("selectBy", "Select template by");
  }
  if (cur === "where") { h.need("time", "Arrival time"); h.need("contact", "Contact person"); h.need("location", "Location"); }
  if (cur === "tasks") {
    if (!d.tasks.length) h.errors.push(t("Add at least one task"));
    $$("[data-ppl-row]", f).forEach((row, i) => {
      const x = d.tasks[i], mark = (k, msg) => { const el = row.querySelector(`[data-k="${k}"]`); el?.classList.add("invalid"); h.errors.push(`${t("Task")} ${i + 1}: ${msg}`); row.insertAdjacentHTML("beforeend", `<div class="err">${esc(msg)}</div>`); };
      if (!x.name) mark("name", `${t("Task title")} ${t("is required")}`);
      if (["upload", "download"].includes(x.type) && !x.doc) mark("doc", `${t("Document name")} ${t("is required")}`);
      if (!(+x.days >= 1)) mark("days", t("Days to complete must be at least 1"));
    });
  }
  return h.errors;
}
function pplTplSave() {
  const { d, cat, editId } = pplTpl;
  const tpl = { id: editId || uid("wt"), category: cat, name: d.name, sendWhen: d.sendWhen || "", daysBefore: +d.daysBefore || 0, selectBy: d.selectBy || "",
    when: cat === "Onboarding" ? { ...d.when } : null, tasks: d.tasks.map((x) => ({ ...x, days: +x.days })), createdBy: d.createdBy || me(), createdAt: d.createdAt || now(), updatedAt: now() };
  const list = (S.wfTemplates ||= []), i = list.findIndex((x) => x.id === tpl.id);
  if (i >= 0) list[i] = tpl; else list.push(tpl);
  pplTpl = null; save(); closeLayer(); go("workflows", { tab: cat });
  toast(t("Template saved successfully"));
}
function pplTplTypeChanged() {
  const old = pplTpl.d.tasks.map((x) => ({ ...x }));
  pplTplRead();
  pplTpl.d.tasks.forEach((x, i) => {
    const o = old[i];
    if (!o || o.type === x.type) return;
    if (!x.name || x.name === pplDefaultName(o)) x.name = pplDefaultName(x);
    x.assignee = x.type === "asset" ? "hr" : x.type === "custom" ? (o.assignee === "hr" || o.assignee === "it" || o.assignee === "manager" ? o.assignee : "employee") : "employee";
  });
  pplTplRender();
}

/* ===================================================================== */
/* Actions and input listeners                                            */
/* ===================================================================== */
registerActions({
  "ppl-new": () => { if (!isHR()) return; pplHireNew(); go("employees", { tab: "new" }); },
  "ppl-reset": () => { pplUi.search = ""; pplUi.status = "current"; pplUi.branch = ""; render(); },
  "ppl-export": () => {
    const rows = pplVisiblePeople().filter((u) => pplStatusMatch(u, pplUi.status) && (!pplUi.branch || pplBranch(u).code === pplUi.branch)).sort((a, b) => (+USERS[a].no || 0) - (+USERS[b].no || 0));
    downloadFile("employees.csv", toCsv([["Employment No.", "Employee Name", "Arabic Name", "Job Role", "Branch", "Work Location", "Department", "Section", "Direct Manager", "Joining date", "Status"],
      ...rows.map((u) => [USERS[u].no, USERS[u].name, USERS[u].ar, USERS[u].title, pplBranch(u).name, "Head Office", USERS[u].dept, USERS[u].section, USERS[USERS[u].dm]?.name || "", USERS[u].joined, pplStatus(u)])]));
    toast(t("Export downloaded (salaries are not included)"));
  },
  "ppl-import": () => confirmModal({ title: t("Import Employees"), text: t("In ZenHR you download an Excel template, fill in one row per employee and upload it. Bulk import isn't part of the offline demo: use Add New Employee instead."),
    okLabel: t("Add New Employee"), onOk: () => ACTIONS["ppl-new"]() }),
  "ppl-mass": () => confirmModal({ title: t("Mass-Onboard Employees"), text: t("In ZenHR this sends one onboarding template to many new hires at once. Not part of the offline demo: add hires one by one with Add New Employee."),
    okLabel: t("Add New Employee"), onOk: () => ACTIONS["ppl-new"]() }),
  "ppl-actions": () => { ui.menu = ui.menu === "ppl-actions" ? null : "ppl-actions"; render(); },
  "ppl-terminate": (el) => { if (el.dataset.u === me()) return; pplOpenTerm(el.dataset.u); },
  "ppl-offboard": (el) => { ui.menu = null; render(); pplOffboardModal(el.dataset.u, S.employment?.[el.dataset.u]?.terminatedOn || relIso(14)); },
  "ppl-open-b": (el) => { ui.menu = null; if (!isHR()) { go("welcome", { b: el.dataset.b }); return; } render(); pplOpenBoarding(el.dataset.b); },
  "ppl-portal": (el) => { closeLayer(); go("welcome", { b: el.dataset.b }); },
  "ppl-task": (el) => pplOpenTask(el.dataset.b, el.dataset.t),
  "ppl-reveal": (el) => el.classList.toggle("ppl-blur"),
  "ppl-iban": (el) => { el.textContent = el.textContent.includes("•") ? el.dataset.full : pplMaskIban(el.dataset.full); },
  "ppl-settlement": (el) => pplShowSettlement(el.dataset.u),
  "ppl-dl": (el) => { const doc = el.dataset.doc; downloadFile(`${doc}.txt`, `${doc}\n${PPL_COMPANY}\n\n${t("Sample document from the offline demo.")}\n`, "text/plain"); toast(t("Document downloaded")); },
  "ppl-add": (el) => {
    const u = el.dataset.u, kind = el.dataset.kind;
    const ok = kind === "asset" ? isHR() : kind === "upload" ? isHR() || u === me() : pplCanSeePersonal(u);
    if (!ok) { toast(t("You don't have access to this action"), true); return; }
    const titles = { bank: "Add Bank Account", family: "Add Family Member", upload: "Add Document", asset: "Give Asset" };
    pplFormModal({ title: t(titles[kind]), text: userName(u), type: kind, u, okLabel: t(kind === "upload" ? "Upload" : "Save"),
      onDone: (d) => { pplApplyData(kind, u, d); if (u !== me() && kind !== "asset") notify(u, `${t(titles[kind])}: ${t("added to your profile by")} ${userName(me())}.`, null, `#/employees?id=${u}`); save(); render(); toast(t("Saved successfully")); } });
  },
  "ppl-doc-del": (el) => { if (!isHR()) return; confirmModal({ title: t("Delete document?"), text: t("Are you sure? You will not be able to revert this action."), okLabel: t("Delete"), okClass: "danger",
    onOk: () => { S.empDocs = (S.empDocs || []).filter((d) => d.id !== el.dataset.d); save(); render(); toast(t("Document deleted")); } }); },
  "ppl-return": (el) => {
    const a = (S.assets || []).find((x) => x.id === el.dataset.a);
    if (!a || !isHR()) return;
    confirmModal({ title: t("Mark as returned"), text: `${esc(t(a.name))} (${esc(a.serial || "—")}) — ${esc(userName(a.empId))}`, okLabel: t("Save"),
      body: `<form class="form" id="pplRetForm" novalidate>${field("Return date", `<input type="date" name="date" value="${todayIso()}" min="${esc(a.given || "")}" max="${todayIso()}">`, true)}</form>`,
      onOk: (m) => { const f = $("#pplRetForm", m), h = formErrors(f); h.need("date", "Return date"); if (h.errors.length) { toast(h.errors[0], true); return false; }
        a.returned = h.v("date"); a.returnedTo = me(); save(); render(); toast(t("Asset marked as returned")); } });
  },
  "ppl-hire-next": () => {
    const f = $("#pplHireForm"); pplReadInto(pplHire.d, f);
    const errs = pplHireValidate(pplHire.step, f);
    if (errs.length) { toast(errs[0], true); return; }
    if (pplHire.step === 4) { pplHireCreate(); return; }
    pplHire.step++; render(); window.scrollTo(0, 0);
  },
  "ppl-hire-back": () => { pplReadInto(pplHire.d, $("#pplHireForm")); pplHire.step--; render(); },
  "ppl-hire-cancel": () => confirmModal({ title: t("Discard new employee?"), text: t("What you entered will be lost."), okLabel: t("Discard"), okClass: "danger", onOk: () => { pplHire = null; go("employees"); } }),
  "ppl-term-next": () => {
    const f = $("#pplTermForm"), h = formErrors(f), U = USERS[pplTerm.u];
    pplReadInto(pplTerm.d, f);
    h.need("date", "Termination date"); h.need("reason", "Reason");
    if (h.v("date") && h.v("date") < U.joined) h.bad("date", t("Termination date can't be before the joining date"));
    if (h.v("reason") === "Other" && !h.v("notes")) h.need("notes", "Notes");
    if (h.errors.length) { toast(h.errors[0], true); return; }
    pplTerm.s = pplSettlement(pplTerm.u, pplTerm.d.date, pplTerm.d.includeEnd, pplTerm.d.reason);
    pplTerm.step = 2; pplTermRender();
  },
  "ppl-term-back": () => { pplTerm.step = 1; pplTermRender(); },
  "ppl-term-confirm": () => pplTermConfirm(),
  "ppl-tpl-new": (el) => pplTplStart(el.dataset.cat),
  "ppl-tpl-edit": (el) => pplTplStart(null, el.dataset.id),
  "ppl-tpl-del-tpl": (el) => {
    const x = pplTemplates().find((y) => y.id === el.dataset.id); if (!x) return;
    confirmModal({ title: t("Delete template?"), text: `${esc(t(x.name))}: ${t("boardings already started keep their tasks.")}`, okLabel: t("Delete"), okClass: "danger",
      onOk: () => { S.wfTemplates = pplTemplates().filter((y) => y.id !== x.id); save(); render(); toast(t("Template deleted")); } });
  },
  "ppl-tpl-add": () => { pplTplRead(); const c = pplTpl.cat; pplTpl.d.tasks.push(c === "Onboarding" ? { type: "upload", name: "", doc: "", days: 3, assignee: "employee" } : { type: "custom", name: "", days: 3, assignee: "hr" }); pplTplRender(); },
  "ppl-tpl-del": (el) => { pplTplRead(); pplTpl.d.tasks.splice(+el.dataset.i, 1); pplTplRender(); },
  "ppl-tpl-back": () => { pplTplRead(); pplTpl.step--; pplTplRender(); },
  "ppl-tpl-next": () => {
    pplTplRead();
    const errs = pplTplValidate();
    if (errs.length) { toast(errs[0], true); return; }
    if (pplTpl.step === pplTplSteps(pplTpl.cat).length - 1) pplTplSave(); else { pplTpl.step++; pplTplRender(); }
  },
});

document.addEventListener("input", (e) => {
  const el = e.target;
  if (el.dataset?.act === "ppl-search") {
    pplUi.search = el.value; const pos = el.selectionStart; render();
    const s = $('[data-act="ppl-search"]'); if (s) { s.focus(); s.setSelectionRange(pos, pos); }
  }
  if (el.form?.id === "pplSettle") pplSettleTotal();
  if (el.form?.id === "pplHireForm" && ["basic", "housing", "transport"].includes(el.name)) pplHireCalc(el.form);
});
document.addEventListener("change", (e) => {
  const el = e.target, act = el.dataset?.act;
  if (act === "ppl-status") { pplUi.status = el.value; render(); }
  if (act === "ppl-branch") { pplUi.branch = el.value; render(); }
  if (act === "ppl-bcat") { pplUi.bcat = el.value; render(); }
  if (act === "ppl-bstatus") { pplUi.bstatus = el.value; render(); }
  if (el.form?.id === "pplHireForm" && ["tpl", "firstDay", "branch"].includes(el.name)) { pplReadInto(pplHire.d, el.form); render(); }
  if (el.form?.id === "pplTplForm" && el.dataset.k === "type") pplTplTypeChanged();
  if (el.form?.id === "pplTplForm" && el.name === "sendWhen") { const di = el.form.elements.daysBefore; if (di) { di.disabled = el.value !== "before"; if (!di.disabled) di.focus(); } }
});
// Keep the salary total on the hire form up to date after each render.
const pplAfterEmployees = PAGES.employees.after;
PAGES.employees.after = (q) => { const f = $("#pplHireForm"); if (f?.elements.basic) pplHireCalc(f); pplAfterEmployees(q); };
// Close this module's drawers when the page changes (links inside them navigate away).
window.addEventListener("hashchange", () => { if ($("#pplBoarding, #pplTerm, #pplTplDrawer")) closeLayer(); });

/* ===================================================================== */
/* More profile tabs (ZenHR order): Competencies, Succession Plan,        */
/* Insurance, Air Ticket Allowances, Timeoff Setup, Part Time Types,      */
/* Schedules, Contracts, Additional Info, and History (audit trail).      */
/* State: S.contracts, S.insurance, S.profHistory, S.competencies,        */
/* S.airElig, S.leaveOverrides, S.partTime, S.empShift, S.customFieldValues */
/* ===================================================================== */
// Arabic for these tabs; only fills keys other modules haven't defined.
(function (o) { for (const [k, v] of Object.entries(o)) if (!(k in AR)) AR[k] = v; })({
  "Competencies": "الكفاءات", "Succession Plan": "خطة التعاقب", "Insurance": "التأمين", "Air Ticket Allowances": "بدلات تذاكر الطيران", "Timeoff Setup": "إعداد الإجازات",
  "Part Time Types": "أنواع الدوام الجزئي", "Schedules": "الجداول", "Contracts": "العقود", "Additional Info": "معلومات إضافية", "History": "السجل",
  "Contract history": "سجل العقود", "Renew Contract": "تجديد العقد", "Contract type": "نوع العقد", "Limited": "محدد المدة", "Unlimited": "غير محدد المدة",
  "Start date": "تاريخ البدء", "End date": "تاريخ الانتهاء", "Probation end": "نهاية فترة التجربة", "Job title at signing": "المسمى الوظيفي عند التوقيع",
  "Salary at signing": "الراتب عند التوقيع", "Expired": "منتهي", "Expiring in": "ينتهي خلال", "days": "أيام", "Renewed": "مُجدد", "Current contract": "العقد الحالي",
  "New basic salary": "الراتب الأساسي الجديد", "Leave empty to keep the current salary.": "اتركه فارغاً للإبقاء على الراتب الحالي.",
  "A salary change creates a Salary Adjustment request; the salary changes only when it is approved.": "تغيير الراتب يُنشئ طلب تعديل راتب، ولا يتغير الراتب إلا بعد الموافقة عليه.",
  "End date must be after the start date": "يجب أن يكون تاريخ الانتهاء بعد تاريخ البدء", "Contract renewed": "تم تجديد العقد", "Salary change pending approval": "تغيير الراتب بانتظار الموافقة",
  "Contract renewal": "تجديد العقد", "First contract": "العقد الأول", "Renewal": "تجديد", "Your contract was renewed": "تم تجديد عقدك",
  "Salary at signing is visible to HR, finance and the employee only.": "الراتب عند التوقيع ظاهر للموارد البشرية والمالية والموظف فقط.",
  "This contract has expired. Renew it or start offboarding.": "انتهى هذا العقد. جدّده أو ابدأ إنهاء الخدمة.", "The current contract ends within 60 days.": "ينتهي العقد الحالي خلال 60 يوماً.",
  "Medical insurance": "التأمين الطبي", "Provider": "شركة التأمين", "Class": "الفئة", "Policy number": "رقم الوثيقة", "Dependants covered": "المعالون المشمولون",
  "Expiry date": "تاريخ الانتهاء", "Upgrade class": "ترقية الفئة", "Social insurance": "التأمينات الاجتماعية", "Social insurance number (NOSI)": "رقم التأمين الاجتماعي (الهيئة القومية)",
  "GOSI number": "رقم التأمينات (GOSI)", "Iraqi social security number": "رقم الضمان الاجتماعي العراقي", "Contribution": "الاشتراك",
  "employee": "الموظف", "employer": "صاحب العمل", "Upgrade to class": "الترقية إلى الفئة", "Insurance Upgrade": "ترقية التأمين", "Reason": "السبب",
  "Upgrade request sent for approval": "أُرسل طلب الترقية للموافقة", "An upgrade request is already pending": "يوجد طلب ترقية قيد الانتظار",
  "Already on the highest class": "على أعلى فئة بالفعل", "Upgrade requests": "طلبات الترقية", "Scheduled upgrade": "ترقية مجدولة", "from": "من",
  "Private room · 100% in network · dental and optical": "غرفة خاصة · 100% داخل الشبكة · أسنان وبصريات", "Semi-private room · 90% in network · dental": "غرفة شبه خاصة · 90% داخل الشبكة · أسنان",
  "Ward bed · 80% in network · basic cover": "سرير في جناح · 80% داخل الشبكة · تغطية أساسية", "Expires soon": "ينتهي قريباً", "Valid": "ساري", "No expiry": "بلا انتهاء",
  "Saudis: full GOSI contribution. Non-Saudis: occupational hazards only (2% employer).": "السعوديون: اشتراك كامل في التأمينات. غير السعوديين: الأخطار المهنية فقط (2% على صاحب العمل).",
  "Iraq has no government integration in ZenHR; the number is recorded for reports only.": "لا يوجد ربط حكومي للعراق في ZenHR؛ يُسجل الرقم للتقارير فقط.",
  "Medical insurance is managed outside ZenHR; the policy is recorded here for HR and the employee.": "يُدار التأمين الطبي خارج ZenHR؛ تُسجل الوثيقة هنا للموارد البشرية والموظف.",
  "Edit Professional Info": "تعديل المعلومات المهنية", "Professional info history": "سجل المعلومات المهنية", "Field": "الحقل", "Old value": "القيمة السابقة", "New value": "القيمة الجديدة",
  "Changed by": "بواسطة", "Source": "المصدر", "System": "النظام", "Job Role": "المسمى الوظيفي", "Department": "القسم", "Section": "الشعبة", "Direct Manager": "المدير المباشر",
  "Branch": "الفرع", "Employment status": "حالة التوظيف", "Basic salary": "الراتب الأساسي", "Housing allowance": "بدل السكن", "Transportation allowance": "بدل المواصلات",
  "Contract": "العقد", "Work type": "نوع الدوام", "Schedule": "الجدول", "Time off entitlement": "استحقاق الإجازة", "Air ticket eligibility": "أهلية تذاكر الطيران",
  "Joined": "انضم", "Hired": "تعيين", "Termination": "إنهاء الخدمة", "Profile edit": "تعديل الملف", "Promotion": "ترقية", "Reorganisation": "إعادة هيكلة", "Transfer": "نقل",
  "Mass action": "إجراء جماعي", "Org Chart & Directory": "الهيكل التنظيمي والدليل", "Salary adjustment": "تعديل الراتب", "Suspension": "إيقاف", "Resumption": "العودة للعمل",
  "Offboarding started": "بدأ إنهاء الخدمة", "First working day": "أول يوم عمل", "No changes recorded": "لا توجد تغييرات مسجلة", "Nothing changed": "لم يتغير شيء",
  "Professional info updated": "تم تحديث المعلومات المهنية", "Effective date": "تاريخ السريان", "Notes": "ملاحظات", "until": "حتى",
  "A manager can't report to themself or to one of their own reports": "لا يمكن للمدير أن يتبع نفسه أو أحد مرؤوسيه",
  "Changing the branch changes the payroll country and currency. Review the salary amounts after saving.": "تغيير الفرع يغيّر دولة الرواتب وعملتها. راجع مبالغ الراتب بعد الحفظ.",
  "Salary changes are hidden. They are visible to HR, finance and the employee only.": "تغييرات الراتب مخفية؛ تظهر للموارد البشرية والمالية والموظف فقط.",
  "Every change to job role, department, manager, branch, status or salary is kept here with who made it and when.": "يُحفظ هنا كل تغيير على المسمى أو القسم أو المدير أو الفرع أو الحالة أو الراتب مع من قام به ومتى.",
  "Your professional information was updated": "تم تحديث معلوماتك المهنية", "now reports to you.": "يتبع لك الآن.",
  "Skills": "المهارات", "Certifications": "الشهادات", "Add Skill": "إضافة مهارة", "Add Certification": "إضافة شهادة", "Skill": "المهارة", "Level": "المستوى",
  "Certification": "الشهادة", "Issued by": "جهة الإصدار", "Issue date": "تاريخ الإصدار", "Added by": "أضيف بواسطة", "Beginner": "مبتدئ", "Developing": "نامٍ",
  "Competent": "كفء", "Proficient": "متمكن", "Expert": "خبير", "Remove": "إزالة", "Skill added": "تمت إضافة المهارة", "Certification added": "تمت إضافة الشهادة",
  "This skill is already listed": "هذه المهارة مدرجة بالفعل", "Expiry must be after the issue date": "يجب أن يكون الانتهاء بعد تاريخ الإصدار",
  "certification(s) expired. Clinical staff must keep life-support certifications valid to work on the wards.": "شهادة/شهادات منتهية. يجب أن تبقى شهادات الإنعاش سارية لدى الطاقم السريري للعمل في الأجنحة.",
  "certification(s) expired.": "شهادة/شهادات منتهية.", "No skills yet": "لا توجد مهارات بعد", "No certifications yet": "لا توجد شهادات بعد",
  "HR and the direct manager can add skills and certifications.": "يمكن للموارد البشرية والمدير المباشر إضافة المهارات والشهادات.",
  "Incumbent of": "شاغل منصب", "Successor for": "خليفة لمنصب", "Readiness": "الجاهزية", "Risk of loss": "خطر الفقدان", "Impact of loss": "أثر الفقدان",
  "Successors": "الخلفاء", "Potential": "الإمكانات", "Not part of any succession plan yet.": "ليس ضمن أي خطة تعاقب بعد.", "Open Succession Planning": "فتح تخطيط التعاقب",
  "Succession plans are visible to HR and managers only.": "خطط التعاقب ظاهرة للموارد البشرية والمديرين فقط.", "Succession Planning isn't available in this demo.": "تخطيط التعاقب غير متاح في هذا العرض.",
  "Ready now": "جاهز الآن", "1–2 years": "1–2 سنة", "3+ years": "3+ سنوات", "Low": "منخفض", "Medium": "متوسط", "High": "مرتفع", "No successor": "بلا خليفة",
  "Eligibility": "الأهلية", "Not eligible": "غير مؤهل", "Employee only": "الموظف فقط", "Employee + family (up to 4)": "الموظف + العائلة (حتى 4)", "Set eligibility": "تحديد الأهلية",
  "Tickets per year": "التذاكر في السنة", "Used this year": "المستخدم هذا العام", "Pending": "قيد الانتظار", "Remaining": "المتبقي", "As approved per trip": "حسب الموافقة لكل رحلة",
  "Air ticket requests this year": "طلبات تذاكر الطيران هذا العام", "Eligibility saved": "تم حفظ الأهلية", "Policy": "السياسة", "Slice": "الشريحة",
  "Ticket owner(s)": "أصحاب التذاكر", "Count": "العدد", "Amount": "المبلغ", "Status": "الحالة", "Serial Number": "الرقم التسلسلي",
  "Annual Home Ticket": "تذكرة السفر السنوية", "Business Travel Ticket": "تذكرة سفر عمل", "Used tickets come from approved Air Ticket requests.": "التذاكر المستخدمة من طلبات تذاكر الطيران المعتمدة.",
  "Time off type": "نوع الإجازة", "Default entitlement": "الاستحقاق الافتراضي", "Entitlement": "الاستحقاق", "Available balance": "الرصيد المتاح", "Override": "تجاوز",
  "Overridden": "معدّل", "Default": "افتراضي", "Reset to default": "إعادة للافتراضي", "Not applicable": "لا ينطبق", "Unlimited (unpaid)": "غير محدود (بدون راتب)",
  "Entitlement per year (days)": "الاستحقاق السنوي (أيام)", "Entitlement updated": "تم تحديث الاستحقاق", "Enter 0 to 365 days": "أدخل من 0 إلى 365 يوماً",
  "The available balance moves by the same number of days.": "يتحرك الرصيد المتاح بنفس عدد الأيام.", "leave policy": "سياسة الإجازات",
  "Overrides apply to this employee only; the branch policy stays the same.": "التجاوز ينطبق على هذا الموظف فقط؛ تبقى سياسة الفرع كما هي.",
  "Full-time": "دوام كامل", "Part-time": "دوام جزئي", "Hours per week": "ساعات في الأسبوع", "Percentage": "النسبة", "Change Work Type": "تغيير نوع الدوام",
  "Work type saved": "تم حفظ نوع الدوام", "Part-time hours must be fewer than the full-time week": "يجب أن تكون ساعات الدوام الجزئي أقل من الأسبوع الكامل",
  "Current": "الحالي", "Scheduled": "مجدول", "Previous": "سابق", "h/week": "س/أسبوع",
  "In this demo the percentage is recorded only; payroll doesn't prorate the salary.": "في هذا العرض تُسجل النسبة فقط؛ ولا تُحتسب الرواتب نسبياً.",
  "Assigned shift": "الوردية المعينة", "Change Shift": "تغيير الوردية", "Shift": "الوردية", "Working days": "أيام العمل", "Hours": "الساعات", "This week": "هذا الأسبوع",
  "Day Off": "يوم راحة", "On Leave": "في إجازة", "Holiday": "عطلة", "Shift saved": "تم حفظ الوردية", "Head Office Shift": "وردية المكتب الرئيسي",
  "Day Shift (Ward)": "الوردية الصباحية (الجناح)", "Evening Shift (Ward)": "الوردية المسائية (الجناح)", "Night Shift (Ward)": "الوردية الليلية (الجناح)", "Pharmacy Shift": "وردية الصيدلية",
  "Attendance in Time Management still uses the branch's default shift in this demo.": "لا يزال الحضور في إدارة الوقت يستخدم الوردية الافتراضية للفرع في هذا العرض.",
  "Define custom fields in System Preferences → Custom Fields": "عرّف الحقول المخصصة في إعدادات النظام ← الحقول المخصصة", "Edit": "تعديل",
  "No custom fields apply to this employee's branch.": "لا توجد حقول مخصصة تنطبق على فرع هذا الموظف.", "Additional info saved": "تم حفظ المعلومات الإضافية",
  "Read only": "للقراءة فقط", "Saved successfully": "تم الحفظ بنجاح", "Save": "حفظ", "Sun": "الأحد", "Mon": "الاثنين", "Tue": "الثلاثاء", "Wed": "الأربعاء", "Thu": "الخميس", "Fri": "الجمعة", "Sat": "السبت",
  "Patient assessment": "تقييم المرضى", "IV cannulation": "تركيب الكانيولا الوريدية", "Medication administration": "إعطاء الأدوية", "Infection control": "مكافحة العدوى",
  "Electronic medical records": "السجلات الطبية الإلكترونية", "Ward management": "إدارة الجناح", "Clinical pharmacy": "الصيدلة السريرية", "Dispensing and counselling": "الصرف والإرشاد الدوائي",
  "Inventory control": "مراقبة المخزون", "Clinical governance": "الحوكمة السريرية", "Patient safety": "سلامة المرضى", "Leadership": "القيادة", "Labour law (Egypt, KSA, Iraq)": "قانون العمل (مصر، السعودية، العراق)",
  "Payroll": "الرواتب", "Recruitment": "التوظيف", "IFRS reporting": "التقارير وفق IFRS", "Budgeting": "إعداد الموازنات", "Payroll audit": "تدقيق الرواتب", "Negotiation": "التفاوض",
  "CRM": "إدارة علاقات العملاء", "Healthcare products": "منتجات الرعاية الصحية", "Strategic planning": "التخطيط الاستراتيجي", "Customer service": "خدمة العملاء",
  "Shown to HR and the employee only.": "ظاهر للموارد البشرية والموظف فقط.", "Requested by": "طلب بواسطة", "Request Upgrade": "طلب ترقية",
  "Probation": "فترة التجربة", "Insurance upgrade requested": "تم طلب ترقية التأمين",
  "Emergency Department": "قسم الطوارئ", "BLS (Basic Life Support)": "BLS (دعم الحياة الأساسي)", "ACLS (Advanced Cardiac Life Support)": "ACLS (دعم الحياة القلبي المتقدم)",
  "PALS (Pediatric Advanced Life Support)": "PALS (دعم حياة الأطفال المتقدم)", "Nursing practice licence": "ترخيص مزاولة التمريض", "Pharmacist practice licence": "ترخيص مزاولة الصيدلة",
  "Fire safety and evacuation": "السلامة من الحرائق والإخلاء", "CPHQ (Healthcare Quality)": "CPHQ (جودة الرعاية الصحية)", "Ministry of Health": "وزارة الصحة",
  "American Heart Association": "جمعية القلب الأمريكية", "Civil Defence": "الدفاع المدني", "Assistant Pharmacist": "صيدلي مساعد", "Charge Nurse": "ممرض مسؤول", "Sales Manager": "مدير المبيعات",
  "Blood type": "فصيلة الدم", "Medical license number": "رقم الترخيص الطبي", "Iraqi national card number": "رقم البطاقة الوطنية العراقية",
});

const PPL_FULL_HOURS = 40; // standard week used for the part-time percentage (5 × 8 h)
const PPL_LEVELS = ["", "Beginner", "Developing", "Competent", "Proficient", "Expert"];
const PPL_INS_CLASSES = { A: "Private room · 100% in network · dental and optical", B: "Semi-private room · 90% in network · dental", C: "Ward bed · 80% in network · basic cover" };
const PPL_AIR_ELIG = [["none", "Not eligible"], ["employee", "Employee only"], ["family", "Employee + family (up to 4)"]];
const PPL_AIR_TICKETS = { none: 0, employee: 1, family: 4 };
const PPL_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// Extra hospital shifts offered on the Schedules tab, next to the shifts defined in Time Management (S.time.shifts).
const PPL_SHIFTS = [
  { id: "ppl-day", name: "Day Shift (Ward)", days: [0, 1, 2, 3, 4], start: "07:00", end: "15:00" },
  { id: "ppl-eve", name: "Evening Shift (Ward)", days: [0, 1, 2, 3, 4], start: "15:00", end: "23:00" },
  { id: "ppl-night", name: "Night Shift (Ward)", days: [6, 0, 1, 2], start: "23:00", end: "07:00" },
  { id: "ppl-pharm", name: "Pharmacy Shift", days: [6, 0, 1, 2, 3], start: "08:00", end: "16:00" },
];
const PPL_DEFAULT_SHIFT = { id: "ho", name: "Head Office Shift", days: [0, 1, 2, 3, 4], start: "09:00", end: "17:00" };
const PPL_SKILL_SUGGEST = ["Patient assessment", "IV cannulation", "Medication administration", "Infection control", "Electronic medical records", "Ward management", "Clinical pharmacy", "Dispensing and counselling", "Leadership", "Budgeting", "Negotiation", "Customer service"];
const PPL_CERT_SUGGEST = ["BLS (Basic Life Support)", "ACLS (Advanced Cardiac Life Support)", "PALS (Pediatric Advanced Life Support)", "Pharmacist practice licence", "Nursing practice licence", "Fire safety and evacuation", "CPHQ (Healthcare Quality)"];
// Job title and branch as defined in core, restored on Reset (org.js restores manager / department / section).
const PPL_BASE_JOB = Object.fromEntries(Object.entries(USERS).map(([k, u]) => [k, { title: u.title, branch: u.branch }]));

/* ---------------------------- access ---------------------------- */
// "personal": HR + the employee (never the manager). "hrmgr": HR + managers (not the employee). Others: anyone who can see the profile.
const PPL_TAB_ACCESS = { bank: "personal", family: "personal", ins: "personal", air: "personal", contracts: "personal", succ: "hrmgr" };
function pplCanTab(u, k, v = me()) {
  if (!pplCanView(u, v)) return false;
  if (isHR(v)) return true;
  const mode = PPL_TAB_ACCESS[k];
  if (mode === "personal") return u === v;
  if (mode === "hrmgr") return u !== v; // pplCanView passed and not HR, so v manages u
  return true;
}
const pplIsMgr = (u, v = me()) => u !== v && pplIsManagerOf(v, u);
const pplCanEditComp = (u, v = me()) => isHR(v) || pplIsMgr(u, v);

/* ---------------------------- small helpers ---------------------------- */
function pplHash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; }
const pplAddYears = (iso, n) => { const d = parseDate(iso); return isoDate(new Date(d.getFullYear() + n, d.getMonth(), d.getDate())); };
const pplGross = (u) => (USERS[u]?.basic || 0) + (USERS[u]?.housing || 0) + (USERS[u]?.transport || 0);
const pplTs = (iso, h = 10) => parseDate(iso).getTime() + h * 3600000;
function pplKind(u) {
  const s = `${USERS[u]?.title} ${USERS[u]?.dept}`;
  return /Nurs/i.test(s) ? "nurse" : /Pharm/i.test(s) ? "pharm" : /Medical/i.test(s) ? "medical" : /HR|Human/i.test(s) ? "hr" : /Financ/i.test(s) ? "fin" : /Sales|Account/i.test(s) ? "sales" : "mgmt";
}
const pplExpState = (exp, warn = 60) => (!exp ? ["No expiry", "s-waiting"] : exp < todayIso() ? ["Expired", "s-rejected"] : daysBetween(todayIso(), exp) <= warn ? ["Expires soon", "s-pending"] : ["Valid", "s-approved"]);
const pplTabHead = (title, actions = "", sub = "") => `<div class="classic-head"><h2>${esc(t(title))}</h2><span class="grow"></span>${actions}</div>${sub ? `<p class="ppl-intro">${sub}</p>` : ""}`;
const pplRO = () => `<span class="chip s-waiting ppl-ro">${ic("lock", 12)} ${t("Read only")}</span>`;
function pplModal(title, body, onSave, okLabel = "Save") {
  confirmModal({ title, body: `<form class="form" id="pplXForm" novalidate>${body}</form>`, okLabel: t(okLabel), onOk: (m) => onSave($("#pplXForm", m)) });
}

/* ---------------------------- history (audit trail) ---------------------------- */
const PPL_HF = { title: "Job Role", dept: "Department", section: "Section", dm: "Direct Manager", branch: "Branch", status: "Employment status", basic: "Basic salary", housing: "Housing allowance",
  transport: "Transportation allowance", contract: "Contract", worktype: "Work type", shift: "Schedule", leave: "Time off entitlement", air: "Air ticket eligibility" };
const PPL_SALARY_FIELDS = ["basic", "housing", "transport"];
function pplHist(u, field, oldV, newV, source, note = "", extra = {}) {
  (S.profHistory ||= []).unshift({ id: uid("h"), empId: u, field, old: oldV ?? "", new: newV ?? "", by: me(), at: now(), source, note, ...extra });
}
function pplHFmt(e, val) {
  if (val === "" || val == null) return "—";
  const u = e.empId;
  switch (e.field) {
    case "dm": return USERS[val] ? esc(userName(val)) : esc(val);
    case "branch": return esc(pplBranchName(pplBranchByCode(val)));
    case "basic": case "housing": case "transport": return pplMoney(+val, u);
    case "contract": { const [ty, end] = String(val).split("|"); return `${esc(t(ty))}${end ? ` · ${t("until")} ${fmtDate(end)}` : ""}`; }
    case "worktype": { const [ty, h, p] = String(val).split("|"); return `${esc(t(ty))}${h ? ` · ${esc(h)} ${t("h/week")} · ${esc(p)}%` : ""}`; }
    case "shift": return esc(t(pplShiftById(val).name));
    case "leave": return `${num3(val)} ${t("days")}`;
    case "air": return esc(t((PPL_AIR_ELIG.find(([k]) => k === val) || [val, val])[1]));
    default: return esc(t(String(val)));
  }
}
// Stored entries + entries derived from other modules (salary adjustments, suspensions, mass actions, org chart edits).
function pplHistoryOf(u) {
  const stored = (S.profHistory || []).filter((e) => e.empId === u);
  const list = [...stored];
  const has = (f, val) => list.some((e) => e.field === f && String(e.new) === String(val));
  const emp = S.employment?.[u] || {};
  if (!stored.some((e) => e.source === "Hired")) list.push({ id: "d-join", empId: u, field: "status", old: "", new: emp.hiredOn ? "Pending" : "Active", by: emp.hiredBy || null, at: emp.hiredOn ? pplTs(emp.hiredOn, 9) : pplTs(USERS[u].joined, 9), source: "Joined", note: "" });
  if (emp.status === "Terminated" && !has("status", "Terminated")) list.push({ id: "d-term", empId: u, field: "status", old: "Active", new: "Terminated", by: emp.by || null, at: emp.at || pplTs(emp.terminatedOn), source: "Termination", note: emp.reason || "" });
  for (const r of S.requests || []) {
    if (r.empId !== u || r.status !== "Approved") continue;
    const last = (cycleOf(r).steps || []).filter((s) => s.actionAt).map((s) => s.actionAt).sort().pop() || r.createdAt;
    if (r.type === "salaryadj") {
      const key = { "Basic salary": "basic", "Housing allowance": "housing", "Transportation allowance": "transport" }[r.fields.component];
      if (key) list.push({ id: `d-${r.id}`, empId: u, field: key, old: r.fields.old, new: r.fields.amount, by: r.by, at: last, source: "Salary adjustment", note: `${r.serial} · ${t("Effective date")} ${fmtDate(r.fields.effective)}` });
    }
    if (r.type === "suspension") {
      list.push({ id: `d-${r.id}`, empId: u, field: "status", old: "Active", new: "Suspended", by: r.by, at: last, source: "Suspension", note: `${r.serial} · ${t(r.fields.reason || "")}` });
      if (r.fields.resumedOn) list.push({ id: `d-${r.id}-r`, empId: u, field: "status", old: "Suspended", new: "Active", by: null, at: pplTs(r.fields.resumedOn), source: "Resumption", note: r.serial });
    }
  }
  for (const m of Array.isArray(S.massActions) ? S.massActions : []) {
    for (const r of m.rows || []) {
      if (r.u !== u || !r.ok) continue;
      if (m.action === "manager") list.push({ id: `d-${m.id}`, empId: u, field: "dm", old: r.from || "", new: r.to, by: m.by, at: m.at, source: "Mass action", note: "" });
      if (m.action === "dept") list.push({ id: `d-${m.id}`, empId: u, field: "dept", old: r.from || "", new: r.dept || r.to, by: m.by, at: m.at, source: "Mass action", note: r.section ? `${t("Section")}: ${r.section}` : "" });
    }
  }
  // Org chart edits keep only the new value (no date), so show them once against the original value.
  const ov = S.orgOverrides?.[u], base = typeof ORG_BASE !== "undefined" ? ORG_BASE[u] : null;
  if (ov && base) for (const k of ["dm", "dept", "section"]) if (k in ov && ov[k] !== base[k] && !has(k, ov[k])) list.push({ id: `d-org-${k}`, empId: u, field: k, old: base[k] || "", new: ov[k], by: null, at: null, source: "Org Chart & Directory", note: "" });
  return list.sort((a, b) => (b.at || 0) - (a.at || 0));
}
function pplTabHistory(u) {
  const salary = pplCanSeeSalary(u);
  const all = pplHistoryOf(u), list = all.filter((e) => salary || !PPL_SALARY_FIELDS.includes(e.field));
  const fieldLabel = (e) => `${esc(t(PPL_HF[e.field] || e.field))}${e.lt ? ` <small class="muted">(${esc(t(e.lt))})</small>` : ""}`;
  const actions = isHR() ? `<button class="btn primary" data-act="ppl-job-edit" data-u="${u}">${ic("plus")} ${t("Edit Professional Info")}</button>` : pplRO();
  return `${pplTabHead("Professional info history", actions, t("Every change to job role, department, manager, branch, status or salary is kept here with who made it and when."))}
    ${list.length < all.length ? `<div class="banner info">${ic("lock")} ${t("Salary changes are hidden. They are visible to HR, finance and the employee only.")}</div>` : ""}
    ${dataTable(["Date", "Field", "Old value", "New value", "Changed by", "Source"], list.map((e) => [e.at ? fmtDateTime(e.at) : "—", fieldLabel(e), `<span class="muted">${pplHFmt(e, e.old)}</span>`,
      `<b>${pplHFmt(e, e.new)}</b>`, e.by ? esc(userName(e.by)) : `<span class="muted">${t("System")}</span>`, `${esc(t(e.source || "—"))}${e.note && (salary || e.field !== "contract") ? `<small class="muted ppl-block">${esc(e.note)}</small>` : ""}`]), "No changes recorded")}`;
}
// Change job data and keep it after reload: org.js's store when present (it re-applies on load), else our own.
function pplSetJob(u, patch) {
  if (typeof orgSetUser === "function") { S.orgOverrides ||= {}; orgSetUser(u, patch); return; }
  Object.assign(USERS[u], patch);
  if (S.extraUsers?.[u]) Object.assign(S.extraUsers[u], patch); else (S.pplJob ||= {})[u] = { ...(S.pplJob?.[u] || {}), ...patch };
}
function pplJobEdit(u) {
  if (!isHR()) return;
  const U = USERS[u];
  const mgrs = Object.keys(USERS).filter((x) => x !== u && pplStatus(x) !== "Terminated" && !pplIsManagerOf(u, x));
  const depts = [...new Set([...pplDepts(), U.dept])].sort();
  pplModal(`${t("Edit Professional Info")} — ${esc(userName(u))}`, `
    ${field("Job Role", `<input name="title" value="${esc(U.title)}">`, true)}
    <div class="row2">${field("Department", `<select name="dept">${opts(depts, U.dept, false)}</select>`, true)}${field("Section", `<input name="section" value="${esc(U.section || "")}">`)}</div>
    <div class="row2">${field("Direct Manager", `<select name="dm">${opts([["", "—"], ...mgrs.map((x) => [x, `${userName(x)} (#${USERS[x].no})`])], U.dm || "", false)}</select>`)}
      ${field("Branch", `<select name="branch">${opts(pplBranchList().map((b) => [b.code, b.name]), pplBranch(u).code, false)}</select>`, true)}</div>
    <div class="note ppl-note">${ic("info", 12)} ${t("Changing the branch changes the payroll country and currency. Review the salary amounts after saving.")}</div>
    <div class="row2">${field("Effective date", `<input type="date" name="effective" value="${todayIso()}">`, true)}${field("Reason", `<select name="reason">${opts(["Promotion", "Transfer", "Reorganisation", "Profile edit"], "Profile edit", false)}</select>`, true)}</div>
    ${field("Notes", `<textarea name="notes"></textarea>`)}`, (f) => {
    const h = formErrors(f);
    h.need("title", "Job Role"); h.need("dept", "Department"); h.need("effective", "Effective date");
    if (h.v("dm") && (h.v("dm") === u || pplIsManagerOf(u, h.v("dm")))) h.bad("dm", t("A manager can't report to themself or to one of their own reports"));
    const next = { title: h.v("title"), dept: h.v("dept"), section: h.v("section"), dm: h.v("dm") || null, branch: h.v("branch") };
    const cur = { title: U.title, dept: U.dept, section: U.section || "", dm: U.dm || null, branch: pplBranch(u).code };
    const changed = Object.keys(next).filter((k) => String(next[k] ?? "") !== String(cur[k] ?? ""));
    if (!h.errors.length && !changed.length) h.bad("title", t("Nothing changed"));
    if (h.errors.length) { toast(h.errors[0], true); return false; }
    const note = [`${t("Effective date")} ${fmtDate(h.v("effective"))}`, h.v("notes")].filter(Boolean).join(" · ");
    changed.forEach((k) => pplHist(u, k, cur[k] || "", next[k] || "", h.v("reason"), note));
    pplSetJob(u, Object.fromEntries(changed.map((k) => [k, next[k]])));
    notify(u, `${t("Your professional information was updated")}: ${changed.map((k) => t(PPL_HF[k])).join(", ")}.`, null, `#/employees?id=${u}&tab=history`);
    if (changed.includes("dm") && next.dm && next.dm !== me()) notify(next.dm, `${userName(u)} ${t("now reports to you.")}`, null, `#/employees?id=${u}`);
    save(); render(); toast(t("Professional info updated"));
  });
}

/* ---------------------------- seed + lazy fill ---------------------------- */
// Earlier job titles (promotions) used both for the history and the "job title at signing" of old contracts.
const PPL_PAST_TITLES = { ruba: ["Sales Manager", "2022-01-01"], feryal: ["Account Executive", "2024-04-01"], zainab: ["Assistant Pharmacist", "2024-03-01"], faisal: ["Charge Nurse", "2019-07-01"] };
function pplTitleAt(u, iso) { const p = PPL_PAST_TITLES[u]; return p && iso < p[1] ? p[0] : USERS[u].title; }
function pplSeedContracts(u) {
  const U = USERS[u], br = pplBranch(u).code, joined = U.joined || todayIso();
  const len = br === "EG" ? 2 : 1; // Egypt: 2-year limited contracts; KSA / Iraq: yearly renewals
  const unlimited = ["faisal", "haider", "magdy"].includes(u);
  const docEnd = (S.empDocs || []).find((d) => d.empId === u && d.name === "Employment Contract")?.expiry;
  let E = { joseph: relIso(45), ali: relIso(52), zainab: relIso(410), sayed: relIso(33) }[u] || (u === "magdy" ? null : docEnd);
  const periods = [];
  if (unlimited) {
    const firstEnd = addDays(pplAddYears(joined, len), -1);
    if (firstEnd < todayIso()) { periods.push([joined, firstEnd]); periods.push([addDays(firstEnd, 1), ""]); } else periods.push([joined, ""]);
  } else {
    if (!E) { E = addDays(pplAddYears(joined, len), -1); while (E < todayIso() && pplStatus(u) !== "Terminated") E = addDays(pplAddYears(addDays(E, 1), len), -1); }
    let end = E, g = 0;
    while (g++ < 20) { const s = addDays(pplAddYears(end, -len), 1); if (s <= joined) { periods.unshift([joined, end]); break; } periods.unshift([s, end]); end = addDays(s, -1); }
  }
  const step = br === "IQ" ? 50000 : 100, n = periods.length;
  return periods.map(([start, end], i) => ({ id: uid("c"), type: end ? "Limited" : "Unlimited", start, end, probationEnd: i === 0 ? addDays(start, 89) : "", title: pplTitleAt(u, start),
    salary: Math.round(pplGross(u) / Math.pow(1.08, n - 1 - i) / step) * step, by: "salim", at: pplTs(addDays(start, -7)), note: i === 0 ? "First contract" : "Contract renewal" }));
}
function pplSeedInsurance(u) {
  const U = USERS[u], br = pplBranch(u).code, h = pplHash(u + "ins");
  const cls = /Chief|Director|Manager|Head|VP/i.test(U.title) ? "A" : ["ali", "sayed", "lina"].includes(u) ? "C" : "B";
  const provider = { EG: "Nile Care Insurance", SA: "Najd Medical Cover", IQ: "Tigris Health Insurance" }[br] || "Nile Care Insurance";
  const fam = (S.empFamily?.[u] || []).length;
  return { provider, cls, policy: `MED-${br}-${today().getFullYear()}-${String(U.no).padStart(4, "0")}`, dependants: fam || (U.married ? 3 : Math.floor(h * 3)),
    expiry: br === "SA" ? relIso(38) : `${today().getFullYear()}-12-31`, siNo: String(Math.floor(100000000 + pplHash(u + "si") * 899999999)) };
}
const PPL_SKILLS = {
  nurse: [["Patient assessment", 4], ["IV cannulation", 4], ["Medication administration", 5], ["Infection control", 4], ["Electronic medical records", 3]],
  pharm: [["Clinical pharmacy", 4], ["Dispensing and counselling", 5], ["Inventory control", 3]],
  medical: [["Clinical governance", 5], ["Patient safety", 4], ["Leadership", 5]],
  hr: [["Labour law (Egypt, KSA, Iraq)", 4], ["Payroll", 4], ["Recruitment", 5]],
  fin: [["IFRS reporting", 4], ["Budgeting", 5], ["Payroll audit", 4]],
  sales: [["Negotiation", 4], ["CRM", 4], ["Healthcare products", 3]],
  mgmt: [["Leadership", 5], ["Strategic planning", 4], ["Budgeting", 4]],
};
const PPL_CERTS = {
  nurse: [["BLS (Basic Life Support)", "American Heart Association", 2], ["ACLS (Advanced Cardiac Life Support)", "American Heart Association", 2], ["Nursing practice licence", "Ministry of Health", 5]],
  pharm: [["Pharmacist practice licence", "Ministry of Health", 5], ["BLS (Basic Life Support)", "American Heart Association", 2]],
  medical: [["ACLS (Advanced Cardiac Life Support)", "American Heart Association", 2], ["CPHQ (Healthcare Quality)", "NAHQ", 2]],
  hr: [["SHRM-CP", "SHRM", 3]], fin: [["CMA (Certified Management Accountant)", "IMA", 0]], sales: [["Fire safety and evacuation", "Civil Defence", 2]], mgmt: [["Fire safety and evacuation", "Civil Defence", 2]],
};
// Fixed expiry dates so the demo always shows an expired and an expiring certification.
const PPL_CERT_FIX = { joseph: { "ACLS (Advanced Cardiac Life Support)": -12 }, ali: { "BLS (Basic Life Support)": 20 }, lina: { "BLS (Basic Life Support)": 300 } };
function pplSeedComp(u) {
  const kind = pplKind(u), h = pplHash(u);
  const skills = (PPL_SKILLS[kind] || []).map(([name, lv], i) => ({ id: uid("s"), name, level: Math.max(1, Math.min(5, lv + (pplHash(u + i) < 0.3 ? -1 : 0) - (USERS[u].joined > relIso(-730) ? 1 : 0))), by: "salim", at: pplTs(USERS[u].joined, 12) }));
  if (/Manager/i.test(USERS[u].title) && kind === "nurse") skills.push({ id: uid("s"), name: "Ward management", level: 4, by: "salim", at: pplTs(USERS[u].joined, 12) });
  const certs = (PPL_CERTS[kind] || []).map(([name, issuer, yrs], i) => {
    const fix = PPL_CERT_FIX[u]?.[name];
    const expiry = !yrs ? "" : fix != null ? relIso(fix) : relIso(Math.round(pplHash(u + name) * 640) - 60 + i * 15);
    return { id: uid("q"), name, issuer, number: `${name.split(" ")[0].replace(/[^A-Z]/gi, "").toUpperCase()}-${String(Math.floor(h * 90000) + 10000 + i)}`, issued: expiry ? pplAddYears(expiry, -yrs) : USERS[u].joined, expiry, by: "salim", at: pplTs(USERS[u].joined, 12) };
  });
  return { skills, certs };
}
function pplSeedShift(u) {
  const k = pplKind(u), U = USERS[u];
  if (k === "pharm") return "ppl-pharm";
  if (k === "nurse") return u === "joseph" ? "ppl-night" : /Manager/i.test(U.title) ? "ppl-day" : pplHash(u) < 0.5 ? "ppl-day" : "ppl-eve";
  return pplShifts()[0].id;
}
const PPL_AIR_SEED = { magdy: "family", rua: "family", salim: "employee", joseph: "employee", faisal: "family", haider: "family" };
// Fill in anything missing (new keys on an older saved state, or people hired in the demo).
function pplEnsure() {
  if (!S) return;
  let changed = false;
  for (const k of ["contracts", "insurance", "competencies", "partTime", "airElig", "empShift", "leaveOverrides"]) if (!S[k]) { S[k] = {}; changed = true; }
  if (!S.profHistory) { S.profHistory = []; pplSeedHistory(); changed = true; }
  for (const [u, p] of Object.entries(S.pplJob || {})) if (USERS[u]) Object.assign(USERS[u], p);
  for (const u of Object.keys(USERS)) {
    if (!USERS[u].joined) continue;
    if (!S.contracts[u]) { S.contracts[u] = pplSeedContracts(u); changed = true; }
    if (!S.insurance[u]) { S.insurance[u] = pplSeedInsurance(u); changed = true; }
    if (!S.competencies[u]) { S.competencies[u] = pplSeedComp(u); changed = true; }
    if (!S.partTime[u]) { S.partTime[u] = [{ id: uid("p"), type: "Full-time", hours: PPL_FULL_HOURS, pct: 100, effective: USERS[u].joined, by: "salim", at: pplTs(USERS[u].joined) }]; changed = true; }
    if (!(u in S.airElig)) { S.airElig[u] = PPL_AIR_SEED[u] || "none"; changed = true; }
    if (!S.empShift[u]) { S.empShift[u] = pplSeedShift(u); changed = true; }
  }
  // Sample values for the custom fields defined in System Preferences (setup.js), once.
  if (Array.isArray(S.customFields) && !S.pplCfSeeded) {
    S.customFieldValues ||= {}; S.pplCfSeeded = true; changed = true;
    const blood = ["O+", "A+", "B+", "O+", "A-", "AB+", "O-", "B-"];
    for (const u of Object.keys(USERS)) {
      const v = (S.customFieldValues[u] ||= {}), br = pplBranch(u).code, clinical = ["nurse", "pharm", "medical"].includes(pplKind(u));
      if (S.customFields.some((f) => f.key === "blood_type") && v.blood_type == null) v.blood_type = blood[Math.floor(pplHash(u + "bt") * blood.length)];
      if (clinical && S.customFields.some((f) => f.key === "medical_license_no") && v.medical_license_no == null) v.medical_license_no = `${{ EG: "EMS", SA: "SCFHS", IQ: "IMC" }[br] || "MOH"}-${String(Math.floor(pplHash(u + "lic") * 900000) + 100000)}`;
      if (br === "IQ" && S.customFields.some((f) => f.key === "iraqi_national_card") && v.iraqi_national_card == null) v.iraqi_national_card = String(Math.floor(pplHash(u + "nid") * 9e11) + 1e11);
    }
  }
  if (changed) save();
}
function pplSeedHistory() {
  const E = (u, field, old, nw, iso, source, by = "salim", note = "", extra = {}) => USERS[u] && S.profHistory.push({ id: uid("h"), empId: u, field, old, new: nw, by, at: pplTs(iso, 11), source, note, ...extra });
  Object.entries(PPL_PAST_TITLES).forEach(([u, [old, iso]]) => E(u, "title", old, USERS[u]?.title, iso, "Promotion", u === "faisal" ? "magdy" : "salim"));
  E("amgad", "dm", "magdy", "rua", "2022-06-01", "Reorganisation", "magdy", "Solution Delivery moved under Operations");
  E("ali", "section", "Emergency Department", "Baghdad Hospital", relIso(-200), "Transfer", "haider", "Moved from ER to the inpatient wards");
  E("zainab", "worktype", `Full-time|${PPL_FULL_HOURS}|100`, "Part-time|30|75", relIso(-90), "Profile edit", "salim", "Postgraduate study, approved by the Medical Director");
  E("joseph", "shift", "ppl-day", "ppl-night", relIso(-60), "Profile edit", "faisal", "Night rota for Q4");
}
registerSeed(() => {
  for (const [k, base] of Object.entries(PPL_BASE_JOB)) if (USERS[k]) Object.assign(USERS[k], base);
  for (const k of ["contracts", "insurance", "competencies", "partTime", "airElig", "empShift", "leaveOverrides", "profHistory", "pplJob", "pplCfSeeded"]) delete S[k];
  pplEnsure();
  // Zainab moved to part-time 90 days ago (matches the history entry).
  S.partTime.zainab.push({ id: uid("p"), type: "Part-time", hours: 30, pct: 75, effective: relIso(-90), by: "salim", at: pplTs(relIso(-90)), note: "Postgraduate study" });
  // One approved upgrade (sample) so the Insurance tab shows the request trail.
  if (USERS.abdel && TYPES.misc) {
    const r = newRequest("misc", "abdel", { name: "Insurance Upgrade", effective: relIso(-30), letterType: "", lastDay: "", asset: "", fromClass: "B", toClass: "A" }, "Spouse is expecting; need private room cover.", now() - 40 * DAY, "abdel");
    approveAll(r, now() - 38 * DAY); S.insurance.abdel.cls = "B";
  }
});

/* ---------------------------- Contracts ---------------------------- */
const pplContracts = (u) => (S.contracts?.[u] || []).slice().sort((a, b) => (a.start < b.start ? -1 : 1));
const pplContractNow = (u) => { const l = pplContracts(u); return l.filter((c) => c.start <= todayIso()).pop() || l[l.length - 1] || null; };
function pplContractChip(c, current, u) {
  if (current && pplStatus(u) === "Terminated") return chip("Terminated");
  if (!current) return c.start > todayIso() ? chip("Scheduled") : pplChip("Renewed", "s-waiting");
  if (!c.end) return pplChip("Unlimited", "s-info");
  const d = daysBetween(todayIso(), c.end);
  return d < 0 ? pplChip("Expired", "s-rejected") : d <= 60 ? `<span class="chip s-pending">${t("Expiring in")} ${d} ${t("days")}</span>` : chip("Active");
}
function pplTabContracts(u) {
  const list = pplContracts(u), cur = pplContractNow(u), sal = pplCanSeeSalary(u);
  const d = cur?.end ? daysBetween(todayIso(), cur.end) : null;
  const banner = d == null ? "" : d < 0 ? `<div class="banner risk">${ic("warn")} ${t("This contract has expired. Renew it or start offboarding.")} (${fmtDate(cur.end)})</div>`
    : d <= 60 ? `<div class="banner warn">${ic("warn")} ${t("The current contract ends within 60 days.")} (${fmtDate(cur.end)})</div>` : "";
  const actions = isHR() && pplStatus(u) !== "Terminated" ? `<button class="btn primary" data-act="ppl-renew" data-u="${u}">${ic("plus")} ${t("Renew Contract")}</button>` : isHR() ? "" : pplRO();
  const rows = list.slice().reverse().map((c) => [`<b>${esc(t(c.type))}</b>${c.note ? `<small class="muted ppl-block">${esc(t(c.note))}</small>` : ""}`, fmtDate(c.start), c.end ? fmtDate(c.end) : "—",
    c.probationEnd ? fmtDate(c.probationEnd) : "—", esc(t(c.title)),
    ...(sal ? [`${pplMoney(c.salary, u)}${c.reqId ? `<small class="muted ppl-block">${t("Salary change pending approval")}: <a data-act="view" data-id="${c.reqId}">${esc(S.requests.find((r) => r.id === c.reqId)?.serial || "")}</a></small>` : ""}`] : []),
    pplContractChip(c, c === cur, u), c.by ? esc(userName(c.by)) : "—"]);
  return `${pplTabHead("Contract history", actions)}${banner}
    ${dataTable(["Contract type", "Start date", "End date", "Probation end", "Job title at signing", ...(sal ? ["Salary at signing"] : []), "Status", "Added by"], rows, "No records found")}
    ${sal ? "" : `<div class="note">${ic("lock", 12)} ${t("Salary at signing is visible to HR, finance and the employee only.")}</div>`}`;
}
function pplRenew(u) {
  if (!isHR()) return;
  const cur = pplContractNow(u), U = USERS[u];
  const start = cur?.end ? addDays(cur.end, 1) : todayIso();
  const len = pplBranch(u).code === "EG" ? 2 : 1;
  pplModal(`${t("Renew Contract")} — ${esc(userName(u))}`, `
    <div class="row2">${field("Contract type", `<select name="type">${opts(["Limited", "Unlimited"], "Limited", false)}</select>`, true)}${field("Job Role", `<input name="title" value="${esc(U.title)}">`, true)}</div>
    <div class="row2">${field("Start date", `<input type="date" name="start" value="${start}">`, true)}${field("End date", `<input type="date" name="end" value="${addDays(pplAddYears(start, len), -1)}">`, true)}</div>
    ${field("New basic salary", `<input type="number" name="basic" min="0" step="1" placeholder="${esc(String(U.basic || 0))}">`, false,
      `${t("Basic salary")}: ${pplMoney(U.basic, u)}. ${t("Leave empty to keep the current salary.")} ${t("A salary change creates a Salary Adjustment request; the salary changes only when it is approved.")}`)}
    ${field("Notes", `<textarea name="notes"></textarea>`)}`, (f) => {
    const h = formErrors(f), unl = h.v("type") === "Unlimited";
    h.need("start", "Start date"); h.need("title", "Job Role");
    if (!unl) { h.need("end", "End date"); if (h.v("end") && h.v("start") && h.v("end") <= h.v("start")) h.bad("end", t("End date must be after the start date")); }
    if (h.v("basic") !== "" && !(+h.v("basic") > 0)) h.bad("basic", t("Amount must be more than 0"));
    if (h.errors.length) { toast(h.errors[0], true); return false; }
    const newBasic = h.v("basic") === "" ? U.basic : +h.v("basic");
    let req = null;
    if (newBasic !== U.basic) req = newRequest("salaryadj", u, { component: "Basic salary", old: U.basic, amount: newBasic, effective: h.v("start") }, h.v("notes") || t("Contract renewal"));
    (S.contracts[u] ||= []).push({ id: uid("c"), type: h.v("type"), start: h.v("start"), end: unl ? "" : h.v("end"), probationEnd: "", title: h.v("title"),
      salary: pplGross(u) - (U.basic || 0) + newBasic, reqId: req?.id || null, by: me(), at: now(), note: "Contract renewal" });
    pplHist(u, "contract", cur ? `${cur.type}|${cur.end || ""}` : "", `${h.v("type")}|${unl ? "" : h.v("end")}`, "Contract renewal", [h.v("notes"), req ? req.serial : ""].filter(Boolean).join(" · "));
    notify(u, `${t("Your contract was renewed")}: ${t(h.v("type"))}${unl ? "" : ` ${t("until")} ${fmtDate(h.v("end"))}`}.`, null, `#/employees?id=${u}&tab=contracts`);
    save(); render(); toast(req ? `${t("Contract renewed")} · ${t("Salary change pending approval")} (${req.serial})` : t("Contract renewed"));
  });
}

/* ---------------------------- Insurance ---------------------------- */
const pplUpgrades = (u) => (S.requests || []).filter((r) => r.empId === u && r.type === "misc" && r.fields?.name === "Insurance Upgrade");
function pplInsClass(u) {
  const base = S.insurance?.[u]?.cls || "B";
  const done = pplUpgrades(u).filter((r) => r.status === "Approved" && r.fields.toClass && r.fields.effective <= todayIso()).sort((a, b) => a.createdAt - b.createdAt).pop();
  return done ? done.fields.toClass : base;
}
function pplTabIns(u) {
  const I = S.insurance?.[u], br = pplBranch(u), cls = pplInsClass(u);
  if (!I) return pplTabHead("Insurance");
  const [es, ec] = pplExpState(I.expiry);
  const fam = S.empFamily?.[u] || [];
  const sched = pplUpgrades(u).find((r) => r.status === "Approved" && r.fields.toClass && r.fields.effective > todayIso());
  const canUp = (isHR() || u === me()) && pplStatus(u) !== "Terminated" && cls !== "A";
  const actions = canUp ? `<button class="btn primary" data-act="ppl-ins-up" data-u="${u}">${t("Upgrade class")}</button>` : "";
  const siLabel = { EG: "Social insurance number (NOSI)", SA: "GOSI number", IQ: "Iraqi social security number" }[br.code] || "Social insurance number (NOSI)";
  const si = br.socialInsurance, saudi = br.code === "SA";
  const rate = si ? (saudi && USERS[u].nationality !== si.nationality ? `0% ${t("employee")} / ${((si.nonNationalEmployer || 0) * 100).toFixed(2)}% ${t("employer")}` : `${(si.employee * 100).toFixed(2)}% ${t("employee")} / ${(si.employer * 100).toFixed(2)}% ${t("employer")}`) : "—";
  const reqs = pplUpgrades(u);
  return `${pplTabHead("Medical insurance", actions)}
    <div class="two-col"><div>${pplKv([["Provider", esc(I.provider)], ["Class", `<span class="ppl-cls">${esc(cls)}</span> <small class="muted">${esc(t(PPL_INS_CLASSES[cls] || ""))}</small>`],
      ["Policy number", `<span dir="ltr">${esc(I.policy)}</span>`], ["Dependants covered", `${I.dependants}${fam.length ? ` <small class="muted">(${fam.map((f) => esc(f.name)).join(", ")})</small>` : ""}`],
      ["Expiry date", `${fmtDate(I.expiry)} ${pplChip(es, ec)}`], ...(sched ? [["Scheduled upgrade", `${t("Class")} ${esc(sched.fields.toClass)} ${t("from")} ${fmtDate(sched.fields.effective)}`]] : [])])}
      <div class="note">${t("Medical insurance is managed outside ZenHR; the policy is recorded here for HR and the employee.")}</div></div>
    <div><div class="section-title ppl-mt0">${t("Social insurance")} ${pplChip(br.country, "s-info")}</div>${pplKv([[siLabel, `<span dir="ltr">${esc(I.siNo)}</span>`], ["Contribution", rate], ["Branch", esc(pplBranchName(br))]])}
      ${saudi ? `<div class="note">${t("Saudis: full GOSI contribution. Non-Saudis: occupational hazards only (2% employer).")}</div>` : br.code === "IQ" ? `<div class="note">${t("Iraq has no government integration in ZenHR; the number is recorded for reports only.")}</div>` : ""}</div></div>
    <div class="section-title">${t("Upgrade requests")}</div>
    ${dataTable(["Serial Number", "Date Requested", "Upgrade to class", "Effective date", "Status", "Actions"], reqs.map((r) => [esc(r.serial), fmtDateTime(r.createdAt), esc(r.fields.toClass || "—"), fmtDate(r.fields.effective), chip(r.status), `<a data-act="view" data-id="${r.id}">${t("View")}</a>`]), "No requests found")}`;
}
function pplInsUpgrade(u) {
  if (!(isHR() || u === me())) return;
  const cls = pplInsClass(u), higher = ["A", "B", "C"].filter((c) => c < cls);
  if (!higher.length) { toast(t("Already on the highest class"), true); return; }
  if (pplUpgrades(u).some((r) => isOpen(r))) { toast(t("An upgrade request is already pending"), true); return; }
  const next = (() => { const d = today(); return isoDate(new Date(d.getFullYear(), d.getMonth() + 1, 1)); })();
  pplModal(`${t("Upgrade class")} — ${esc(userName(u))}`, `
    <div class="row2">${field("Upgrade to class", `<select name="cls">${opts(higher.map((c) => [c, `${c} — ${t(PPL_INS_CLASSES[c])}`]), higher[higher.length - 1], false)}</select>`, true)}${field("Effective date", `<input type="date" name="effective" value="${next}" min="${todayIso()}">`, true)}</div>
    ${field("Reason", `<textarea name="notes"></textarea>`, true)}
    <div class="note">${t("Insurance Upgrade")} · ${t("Miscellaneous")} → ${t("Direct Manager")} → ${t("Approvals Officer")}</div>`, (f) => {
    const h = formErrors(f);
    h.need("cls", "Upgrade to class"); h.need("effective", "Effective date"); h.need("notes", "Reason");
    if (h.errors.length) { toast(h.errors[0], true); return false; }
    newRequest("misc", u, { name: "Insurance Upgrade", effective: h.v("effective"), letterType: "", lastDay: "", asset: "", fromClass: cls, toClass: h.v("cls") }, h.v("notes"));
    save(); render(); toast(t("Upgrade request sent for approval"));
  }, "Request Upgrade");
}

/* ---------------------------- Competencies ---------------------------- */
const pplLevelDots = (n) => `<span class="ppl-dots" title="${esc(t(PPL_LEVELS[n]))}">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</span> <small class="muted">${n} · ${esc(t(PPL_LEVELS[n]))}</small>`;
function pplTabComp(u) {
  const C = S.competencies?.[u] || { skills: [], certs: [] }, edit = pplCanEditComp(u), hr = isHR();
  const expired = C.certs.filter((c) => c.expiry && c.expiry < todayIso());
  const clinical = ["nurse", "pharm", "medical"].includes(pplKind(u));
  const del = (kind, id) => (hr ? `<a class="ppl-danger" data-act="ppl-comp-del" data-u="${u}" data-kind="${kind}" data-id="${id}">${t("Remove")}</a>` : "");
  return `${expired.length ? `<div class="banner risk">${ic("warn")} ${expired.length} ${t(clinical ? "certification(s) expired. Clinical staff must keep life-support certifications valid to work on the wards." : "certification(s) expired.")} ${expired.map((c) => `<b>${esc(t(c.name))}</b>`).join(", ")}</div>` : ""}
    ${pplTabHead("Skills", edit ? `<button class="btn primary" data-act="ppl-comp-add" data-kind="skill" data-u="${u}">${ic("plus")} ${t("Add Skill")}</button>` : pplRO(), edit ? "" : t("HR and the direct manager can add skills and certifications."))}
    ${dataTable(["Skill", "Level", "Added by", ...(hr ? ["Actions"] : [])], C.skills.map((s) => [`<b>${esc(t(s.name))}</b>`, pplLevelDots(s.level), `${esc(userName(s.by))}<small class="muted ppl-block">${fmtDate(s.at)}</small>`, ...(hr ? [del("skill", s.id)] : [])]), "No skills yet")}
    <div class="section-title"></div>
    ${pplTabHead("Certifications", edit ? `<button class="btn primary" data-act="ppl-comp-add" data-kind="cert" data-u="${u}">${ic("plus")} ${t("Add Certification")}</button>` : "")}
    ${dataTable(["Certification", "Issued by", "Number", "Issue date", "Expiry date", "Status", ...(hr ? ["Actions"] : [])], C.certs.map((c) => { const [s, k] = pplExpState(c.expiry);
      return [`<b>${esc(t(c.name))}</b>`, esc(t(c.issuer || "—")), `<span dir="ltr">${esc(c.number || "—")}</span>`, fmtDate(c.issued), c.expiry ? fmtDate(c.expiry) : "—", pplChip(s, k), ...(hr ? [del("cert", c.id)] : [])]; }), "No certifications yet")}`;
}
function pplCompAdd(u, kind) {
  if (!pplCanEditComp(u)) return;
  const C = (S.competencies[u] ||= { skills: [], certs: [] });
  if (kind === "skill") {
    pplModal(`${t("Add Skill")} — ${esc(userName(u))}`, `${field("Skill", `<input name="name" list="pplSkillList"><datalist id="pplSkillList">${PPL_SKILL_SUGGEST.map((s) => `<option value="${esc(s)}">`).join("")}</datalist>`, true)}
      ${field("Level", `<select name="level">${opts([1, 2, 3, 4, 5].map((n) => [n, `${n} — ${PPL_LEVELS[n]}`]), 3, false)}</select>`, true)}`, (f) => {
      const h = formErrors(f); h.need("name", "Skill");
      if (C.skills.some((s) => s.name.toLowerCase() === h.v("name").toLowerCase())) h.bad("name", t("This skill is already listed"));
      if (h.errors.length) { toast(h.errors[0], true); return false; }
      C.skills.push({ id: uid("s"), name: h.v("name"), level: +h.v("level"), by: me(), at: now() });
      if (u !== me()) notify(u, `${t("Add Skill")}: ${h.v("name")} — ${userName(me())}`, null, `#/employees?id=${u}&tab=comp`);
      save(); render(); toast(t("Skill added"));
    });
    return;
  }
  pplModal(`${t("Add Certification")} — ${esc(userName(u))}`, `${field("Certification", `<input name="name" list="pplCertList"><datalist id="pplCertList">${PPL_CERT_SUGGEST.map((s) => `<option value="${esc(s)}">`).join("")}</datalist>`, true)}
    <div class="row2">${field("Issued by", `<input name="issuer" placeholder="American Heart Association">`, true)}${field("Number", `<input name="number">`)}</div>
    <div class="row2">${field("Issue date", `<input type="date" name="issued" max="${todayIso()}">`, true)}${field("Expiry date", `<input type="date" name="expiry">`)}</div>`, (f) => {
    const h = formErrors(f); h.need("name", "Certification"); h.need("issuer", "Issued by"); h.need("issued", "Issue date");
    if (h.v("expiry") && h.v("issued") && h.v("expiry") <= h.v("issued")) h.bad("expiry", t("Expiry must be after the issue date"));
    if (h.errors.length) { toast(h.errors[0], true); return false; }
    C.certs.push({ id: uid("q"), name: h.v("name"), issuer: h.v("issuer"), number: h.v("number"), issued: h.v("issued"), expiry: h.v("expiry"), by: me(), at: now() });
    if (u !== me()) notify(u, `${t("Add Certification")}: ${h.v("name")} — ${userName(me())}`, null, `#/employees?id=${u}&tab=comp`);
    save(); render(); toast(t("Certification added"));
  });
}

/* ---------------------------- Succession Plan (read-only; data from recruitment.js) ---------------------------- */
function pplTabSucc(u) {
  const link = isHR() && PAGES.succession ? `<a class="btn" href="#/succession">${t("Open Succession Planning")}</a>` : pplRO();
  const head = pplTabHead("Succession Plan", link, t("Succession plans are visible to HR and managers only."));
  if (!S.rec || !Array.isArray(S.rec.succession)) return `${head}<div class="banner info">${ic("info")} ${t("Succession Planning isn't available in this demo.")}</div>`;
  const P = S.rec.succession, pot = S.rec.potential?.[u];
  const mine = P.filter((p) => p.holder === u), as = P.filter((p) => (p.successors || []).some((s) => s.u === u));
  const readyChip = (r) => pplChip(r, r === "Ready now" ? "s-approved" : r === "1–2 years" ? "s-pending" : "s-waiting");
  const lvl = (x) => pplChip(x || "—", x === "High" ? "s-rejected" : x === "Medium" ? "s-pending" : "s-approved");
  return `${head}${pot ? `<div class="kpis"><div class="kpi"><small>${t("Potential")}</small><b>${esc(t(pot))}</b></div><div class="kpi"><small>${t("Incumbent of")}</small><b>${mine.length}</b></div><div class="kpi"><small>${t("Successor for")}</small><b>${as.length}</b></div></div>` : ""}
    <div class="section-title">${t("Incumbent of")}</div>
    ${dataTable(["Position", "Risk of loss", "Impact of loss", "Successors"], mine.map((p) => [`<b>${esc(t(p.position))}</b>`, lvl(p.risk), lvl(p.impact),
      (p.successors || []).length ? p.successors.map((s) => `<div class="ppl-succ">${pplLink(s.u)} ${readyChip(s.r)}</div>`).join("") : pplChip("No successor", "s-rejected")]), "Not part of any succession plan yet.")}
    <div class="section-title">${t("Successor for")}</div>
    ${dataTable(["Position", "Incumbent", "Readiness"], as.map((p) => [`<b>${esc(t(p.position))}</b>`, USERS[p.holder] ? pplLink(p.holder) : "—", readyChip(p.successors.find((s) => s.u === u).r)]), "Not part of any succession plan yet.")}`;
}

/* ---------------------------- Air Ticket Allowances ---------------------------- */
function pplTabAir(u) {
  const elig = S.airElig?.[u] || "none", year = String(today().getFullYear());
  const pols = typeof AIR_POLICIES !== "undefined" ? AIR_POLICIES : {};
  const reqs = (S.requests || []).filter((r) => r.empId === u && r.type === "airticket" && String(r.fields?.effective || "").slice(0, 4) === year);
  const count = (pol, st) => reqs.filter((r) => r.fields.policy === pol && st.includes(r.status)).reduce((s, r) => s + (+r.fields.count || 1), 0);
  const allowed = PPL_AIR_TICKETS[elig] || 0;
  const rows = Object.keys(pols).map((pol) => {
    const used = count(pol, ["Approved"]), pend = count(pol, ["Pending", "Request to Cancel"]), annual = pol === "Annual Home Ticket";
    return [`<b>${esc(t(pol))}</b><small class="muted ppl-block">${(pols[pol].slices || []).map(esc).join(" · ")}</small>`, annual ? `${allowed}` : t("As approved per trip"), used, pend,
      annual ? `<b>${Math.max(0, allowed - used)}</b>` : "—"];
  });
  const actions = isHR() ? `<button class="btn primary" data-act="ppl-air-set" data-u="${u}">${t("Set eligibility")}</button>` : pplRO();
  return `${pplTabHead("Air Ticket Allowances", actions)}
    ${pplKv([["Eligibility", pplChip((PPL_AIR_ELIG.find(([k]) => k === elig) || PPL_AIR_ELIG[0])[1], elig === "none" ? "s-waiting" : "s-approved")], ["Branch", esc(pplBranchName(pplBranch(u)))]])}
    <div class="section-title">${year}</div>
    ${dataTable(["Policy", "Tickets per year", "Used this year", "Pending", "Remaining"], rows)}
    <div class="note">${t("Used tickets come from approved Air Ticket requests.")}</div>
    <div class="section-title">${t("Air ticket requests this year")}</div>
    ${dataTable(["Serial Number", "Policy", "Slice", "Effective date", "Ticket owner(s)", "Count", "Amount", "Status", "Actions"], reqs.map((r) => [esc(r.serial), esc(t(r.fields.policy)), esc(r.fields.slice || "—"),
      fmtDate(r.fields.effective), esc(t(r.fields.owners || "—")), r.fields.count || 1, pplMoney(r.fields.amount, u), chip(r.status), `<a data-act="view" data-id="${r.id}">${t("View")}</a>`]), "No requests found")}`;
}
function pplAirSet(u) {
  if (!isHR()) return;
  const cur = S.airElig?.[u] || "none";
  pplModal(`${t("Set eligibility")} — ${esc(userName(u))}`, `${field("Eligibility", `<select name="elig">${opts(PPL_AIR_ELIG, cur, false)}</select>`, true)}${field("Notes", `<textarea name="notes"></textarea>`)}`, (f) => {
    const v = f.elements.elig.value;
    if (v === cur) { toast(t("Nothing changed"), true); return false; }
    S.airElig[u] = v; pplHist(u, "air", cur, v, "Profile edit", f.elements.notes.value.trim());
    save(); render(); toast(t("Eligibility saved"));
  });
}

/* ---------------------------- Timeoff Setup ---------------------------- */
function pplTabTimeoff(u) {
  const hr = isHR(), br = pplBranch(u);
  if (typeof leavesFor !== "function") return pplTabHead("Timeoff Setup");
  const rows = leavesFor(u).map((lt) => {
    const rule = LEAVES[lt] || {}, def = entitlement(u, lt);
    if (rule.gender && USERS[u].gender !== rule.gender) return [`<b>${esc(t(lt))}</b>`, `${num3(def)}`, "—", "—", pplChip("Not applicable", "s-waiting"), ""];
    if (rule.unlimited) return [`<b>${esc(t(lt))}</b>`, "—", t("Unlimited (unpaid)"), "—", pplChip("Default", "s-waiting"), ""];
    const b = balanceOf(u, lt), ov = S.leaveOverrides?.[u]?.[lt];
    return [`<b>${esc(t(lt))}</b>`, num3(def), `<b>${num3(b.eoy)}</b>`, num3(b.available), ov ? `${pplChip("Overridden", "s-pending")}<small class="muted ppl-block">${esc(userName(ov.by))} · ${fmtDate(ov.at)}</small>` : pplChip("Default", "s-waiting"),
      hr ? `<a data-act="ppl-ent" data-u="${u}" data-lt="${esc(lt)}">${t("Override")}</a>${ov ? ` · <a data-act="ppl-ent-reset" data-u="${u}" data-lt="${esc(lt)}">${t("Reset to default")}</a>` : ""}` : ""];
  });
  return `${pplTabHead("Timeoff Setup", hr ? "" : pplRO(), `${esc(pplBranchName(br))} ${t("leave policy")} · ${t("Overrides apply to this employee only; the branch policy stays the same.")}`)}
    ${dataTable(["Time off type", "Default entitlement", "Entitlement", "Available balance", "Status", ...(hr ? ["Actions"] : [])], rows.map((r) => (hr ? r : r.slice(0, 5))))}`;
}
function pplSetEnt(u, lt, val, reason) {
  const b = balanceOf(u, lt), old = b.eoy, def = entitlement(u, lt);
  b.available = +(b.available + (val - old)).toFixed(3); b.eoy = val;
  S.leaveOverrides[u] ||= {};
  if (val === def) delete S.leaveOverrides[u][lt]; else S.leaveOverrides[u][lt] = { eoy: val, base: def, by: me(), at: now(), reason };
  pplHist(u, "leave", old, val, "Profile edit", reason, { lt });
  notify(u, `${t("Entitlement updated")}: ${t(lt)} ${num3(old)} → ${num3(val)} ${t("days")}.`, null, `#/employees?id=${u}&tab=timeoff`);
  save(); render(); toast(t("Entitlement updated"));
}
function pplEnt(u, lt) {
  if (!isHR()) return;
  const b = balanceOf(u, lt);
  pplModal(`${t("Override")}: ${esc(t(lt))} — ${esc(userName(u))}`, `<div class="row2">${field("Default entitlement", `<input value="${num3(entitlement(u, lt))}" disabled>`)}${field("Entitlement per year (days)", `<input type="number" name="days" min="0" max="365" step="0.5" value="${b.eoy}">`, true, esc(t("The available balance moves by the same number of days.")))}</div>
    ${field("Reason", `<textarea name="reason"></textarea>`, true)}`, (f) => {
    const h = formErrors(f), v = +h.v("days");
    h.need("days", "Entitlement"); h.need("reason", "Reason");
    if (h.v("days") !== "" && (isNaN(v) || v < 0 || v > 365)) h.bad("days", t("Enter 0 to 365 days"));
    if (!h.errors.length && v === b.eoy) h.bad("days", t("Nothing changed"));
    if (h.errors.length) { toast(h.errors[0], true); return false; }
    pplSetEnt(u, lt, v, h.v("reason"));
  });
}

/* ---------------------------- Part Time Types ---------------------------- */
const pplWork = (u) => (S.partTime?.[u] || []).slice().sort((a, b) => (a.effective < b.effective ? -1 : a.effective > b.effective ? 1 : a.at - b.at));
const pplWorkNow = (u) => { const l = pplWork(u); return l.filter((x) => x.effective <= todayIso()).pop() || l[0] || null; };
function pplTabPart(u) {
  const list = pplWork(u), cur = pplWorkNow(u);
  const actions = isHR() ? `<button class="btn primary" data-act="ppl-part" data-u="${u}">${t("Change Work Type")}</button>` : pplRO();
  return `${pplTabHead("Part Time Types", actions)}
    ${cur ? `<div class="kpis"><div class="kpi"><small>${t("Work type")}</small><b>${esc(t(cur.type))}</b></div><div class="kpi"><small>${t("Hours per week")}</small><b>${cur.hours}</b></div><div class="kpi"><small>${t("Percentage")}</small><b>${cur.pct}%</b></div><div class="kpi"><small>${t("Effective date")}</small><b class="ppl-kpi-date">${fmtDate(cur.effective)}</b></div></div>` : ""}
    ${dataTable(["Work type", "Hours per week", "Percentage", "Effective date", "Status", "Added by"], list.slice().reverse().map((x) => [`<b>${esc(t(x.type))}</b>${x.note ? `<small class="muted ppl-block">${esc(x.note)}</small>` : ""}`, x.hours, `${x.pct}%`, fmtDate(x.effective),
      x === cur ? chip("Active") : x.effective > todayIso() ? chip("Scheduled") : pplChip("Previous", "s-waiting"), esc(userName(x.by))]))}
    <div class="note">${t("In this demo the percentage is recorded only; payroll doesn't prorate the salary.")}</div>`;
}
function pplPart(u) {
  if (!isHR()) return;
  const cur = pplWorkNow(u) || { type: "Full-time", hours: PPL_FULL_HOURS, pct: 100 };
  pplModal(`${t("Change Work Type")} — ${esc(userName(u))}`, `<div class="row2">${field("Work type", `<select name="type" data-ppl-part>${opts(["Full-time", "Part-time"], cur.type, false)}</select>`, true)}
      ${field("Hours per week", `<input type="number" name="hours" min="1" max="${PPL_FULL_HOURS}" step="0.5" value="${cur.hours}" data-ppl-part ${cur.type === "Full-time" ? "disabled" : ""}>`, true)}</div>
    <div class="row2">${field("Percentage", `<input name="pct" value="${cur.pct}%" disabled>`)}${field("Effective date", `<input type="date" name="effective" value="${todayIso()}">`, true)}</div>${field("Notes", `<textarea name="notes"></textarea>`)}`, (f) => {
    const h = formErrors(f), full = h.v("type") === "Full-time", hours = full ? PPL_FULL_HOURS : +h.v("hours");
    h.need("effective", "Effective date");
    if (!full && (!(hours > 0) || hours >= PPL_FULL_HOURS)) h.bad("hours", t("Part-time hours must be fewer than the full-time week"));
    const pct = Math.round((hours / PPL_FULL_HOURS) * 100);
    if (!h.errors.length && h.v("type") === cur.type && hours === cur.hours) h.bad("type", t("Nothing changed"));
    if (h.errors.length) { toast(h.errors[0], true); return false; }
    S.partTime[u].push({ id: uid("p"), type: h.v("type"), hours, pct, effective: h.v("effective"), by: me(), at: now(), note: h.v("notes") });
    pplHist(u, "worktype", `${cur.type}|${cur.hours}|${cur.pct}`, `${h.v("type")}|${hours}|${pct}`, "Profile edit", [`${t("Effective date")} ${fmtDate(h.v("effective"))}`, h.v("notes")].filter(Boolean).join(" · "));
    save(); render(); toast(t("Work type saved"));
  });
}

/* ---------------------------- Schedules ---------------------------- */
function pplShifts() { const own = Array.isArray(S?.time?.shifts) && S.time.shifts.length ? S.time.shifts : [PPL_DEFAULT_SHIFT]; return [...own, ...PPL_SHIFTS.filter((x) => !own.some((o) => o.id === x.id))]; }
const pplShiftById = (id) => pplShifts().find((x) => x.id === id) || pplShifts()[0];
const pplShiftHours = (s) => `<span dir="ltr">${esc(s.start)} – ${esc(s.end)}${s.end < s.start ? " (+1)" : ""}</span>`;
function pplTabSched(u) {
  const s = pplShiftById(S.empShift?.[u]);
  const start = addDays(todayIso(), -today().getDay()); // week starts on Sunday, like the demo branches
  const hol = (iso) => (S.holidays || []).find((x) => x.date === iso);
  const leave = (iso) => (S.requests || []).find((r) => r.empId === u && r.type === "timeoff" && r.status === "Approved" && r.fields.from <= iso && r.fields.to >= iso);
  const days = Array.from({ length: 7 }, (_, i) => {
    const iso = addDays(start, i), dow = parseDate(iso).getDay(), h = hol(iso), lv = leave(iso), work = s.days.includes(dow);
    const body = h ? `${pplChip("Holiday", "s-info")}<small>${esc(t(h.name))}</small>` : lv ? `${chip("On Leave")}<small>${esc(t(lv.fields.leaveType))}</small>` : work ? `<b>${pplShiftHours(s)}</b><small>${esc(t(s.name))}</small>` : chip("Day Off");
    return `<div class="ppl-day ${iso === todayIso() ? "today" : ""} ${work && !h && !lv ? "work" : ""}"><div class="ppl-dh">${t(PPL_DAYS[dow])}<span>${fmtDate(iso).slice(0, 6)}</span></div>${body}</div>`;
  }).join("");
  const actions = isHR() ? `<button class="btn primary" data-act="ppl-shift" data-u="${u}">${t("Change Shift")}</button>` : pplRO();
  return `${pplTabHead("Schedules", actions)}
    <div class="banner info">${ic("info")} ${t("Offline demo: lateness and absence in Time Management use the branch's default shift (09:00–17:00, Sun–Thu). In ZenHR, attendance follows each person's assigned shift.")}</div>
    ${pplKv([["Assigned shift", `<b>${esc(t(s.name))}</b>`], ["Hours", pplShiftHours(s)], ["Working days", s.days.slice().sort((a, b) => ((a + 1) % 7) - ((b + 1) % 7)).map((d) => t(PPL_DAYS[d])).join(" · ")]])}
    <div class="section-title">${t("This week")}</div><div class="ppl-week">${days}</div>
    <div class="note">${t("Attendance in Time Management still uses the branch's default shift in this demo.")}</div>`;
}
function pplShift(u) {
  if (!isHR()) return;
  const cur = pplShiftById(S.empShift?.[u]).id;
  pplModal(`${t("Change Shift")} — ${esc(userName(u))}`, `${field("Shift", `<select name="shift">${opts(pplShifts().map((x) => [x.id, `${x.name} (${x.start}–${x.end})`]), cur, false)}</select>`, true)}
    <div class="row2">${field("Effective date", `<input type="date" name="effective" value="${todayIso()}">`, true)}${field("Notes", `<input name="notes">`)}</div>`, (f) => {
    const h = formErrors(f); h.need("effective", "Effective date");
    if (h.v("shift") === cur) h.bad("shift", t("Nothing changed"));
    if (h.errors.length) { toast(h.errors[0], true); return false; }
    S.empShift[u] = h.v("shift");
    pplHist(u, "shift", cur, h.v("shift"), "Profile edit", [`${t("Effective date")} ${fmtDate(h.v("effective"))}`, h.v("notes")].filter(Boolean).join(" · "));
    notify(u, `${t("Shift")}: ${t(pplShiftById(h.v("shift")).name)} (${fmtDate(h.v("effective"))}).`, null, `#/employees?id=${u}&tab=sched`);
    save(); render(); toast(t("Shift saved"));
  });
}

/* ---------------------------- Additional Info (custom fields from System Preferences) ---------------------------- */
function pplCustomFields(u) {
  const raw = S.customFields;
  if (!raw) return null;
  const list = Array.isArray(raw) ? raw : typeof raw === "object" ? Object.values(raw) : [];
  const b = pplBranch(u).code;
  return list.filter((f) => f && f.key && (!f.appliesTo || f.appliesTo === "all" || f.appliesTo === b || (Array.isArray(f.appliesTo) && f.appliesTo.includes(b))));
}
const pplCfLabel = (f) => (S.lang === "ar" && (f.labelAr || f.ar) ? f.labelAr || f.ar : t(f.label || f.key));
const pplCfOpts = (f) => (Array.isArray(f.options) ? f.options : String(f.options || "").split(",")).map((o) => (typeof o === "object" && o ? [o.value ?? o.label, o.label ?? o.value] : String(o).trim())).filter((o) => (Array.isArray(o) ? o[0] !== "" : o));
function pplTabAddl(u) {
  const list = pplCustomFields(u), vals = S.customFieldValues?.[u] || {};
  if (!list) return `${pplTabHead("Additional Info")}<div class="banner info">${ic("info")} ${t("Define custom fields in System Preferences → Custom Fields")}${PAGES.settings && isHR() ? ` · <a href="#/settings">${t("System Preferences")}</a>` : ""}</div>`;
  const actions = isHR() && list.length ? `<button class="btn primary" data-act="ppl-cf" data-u="${u}">${t("Edit")}</button>` : isHR() ? "" : pplRO();
  const show = (f) => { const v = vals[f.key]; return v === undefined || v === "" ? `<span class="muted">—</span>` : f.type === "date" ? fmtDate(v) : esc(t(String(v))); };
  return `${pplTabHead("Additional Info", actions)}${list.length ? `<div class="box"><dl class="kv">${list.map((f) => `<dt>${esc(pplCfLabel(f))}</dt><dd>${show(f)}</dd>`).join("")}</dl></div>`
    : `<div class="banner info">${ic("info")} ${t("No custom fields apply to this employee's branch.")}</div>`}`;
}
function pplCfEdit(u) {
  if (!isHR()) return;
  const list = pplCustomFields(u) || [], vals = S.customFieldValues?.[u] || {};
  const input = (f) => { const v = vals[f.key] ?? "", n = `cf_${esc(f.key)}`;
    if (f.type === "select") return `<select name="${n}">${opts(pplCfOpts(f), v)}</select>`;
    return `<input name="${n}" type="${f.type === "number" ? "number" : f.type === "date" ? "date" : "text"}" value="${esc(v)}">`; };
  pplModal(`${t("Additional Info")} — ${esc(userName(u))}`, list.map((f) => `<div class="field"><label>${esc(pplCfLabel(f))}${f.required ? "<i>*</i>" : ""}</label>${input(f)}</div>`).join(""), (f) => {
    const h = formErrors(f);
    list.forEach((c) => { if (c.required) h.need(`cf_${c.key}`, c.label || c.key); if (c.type === "number" && h.v(`cf_${c.key}`) !== "" && isNaN(+h.v(`cf_${c.key}`))) h.bad(`cf_${c.key}`, c.label || c.key); });
    if (h.errors.length) { toast(h.errors[0], true); return false; }
    S.customFieldValues ||= {};
    S.customFieldValues[u] = { ...(S.customFieldValues[u] || {}), ...Object.fromEntries(list.map((c) => [c.key, c.type === "number" && h.v(`cf_${c.key}`) !== "" ? +h.v(`cf_${c.key}`) : h.v(`cf_${c.key}`)])) };
    save(); render(); toast(t("Additional info saved"));
  });
}

/* ---------------------------- actions ---------------------------- */
registerActions({
  "ppl-job-edit": (el) => pplJobEdit(el.dataset.u),
  "ppl-renew": (el) => pplRenew(el.dataset.u),
  "ppl-ins-up": (el) => pplInsUpgrade(el.dataset.u),
  "ppl-comp-add": (el) => pplCompAdd(el.dataset.u, el.dataset.kind),
  "ppl-comp-del": (el) => {
    const u = el.dataset.u, C = S.competencies?.[u]; if (!C || !isHR()) return;
    const key = el.dataset.kind === "skill" ? "skills" : "certs", item = C[key].find((x) => x.id === el.dataset.id); if (!item) return;
    confirmModal({ title: `${t("Remove")}: ${esc(t(item.name))}?`, text: t("Are you sure? You will not be able to revert this action."), okLabel: t("Remove"), okClass: "danger",
      onOk: () => { C[key] = C[key].filter((x) => x.id !== item.id); save(); render(); toast(t("Saved successfully")); } });
  },
  "ppl-air-set": (el) => pplAirSet(el.dataset.u),
  "ppl-ent": (el) => pplEnt(el.dataset.u, el.dataset.lt),
  "ppl-ent-reset": (el) => { const u = el.dataset.u, lt = el.dataset.lt; if (!isHR()) return;
    confirmModal({ title: `${t("Reset to default")}: ${esc(t(lt))}`, text: `${num3(balanceOf(u, lt).eoy)} → ${num3(entitlement(u, lt))} ${t("days")}`, okLabel: t("Save"), onOk: () => pplSetEnt(u, lt, entitlement(u, lt), t("Reset to default")) }); },
  "ppl-part": (el) => pplPart(el.dataset.u),
  "ppl-shift": (el) => pplShift(el.dataset.u),
  "ppl-cf": (el) => pplCfEdit(el.dataset.u),
});
// Part-time form: full-time locks the hours; the percentage follows the hours.
document.addEventListener("input", (e) => {
  const f = e.target.form; if (!f || f.id !== "pplXForm" || !e.target.hasAttribute("data-ppl-part")) return;
  const full = f.elements.type.value === "Full-time";
  if (full) f.elements.hours.value = PPL_FULL_HOURS;
  f.elements.hours.disabled = full;
  f.elements.pct.value = `${Math.round(((+f.elements.hours.value || 0) / PPL_FULL_HOURS) * 100)}%`;
});
document.addEventListener("change", (e) => { if (e.target.form?.id === "pplXForm" && e.target.hasAttribute("data-ppl-part")) e.target.dispatchEvent(new Event("input", { bubbles: true })); });
// Saved data from before these tabs existed: fill in once the state is loaded.
window.addEventListener("DOMContentLoaded", () => { if (S) pplEnsure(); });
