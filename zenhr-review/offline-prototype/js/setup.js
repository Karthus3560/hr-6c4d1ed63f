/* Setup module: the remaining System Preferences pages (company structure, statutory values, policies,
   categories, bank accounts...), extra built-in reports, and the Help Center / ZenAcademy page.
   State: S.company, S.workLocations, S.departments, S.jobRoles, S.customFields (+ S.customFieldValues, filled by
   the people module), S.roster, S.statutoryOverrides, S.airPolicyOverrides, S.docCategories, S.evalSettings,
   S.companyBanks, S.certifications, S.academy.
   Statutory values (social insurance, income tax, end of service) are kept as dated records in
   S.statutoryOverrides and re-applied onto BRANCHES on load and before every render of these pages. */
"use strict";

Object.assign(AR, {
  // sections
  "Company Information": "معلومات الشركة", "Work Locations": "مواقع العمل", "Departments & Sections": "الأقسام والشعب", "Job Roles": "المسميات الوظيفية",
  "Custom Fields": "الحقول المخصصة", "Shifts & Schedules": "الورديات والجداول", "Social Insurance": "التأمينات الاجتماعية", "Income Tax": "ضريبة الدخل",
  "End of Service": "نهاية الخدمة", "Air Ticket Policies": "سياسات تذاكر الطيران", "Document Categories": "فئات المستندات", "Evaluation Settings": "إعدادات التقييم",
  "Bank Accounts": "الحسابات البنكية", "Geolocations": "المواقع الجغرافية", "Disciplinary Rules": "قواعد الإجراءات التأديبية", "Workflow Templates": "قوالب سير العمل",
  "Letter Templates": "قوالب الخطابات", "API Keys & Webhooks": "مفاتيح API وخطافات الويب", "More settings": "إعدادات أخرى",
  // common
  "Save": "حفظ", "Delete": "حذف", "Edit": "تعديل", "Add": "إضافة", "Cancel": "إلغاء", "Actions": "الإجراءات", "Name": "الاسم", "Branch": "الفرع", "All branches": "كل الفروع",
  "Address": "العنوان", "Type": "النوع", "Status": "الحالة", "Employees": "الموظفون", "Description": "الوصف", "Saved": "تم الحفظ", "Deleted": "تم الحذف", "Default": "افتراضي",
  "Custom": "مخصص", "Built-in": "مدمج", "Edited": "معدّل", "Yes": "نعم", "No": "لا", "All": "الكل", "Reset": "استعادة", "Open": "فتح", "Select": "اختر",
  "is required": "مطلوب", "Delete this record?": "حذف هذا السجل؟", "This can't be undone in the demo.": "لا يمكن التراجع عن ذلك في العرض.",
  "Only HR can change settings": "فقط الموارد البشرية يمكنها تغيير الإعدادات", "A record with this name already exists": "يوجد سجل بهذا الاسم مسبقاً",
  "Egypt Branch": "فرع مصر", "KSA Branch": "فرع السعودية", "Iraq Branch": "فرع العراق", "Employee": "الموظف", "Department": "القسم", "Section": "الشعبة",
  // company
  "Legal name (English)": "الاسم القانوني (إنجليزي)", "Legal name (Arabic)": "الاسم القانوني (عربي)", "Commercial registration number": "رقم السجل التجاري",
  "Tax / VAT number": "الرقم الضريبي", "Social insurance employer number": "رقم المنشأة في التأمينات", "Time zone": "المنطقة الزمنية", "Logo text": "نص الشعار",
  "Fiscal year starts in": "تبدأ السنة المالية في", "Default language": "اللغة الافتراضية", "English": "الإنجليزية", "Arabic": "العربية",
  "General": "عام", "Legal entity per branch": "الكيان القانوني لكل فرع", "Save general settings": "حفظ الإعدادات العامة", "Save branch details": "حفظ بيانات الفرع",
  "Company settings saved": "تم حفظ إعدادات الشركة", "Branch details saved": "تم حفظ بيانات الفرع", "Group name": "اسم المجموعة",
  "Registration numbers are placeholders for the walkthrough. In ZenHR each branch is its own legal entity with its own registration, payroll and statutory settings.":
    "أرقام التسجيل هنا افتراضية لغرض العرض. في ZenHR كل فرع كيان قانوني مستقل بتسجيله ورواتبه وإعداداته القانونية.",
  "Preview": "معاينة", "Fiscal year": "السنة المالية", "Weekend": "عطلة نهاية الأسبوع", "Currency": "العملة",
  "Enter a number from 1 to 12": "أدخل رقماً من 1 إلى 12",
  // work locations
  "Add work location": "إضافة موقع عمل", "Edit work location": "تعديل موقع العمل", "Location type": "نوع الموقع", "City": "المدينة", "Geofence": "سياج جغرافي",
  "Hospital": "مستشفى", "Clinic": "عيادة", "Office": "مكتب", "Warehouse": "مستودع", "Work location saved": "تم حفظ موقع العمل", "Work location deleted": "تم حذف موقع العمل",
  "Set up": "مُعد", "Not set up": "غير مُعد", "Phone": "الهاتف",
  "Work locations are used for filters, letters and attendance. Clock-in radius, Wi-Fi and IP rules live on the Geolocations page.": "تستخدم مواقع العمل في التصفية والخطابات والحضور. نطاق تسجيل الحضور وقواعد الواي فاي وIP موجودة في صفحة المواقع الجغرافية.",
  "Its geofence on the Geolocations page is not removed.": "لن يُحذف السياج الجغرافي الخاص به في صفحة المواقع الجغرافية.",
  // departments
  "Add department or section": "إضافة قسم أو شعبة", "Edit department": "تعديل القسم", "Head of department": "رئيس القسم", "Parent department": "القسم الرئيسي",
  "From employee records": "من سجلات الموظفين", "Added in settings": "مضاف من الإعدادات", "No sections": "لا توجد شعب", "Sections": "الشعب",
  "Department saved": "تم حفظ القسم", "Department deleted": "تم حذف القسم", "Move or update its employees first": "انقل موظفيه أو حدّث بياناتهم أولاً",
  "Delete its sections first": "احذف الشعب التابعة له أولاً", "Choose the parent department": "اختر القسم الرئيسي", "Level": "المستوى",
  "Names that come from employee records are changed on the employee profile.": "الأسماء القادمة من سجلات الموظفين تُغيّر من ملف الموظف.",
  "The tree is built from each employee's department and section, plus the units you add here.": "تُبنى الشجرة من قسم وشعبة كل موظف، إضافة إلى الوحدات التي تضيفها هنا.",
  "No head": "بدون رئيس", "departments": "أقسام", "sections": "شعب", "people": "أشخاص",
  // job roles
  "Add job role": "إضافة مسمى وظيفي", "Edit job role": "تعديل المسمى الوظيفي", "Job title": "المسمى الوظيفي", "Grade": "الدرجة", "Job role saved": "تم حفظ المسمى الوظيفي",
  "Job role deleted": "تم حذف المسمى الوظيفي", "Employees hold this job role": "يشغل موظفون هذا المسمى", "Clinical": "سريري", "Non-clinical": "غير سريري", "Category": "الفئة",
  // custom fields
  "Add custom field": "إضافة حقل مخصص", "Edit custom field": "تعديل الحقل المخصص", "Field label": "اسم الحقل", "Field key": "مفتاح الحقل", "Field type": "نوع الحقل",
  "Options": "الخيارات", "Applies to": "ينطبق على", "Values stored": "القيم المحفوظة", "Text": "نص", "Number": "رقم", "Date": "تاريخ", "Drop-down list": "قائمة منسدلة",
  "Custom field saved": "تم حفظ الحقل المخصص", "Custom field deleted": "تم حذف الحقل المخصص", "Lowercase letters, numbers and _ only, starting with a letter": "أحرف إنجليزية صغيرة وأرقام و _ فقط، تبدأ بحرف",
  "This key is already used": "هذا المفتاح مستخدم مسبقاً", "Add at least two options, separated by commas": "أضف خيارين على الأقل مفصولين بفواصل", "One option per comma": "افصل الخيارات بفواصل",
  "The key can't change after the field is created (stored values use it).": "لا يمكن تغيير المفتاح بعد إنشاء الحقل (القيم المحفوظة تستخدمه).",
  "Custom fields appear on each employee's profile under Additional Info. Fields can apply to every branch or one country.": "تظهر الحقول المخصصة في ملف كل موظف ضمن المعلومات الإضافية. يمكن أن ينطبق الحقل على كل الفروع أو على دولة واحدة.",
  "Stored values are deleted too.": "ستُحذف القيم المحفوظة أيضاً.",
  // shifts
  "Shifts": "الورديات", "Add shift": "إضافة وردية", "Edit shift": "تعديل الوردية", "Shift name": "اسم الوردية", "Working days": "أيام العمل", "Start": "البداية", "End": "النهاية",
  "Grace (minutes)": "فترة السماح (دقائق)", "Used for attendance": "مستخدمة للحضور", "Shift saved": "تم حفظ الوردية", "Shift deleted": "تم حذف الوردية", "Choose at least one day": "اختر يوماً واحداً على الأقل",
  "Start and end can't be the same": "لا يمكن أن تتساوى البداية والنهاية", "Enter minutes from 0 to 120": "أدخل دقائق من 0 إلى 120", "Overnight": "ليلية",
  "Weekly roster": "الجدول الأسبوعي", "Off": "راحة", "Weekly hours": "ساعات الأسبوع", "Roster saved": "تم حفظ الجدول", "Reset roster": "إعادة ضبط الجدول", "Roster reset to the shift defaults": "تمت إعادة الجدول إلى إعدادات الورديات",
  "In roster": "في الجدول", "The attendance shift can't be deleted": "لا يمكن حذف وردية الحضور", "Time Management isn't loaded, so shifts can't be shown.": "وحدة إدارة الوقت غير محملة، لذا لا يمكن عرض الورديات.",
  "Time Management in this demo judges lateness against the first shift. The roster shows who works which shift each day; ZenHR's Roster Shifts Admin role can manage it without full HR access.":
    "تحتسب إدارة الوقت في هذا العرض التأخير بناءً على الوردية الأولى. يوضح الجدول من يعمل أي وردية كل يوم؛ ويمكن لدور مسؤول جداول الورديات في ZenHR إدارته دون صلاحيات الموارد البشرية الكاملة.",
  "Roster cells using it go back to the default.": "الخانات التي تستخدمها في الجدول تعود إلى الافتراضي.", "Change a cell to save it.": "غيّر أي خانة ليتم حفظها.",
  "Sun": "أحد", "Mon": "اثنين", "Tue": "ثلاثاء", "Wed": "أربعاء", "Thu": "خميس", "Fri": "جمعة", "Sat": "سبت",
  // statutory
  "Changing these changes payroll calculations in this demo; in ZenHR, confirm who updates statutory values when the law changes.": "تغيير هذه القيم يغيّر حسابات الرواتب في هذا العرض؛ في ZenHR تأكد من الجهة التي تحدّث القيم القانونية عند تغيّر القانون.",
  "Dated records": "السجلات المؤرخة", "Effective from": "ساري من", "Values": "القيم", "Added by": "أضيف بواسطة", "In effect": "ساري", "Scheduled": "مجدول", "Superseded": "سابق",
  "Default (shipped with the demo)": "افتراضي (مع العرض)", "Add dated record": "إضافة سجل مؤرخ", "Edit dated record": "تعديل السجل المؤرخ", "Record saved": "تم حفظ السجل", "Record deleted": "تم حذف السجل",
  "Back to default values": "العودة للقيم الافتراضية", "All dated records for this branch are removed.": "تُحذف كل السجلات المؤرخة لهذا الفرع.", "Values reset to default": "تمت استعادة القيم الافتراضية",
  "Employee share %": "حصة الموظف %", "Employer share %": "حصة صاحب العمل %", "Non-Saudi employee share %": "حصة الموظف غير السعودي %", "Non-Saudi employer share %": "حصة صاحب العمل لغير السعوديين %",
  "Insurable wage floor": "الحد الأدنى للأجر التأميني", "Insurable wage ceiling": "الحد الأقصى للأجر التأميني", "Leave blank for no cap": "اتركه فارغاً لعدم وجود حد",
  "Enter a rate from 0 to 100": "أدخل نسبة من 0 إلى 100", "Enter 0 or more": "أدخل 0 أو أكثر", "The ceiling must be more than the floor": "يجب أن يكون الحد الأقصى أكبر من الحد الأدنى",
  "A record already starts on this date": "يوجد سجل يبدأ في هذا التاريخ مسبقاً", "Current values": "القيم الحالية", "Effect on this month's payroll": "الأثر على رواتب هذا الشهر",
  "Employee SI": "تأمينات الموظف", "Employer SI": "تأمينات صاحب العمل", "Gross": "الإجمالي", "Net": "الصافي", "Income tax": "ضريبة الدخل", "Employee share": "حصة الموظف", "Employer share": "حصة صاحب العمل",
  "Insurable wage": "الأجر التأميني", "No cap": "بلا حد", "Non-Saudi employees": "الموظفون غير السعوديين", "Scheme name": "اسم النظام",
  "Personal exemption (year)": "الإعفاء الشخصي (سنوي)", "Family exemption (year)": "الإعفاء العائلي (سنوي)", "Tax brackets (annual taxable income)": "شرائح الضريبة (الدخل السنوي الخاضع)",
  "Up to": "حتى", "and above": "وما فوق", "Rate %": "النسبة %", "Add bracket": "إضافة شريحة", "Brackets must go up: each limit higher than the one before": "يجب أن تكون الشرائح تصاعدية: كل حد أعلى من السابق",
  "Only the last bracket can be open-ended": "فقط الشريحة الأخيرة يمكن أن تكون مفتوحة", "Leave the last bracket's limit blank (and above)": "اترك حد الشريحة الأخيرة فارغاً (وما فوق)",
  "Add at least one bracket": "أضف شريحة واحدة على الأقل", "Remove bracket": "إزالة الشريحة", "brackets": "شرائح", "top rate": "أعلى نسبة", "exemption": "إعفاء",
  "Saudi Arabia has no personal income tax on salaries, so ZenHR's KSA branch has no Tax page. Zakat and corporate tax are outside HR payroll.": "لا توجد ضريبة دخل شخصية على الرواتب في السعودية، لذلك لا توجد صفحة ضرائب في فرع السعودية في ZenHR. الزكاة وضريبة الشركات خارج نطاق رواتب الموارد البشرية.",
  "Award formula": "طريقة احتساب المكافأة", "Tiered award (months of wage per year of service)": "مكافأة متدرجة (أشهر أجر عن كل سنة خدمة)", "No award in payroll": "لا مكافأة في الرواتب",
  "First years": "السنوات الأولى", "Months of wage per year (first years)": "أشهر الأجر لكل سنة (السنوات الأولى)", "Months of wage per year (after)": "أشهر الأجر لكل سنة (بعدها)",
  "Reduce the award on resignation (KSA Art. 85 tiers)": "تخفيض المكافأة عند الاستقالة (شرائح المادة 85)", "Label shown on payslips and settings": "الوصف الظاهر في الإعدادات",
  "Enter whole years from 0 to 40": "أدخل سنوات صحيحة من 0 إلى 40", "Enter a value from 0 to 3": "أدخل قيمة من 0 إلى 3", "Years of service": "سنوات الخدمة", "Monthly wage (basic + housing)": "الأجر الشهري (أساسي + سكن)",
  "Award (termination)": "المكافأة (إنهاء الخدمة)", "Award (resignation)": "المكافأة (استقالة)", "Formula": "الطريقة", "years": "سنوات", "Award today per employee": "المكافأة اليوم لكل موظف",
  "Tiered award": "مكافأة متدرجة", "months/year for the first": "شهر/سنة لأول", "then": "ثم", "after": "بعدها", "reduced on resignation": "تُخفض عند الاستقالة",
  "Note": "ملاحظة", "Iraq: confirm with Iraqi labour law (Law 37 of 2015) and your payroll advisor before relying on these values.": "العراق: تأكد من قانون العمل العراقي (القانون 37 لسنة 2015) ومن مستشار الرواتب قبل الاعتماد على هذه القيم.",
  // air tickets
  "Policy": "السياسة", "Amount per ticket": "المبلغ لكل تذكرة", "Eligible slices": "الشرائح المؤهلة", "One slice per line": "شريحة واحدة في كل سطر", "Add policy": "إضافة سياسة",
  "Edit air ticket policy": "تعديل سياسة التذاكر", "Policy saved": "تم حفظ السياسة", "Policy deleted": "تم حذف السياسة", "Enter an amount more than 0": "أدخل مبلغاً أكبر من 0",
  "Add at least one slice": "أضف شريحة واحدة على الأقل", "Policy name": "اسم السياسة", "Requests using it are still open": "توجد طلبات مفتوحة تستخدمها", "Policy reset to default": "تمت استعادة السياسة الافتراضية",
  "Used in requests": "مستخدمة في طلبات", "Changes apply to new air ticket requests; requests already submitted keep their amount.": "تنطبق التغييرات على طلبات التذاكر الجديدة؛ الطلبات المقدمة تحتفظ بمبلغها.",
  // doc categories
  "Letter categories": "فئات الخطابات", "Document categories": "فئات المستندات", "Add category": "إضافة فئة", "Edit category": "تعديل الفئة", "Category saved": "تم حفظ الفئة",
  "Category deleted": "تم حذف الفئة", "Document types": "أنواع المستندات", "Used by": "مستخدمة في", "Letter": "خطاب", "Document": "مستند", "Kind": "النوع",
  "Letter templates use this category": "قوالب خطابات تستخدم هذه الفئة", "Comma-separated, e.g. Passport, Work Permit": "مفصولة بفواصل، مثل: جواز السفر، تصريح العمل",
  "Letter templates in this demo pick from Positive, Neutral and Negative; categories you add are kept here for the walkthrough.": "قوالب الخطابات في هذا العرض تختار من إيجابي ومحايد وسلبي؛ الفئات المضافة تُحفظ هنا لغرض العرض.",
  "templates": "قوالب", "documents": "مستندات",
  // evaluation settings
  "Rating scale": "سلم التقييم", "Rating": "التقييم", "Label": "الوصف", "Default weights for new templates": "الأوزان الافتراضية للقوالب الجديدة", "Objectives %": "الأهداف %",
  "General factors %": "العوامل العامة %", "Weights must add up to 100": "يجب أن يكون مجموع الأوزان 100", "Evaluation settings saved": "تم حفظ إعدادات التقييم",
  "Evaluation templates": "قوالب التقييم", "Objectives weight": "وزن الأهداف", "General factors weight": "وزن العوامل العامة", "Factors": "العوامل", "General factors": "العوامل العامة",
  "Open Performance": "فتح الأداء", "Reset labels": "استعادة الأوصاف",
  "The performance module uses its own built-in weights (per template, 70 / 30 by default) and rating labels; the labels and default weights saved here are stored for the walkthrough.":
    "تستخدم وحدة الأداء أوزانها المدمجة (لكل قالب، 70 / 30 افتراضياً) وأوصاف التقييم الخاصة بها؛ الأوصاف والأوزان المحفوظة هنا مخزنة لغرض العرض.",
  "Performance data isn't loaded yet. Open Performance once to create the sample templates.": "بيانات الأداء غير محملة بعد. افتح صفحة الأداء مرة لإنشاء القوالب التجريبية.",
  // bank accounts
  "Add bank account": "إضافة حساب بنكي", "Edit bank account": "تعديل الحساب البنكي", "Bank": "البنك", "Account name": "اسم الحساب", "IBAN": "الآيبان", "Purpose": "الغرض",
  "Payroll": "الرواتب", "General": "عام", "Primary": "رئيسي", "Make primary": "جعله رئيسياً", "Bank account saved": "تم حفظ الحساب البنكي", "Bank account deleted": "تم حذف الحساب البنكي",
  "Leave blank to keep the current IBAN": "اتركه فارغاً للإبقاء على الآيبان الحالي", "The IBAN must start with the branch's country code": "يجب أن يبدأ الآيبان برمز دولة الفرع",
  "IBAN length for this country": "طول الآيبان لهذه الدولة", "Letters and numbers only": "أحرف وأرقام فقط", "Currency doesn't match the branch": "العملة لا تطابق الفرع", "Primary payroll account updated": "تم تحديث حساب الرواتب الرئيسي",
  "Company accounts that salaries are paid from. IBANs are masked on screen; sample numbers only.": "حسابات الشركة التي تُدفع منها الرواتب. الآيبان مخفي على الشاشة؛ أرقام تجريبية فقط.",
  "characters": "حرفاً",
  // linked pages
  "This page lives in its own module. Summary of what is set up:": "هذه الصفحة موجودة في وحدتها الخاصة. ملخص ما تم إعداده:", "Radius (m)": "النطاق (م)", "Wi-Fi": "واي فاي",
  "Open Geolocations": "فتح المواقع الجغرافية", "Open Disciplinary Rules": "فتح قواعد الإجراءات التأديبية", "Open Workflow Templates": "فتح قوالب سير العمل", "Open Letter Templates": "فتح قوالب الخطابات",
  "Open API keys": "فتح مفاتيح API", "Open webhooks": "فتح خطافات الويب", "Rule": "القاعدة", "Penalty ladder": "تدرج العقوبات", "Drops after (months)": "تسقط بعد (أشهر)",
  "Tasks": "المهام", "Self-service": "خدمة ذاتية", "Languages": "اللغات", "API key": "مفتاح API", "Scopes": "الصلاحيات", "Expires": "ينتهي", "Webhook URL": "رابط الخطاف", "Events": "الأحداث", "Active": "نشط", "Revoked": "ملغى", "Inactive": "غير نشط",
  "No data yet. Open the page once to load its sample data.": "لا توجد بيانات بعد. افتح الصفحة مرة لتحميل البيانات التجريبية.",
  // reports
  "Contract expiries": "انتهاء العقود", "Employment contracts that expired or end in the next 90 days.": "عقود العمل المنتهية أو التي تنتهي خلال 90 يوماً.",
  "Document expiries by branch": "انتهاء المستندات حسب الفرع", "IDs, passports, permits and contracts that expired or expire in the next 60 days.": "الهويات وجوازات السفر والتصاريح والعقود المنتهية أو التي تنتهي خلال 60 يوماً.",
  "Headcount movement by month": "حركة عدد الموظفين شهرياً", "Joiners, leavers and month-end headcount for the last 12 months.": "المنضمون والمغادرون وعدد الموظفين في نهاية كل شهر لآخر 12 شهراً.",
  "Absence rate by department": "نسبة الغياب حسب القسم", "Absent workdays out of scheduled workdays, last 30 days (from Time Management).": "أيام الغياب من أيام العمل المجدولة خلال آخر 30 يوماً (من إدارة الوقت).",
  "Overtime cost by branch": "تكلفة العمل الإضافي حسب الفرع", "Approved overtime hours and amounts per branch, in each branch's currency.": "ساعات ومبالغ العمل الإضافي المعتمدة لكل فرع بعملته.",
  "Approval backlog age": "عمر الطلبات المعلقة", "Pending requests and how long they have waited at the current approver.": "الطلبات المعلقة ومدة انتظارها لدى المعتمد الحالي.",
  "Gender & nationality mix": "توزيع الجنس والجنسية", "Active employees by nationality and gender.": "الموظفون النشطون حسب الجنسية والجنس.",
  "Certifications expiring": "الشهادات التي ستنتهي", "Medical licenses and clinical certificates that expired or expire in the next 90 days.": "التراخيص الطبية والشهادات السريرية المنتهية أو التي تنتهي خلال 90 يوماً.",
  "Contract number": "رقم العقد", "Expiry date": "تاريخ الانتهاء", "Days left": "الأيام المتبقية", "Expired": "منتهي", "Expires soon": "ينتهي قريباً", "Due in 90 days": "خلال 90 يوماً",
  "Source": "المصدر", "Company documents": "مستندات الشركة", "Employee profile": "ملف الموظف", "Month": "الشهر", "Joiners": "المنضمون", "Leavers": "المغادرون", "Headcount at month end": "العدد في نهاية الشهر",
  "Scheduled workdays": "أيام العمل المجدولة", "Absent days": "أيام الغياب", "Absence rate": "نسبة الغياب", "Requests": "الطلبات", "Hours": "الساعات", "Amount": "المبلغ",
  "Serial Number": "الرقم التسلسلي", "Current approver": "المعتمد الحالي", "Waiting since": "بانتظار منذ", "Age (days)": "العمر (أيام)", "Age": "العمر", "Nationality": "الجنسية", "Male": "ذكر", "Female": "أنثى", "Total": "الإجمالي",
  "Certificate": "الشهادة", "Number": "الرقم", "0–2 days": "0–2 يوم", "3–7 days": "3–7 أيام", "8–14 days": "8–14 يوماً", "Over 14 days": "أكثر من 14 يوماً", "Document type": "نوع المستند",
  "Time Management isn't loaded": "وحدة إدارة الوقت غير محملة", "Expired or due within 30 days": "منتهية أو تنتهي خلال 30 يوماً",
  // help center
  "Help Center": "مركز المساعدة", "ZenAcademy": "زين أكاديمي", "Search help articles": "ابحث في مقالات المساعدة", "No articles match your search.": "لا توجد مقالات تطابق بحثك.",
  "Frequently asked questions": "الأسئلة الشائعة", "Courses": "الدورات", "lessons done": "دروس مكتملة", "Contact ZenHR support": "التواصل مع دعم ZenHR",
  "Written for this offline demo. In ZenHR, the Help Center links to ZenAcademy videos and the live support chat.": "مكتوبة لهذا العرض غير المتصل. في ZenHR يرتبط مركز المساعدة بفيديوهات زين أكاديمي والدردشة المباشرة مع الدعم.",
  "This offline demo has no support line. Raise questions with ZenHR during the live session; note them here so nothing is forgotten.": "لا يوجد خط دعم في هذا العرض غير المتصل. اطرح أسئلتك على ZenHR خلال الجلسة المباشرة؛ دوّنها هنا حتى لا يُنسى شيء.",
  "Question for the live session": "سؤال للجلسة المباشرة", "Save question": "حفظ السؤال", "Question saved": "تم حفظ السؤال", "Question removed": "تمت إزالة السؤال", "Questions to ask": "أسئلة للطرح",
  "No questions saved yet.": "لا توجد أسئلة محفوظة بعد.", "Remove": "إزالة", "Write at least 5 characters": "اكتب 5 أحرف على الأقل", "Leaves": "الإجازات", "Approvals": "الموافقات", "People": "الموظفون", "Time": "الوقت", "Settings": "الإعدادات",
  "Download question list": "تنزيل قائمة الأسئلة",
  // sample data shown in tables
  "Blood type": "فصيلة الدم", "Medical license number": "رقم الترخيص الطبي", "Iraqi national card number": "رقم البطاقة الوطنية العراقية",
  "Experience, salary and good-standing letters.": "خطابات الخبرة والراتب وحسن السيرة.", "To-whom-it-may-concern and embassy letters.": "خطابات إلى من يهمه الأمر والسفارات.", "Warnings and notices.": "الإنذارات والإشعارات.",
  "Identity and residence documents.": "مستندات الهوية والإقامة.", "Employment contracts and amendments.": "عقود العمل وتعديلاتها.", "Licenses and professional certificates.": "التراخيص والشهادات المهنية.",
  "ID": "الهوية", "Contract": "العقد", "Iqama": "الإقامة", "Medical License": "الترخيص الطبي", "Nursing License": "ترخيص التمريض", "BLS certificate": "شهادة BLS", "ACLS certificate": "شهادة ACLS",
  "Consultant Physician": "طبيب استشاري", "Resident Doctor": "طبيب مقيم", "Head Nurse": "رئيس التمريض", "Lab Technician": "فني مختبر", "Radiographer": "فني أشعة", "Biomedical Engineer": "مهندس طبي حيوي",
  "General Practitioner": "طبيب عام", "Receptionist": "موظف استقبال", "Medical Coder": "مرمّز طبي", "Laboratory": "المختبر", "Radiology": "الأشعة", "Engineering": "الهندسة", "Front Office": "الاستقبال", "Revenue Cycle": "دورة الإيرادات",
  "Medical": "الطبي", "Nursing": "التمريض", "Pharmacy": "الصيدلية", "Date": "التاريخ", "CSV exported": "تم تصدير CSV", "Course progress saved": "تم حفظ تقدم الدورة", "Support": "الدعم", "Export CSV": "تصدير CSV",
});

/* ===================================================================== */
/* Shared helpers                                                         */
/* ===================================================================== */
const SU_DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const suBrs = () => Object.keys(BRANCHES);
const suBr = (q) => (BRANCHES[q?.b] ? q.b : curBranch().code);
const suBrName = (b) => (BRANCHES[b] ? (S?.lang === "ar" ? BRANCHES[b].ar : BRANCHES[b].name) : t("All branches"));
const suBrOf = (u) => USERS[u]?.branch || "EG";
const suStatus = (u) => S.employment?.[u]?.status || "Active";
const suPct = (f) => `${+(f * 100).toFixed(4)}%`;
const suNum = (n) => (n === Infinity || n == null ? "∞" : Number(n).toLocaleString("en-US"));
const suN2 = (n) => Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const suFlag = (b) => `<span class="set-flag su-flag" style="background:${BRANCHES[b].flag}"></span>`;
const suChip = (cls, label) => `<span class="chip ${cls}">${esc(t(label))}</span>`;
const suOk = () => { if (isHR()) return true; toast(t("Only HR can change settings"), true); return false; };
// Branch pills for a settings section (optional "All branches" first).
const suPills = (sec, b, all = false) => `<div class="pills su-pills">${[...(all ? [""] : []), ...suBrs()].map((k) =>
  `<a class="pill ${k === b ? "on" : ""}" href="#/settings?sec=${sec}${k ? `&b=${k}` : ""}">${k ? suFlag(k) : ""}${esc(suBrName(k))}</a>`).join("")}</div>`;
const suLinks = (pairs) => `<span class="su-links">${pairs.filter(Boolean).map(([act, label, data, cls]) => `<a class="${cls || ""}" data-act="${act}" ${Object.entries(data).map(([k, v]) => `data-${k}="${esc(v)}"`).join(" ")}>${esc(t(label))}</a>`).join("")}</span>`;
// Modal with a form; onSubmit(form, helpers) may add errors or return false to keep the modal open.
function suForm(title, inner, onSubmit, okLabel = "Save", wide = false) {
  return confirmModal({ title: esc(t(title)), wide, okLabel: esc(t(okLabel)), body: `<form class="form su-form" onsubmit="return false">${inner}</form>`,
    onOk: (el) => { const f = $("form", el), h = formErrors(f); if (h.errors.length) return false; const r = onSubmit(f, h); return h.errors.length || r === false ? false : undefined; } });
}
function suConfirmDelete(text, onYes, title = "Delete this record?") {
  confirmModal({ title: esc(t(title)), text: `${esc(text)}<br><small class="muted">${t("This can't be undone in the demo.")}</small>`, okLabel: t("Delete"), okClass: "danger", onOk: () => { onYes(); } });
}
const suDone = (msg) => { save(); render(); toast(t(msg)); };
const suByName = (list, name, exceptId, extra = () => true) => list.some((x) => x.id !== exceptId && extra(x) && String(x.name || x.title || x.label).trim().toLowerCase() === name.trim().toLowerCase());
const suNumIn = (name, val, attrs = "") => `<input type="number" name="${name}" value="${val ?? ""}" ${attrs}>`;
const suGoBtn = (page, q, label) => `<button class="btn" data-act="goto" data-page="${page}" ${q ? `data-q="${esc(q)}"` : ""}>${esc(t(label))} →</button>`;

/* ===================================================================== */
/* Sample data (created on first use and after Reset)                     */
/* ===================================================================== */
function suFakeIban(code, len, seed) {
  let s = "", x = seed;
  while (s.length < len - 4) { x = (x * 9301 + 49297) % 233280; s += String(x % 10); }
  return `${code}${String(10 + (seed % 89)).padStart(2, "0")}${s}`;
}
function suGuessHead(b, dept) {
  const mem = Object.keys(USERS).filter((u) => suBrOf(u) === b && USERS[u].dept === dept);
  return mem.find((u) => !mem.includes(USERS[u].dm)) || mem[0] || "";
}
// Make sure every department / section used in employee records is in the tree.
function suSyncDepts() {
  let changed = false;
  for (const u of Object.keys(USERS)) {
    const U = USERS[u], b = suBrOf(u);
    if (!U.dept) continue;
    let d = S.departments.find((x) => x.branch === b && !x.parent && x.name === U.dept);
    if (!d) { d = { id: uid("dp"), branch: b, name: U.dept, parent: null, head: suGuessHead(b, U.dept), fromRecords: true }; S.departments.push(d); changed = true; }
    if (U.section && U.section !== U.dept && !S.departments.some((x) => x.parent === d.id && x.name === U.section)) {
      S.departments.push({ id: uid("dp"), branch: b, name: U.section, parent: d.id, head: "", fromRecords: true }); changed = true;
    }
  }
  return changed;
}
function suEnsure() {
  if (!S) return;
  let changed = false;
  const init = (k, fn) => { if (S[k] == null) { S[k] = fn(); changed = true; } };
  init("company", () => ({
    groupName: "Al Noor Hospital Group", logoText: "AN", fiscalStart: 1, defaultLang: "en",
    branches: {
      IQ: { legalName: "Al Noor Hospital Group – Iraq LLC", legalNameAr: "مجموعة مستشفيات النور – العراق ذ.م.م", regNo: "IQ-CR-000000", taxNo: "IQ-TIN-000000", siNo: "IQ-SS-000000", timezone: "Asia/Baghdad", address: "Al Mansour, Baghdad" },
      SA: { legalName: "Al Noor Medical Company (KSA)", legalNameAr: "شركة النور الطبية (السعودية)", regNo: "1010000000", taxNo: "300000000000003", siNo: "GOSI-000000", timezone: "Asia/Riyadh", address: "Olaya, Riyadh" },
      EG: { legalName: "Al Noor Healthcare Egypt S.A.E.", legalNameAr: "النور للرعاية الصحية مصر ش.م.م", regNo: "EG-CR-000000", taxNo: "000-000-000", siNo: "NOSI-000000", timezone: "Africa/Cairo", address: "New Cairo, Cairo" },
    },
  }));
  init("workLocations", () => [
    { id: "wl-bgh", name: "Baghdad Hospital", branch: "IQ", type: "Hospital", city: "Baghdad", address: "14th Ramadan St., Al Mansour", phone: "+964 770 000 0001" },
    { id: "wl-bsr", name: "Basra Clinic", branch: "IQ", type: "Clinic", city: "Basra", address: "Al Jazaer St., Basra", phone: "+964 780 000 0002" },
    { id: "wl-ruh", name: "Riyadh Clinic", branch: "SA", type: "Clinic", city: "Riyadh", address: "Olaya St., Riyadh", phone: "+966 11 000 0003" },
    { id: "wl-cai", name: "Cairo Head Office", branch: "EG", type: "Office", city: "Cairo", address: "90th St., New Cairo", phone: "+20 2 0000 0004" },
  ]);
  init("departments", () => []);
  if (suSyncDepts()) changed = true;
  init("jobRoles", () => {
    const seen = new Set(), out = [];
    Object.keys(USERS).forEach((u) => { const U = USERS[u], b = suBrOf(u), k = `${b}|${U.title}`; if (!U.title || seen.has(k)) return; seen.add(k);
      out.push({ id: uid("jr"), title: U.title, grade: /Chief|Director/.test(U.title) ? "G10" : /VP|Head|Manager/.test(U.title) ? "G8" : /Senior/.test(U.title) ? "G6" : "G4", dept: U.dept, branch: b, category: /Nurse|Medical|Pharmac/.test(U.title) ? "Clinical" : "Non-clinical" }); });
    [["Consultant Physician", "G9", "Medical", "IQ", "Clinical"], ["Resident Doctor", "G6", "Medical", "IQ", "Clinical"], ["Head Nurse", "G7", "Nursing", "IQ", "Clinical"],
      ["Lab Technician", "G4", "Laboratory", "IQ", "Clinical"], ["Radiographer", "G5", "Radiology", "IQ", "Clinical"], ["Biomedical Engineer", "G5", "Engineering", "IQ", "Non-clinical"],
      ["General Practitioner", "G7", "Medical", "SA", "Clinical"], ["Receptionist", "G2", "Front Office", "SA", "Non-clinical"], ["Medical Coder", "G4", "Revenue Cycle", "EG", "Non-clinical"]]
      .forEach(([title, grade, dept, branch, category]) => out.push({ id: uid("jr"), title, grade, dept, branch, category }));
    return out;
  });
  init("customFields", () => [
    { key: "blood_type", label: "Blood type", type: "select", options: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"], appliesTo: "all" },
    { key: "medical_license_no", label: "Medical license number", type: "text", options: [], appliesTo: "all" },
    { key: "iraqi_national_card", label: "Iraqi national card number", type: "text", options: [], appliesTo: "IQ" },
  ]);
  init("customFieldValues", () => ({}));
  init("roster", () => ({}));
  init("statutoryOverrides", () => ({}));
  init("airPolicyOverrides", () => ({}));
  init("docCategories", () => [
    { id: "dc-pos", name: "Positive", kind: "Letter", desc: "Experience, salary and good-standing letters.", types: [], builtin: true },
    { id: "dc-neu", name: "Neutral", kind: "Letter", desc: "To-whom-it-may-concern and embassy letters.", types: [], builtin: true },
    { id: "dc-neg", name: "Negative", kind: "Letter", desc: "Warnings and notices.", types: [], builtin: true },
    { id: "dc-id", name: "ID", kind: "Document", desc: "Identity and residence documents.", types: ["National ID", "National ID card", "Passport", "Work Permit", "Iqama"], builtin: true },
    { id: "dc-ctr", name: "Contract", kind: "Document", desc: "Employment contracts and amendments.", types: ["Employment Contract"], builtin: true },
    { id: "dc-cert", name: "Certificate", kind: "Document", desc: "Licenses and professional certificates.", types: ["Nursing License", "Medical License", "BLS certificate", "ACLS certificate"], builtin: true },
  ]);
  init("evalSettings", () => ({ labels: { 5: "Outstanding", 4: "Exceeds Expectations", 3: "Meets Expectations", 2: "Needs Improvement", 1: "Unsatisfactory" }, objWeight: 70, factorWeight: 30 }));
  init("companyBanks", () => [
    { id: "bk-eg", branch: "EG", bank: "National Bank of Egypt (sample)", accountName: "Al Noor Healthcare Egypt – Payroll", iban: suFakeIban("EG", 29, 11), currency: "EGP", purpose: "Payroll", primary: true },
    { id: "bk-sa", branch: "SA", bank: "Al Rajhi Bank (sample)", accountName: "Al Noor Medical – WPS Payroll", iban: suFakeIban("SA", 24, 23), currency: "SAR", purpose: "Payroll", primary: true },
    { id: "bk-iq", branch: "IQ", bank: "Rafidain Bank (sample)", accountName: "Al Noor Iraq – Salaries IQD", iban: suFakeIban("IQ", 23, 37), currency: "IQD", purpose: "Payroll", primary: true },
    { id: "bk-iq2", branch: "IQ", bank: "Trade Bank of Iraq (sample)", accountName: "Al Noor Iraq – USD", iban: suFakeIban("IQ", 23, 41), currency: "USD", purpose: "General", primary: false },
  ]);
  init("certifications", () => {
    const out = [], C = (u, name, number, expiry) => USERS[u] && out.push({ id: uid("ce"), empId: u, name, number, expiry });
    C("haider", "Medical License (Iraqi Medical Association)", "IMA-0000-31", relIso(45)); C("haider", "ACLS certificate", "ACLS-31", relIso(-10));
    C("zainab", "Pharmacist License", "IPS-0000-32", relIso(200)); C("ali", "Nursing License", "INL-0000-33", relIso(20)); C("ali", "BLS certificate", "BLS-33", relIso(75));
    C("faisal", "SCFHS Professional Classification", "SCFHS-0000-21", relIso(130)); C("joseph", "SCFHS Professional Classification", "SCFHS-0000-22", relIso(-3)); C("joseph", "BLS certificate", "BLS-22", relIso(60));
    return out;
  });
  init("academy", () => ({ done: {}, questions: [] }));
  if (changed) save();
}

/* ===================================================================== */
/* Statutory values: dated records re-applied onto BRANCHES               */
/* ===================================================================== */
const SU_BASE = Object.fromEntries(Object.entries(BRANCHES).map(([b, B]) => [b, { si: structuredClone(B.socialInsurance), tax: structuredClone(B.incomeTax), eos: structuredClone(B.endOfService) }]));
const SU_BASE_AIR = structuredClone(AIR_POLICIES);
const SU_KINDS = { si: "Social Insurance", tax: "Income Tax", eos: "End of Service" };
const suRecs = (b, kind) => S?.statutoryOverrides?.[b]?.[kind] || [];
// The record in effect today: the latest "effective from" date that is not in the future.
const suEffective = (b, kind) => suRecs(b, kind).filter((r) => r.from <= todayIso()).sort((x, y) => x.from.localeCompare(y.from) || x.at - y.at).pop() || null;
const suInf = (v) => (v == null ? Infinity : v);
function suApplyStatutory() {
  if (!S) return;
  for (const b of suBrs()) {
    const base = SU_BASE[b], B = BRANCHES[b];
    const si = suEffective(b, "si"), tx = suEffective(b, "tax"), eos = suEffective(b, "eos");
    B.socialInsurance = { ...structuredClone(base.si), ...(si ? { ...si.v, max: suInf(si.v.max) } : {}) };
    B.incomeTax = base.tax ? { ...structuredClone(base.tax), ...(tx ? { ...tx.v, brackets: tx.v.brackets.map(([u, r]) => [suInf(u), r]) } : {}) } : null;
    B.endOfService = { ...structuredClone(base.eos), ...(eos ? eos.v : {}) };
  }
  // Air ticket policies: defaults, then HR's edits and added policies.
  for (const k of Object.keys(AIR_POLICIES)) if (!SU_BASE_AIR[k]) delete AIR_POLICIES[k];
  for (const [k, p] of Object.entries(SU_BASE_AIR)) AIR_POLICIES[k] = structuredClone(p);
  for (const [k, o] of Object.entries(S.airPolicyOverrides || {})) AIR_POLICIES[k] = { amount: o.amount, slices: [...o.slices] };
}
// End-of-service award with editable tiers. Same result as the original for the default KSA values
// (½ month per year for 5 years, then 1 month; Art. 85 reductions on resignation).
endOfServiceAward = function (u, years, monthlyWage, reason) {
  const e = branchOf(u).endOfService;
  if (e.formula !== "ksa") return { amount: 0, note: e.label };
  const F = e.firstYears ?? 5, r1 = e.firstRate ?? 0.5, r2 = e.laterRate ?? 1;
  const full = Math.min(years, F) * monthlyWage * r1 + Math.max(0, years - F) * monthlyWage * r2;
  let factor = 1;
  if (reason === "Resignation" && e.resignation !== false) factor = years < 2 ? 0 : years < 5 ? 1 / 3 : years < 10 ? 2 / 3 : 1;
  return { amount: +(full * factor).toFixed(2), note: reason === "Resignation" ? `Art. 85: ${factor === 1 ? "full" : factor === 0 ? "none (under 2 years)" : `${Math.round(factor * 100)}%`} of the Art. 84 award` : "Art. 84 award" };
};
function suApplyAll() { suEnsure(); suApplyStatutory(); }
registerSeed(() => { suEnsure(); suApplyStatutory(); });
window.addEventListener("DOMContentLoaded", () => { suApplyAll(); render(); });

/* ---- Statutory pages (one renderer for the three kinds) ---- */
function suSiSummary(v, b) {
  const c = BRANCHES[b].currency;
  let s = `${t("Employee")} ${suPct(v.employee)} · ${t("Employer")} ${suPct(v.employer)} · ${t("Insurable wage")} ${(v.max === Infinity || v.max == null) && !v.min ? t("No cap") : `${suNum(v.min || 0)}–${suNum(suInf(v.max))} ${c}`}`;
  if ("nonNationalEmployer" in v) s += ` · ${t("Non-Saudi employees")}: ${suPct(v.nonNationalEmployee || 0)} / ${suPct(v.nonNationalEmployer || 0)}`;
  return s;
}
function suTaxSummary(v, b) {
  const top = Math.max(...v.brackets.map((x) => x[1]));
  return `${t("exemption")} ${suNum(v.exemption || 0)} ${BRANCHES[b].currency} · ${v.brackets.length} ${t("brackets")} · ${t("top rate")} ${suPct(top)}`;
}
function suEosSummary(v) {
  if (v.formula !== "ksa") return `${t(v.label || "")}`;
  return `${t("Tiered award")}: ${v.firstRate ?? 0.5} ${t("months/year for the first")} ${v.firstYears ?? 5} ${t("years")}, ${t("then")} ${v.laterRate ?? 1}${v.resignation === false ? "" : ` · ${t("reduced on resignation")}`}`;
}
const suSummary = (kind, v, b) => (kind === "si" ? suSiSummary(v, b) : kind === "tax" ? suTaxSummary(v, b) : suEosSummary(v));
const suCurrent = (kind, b) => (kind === "si" ? BRANCHES[b].socialInsurance : kind === "tax" ? BRANCHES[b].incomeTax : BRANCHES[b].endOfService);

function suImpact(kind, b) {
  const people = Object.keys(USERS).filter((u) => suBrOf(u) === b && suStatus(u) !== "Terminated"), c = BRANCHES[b].currency;
  if (kind === "eos") {
    const rows = people.map((u) => { const U = USERS[u], yrs = Math.floor((now() - parseDate(U.joined).getTime()) / (365.25 * DAY)), w = (U.basic || 0) + (U.housing || 0);
      return [esc(userName(u)), yrs, `${suN2(w)} ${c}`, `${suN2(endOfServiceAward(u, yrs, w).amount)} ${c}`, `${suN2(endOfServiceAward(u, yrs, w, "Resignation").amount)} ${c}`]; });
    return `<div class="section-title">${t("Award today per employee")}</div>${dataTable(["Employee", "Years of service", "Monthly wage (basic + housing)", "Award (termination)", "Award (resignation)"], rows)}`;
  }
  const rows = people.map((u) => {
    const U = USERS[u], gross = (U.basic || 0) + (U.housing || 0) + (U.transport || 0), si = socialInsurance(u, (U.basic || 0) + (U.housing || 0)), tax = incomeTaxMonthly(u, gross - si.employee);
    return [esc(userName(u)), suN2(gross), suN2(si.employee), suN2(si.employer), suN2(tax), `<b>${suN2(gross - si.employee - tax)}</b>`];
  });
  return `<div class="section-title">${t("Effect on this month's payroll")} (${c})</div>${dataTable(["Employee", "Gross", "Employee SI", "Employer SI", "Income tax", "Net"], rows)}`;
}

function suStatPage(kind, sec, q) {
  suApplyAll();
  const b = suBr(q), B = BRANCHES[b], cur = suCurrent(kind, b), title = SU_KINDS[kind];
  const banner = `<div class="banner warn">${ic("warn")}<span>${t("Changing these changes payroll calculations in this demo; in ZenHR, confirm who updates statutory values when the law changes.")}</span></div>`;
  if (kind === "tax" && !SU_BASE[b].tax) {
    return classicCard({ title, intro: banner + suPills(sec, b), body: `<div class="info">${t("Saudi Arabia has no personal income tax on salaries, so ZenHR's KSA branch has no Tax page. Zakat and corporate tax are outside HR payroll.")}</div>` });
  }
  const eff = suEffective(b, kind), today = todayIso();
  const st = (r) => (r.from > today ? suChip("s-pending", "Scheduled") : eff && r.id === eff.id ? suChip("s-approved", "In effect") : suChip("s-waiting", "Superseded"));
  const recs = [...suRecs(b, kind)].sort((x, y) => y.from.localeCompare(x.from));
  const baseV = kind === "si" ? SU_BASE[b].si : kind === "tax" ? SU_BASE[b].tax : SU_BASE[b].eos;
  const rows = recs.map((r) => [fmtDate(r.from), esc(suSummary(kind, kind === "si" ? { ...r.v, max: suInf(r.v.max) } : r.v, b)), st(r), esc(userName(r.by)), suLinks([["su-stat-edit", "Edit", { k: kind, b, id: r.id }], ["su-stat-del", "Delete", { k: kind, b, id: r.id }, "danger-link"]])]);
  rows.push([`<i class="muted">${t("Default (shipped with the demo)")}</i>`, esc(suSummary(kind, baseV, b)), eff ? suChip("s-waiting", "Superseded") : suChip("s-approved", "In effect"), "—", "—"]);
  let detail = "";
  if (kind === "si") {
    detail = `<div class="box"><dl class="kv"><dt>${t("Scheme name")}</dt><dd>${esc(t(cur.label))}</dd><dt>${t("Employee share")}</dt><dd>${suPct(cur.employee)}</dd><dt>${t("Employer share")}</dt><dd>${suPct(cur.employer)}</dd>
      <dt>${t("Insurable wage")}</dt><dd>${cur.max === Infinity && !cur.min ? t("No cap") : `${suNum(cur.min || 0)} – ${suNum(cur.max)} ${B.currency}`}</dd>
      ${"nonNationalEmployer" in cur ? `<dt>${t("Non-Saudi employees")}</dt><dd>${suPct(cur.nonNationalEmployee || 0)} / ${suPct(cur.nonNationalEmployer || 0)}</dd>` : ""}</dl>${cur.note ? `<div class="note">${esc(t(cur.note))}</div>` : ""}</div>`;
  } else if (kind === "tax") {
    let prev = 0;
    const br = cur.brackets.map(([u, r]) => { const x = [`${suNum(prev)} – ${u === Infinity ? t("and above") : suNum(u)} ${B.currency}`, suPct(r)]; prev = u; return x; });
    detail = `<div class="box"><dl class="kv"><dt>${t("Scheme name")}</dt><dd>${esc(t(cur.label))}</dd><dt>${t("Personal exemption (year)")}</dt><dd>${suNum(cur.exemption || 0)} ${B.currency}</dd>
      ${cur.familyExemption ? `<dt>${t("Family exemption (year)")}</dt><dd>${suNum(cur.familyExemption)} ${B.currency}</dd>` : ""}</dl></div>${dataTable(["Tax brackets (annual taxable income)", "Rate %"], br)}`;
  } else {
    detail = `<div class="box"><dl class="kv"><dt>${t("Label")}</dt><dd>${esc(t(cur.label))}</dd><dt>${t("Formula")}</dt><dd>${esc(suEosSummary(cur))}</dd></dl></div>`;
  }
  const actions = `<button class="btn primary" data-act="su-stat-add" data-k="${kind}" data-b="${b}">${ic("plus")} ${t("Add dated record")}</button>${recs.length ? `<button class="btn text danger" data-act="su-stat-reset" data-k="${kind}" data-b="${b}">${t("Back to default values")}</button>` : ""}`;
  return classicCard({ title, actions, intro: banner + suPills(sec, b) + (b === "IQ" ? `<div class="note su-iqnote">${t("Iraq: confirm with Iraqi labour law (Law 37 of 2015) and your payroll advisor before relying on these values.")}</div>` : ""),
    body: `<div class="section-title">${t("Current values")} · ${esc(suBrName(b))}</div>${detail}<div class="section-title">${t("Dated records")}</div>${dataTable(["Effective from", "Values", "Status", "Added by", "Actions"], rows)}${suImpact(kind, b)}` });
}

// Form for a dated record; v = starting values.
function suStatFormHtml(kind, b, v, from) {
  const pc = (n) => (n == null ? "" : +(n * 100).toFixed(4));
  const date = field("Effective from", `<input type="date" name="from" value="${esc(from)}">`, true);
  if (kind === "si") {
    return `${date}${field("Scheme name", `<input name="label" maxlength="80" value="${esc(v.label)}">`, true)}
      <div class="row2">${field("Employee share %", suNumIn("employee", pc(v.employee), 'step="0.01" min="0" max="100"'), true)}${field("Employer share %", suNumIn("employer", pc(v.employer), 'step="0.01" min="0" max="100"'), true)}</div>
      ${"nonNationalEmployer" in v ? `<div class="row2">${field("Non-Saudi employee share %", suNumIn("nnEmployee", pc(v.nonNationalEmployee || 0), 'step="0.01" min="0" max="100"'), true)}${field("Non-Saudi employer share %", suNumIn("nnEmployer", pc(v.nonNationalEmployer || 0), 'step="0.01" min="0" max="100"'), true)}</div>` : ""}
      <div class="row2">${field("Insurable wage floor", suNumIn("min", v.min || 0, 'min="0" step="1"'), true)}${field("Insurable wage ceiling", suNumIn("max", v.max === Infinity || v.max == null ? "" : v.max, 'min="0" step="1"'), false, esc(t("Leave blank for no cap")))}</div>
      ${field("Note", `<input name="note" maxlength="200" value="${esc(v.note || "")}">`)}`;
  }
  if (kind === "tax") {
    const rows = v.brackets.map(([u, r], i) => suBracketRow(i, u === Infinity || u == null ? "" : u, pc(r))).join("");
    return `${date}${field("Scheme name", `<input name="label" maxlength="80" value="${esc(v.label)}">`, true)}
      <div class="row2">${field("Personal exemption (year)", suNumIn("exemption", v.exemption || 0, 'min="0" step="1"'), true)}${"familyExemption" in v ? field("Family exemption (year)", suNumIn("familyExemption", v.familyExemption || 0, 'min="0" step="1"'), true) : ""}</div>
      <div class="field su-br-head"><label>${t("Tax brackets (annual taxable income)")} (${BRANCHES[b].currency})<i>*</i></label></div>
      <div class="su-brackets" data-su-brackets>${rows}</div><button type="button" class="btn text" data-act="su-br-add">${ic("plus")} ${t("Add bracket")}</button>`;
  }
  return `${date}${field("Award formula", `<select name="formula">${opts([["ksa", "Tiered award (months of wage per year of service)"], ["none", "No award in payroll"]], v.formula === "ksa" ? "ksa" : "none", false)}</select>`, true)}
    ${field("Label shown on payslips and settings", `<input name="label" maxlength="120" value="${esc(v.label)}">`, true)}
    <div class="row2">${field("First years", suNumIn("firstYears", v.firstYears ?? 5, 'min="0" max="40" step="1"'), true)}${field("Months of wage per year (first years)", suNumIn("firstRate", v.firstRate ?? 0.5, 'min="0" max="3" step="0.05"'), true)}</div>
    ${field("Months of wage per year (after)", suNumIn("laterRate", v.laterRate ?? 1, 'min="0" max="3" step="0.05"'), true)}
    <label class="set-check"><input type="checkbox" name="resignation" ${v.resignation === false ? "" : "checked"}> ${t("Reduce the award on resignation (KSA Art. 85 tiers)")}</label>`;
}
const suBracketRow = (i, up, rate) => `<div class="su-br-row"><div class="field">${suNumIn(`up${i}`, up, `min="0" step="1" placeholder="${esc(t("and above"))}" aria-label="${esc(t("Up to"))}"`)}</div>
  <div class="field">${suNumIn(`rate${i}`, rate, `min="0" max="100" step="0.01" aria-label="${esc(t("Rate %"))}"`)}</div><button type="button" class="icon-btn" title="${esc(t("Remove bracket"))}" data-act="su-br-rm">${ic("trash")}</button></div>`;

// Read and validate a dated-record form. Returns the values or null (errors shown on the form).
function suStatRead(kind, b, f, h, exceptId) {
  const from = h.v("from");
  h.need("from", "Effective from");
  if (from && suRecs(b, kind).some((r) => r.id !== exceptId && r.from === from)) h.bad("from", t("A record already starts on this date"));
  const rate = (n, req = true) => { const s = h.v(n); if (s === "" && !req) return null; const x = Number(s); if (s === "" || !Number.isFinite(x) || x < 0 || x > 100) { h.bad(n, t("Enter a rate from 0 to 100")); return 0; } return +(x / 100).toFixed(6); };
  const amt = (n, req = true) => { const s = h.v(n); if (s === "" && !req) return null; const x = Number(s); if (s === "" || !Number.isFinite(x) || x < 0) { h.bad(n, t("Enter 0 or more")); return 0; } return x; };
  if (kind === "si") {
    h.need("label", "Scheme name");
    const v = { label: h.v("label"), employee: rate("employee"), employer: rate("employer"), min: amt("min"), max: amt("max", false), note: h.v("note") };
    if (f.elements.nnEmployer) { v.nonNationalEmployee = rate("nnEmployee"); v.nonNationalEmployer = rate("nnEmployer"); }
    if (v.max != null && v.max <= v.min) h.bad("max", t("The ceiling must be more than the floor"));
    return { from, v };
  }
  if (kind === "tax") {
    h.need("label", "Scheme name");
    const v = { label: h.v("label"), exemption: amt("exemption"), brackets: [] };
    if (f.elements.familyExemption) v.familyExemption = amt("familyExemption");
    const idx = $$(".su-br-row input[name^='rate']", f).map((x) => x.name.slice(4));
    if (!idx.length) { toast(t("Add at least one bracket"), true); h.errors.push("brackets"); return null; }
    let prev = -1;
    idx.forEach((i, n) => {
      const up = h.v(`up${i}`), r = rate(`rate${i}`), last = n === idx.length - 1;
      if (up === "") { if (!last) h.bad(`up${i}`, t("Only the last bracket can be open-ended")); v.brackets.push([null, r]); return; }
      const u = Number(up);
      if (last) h.bad(`up${i}`, t("Leave the last bracket's limit blank (and above)"));
      else if (!Number.isFinite(u) || u <= prev) h.bad(`up${i}`, t("Brackets must go up: each limit higher than the one before"));
      prev = u; v.brackets.push([u, r]);
    });
    return { from, v };
  }
  h.need("label", "Label shown on payslips and settings");
  const fy = Number(h.v("firstYears")), r1 = Number(h.v("firstRate")), r2 = Number(h.v("laterRate"));
  if (h.v("firstYears") === "" || !Number.isInteger(fy) || fy < 0 || fy > 40) h.bad("firstYears", t("Enter whole years from 0 to 40"));
  if (h.v("firstRate") === "" || !(r1 >= 0 && r1 <= 3)) h.bad("firstRate", t("Enter a value from 0 to 3"));
  if (h.v("laterRate") === "" || !(r2 >= 0 && r2 <= 3)) h.bad("laterRate", t("Enter a value from 0 to 3"));
  return { from, v: { formula: h.v("formula") === "ksa" ? "ksa" : "none", label: h.v("label"), firstYears: fy, firstRate: r1, laterRate: r2, resignation: f.elements.resignation.checked } };
}
function suStatModal(kind, b, rec) {
  suApplyAll();
  const start = rec ? (kind === "si" ? { ...rec.v, max: suInf(rec.v.max) } : kind === "tax" ? { ...rec.v, brackets: rec.v.brackets.map(([u, r]) => [suInf(u), r]) } : rec.v) : structuredClone(suCurrent(kind, b));
  suForm(`${t(rec ? "Edit dated record" : "Add dated record")} — ${t(SU_KINDS[kind])} · ${suBrName(b)}`, suStatFormHtml(kind, b, start, rec ? rec.from : todayIso()), (f, h) => {
    const r = suStatRead(kind, b, f, h, rec?.id);
    if (!r || h.errors.length) return false;
    const list = ((S.statutoryOverrides[b] ||= {})[kind] ||= []);
    if (rec) Object.assign(list.find((x) => x.id === rec.id), { from: r.from, v: r.v, by: me(), at: now() });
    else list.push({ id: uid("st"), from: r.from, v: r.v, by: me(), at: now() });
    suApplyStatutory(); suDone("Record saved");
  }, "Save", true);
}
registerActions({
  "su-stat-add": (el) => { if (suOk()) suStatModal(el.dataset.k, el.dataset.b, null); },
  "su-stat-edit": (el) => { const rec = suRecs(el.dataset.b, el.dataset.k).find((r) => r.id === el.dataset.id); if (rec && suOk()) suStatModal(el.dataset.k, el.dataset.b, rec); },
  "su-stat-del": (el) => { const { k, b, id } = el.dataset, rec = suRecs(b, k).find((r) => r.id === id); if (!rec || !suOk()) return;
    suConfirmDelete(`${t(SU_KINDS[k])} · ${suBrName(b)} · ${fmtDate(rec.from)}`, () => { S.statutoryOverrides[b][k] = suRecs(b, k).filter((r) => r.id !== id); suApplyStatutory(); suDone("Record deleted"); }); },
  "su-stat-reset": (el) => { const { k, b } = el.dataset; if (!suOk()) return;
    confirmModal({ title: esc(t("Back to default values")), text: esc(t("All dated records for this branch are removed.")), okLabel: t("Reset"), okClass: "danger",
      onOk: () => { if (S.statutoryOverrides[b]) delete S.statutoryOverrides[b][k]; suApplyStatutory(); suDone("Values reset to default"); } }); },
  "su-br-add": (el) => { const box = $("[data-su-brackets]", el.closest("form")); const n = Math.max(-1, ...$$("input[name^='rate']", box).map((x) => +x.name.slice(4))) + 1; box.insertAdjacentHTML("beforeend", suBracketRow(n, "", "")); },
  "su-br-rm": (el) => el.closest(".su-br-row").remove(),
});
registerSettingsSection("socialinsurance", { label: "Social Insurance", render: (q) => suStatPage("si", "socialinsurance", q) });
registerSettingsSection("incometax", { label: "Income Tax", render: (q) => suStatPage("tax", "incometax", q) });
registerSettingsSection("endofservice", { label: "End of Service", render: (q) => suStatPage("eos", "endofservice", q) });

/* ===================================================================== */
/* Company Information                                                    */
/* ===================================================================== */
const SU_TZ = ["Asia/Baghdad", "Asia/Riyadh", "Africa/Cairo", "Asia/Dubai", "Europe/London", "UTC"];
registerSettingsSection("company", {
  label: "Company Information",
  render: (q) => {
    suEnsure();
    const C = S.company, b = suBr(q), x = C.branches[b] || {}, B = BRANCHES[b];
    const gen = `<form class="form su-card" id="suCoGen" onsubmit="return false"><div class="su-logo-row"><div class="su-logo">${esc(C.logoText)}</div><div class="grow">
        <div class="row2">${field("Group name", `<input name="groupName" maxlength="80" value="${esc(C.groupName)}">`, true)}${field("Logo text", `<input name="logoText" maxlength="3" value="${esc(C.logoText)}">`, true)}</div>
        <div class="row2">${field("Fiscal year starts in", `<select name="fiscalStart">${opts(MONTHS.map((m, i) => [i + 1, m]), C.fiscalStart, false)}</select>`, true)}${field("Default language", `<select name="defaultLang">${opts([["en", "English"], ["ar", "Arabic"]], C.defaultLang, false)}</select>`, true)}</div></div></div>
        <button class="btn primary" data-act="su-co-gen">${t("Save general settings")}</button></form>`;
    const brf = `<form class="form su-card" id="suCoBr" data-b="${b}" onsubmit="return false">
        <div class="row2">${field("Legal name (English)", `<input name="legalName" maxlength="120" value="${esc(x.legalName)}">`, true)}${field("Legal name (Arabic)", `<input name="legalNameAr" dir="rtl" maxlength="120" value="${esc(x.legalNameAr)}">`)}</div>
        <div class="row2">${field("Commercial registration number", `<input name="regNo" maxlength="40" value="${esc(x.regNo)}">`, true)}${field("Tax / VAT number", `<input name="taxNo" maxlength="40" value="${esc(x.taxNo)}">`)}</div>
        <div class="row2">${field("Social insurance employer number", `<input name="siNo" maxlength="40" value="${esc(x.siNo)}">`)}${field("Time zone", `<select name="timezone">${opts(SU_TZ, x.timezone, false)}</select>`, true)}</div>
        ${field("Address", `<input name="address" maxlength="160" value="${esc(x.address)}">`)}
        <div class="box su-mini"><dl class="kv"><dt>${t("Currency")}</dt><dd>${esc(B.currency)}${B.secondCurrency ? ` + ${esc(B.secondCurrency)}` : ""}</dd><dt>${t("Weekend")}</dt><dd>${(B.weekend || []).map((d) => t(SU_DOW[d])).join(", ")}</dd><dt>${t("Fiscal year")}</dt><dd>${t(MONTHS[C.fiscalStart - 1])} – ${t(MONTHS[(C.fiscalStart + 10) % 12])}</dd></dl></div>
        <button class="btn primary" data-act="su-co-br">${t("Save branch details")}</button></form>`;
    return classicCard({ title: "Company Information", intro: `<p class="muted set-intro">${t("Registration numbers are placeholders for the walkthrough. In ZenHR each branch is its own legal entity with its own registration, payroll and statutory settings.")}</p>`,
      body: `<div class="section-title">${t("General")}</div>${gen}<div class="section-title">${t("Legal entity per branch")}</div>${suPills("company", b)}${brf}` });
  },
});
registerActions({
  "su-co-gen": () => {
    if (!suOk()) return; const f = $("#suCoGen"), h = formErrors(f);
    h.need("groupName", "Group name"); h.need("logoText", "Logo text");
    const m = Number(h.v("fiscalStart")); if (!(m >= 1 && m <= 12)) h.bad("fiscalStart", t("Enter a number from 1 to 12"));
    if (h.errors.length) return;
    Object.assign(S.company, { groupName: h.v("groupName"), logoText: h.v("logoText").toUpperCase(), fiscalStart: m, defaultLang: h.v("defaultLang") === "ar" ? "ar" : "en" });
    suDone("Company settings saved");
  },
  "su-co-br": () => {
    if (!suOk()) return; const f = $("#suCoBr"), h = formErrors(f), b = f.dataset.b;
    h.need("legalName", "Legal name (English)"); h.need("regNo", "Commercial registration number"); h.need("timezone", "Time zone");
    if (h.errors.length) return;
    S.company.branches[b] = { legalName: h.v("legalName"), legalNameAr: h.v("legalNameAr"), regNo: h.v("regNo"), taxNo: h.v("taxNo"), siNo: h.v("siNo"), timezone: h.v("timezone"), address: h.v("address") };
    suDone("Branch details saved");
  },
});

/* ===================================================================== */
/* Work Locations                                                         */
/* ===================================================================== */
const SU_LOC_TYPES = ["Hospital", "Clinic", "Office", "Warehouse"];
registerSettingsSection("worklocations", {
  label: "Work Locations",
  render: (q) => {
    suEnsure();
    const b = BRANCHES[q.b] ? q.b : "", geo = S.geolocations || [];
    const rows = S.workLocations.filter((x) => !b || x.branch === b).map((x) => {
      const g = geo.find((y) => y.name === x.name);
      return [`<b>${esc(x.name)}</b>`, esc(t(x.type)), `${suFlag(x.branch)} ${esc(suBrName(x.branch))}`, `${esc(x.address)}<small class="muted su-sub">${esc(x.city)}${x.phone ? ` · ${esc(x.phone)}` : ""}</small>`,
        g ? `<a href="#/geolocations">${suChip("s-approved", "Set up")}</a>` : suChip("s-waiting", "Not set up"), suLinks([["su-wl-edit", "Edit", { id: x.id }], ["su-wl-del", "Delete", { id: x.id }, "danger-link"]])];
    });
    return classicCard({ title: "Work Locations", actions: `<button class="btn primary" data-act="su-wl-edit">${ic("plus")} ${t("Add work location")}</button>`,
      intro: `<p class="muted set-intro">${t("Work locations are used for filters, letters and attendance. Clock-in radius, Wi-Fi and IP rules live on the Geolocations page.")}</p>${suPills("worklocations", b, true)}`,
      body: dataTable(["Name", "Location type", "Branch", "Address", "Geofence", "Actions"], rows) });
  },
});
registerActions({
  "su-wl-edit": (el) => {
    if (!suOk()) return; suEnsure();
    const x = S.workLocations.find((y) => y.id === el.dataset.id);
    suForm(x ? "Edit work location" : "Add work location", `${field("Name", `<input name="name" maxlength="80" value="${esc(x?.name)}">`, true)}
      <div class="row2">${field("Branch", `<select name="branch">${opts(suBrs().map((k) => [k, BRANCHES[k].name]), x?.branch || curBranch().code, false)}</select>`, true)}${field("Location type", `<select name="type">${opts(SU_LOC_TYPES, x?.type || "Clinic", false)}</select>`, true)}</div>
      <div class="row2">${field("City", `<input name="city" maxlength="60" value="${esc(x?.city)}">`, true)}${field("Phone", `<input name="phone" maxlength="30" value="${esc(x?.phone)}">`)}</div>
      ${field("Address", `<input name="address" maxlength="160" value="${esc(x?.address)}">`, true)}`, (f, h) => {
      h.need("name", "Name"); h.need("city", "City"); h.need("address", "Address");
      if (h.v("name") && suByName(S.workLocations, h.v("name"), x?.id)) h.bad("name", t("A record with this name already exists"));
      if (h.v("phone") && !/^[+0-9 ()-]{6,30}$/.test(h.v("phone"))) h.bad("phone", `${t("Phone")}: +964 770 000 0000`);
      if (h.errors.length) return false;
      const d = { name: h.v("name"), branch: h.v("branch"), type: h.v("type"), city: h.v("city"), address: h.v("address"), phone: h.v("phone") };
      if (x) Object.assign(x, d); else S.workLocations.push({ id: uid("wl"), ...d });
      suDone("Work location saved");
    });
  },
  "su-wl-del": (el) => { const x = S.workLocations.find((y) => y.id === el.dataset.id); if (!x || !suOk()) return;
    suConfirmDelete(`${x.name}. ${(S.geolocations || []).some((g) => g.name === x.name) ? t("Its geofence on the Geolocations page is not removed.") : ""}`, () => { S.workLocations = S.workLocations.filter((y) => y !== x); suDone("Work location deleted"); }); },
});

/* ===================================================================== */
/* Departments & Sections                                                 */
/* ===================================================================== */
const suDeptCount = (d) => {
  const parent = d.parent ? S.departments.find((x) => x.id === d.parent) : null;
  return Object.keys(USERS).filter((u) => suBrOf(u) === d.branch && suStatus(u) !== "Terminated" && (parent ? USERS[u].dept === parent.name && USERS[u].section === d.name : USERS[u].dept === d.name)).length;
};
const suHeadCell = (u) => (USERS[u] ? `<span class="su-head">${avatar(u, "sm")} ${esc(userName(u))}</span>` : `<span class="muted">${t("No head")}</span>`);
registerSettingsSection("departments", {
  label: "Departments & Sections",
  render: (q) => {
    suEnsure(); if (suSyncDepts()) save();
    const b = suBr(q), tops = S.departments.filter((d) => d.branch === b && !d.parent).sort((x, y) => x.name.localeCompare(y.name));
    const acts = (d) => suLinks([["su-dp-edit", "Edit", { id: d.id }], ["su-dp-del", "Delete", { id: d.id }, "danger-link"]]);
    const origin = (d) => `<small class="muted">${t(d.fromRecords ? "From employee records" : "Added in settings")}</small>`;
    const tree = tops.map((d) => {
      const kids = S.departments.filter((x) => x.parent === d.id);
      return `<div class="su-dept"><div class="su-dept-head"><b>${esc(t(d.name))}</b>${origin(d)}<span class="grow"></span>${suHeadCell(d.head)}<span class="chip s-info">${suDeptCount(d)} ${t("people")}</span>${acts(d)}</div>
        <ul class="su-secs">${kids.length ? kids.map((s) => `<li><span>↳ ${esc(t(s.name))}</span>${origin(s)}<span class="grow"></span>${suHeadCell(s.head)}<span class="chip s-waiting">${suDeptCount(s)} ${t("people")}</span>${acts(s)}</li>`).join("") : `<li class="muted">${t("No sections")}</li>`}</ul></div>`;
    }).join("");
    const nSec = S.departments.filter((d) => d.branch === b && d.parent).length;
    return classicCard({ title: "Departments & Sections", actions: `<button class="btn primary" data-act="su-dp-edit" data-b="${b}">${ic("plus")} ${t("Add department or section")}</button>`,
      intro: `<p class="muted set-intro">${t("The tree is built from each employee's department and section, plus the units you add here.")}</p>${suPills("departments", b)}
        <div class="kpis su-kpis"><div class="kpi"><small>${t("departments")}</small><b>${tops.length}</b></div><div class="kpi"><small>${t("sections")}</small><b>${nSec}</b></div></div>`,
      body: `<div class="su-tree">${tree || `<div class="info">${t("No records found")}</div>`}</div>` });
  },
});
registerActions({
  "su-dp-edit": (el) => {
    if (!suOk()) return; suEnsure();
    const d = S.departments.find((x) => x.id === el.dataset.id), b = d ? d.branch : BRANCHES[el.dataset.b] ? el.dataset.b : curBranch().code;
    const tops = S.departments.filter((x) => x.branch === b && !x.parent && x.id !== d?.id), people = Object.keys(USERS).filter((u) => suBrOf(u) === b && suStatus(u) !== "Terminated");
    const locked = d?.fromRecords;
    suForm(d ? "Edit department" : "Add department or section", `${field("Name", `<input name="name" maxlength="80" value="${esc(d?.name)}" ${locked ? "disabled" : ""}>`, true, locked ? esc(t("Names that come from employee records are changed on the employee profile.")) : "")}
      <div class="row2">${field("Level", `<select name="level" ${d ? "disabled" : ""}>${opts([["dept", "Department"], ["sec", "Section"]], d?.parent ? "sec" : "dept", false)}</select>`, true)}
      ${field("Parent department", `<select name="parent" ${locked || (d && !d.parent) ? "disabled" : ""}>${opts(tops.map((x) => [x.id, x.name]), d?.parent || "")}</select>`)}</div>
      ${field("Head of department", `<select name="head">${opts(people.map((u) => [u, userName(u)]), d?.head || "")}</select>`)}
      <input type="hidden" name="branch" value="${b}">`, (f, h) => {
      const isSec = d ? !!d.parent : h.v("level") === "sec", name = locked ? d.name : h.v("name"), parent = isSec ? (locked ? d.parent : h.v("parent")) : null;
      if (!locked) h.need("name", "Name");
      if (isSec && !parent) h.bad("parent", t("Choose the parent department"));
      if (!locked && name && S.departments.some((x) => x.id !== d?.id && x.branch === b && (x.parent || null) === (parent || null) && x.name.toLowerCase() === name.toLowerCase())) h.bad("name", t("A record with this name already exists"));
      if (h.errors.length) return false;
      if (d) Object.assign(d, { name, parent, head: h.v("head") });
      else S.departments.push({ id: uid("dp"), branch: b, name, parent, head: h.v("head"), fromRecords: false });
      suDone("Department saved");
    });
  },
  "su-dp-del": (el) => {
    const d = S.departments.find((x) => x.id === el.dataset.id); if (!d || !suOk()) return;
    if (suDeptCount(d)) return toast(t("Move or update its employees first"), true);
    if (S.departments.some((x) => x.parent === d.id)) return toast(t("Delete its sections first"), true);
    suConfirmDelete(d.name, () => { S.departments = S.departments.filter((x) => x !== d); suDone("Department deleted"); });
  },
});

/* ===================================================================== */
/* Job Roles                                                              */
/* ===================================================================== */
const SU_GRADES = Array.from({ length: 12 }, (_, i) => `G${i + 1}`);
const suRoleCount = (r) => Object.keys(USERS).filter((u) => suBrOf(u) === r.branch && USERS[u].title === r.title && suStatus(u) !== "Terminated").length;
registerSettingsSection("jobroles", {
  label: "Job Roles",
  render: (q) => {
    suEnsure();
    const b = BRANCHES[q.b] ? q.b : "";
    const list = S.jobRoles.filter((r) => !b || r.branch === b).sort((x, y) => x.branch.localeCompare(y.branch) || +y.grade.slice(1) - +x.grade.slice(1) || x.title.localeCompare(y.title));
    const rows = list.map((r) => [`<b>${esc(t(r.title))}</b>`, esc(r.grade), esc(t(r.category || "")), esc(t(r.dept)), `${suFlag(r.branch)} ${esc(suBrName(r.branch))}`, suRoleCount(r),
      suLinks([["su-jr-edit", "Edit", { id: r.id }], ["su-jr-del", "Delete", { id: r.id }, "danger-link"]])]);
    return classicCard({ title: "Job Roles", actions: `<button class="btn primary" data-act="su-jr-edit">${ic("plus")} ${t("Add job role")}</button>`, intro: suPills("jobroles", b, true),
      body: dataTable(["Job title", "Grade", "Category", "Department", "Branch", "Employees", "Actions"], rows) });
  },
});
registerActions({
  "su-jr-edit": (el) => {
    if (!suOk()) return; suEnsure();
    const r = S.jobRoles.find((x) => x.id === el.dataset.id), depts = [...new Set(S.departments.filter((d) => !d.parent).map((d) => d.name))].sort();
    suForm(r ? "Edit job role" : "Add job role", `${field("Job title", `<input name="title" maxlength="80" value="${esc(r?.title)}" ${r && suRoleCount(r) ? "disabled" : ""}>`, true)}
      <div class="row2">${field("Grade", `<select name="grade">${opts(SU_GRADES, r?.grade || "G4", false)}</select>`, true)}${field("Category", `<select name="category">${opts(["Clinical", "Non-clinical"], r?.category || "Clinical", false)}</select>`, true)}</div>
      <div class="row2">${field("Department", `<input name="dept" list="suDeptList" maxlength="80" value="${esc(r?.dept)}"><datalist id="suDeptList">${depts.map((d) => `<option value="${esc(d)}">`).join("")}</datalist>`, true)}
      ${field("Branch", `<select name="branch" ${r && suRoleCount(r) ? "disabled" : ""}>${opts(suBrs().map((k) => [k, BRANCHES[k].name]), r?.branch || curBranch().code, false)}</select>`, true)}</div>`, (f, h) => {
      const title = r && suRoleCount(r) ? r.title : h.v("title"), branch = r && suRoleCount(r) ? r.branch : h.v("branch");
      if (!(r && suRoleCount(r))) h.need("title", "Job title");
      h.need("dept", "Department");
      if (title && suByName(S.jobRoles, title, r?.id, (x) => x.branch === branch)) h.bad("title", t("A record with this name already exists"));
      if (h.errors.length) return false;
      const d = { title, grade: h.v("grade"), category: h.v("category"), dept: h.v("dept"), branch };
      if (r) Object.assign(r, d); else S.jobRoles.push({ id: uid("jr"), ...d });
      suDone("Job role saved");
    });
  },
  "su-jr-del": (el) => { const r = S.jobRoles.find((x) => x.id === el.dataset.id); if (!r || !suOk()) return;
    if (suRoleCount(r)) return toast(t("Employees hold this job role"), true);
    suConfirmDelete(r.title, () => { S.jobRoles = S.jobRoles.filter((x) => x !== r); suDone("Job role deleted"); }); },
});

/* ===================================================================== */
/* Custom Fields                                                          */
/* ===================================================================== */
const SU_CF_TYPES = [["text", "Text"], ["number", "Number"], ["date", "Date"], ["select", "Drop-down list"]];
const suCfValues = (key) => Object.values(S.customFieldValues || {}).filter((m) => m && m[key] != null && m[key] !== "").length;
registerSettingsSection("customfields", {
  label: "Custom Fields",
  render: () => {
    suEnsure();
    const rows = S.customFields.map((x) => [`<b>${esc(t(x.label))}</b>`, `<code>${esc(x.key)}</code>`, esc(t(SU_CF_TYPES.find((y) => y[0] === x.type)?.[1] || x.type)),
      x.type === "select" ? esc((x.options || []).join(", ")) : "—", x.appliesTo === "all" ? t("All branches") : `${suFlag(x.appliesTo)} ${esc(suBrName(x.appliesTo))}`, suCfValues(x.key),
      suLinks([["su-cf-edit", "Edit", { key: x.key }], ["su-cf-del", "Delete", { key: x.key }, "danger-link"]])]);
    return classicCard({ title: "Custom Fields", actions: `<button class="btn primary" data-act="su-cf-edit">${ic("plus")} ${t("Add custom field")}</button>`,
      intro: `<p class="muted set-intro">${t("Custom fields appear on each employee's profile under Additional Info. Fields can apply to every branch or one country.")}</p>`,
      body: dataTable(["Field label", "Field key", "Field type", "Options", "Applies to", "Values stored", "Actions"], rows) });
  },
});
registerActions({
  "su-cf-edit": (el) => {
    if (!suOk()) return; suEnsure();
    const x = S.customFields.find((y) => y.key === el.dataset.key);
    suForm(x ? "Edit custom field" : "Add custom field", `${field("Field label", `<input name="label" maxlength="60" value="${esc(x?.label)}">`, true)}
      ${field("Field key", `<input name="key" maxlength="40" value="${esc(x?.key)}" ${x ? "disabled" : ""} placeholder="medical_license_no">`, true, esc(t(x ? "The key can't change after the field is created (stored values use it)." : "Lowercase letters, numbers and _ only, starting with a letter")))}
      <div class="row2">${field("Field type", `<select name="type">${opts(SU_CF_TYPES, x?.type || "text", false)}</select>`, true)}${field("Applies to", `<select name="appliesTo">${opts([["all", "All branches"], ...suBrs().map((k) => [k, BRANCHES[k].name])], x?.appliesTo || "all", false)}</select>`, true)}</div>
      ${field("Options", `<input name="options" maxlength="400" value="${esc((x?.options || []).join(", "))}">`, false, esc(t("One option per comma")))}`, (f, h) => {
      h.need("label", "Field label");
      const key = x ? x.key : h.v("key");
      if (!x) { h.need("key", "Field key"); if (key && !/^[a-z][a-z0-9_]{1,39}$/.test(key)) h.bad("key", t("Lowercase letters, numbers and _ only, starting with a letter")); else if (key && S.customFields.some((y) => y.key === key)) h.bad("key", t("This key is already used")); }
      const options = [...new Set(h.v("options").split(",").map((s) => s.trim()).filter(Boolean))];
      if (h.v("type") === "select" && options.length < 2) h.bad("options", t("Add at least two options, separated by commas"));
      if (h.v("label") && suByName(S.customFields, h.v("label"), null, (y) => y.key !== key)) h.bad("label", t("A record with this name already exists"));
      if (h.errors.length) return false;
      const d = { key, label: h.v("label"), type: h.v("type"), options: h.v("type") === "select" ? options : [], appliesTo: h.v("appliesTo") };
      if (x) Object.assign(x, d); else S.customFields.push(d);
      suDone("Custom field saved");
    });
  },
  "su-cf-del": (el) => { const x = S.customFields.find((y) => y.key === el.dataset.key); if (!x || !suOk()) return;
    const n = suCfValues(x.key);
    suConfirmDelete(`${x.label}${n ? ` — ${n} ${t("Values stored")}. ${t("Stored values are deleted too.")}` : ""}`, () => {
      S.customFields = S.customFields.filter((y) => y !== x); Object.values(S.customFieldValues || {}).forEach((m) => { if (m) delete m[x.key]; }); suDone("Custom field deleted"); }); },
});

/* ===================================================================== */
/* Shifts & Schedules (+ weekly roster)                                   */
/* ===================================================================== */
const suMin = (hhmm) => { const [h, m] = String(hhmm).split(":").map(Number); return h * 60 + m; };
const suShiftHours = (s) => { let d = suMin(s.end) - suMin(s.start); if (d <= 0) d += 1440; return d / 60; };
const suShiftsFor = (b) => (S.time?.shifts || []).filter((s) => !s.branch || s.branch === b);
// Roster cell: saved choice, otherwise the first shift for the branch that works on that day.
function suRosterGet(u, d) {
  const saved = S.roster?.[u]?.[d];
  const list = suShiftsFor(suBrOf(u));
  if (saved != null && (saved === "off" || list.some((s) => s.id === saved))) return saved;
  const def = list.find((s) => s.branch === suBrOf(u)) || list[0];
  return def && def.days.includes(d) ? def.id : "off";
}
const suRosterUses = (id) => Object.values(S.roster || {}).reduce((n, m) => n + Object.values(m || {}).filter((v) => v === id).length, 0);
registerSettingsSection("shifts", {
  label: "Shifts & Schedules",
  render: (q) => {
    suEnsure();
    if (!S.time?.shifts) return classicCard({ title: "Shifts & Schedules", body: `<div class="info">${t("Time Management isn't loaded, so shifts can't be shown.")}</div>` });
    const b = suBr(q);
    const rows = S.time.shifts.map((s, i) => [`<b>${esc(t(s.name))}</b>${i === 0 ? ` ${suChip("s-info", "Used for attendance")}` : ""}`, s.branch ? `${suFlag(s.branch)} ${esc(suBrName(s.branch))}` : t("All branches"),
      s.days.map((d) => t(SU_DOW[d])).join(", "), s.start, `${s.end}${suMin(s.end) <= suMin(s.start) ? ` <small class="muted">(${t("Overnight")})</small>` : ""}`, s.grace, suRosterUses(s.id),
      suLinks([["su-sh-edit", "Edit", { id: s.id }], i ? ["su-sh-del", "Delete", { id: s.id }, "danger-link"] : null])]);
    const list = suShiftsFor(b), people = Object.keys(USERS).filter((u) => suBrOf(u) === b && suStatus(u) === "Active");
    const roster = people.map((u) => {
      let hrs = 0;
      const cells = [0, 1, 2, 3, 4, 5, 6].map((d) => { const v = suRosterGet(u, d), s = list.find((x) => x.id === v); if (s) hrs += suShiftHours(s);
        return `<select class="su-rsel ${v === "off" ? "off" : ""}" data-su-roster="${u}" data-d="${d}" aria-label="${esc(userName(u))} ${esc(t(SU_DOW[d]))}"><option value="off" ${v === "off" ? "selected" : ""}>${t("Off")}</option>${list.map((s) => `<option value="${s.id}" ${s.id === v ? "selected" : ""} title="${s.start}–${s.end}">${esc(t(s.name))}</option>`).join("")}</select>`; });
      return [empCell(u), ...cells, `<b>${+hrs.toFixed(1)}</b>`];
    });
    return classicCard({ title: "Shifts & Schedules", actions: `<button class="btn primary" data-act="su-sh-edit">${ic("plus")} ${t("Add shift")}</button>`,
      intro: `<div class="banner info">${ic("info")}<span>${t("Time Management in this demo judges lateness against the first shift. The roster shows who works which shift each day; ZenHR's Roster Shifts Admin role can manage it without full HR access.")}</span></div>`,
      body: `<div class="section-title">${t("Shifts")}</div>${dataTable(["Shift name", "Branch", "Working days", "Start", "End", "Grace (minutes)", "In roster", "Actions"], rows)}
        <div class="section-title su-row">${t("Weekly roster")}<span class="grow"></span><button class="btn text" data-act="su-ro-reset" data-b="${b}">${t("Reset roster")}</button></div>${suPills("shifts", b)}
        <p class="muted set-intro">${t("Change a cell to save it.")}</p><div class="su-roster">${dataTable(["Employee", ...SU_DOW, "Weekly hours"], roster)}</div>` });
  },
});
document.addEventListener("change", (e) => {
  const el = e.target.closest?.("[data-su-roster]"); if (!el) return;
  if (!isHR()) { toast(t("Only HR can change settings"), true); render(); return; }
  ((S.roster ||= {})[el.dataset.suRoster] ||= {})[el.dataset.d] = el.value;
  suDone("Roster saved");
});
registerActions({
  "su-sh-edit": (el) => {
    if (!suOk() || !S.time?.shifts) return;
    const s = S.time.shifts.find((x) => x.id === el.dataset.id), days = s ? s.days : [0, 1, 2, 3, 4];
    suForm(s ? "Edit shift" : "Add shift", `${field("Shift name", `<input name="name" maxlength="60" value="${esc(s?.name)}">`, true)}
      ${field("Branch", `<select name="branch">${opts([["", "All branches"], ...suBrs().map((k) => [k, BRANCHES[k].name])], s?.branch || "", false)}</select>`)}
      <div class="field"><label>${t("Working days")}<i>*</i></label><div class="su-days">${SU_DOW.map((d, i) => `<label class="set-check"><input type="checkbox" name="day" value="${i}" ${days.includes(i) ? "checked" : ""}> ${t(d)}</label>`).join("")}</div></div>
      <div class="row2">${field("Start", `<input type="time" name="start" value="${esc(s?.start || "08:00")}">`, true)}${field("End", `<input type="time" name="end" value="${esc(s?.end || "16:00")}">`, true)}</div>
      ${field("Grace (minutes)", suNumIn("grace", s?.grace ?? 15, 'min="0" max="120" step="1"'), true)}`, (f, h) => {
      h.need("name", "Shift name"); h.need("start", "Start"); h.need("end", "End");
      const ds = $$('input[name="day"]:checked', f).map((x) => +x.value);
      if (!ds.length) h.bad("day", t("Choose at least one day"));
      if (h.v("start") && h.v("start") === h.v("end")) h.bad("end", t("Start and end can't be the same"));
      const g = Number(h.v("grace")); if (h.v("grace") === "" || !Number.isInteger(g) || g < 0 || g > 120) h.bad("grace", t("Enter minutes from 0 to 120"));
      if (h.v("name") && suByName(S.time.shifts, h.v("name"), s?.id)) h.bad("name", t("A record with this name already exists"));
      if (h.errors.length) return false;
      const d = { name: h.v("name"), days: ds, start: h.v("start"), end: h.v("end"), grace: g, branch: h.v("branch") };
      if (s) Object.assign(s, d); else S.time.shifts.push({ id: uid("sh"), ...d });
      suDone("Shift saved");
    });
  },
  "su-sh-del": (el) => {
    if (!suOk() || !S.time?.shifts) return;
    const i = S.time.shifts.findIndex((x) => x.id === el.dataset.id); if (i < 0) return;
    if (i === 0) return toast(t("The attendance shift can't be deleted"), true);
    const s = S.time.shifts[i];
    suConfirmDelete(`${s.name}. ${suRosterUses(s.id) ? t("Roster cells using it go back to the default.") : ""}`, () => {
      S.time.shifts.splice(i, 1);
      Object.values(S.roster || {}).forEach((m) => Object.keys(m || {}).forEach((d) => { if (m[d] === s.id) delete m[d]; }));
      suDone("Shift deleted");
    });
  },
  "su-ro-reset": (el) => { if (!suOk()) return; const b = el.dataset.b;
    confirmModal({ title: esc(t("Reset roster")), text: esc(suBrName(b)), okLabel: t("Reset"), okClass: "danger",
      onOk: () => { Object.keys(USERS).filter((u) => suBrOf(u) === b).forEach((u) => delete S.roster[u]); suDone("Roster reset to the shift defaults"); } }); },
});

/* ===================================================================== */
/* Air Ticket Policies                                                    */
/* ===================================================================== */
const suAirUsed = (name) => (S.requests || []).filter((r) => r.type === "airticket" && r.fields?.policy === name);
registerSettingsSection("airtickets", {
  label: "Air Ticket Policies",
  render: () => {
    suApplyAll();
    const rows = Object.entries(AIR_POLICIES).map(([k, p]) => {
      const custom = !SU_BASE_AIR[k], edited = !custom && S.airPolicyOverrides[k];
      return [`<b>${esc(t(k))}</b>`, money(p.amount), p.slices.map((s) => esc(s)).join("<br>"), custom ? suChip("s-info", "Custom") : edited ? suChip("s-pending", "Edited") : suChip("s-waiting", "Default"), suAirUsed(k).length,
        suLinks([["su-air-edit", "Edit", { k }], custom ? ["su-air-del", "Delete", { k }, "danger-link"] : edited ? ["su-air-reset", "Reset", { k }] : null])];
    });
    return classicCard({ title: "Air Ticket Policies", actions: `<button class="btn primary" data-act="su-air-edit">${ic("plus")} ${t("Add policy")}</button>`,
      intro: `<p class="muted set-intro">${t("Changes apply to new air ticket requests; requests already submitted keep their amount.")}</p>`,
      body: dataTable(["Policy", "Amount per ticket", "Eligible slices", "Status", "Used in requests", "Actions"], rows) });
  },
});
registerActions({
  "su-air-edit": (el) => {
    if (!suOk()) return; suApplyAll();
    const k = el.dataset.k, p = k ? AIR_POLICIES[k] : null;
    suForm(p ? "Edit air ticket policy" : "Add policy", `${field("Policy name", `<input name="name" maxlength="60" value="${esc(k || "")}" ${p ? "disabled" : ""}>`, true)}
      ${field("Amount per ticket", suNumIn("amount", p?.amount ?? "", 'min="1" step="1"'), true)}
      ${field("Eligible slices", `<textarea name="slices" rows="4">${esc((p?.slices || []).join("\n"))}</textarea>`, true, esc(t("One slice per line")))}`, (f, h) => {
      const name = p ? k : h.v("name");
      if (!p) { h.need("name", "Policy name"); if (name && Object.keys(AIR_POLICIES).some((x) => x.toLowerCase() === name.toLowerCase())) h.bad("name", t("A record with this name already exists")); }
      const amount = Number(h.v("amount")); if (!(amount > 0)) h.bad("amount", t("Enter an amount more than 0"));
      const slices = f.elements.slices.value.split("\n").map((s) => s.trim()).filter(Boolean);
      if (!slices.length) h.bad("slices", t("Add at least one slice"));
      if (h.errors.length) return false;
      S.airPolicyOverrides[name] = { amount, slices }; suApplyStatutory(); suDone("Policy saved");
    });
  },
  "su-air-reset": (el) => { if (!suOk()) return; delete S.airPolicyOverrides[el.dataset.k]; suApplyStatutory(); suDone("Policy reset to default"); },
  "su-air-del": (el) => { const k = el.dataset.k; if (!suOk() || SU_BASE_AIR[k]) return;
    if (suAirUsed(k).some((r) => ["Pending", "Request to Cancel"].includes(r.status))) return toast(t("Requests using it are still open"), true);
    suConfirmDelete(k, () => { delete S.airPolicyOverrides[k]; suApplyStatutory(); suDone("Policy deleted"); }); },
});

/* ===================================================================== */
/* Document Categories                                                    */
/* ===================================================================== */
const suAllDocs = () => [...(S.companyDocs || []).map((d) => ({ empId: d.empId, type: d.type, number: d.number, expiry: d.expiry, src: "Company documents" })),
  ...(S.empDocs || []).map((d) => ({ empId: d.empId, type: d.name, number: d.number, expiry: d.expiry, src: "Employee profile" }))];
const suCatUse = (c) => (c.kind === "Letter" ? (S.letterTemplates || []).filter((x) => x.category === c.name).length : suAllDocs().filter((d) => (c.types || []).includes(d.type)).length);
registerSettingsSection("doccategories", {
  label: "Document Categories",
  render: (q) => {
    suEnsure();
    const kind = q.kind === "Document" ? "Document" : "Letter";
    const rows = S.docCategories.filter((c) => c.kind === kind).map((c) => [`<b>${esc(t(c.name))}</b>`, esc(t(c.desc || "")), ...(kind === "Document" ? [esc((c.types || []).map((x) => t(x)).join(", ") || "—")] : []),
      `${suCatUse(c)} ${t(kind === "Letter" ? "templates" : "documents")}`, c.builtin ? suChip("s-waiting", "Built-in") : suChip("s-info", "Custom"),
      suLinks([["su-dc-edit", "Edit", { id: c.id }], ["su-dc-del", "Delete", { id: c.id }, "danger-link"]])]);
    return classicCard({ title: "Document Categories", actions: `<button class="btn primary" data-act="su-dc-edit" data-kind="${kind}">${ic("plus")} ${t("Add category")}</button>`,
      tabs: [{ label: "Letter categories", href: "#/settings?sec=doccategories&kind=Letter", on: kind === "Letter" }, { label: "Document categories", href: "#/settings?sec=doccategories&kind=Document", on: kind === "Document" }],
      intro: kind === "Letter" ? `<p class="muted set-intro">${t("Letter templates in this demo pick from Positive, Neutral and Negative; categories you add are kept here for the walkthrough.")}</p>` : "",
      body: dataTable(["Name", "Description", ...(kind === "Document" ? ["Document types"] : []), "Used by", "Type", "Actions"], rows) });
  },
});
registerActions({
  "su-dc-edit": (el) => {
    if (!suOk()) return; suEnsure();
    const c = S.docCategories.find((x) => x.id === el.dataset.id), kind = c ? c.kind : el.dataset.kind === "Document" ? "Document" : "Letter";
    suForm(c ? "Edit category" : "Add category", `${field("Name", `<input name="name" maxlength="40" value="${esc(c?.name)}" ${c?.builtin ? "disabled" : ""}>`, true)}
      ${field("Kind", `<select name="kind" disabled>${opts([["Letter", "Letter"], ["Document", "Document"]], kind, false)}</select>`)}
      ${field("Description", `<input name="desc" maxlength="160" value="${esc(c?.desc)}">`)}
      ${kind === "Document" ? field("Document types", `<input name="types" maxlength="300" value="${esc((c?.types || []).join(", "))}">`, false, esc(t("Comma-separated, e.g. Passport, Work Permit"))) : ""}`, (f, h) => {
      const name = c?.builtin ? c.name : h.v("name");
      if (!c?.builtin) h.need("name", "Name");
      if (name && suByName(S.docCategories, name, c?.id, (x) => x.kind === kind)) h.bad("name", t("A record with this name already exists"));
      if (h.errors.length) return false;
      const d = { name, kind, desc: h.v("desc"), types: kind === "Document" ? [...new Set(h.v("types").split(",").map((s) => s.trim()).filter(Boolean))] : [] };
      if (c) Object.assign(c, d); else S.docCategories.push({ id: uid("dc"), builtin: false, ...d });
      suDone("Category saved");
    });
  },
  "su-dc-del": (el) => { const c = S.docCategories.find((x) => x.id === el.dataset.id); if (!c || !suOk()) return;
    if (c.kind === "Letter" && suCatUse(c)) return toast(t("Letter templates use this category"), true);
    suConfirmDelete(c.name, () => { S.docCategories = S.docCategories.filter((x) => x !== c); suDone("Category deleted"); }); },
});

/* ===================================================================== */
/* Evaluation Settings                                                    */
/* ===================================================================== */
registerSettingsSection("evalsettings", {
  label: "Evaluation Settings",
  render: () => {
    suEnsure();
    const E = S.evalSettings, P = S.perf;
    const scale = `<form class="form su-card" id="suEvalForm" onsubmit="return false"><div class="su-scale">${[5, 4, 3, 2, 1].map((n) => `<div class="su-scale-row"><span class="su-score">${n}</span>${field("Label", `<input name="l${n}" maxlength="40" value="${esc(E.labels[n])}">`, true)}</div>`).join("")}</div>
      <div class="section-title">${t("Default weights for new templates")}</div><div class="row2">${field("Objectives %", suNumIn("objWeight", E.objWeight, 'min="0" max="100" step="1"'), true)}${field("General factors %", suNumIn("factorWeight", E.factorWeight, 'min="0" max="100" step="1"'), true)}</div>
      <div class="su-row"><button class="btn primary" data-act="su-ev-save">${t("Save")}</button><button class="btn text" data-act="su-ev-reset">${t("Reset labels")}</button></div></form>`;
    const perf = P ? `${dataTable(["Evaluation templates", "Objectives weight", "General factors weight", "Factors"], (P.templates || []).map((x) => [`<b>${esc(t(x.name))}</b>`, `${x.objWeight}%`, `${x.factorWeight}%`, esc((x.factors || []).map((f) => t(f)).join(", "))]))}
      <div class="section-title">${t("General factors")}</div>${dataTable(["Name", "Description"], (P.factors || []).map((f) => [`<b>${esc(t(f.name))}</b>`, esc(t(f.desc || ""))]))}` : `<div class="info">${t("Performance data isn't loaded yet. Open Performance once to create the sample templates.")}</div>`;
    return classicCard({ title: "Evaluation Settings", actions: suGoBtn("performance", "", "Open Performance"),
      intro: `<div class="banner info">${ic("info")}<span>${t("The performance module uses its own built-in weights (per template, 70 / 30 by default) and rating labels; the labels and default weights saved here are stored for the walkthrough.")}</span></div>`,
      body: `<div class="section-title">${t("Rating scale")}</div>${scale}<div class="section-title">${t("Evaluation templates")}</div>${perf}` });
  },
});
registerActions({
  "su-ev-save": () => {
    if (!suOk()) return; const f = $("#suEvalForm"), h = formErrors(f);
    [5, 4, 3, 2, 1].forEach((n) => h.need(`l${n}`, "Label"));
    const o = Number(h.v("objWeight")), g = Number(h.v("factorWeight"));
    if (h.v("objWeight") === "" || !Number.isInteger(o) || o < 0 || o > 100) h.bad("objWeight", t("Enter a rate from 0 to 100"));
    if (h.v("factorWeight") === "" || !Number.isInteger(g) || g < 0 || g > 100) h.bad("factorWeight", t("Enter a rate from 0 to 100"));
    else if (o + g !== 100) h.bad("factorWeight", t("Weights must add up to 100"));
    if (h.errors.length) return;
    S.evalSettings = { labels: Object.fromEntries([5, 4, 3, 2, 1].map((n) => [n, h.v(`l${n}`)])), objWeight: o, factorWeight: g };
    suDone("Evaluation settings saved");
  },
  "su-ev-reset": () => { if (!suOk()) return; delete S.evalSettings; suEnsure(); suDone("Evaluation settings saved"); },
});

/* ===================================================================== */
/* Bank Accounts                                                          */
/* ===================================================================== */
const SU_IBAN_LEN = { EG: 29, SA: 24, IQ: 23 };
const suMask = (iban) => `${iban.slice(0, 4)} •••• •••• ${iban.slice(-4)}`;
const suBrCurrencies = (b) => [BRANCHES[b].currency, ...(BRANCHES[b].secondCurrency ? [BRANCHES[b].secondCurrency] : [])];
registerSettingsSection("bankaccounts", {
  label: "Bank Accounts",
  render: (q) => {
    suEnsure();
    const b = BRANCHES[q.b] ? q.b : "";
    const rows = S.companyBanks.filter((x) => !b || x.branch === b).map((x) => [`${suFlag(x.branch)} ${esc(suBrName(x.branch))}`, `<b>${esc(x.bank)}</b>`, esc(x.accountName), `<code class="su-iban">${esc(suMask(x.iban))}</code>`, esc(x.currency), esc(t(x.purpose)),
      x.primary ? suChip("s-approved", "Primary") : "—", suLinks([["su-bk-edit", "Edit", { id: x.id }], !x.primary && x.purpose === "Payroll" ? ["su-bk-primary", "Make primary", { id: x.id }] : null, ["su-bk-del", "Delete", { id: x.id }, "danger-link"]])]);
    return classicCard({ title: "Bank Accounts", actions: `<button class="btn primary" data-act="su-bk-edit">${ic("plus")} ${t("Add bank account")}</button>`,
      intro: `<p class="muted set-intro">${t("Company accounts that salaries are paid from. IBANs are masked on screen; sample numbers only.")}</p>${suPills("bankaccounts", b, true)}`,
      body: dataTable(["Branch", "Bank", "Account name", "IBAN", "Currency", "Purpose", "Primary", "Actions"], rows) });
  },
});
// One primary payroll account per branch and currency.
function suFixPrimary(acc) {
  if (acc?.primary) S.companyBanks.forEach((x) => { if (x !== acc && x.branch === acc.branch && x.currency === acc.currency) x.primary = false; });
  for (const b of suBrs()) for (const c of suBrCurrencies(b)) {
    const pay = S.companyBanks.filter((x) => x.branch === b && x.currency === c && x.purpose === "Payroll");
    if (pay.length && !pay.some((x) => x.primary)) pay[0].primary = true;
  }
  S.companyBanks.forEach((x) => { if (x.purpose !== "Payroll") x.primary = false; });
}
registerActions({
  "su-bk-edit": (el) => {
    if (!suOk()) return; suEnsure();
    const x = S.companyBanks.find((y) => y.id === el.dataset.id);
    suForm(x ? "Edit bank account" : "Add bank account", `<div class="row2">${field("Branch", `<select name="branch">${opts(suBrs().map((k) => [k, BRANCHES[k].name]), x?.branch || curBranch().code, false)}</select>`, true)}
      ${field("Currency", `<select name="currency">${opts(["EGP", "SAR", "IQD", "USD"], x?.currency || curBranch().currency, false)}</select>`, true)}</div>
      ${field("Bank", `<input name="bank" maxlength="80" value="${esc(x?.bank)}">`, true)}${field("Account name", `<input name="accountName" maxlength="100" value="${esc(x?.accountName)}">`, true)}
      ${field("IBAN", `<input name="iban" maxlength="40" autocomplete="off" placeholder="${x ? esc(suMask(x.iban)) : "IQ00 0000 0000 0000 0000 000"}">`, !x, x ? esc(t("Leave blank to keep the current IBAN")) : "")}
      <div class="row2">${field("Purpose", `<select name="purpose">${opts(["Payroll", "General"], x?.purpose || "Payroll", false)}</select>`, true)}<label class="set-check su-check-pad"><input type="checkbox" name="primary" ${x?.primary ? "checked" : ""}> ${t("Primary")}</label></div>`, (f, h) => {
      const b = h.v("branch"), cur = h.v("currency");
      h.need("bank", "Bank"); h.need("accountName", "Account name");
      if (!suBrCurrencies(b).includes(cur)) h.bad("currency", `${t("Currency doesn't match the branch")} (${suBrCurrencies(b).join(" / ")})`);
      const raw = h.v("iban").replace(/\s+/g, "").toUpperCase();
      if (!x && !raw) h.need("iban", "IBAN");
      const iban = raw || x?.iban || "";
      if (raw && !/^[A-Z0-9]+$/.test(raw)) h.bad("iban", t("Letters and numbers only"));
      else if (iban && iban.slice(0, 2) !== b) h.bad("iban", `${t("The IBAN must start with the branch's country code")} (${b})`);
      else if (iban && iban.length !== SU_IBAN_LEN[b]) h.bad("iban", `${t("IBAN length for this country")}: ${SU_IBAN_LEN[b]} ${t("characters")}`);
      if (h.errors.length) return false;
      const d = { branch: b, currency: cur, bank: h.v("bank"), accountName: h.v("accountName"), iban, purpose: h.v("purpose"), primary: f.elements.primary.checked && h.v("purpose") === "Payroll" };
      let acc = x; if (x) Object.assign(x, d); else S.companyBanks.push(acc = { id: uid("bk"), ...d });
      suFixPrimary(acc); suDone("Bank account saved");
    });
  },
  "su-bk-primary": (el) => { const x = S.companyBanks.find((y) => y.id === el.dataset.id); if (!x || !suOk()) return; x.primary = true; suFixPrimary(x); suDone("Primary payroll account updated"); },
  "su-bk-del": (el) => { const x = S.companyBanks.find((y) => y.id === el.dataset.id); if (!x || !suOk()) return;
    suConfirmDelete(`${x.bank} · ${suMask(x.iban)}`, () => { S.companyBanks = S.companyBanks.filter((y) => y !== x); suFixPrimary(null); suDone("Bank account deleted"); }); },
});

/* ===================================================================== */
/* Settings pages that live in other modules: summary + link              */
/* ===================================================================== */
function suLinked(title, rows, headers, buttons, emptyNote) {
  return classicCard({ title, actions: buttons, intro: `<p class="muted set-intro">${t("This page lives in its own module. Summary of what is set up:")}</p>`,
    body: rows ? dataTable(headers, rows) : `<div class="info">${t(emptyNote || "No data yet. Open the page once to load its sample data.")}</div>` });
}
registerSettingsSection("geolocset", { label: "Geolocations", render: () => suLinked("Geolocations",
  S.geolocations && S.geolocations.map((g) => [`<b>${esc(g.name)}</b>`, BRANCHES[g.branch] ? `${suFlag(g.branch)} ${esc(suBrName(g.branch))}` : "—", g.radius, esc(g.wifi || "—"), (g.employees || []).length]),
  ["Name", "Branch", "Radius (m)", "Wi-Fi", "Employees"], suGoBtn("geolocations", "", "Open Geolocations")) });
registerSettingsSection("discrules", { label: "Disciplinary Rules", render: () => suLinked("Disciplinary Rules",
  S.discRules && S.discRules.map((r) => [`<b>${esc(t(r.name))}</b>`, esc((r.ladder || []).join(" → ")), r.dropMonths ?? "—"]),
  ["Rule", "Penalty ladder", "Drops after (months)"], suGoBtn("disciplinary", "tab=rules", "Open Disciplinary Rules")) });
registerSettingsSection("wftemplates", { label: "Workflow Templates", render: () => suLinked("Workflow Templates",
  S.wfTemplates && S.wfTemplates.map((w) => [`<b>${esc(t(w.name))}</b>`, esc(t(w.category)), (w.tasks || []).length, esc(userName(w.createdBy) || "—")]),
  ["Name", "Category", "Tasks", "Added by"], suGoBtn("workflows", "", "Open Workflow Templates")) });
registerSettingsSection("lettertemplates", { label: "Letter Templates", render: () => suLinked("Letter Templates",
  S.letterTemplates && S.letterTemplates.map((x) => [`<b>${esc(t(x.name))}</b>`, esc(t(x.category)), [x.bodyEn ? "EN" : "", x.bodyAr ? "AR" : ""].filter(Boolean).join(" + "), t(x.selfService ? "Yes" : "No")]),
  ["Name", "Category", "Languages", "Self-service"], suGoBtn("documents", "tab=templates", "Open Letter Templates")) });
registerSettingsSection("apikeys", { label: "API Keys & Webhooks", render: () => {
  const keys = (S.apiKeys || []).map((k) => [`<b>${esc(k.name)}</b><small class="muted su-sub">${esc(k.prefix)}…${esc(k.last4)}</small>`, esc((k.scopes || []).join(", ")), fmtDate(k.expires), k.revoked ? suChip("s-rejected", "Revoked") : suChip("s-approved", "Active")]);
  const hooks = (S.webhooks || []).map((w) => [`<code>${esc(w.url)}</code>`, esc((w.events || []).join(", ")), w.active ? suChip("s-approved", "Active") : suChip("s-waiting", "Inactive")]);
  return classicCard({ title: "API Keys & Webhooks", actions: `${suGoBtn("integrations", "tab=keys", "Open API keys")}${suGoBtn("integrations", "tab=hooks", "Open webhooks")}`,
    intro: `<p class="muted set-intro">${t("This page lives in its own module. Summary of what is set up:")}</p>`,
    body: `<div class="section-title">${t("API key")}</div>${dataTable(["Name", "Scopes", "Expires", "Status"], keys)}<div class="section-title">${t("Webhook URL")}</div>${dataTable(["Webhook URL", "Events", "Status"], hooks)}` });
} });

/* ===================================================================== */
/* Extra reports                                                          */
/* ===================================================================== */
const suDocState = (exp) => { const d = daysBetween(todayIso(), exp); return d < 0 ? "Expired" : d <= 30 ? "Expires soon" : "Due in 90 days"; };
const suExpKpis = (rows, iDays) => `<div class="kpis"><div class="kpi"><small>${t("Expired")}</small><b>${rows.filter((r) => r[iDays] < 0).length}</b></div><div class="kpi"><small>${t("Expires soon")} (≤ 30)</small><b>${rows.filter((r) => r[iDays] >= 0 && r[iDays] <= 30).length}</b></div><div class="kpi"><small>${t("Total")}</small><b>${rows.length}</b></div></div>`;
const suTermDate = (u) => { const e = S.employment?.[u]; return e?.status === "Terminated" ? String(e.terminationDate || e.date || e.lastDay || e.on || "").slice(0, 10) : ""; };
Object.assign(REPORTS, {
  su_contracts: { title: "Contract expiries", desc: "Employment contracts that expired or end in the next 90 days.", branch: true, build: (f) => {
    suEnsure();
    const rows = suAllDocs().filter((d) => d.type === "Employment Contract" && d.expiry && USERS[d.empId] && inBr(d.empId, f) && empStatus(d.empId) !== "Terminated" && daysBetween(todayIso(), d.expiry) <= 90)
      .sort((a, b) => a.expiry.localeCompare(b.expiry)).map((d) => [userName(d.empId), t(branchOf(d.empId).name), d.number || "—", t(d.src), fmtDate(d.expiry), daysBetween(todayIso(), d.expiry), t(suDocState(d.expiry))]);
    return { headers: ["Employee", "Branch", "Contract number", "Source", "Expiry date", "Days left", "Status"], rows, chart: suExpKpis(rows, 5) }; } },
  su_docexp: { title: "Document expiries by branch", desc: "IDs, passports, permits and contracts that expired or expire in the next 60 days.", branch: true, build: (f) => {
    const list = suAllDocs().filter((d) => d.expiry && USERS[d.empId] && inBr(d.empId, f) && empStatus(d.empId) !== "Terminated" && daysBetween(todayIso(), d.expiry) <= 60).sort((a, b) => a.expiry.localeCompare(b.expiry));
    const rows = list.map((d) => [t(branchOf(d.empId).name), userName(d.empId), t(d.type), d.number || "—", fmtDate(d.expiry), daysBetween(todayIso(), d.expiry), t(suDocState(d.expiry))]);
    const by = {}; list.forEach((d) => { const k = t(branchOf(d.empId).name); by[k] = (by[k] || 0) + 1; });
    return { headers: ["Branch", "Employee", "Document type", "Number", "Expiry date", "Days left", "Status"], rows, chart: rows.length ? bars(Object.entries(by)) : "" }; } },
  su_movement: { title: "Headcount movement by month", desc: "Joiners, leavers and month-end headcount for the last 12 months.", branch: true, build: (f) => {
    const people = Object.keys(USERS).filter((u) => inBr(u, f)), td = today(), rows = [];
    for (let i = 11; i >= 0; i--) {
      const d = new Date(td.getFullYear(), td.getMonth() - i, 1), ym = isoDate(d).slice(0, 7), end = isoDate(new Date(d.getFullYear(), d.getMonth() + 1, 0));
      const joiners = people.filter((u) => (USERS[u].joined || "").slice(0, 7) === ym).length, leavers = people.filter((u) => suTermDate(u).slice(0, 7) === ym).length;
      const head = people.filter((u) => (USERS[u].joined || "") <= end && !(suTermDate(u) && suTermDate(u) <= end)).length;
      rows.push([`${t(MONTHS[d.getMonth()])} ${d.getFullYear()}`, joiners, leavers, head]);
    }
    return { headers: ["Month", "Joiners", "Leavers", "Headcount at month end"], rows, chart: bars(rows.map((r) => [r[0], r[3]])) }; } },
  su_absence: { title: "Absence rate by department", desc: "Absent workdays out of scheduled workdays, last 30 days (from Time Management).", branch: true, build: (f) => {
    if (typeof tmDay !== "function" || !S.time) return { headers: ["Department"], rows: [[t("Time Management isn't loaded")]] };
    const by = {};
    Object.keys(USERS).filter((u) => inBr(u, f) && empStatus(u) === "Active").forEach((u) => {
      const x = (by[USERS[u].dept] ||= { sched: 0, abs: 0, people: 0 }); x.people++;
      for (let i = 30; i >= 1; i--) { const day = tmDay(u, relIso(-i)); if (!day || ["Day Off", "Holiday", "Not Started"].includes(day.status)) continue; x.sched++; if (day.status === "Absent") x.abs++; }
    });
    const rows = Object.entries(by).sort().map(([d, x]) => [t(d), x.people, x.sched, x.abs, `${x.sched ? ((x.abs / x.sched) * 100).toFixed(1) : "0.0"}%`]);
    return { headers: ["Department", "Employees", "Scheduled workdays", "Absent days", "Absence rate"], rows, chart: bars(rows.map((r) => [r[0], +parseFloat(r[4]).toFixed(1)]), "%") }; } },
  su_otcost: { title: "Overtime cost by branch", desc: "Approved overtime hours and amounts per branch, in each branch's currency.", build: () => {
    const by = {}; suBrs().forEach((b) => (by[b] = { n: 0, h: 0, a: 0, p: new Set() }));
    (S.requests || []).filter((r) => r.type === "overtime" && r.status === "Approved" && USERS[r.empId]).forEach((r) => { const x = by[suBrOf(r.empId)]; if (!x) return; x.n++; x.h += +r.fields.hours || 0; x.a += +r.fields.amount || 0; x.p.add(r.empId); });
    const rows = suBrs().map((b) => [t(BRANCHES[b].name), by[b].p.size, by[b].n, +by[b].h.toFixed(2), money(by[b].a, BRANCHES[b].currency)]);
    return { headers: ["Branch", "Employees", "Requests", "Hours", "Amount"], rows, chart: bars(rows.map((r) => [r[0], r[3]]), " h") }; } },
  su_backlog: { title: "Approval backlog age", desc: "Pending requests and how long they have waited at the current approver.", build: () => {
    const bucket = (d) => (d <= 2 ? "0–2 days" : d <= 7 ? "3–7 days" : d <= 14 ? "8–14 days" : "Over 14 days");
    const list = (S.requests || []).filter((r) => r.status === "Pending" && typeof currentStep === "function" && currentStep(r)).map((r) => {
      const s = currentStep(r), since = s.receivedAt || r.createdAt, age = Math.max(0, Math.floor((now() - since) / DAY));
      return [r.serial, typeLabel(r.type), userName(r.empId), userName(s.userId), fmtDate(since), age, t(bucket(age))];
    }).sort((a, b) => b[5] - a[5]);
    const cnt = ["0–2 days", "3–7 days", "8–14 days", "Over 14 days"].map((k) => [t(k), list.filter((r) => r[6] === t(k)).length]);
    return { headers: ["Serial Number", "Type", "Employee", "Current approver", "Waiting since", "Age (days)", "Age"], rows: list, chart: bars(cnt) }; } },
  su_mix: { title: "Gender & nationality mix", desc: "Active employees by nationality and gender.", branch: true, build: (f) => {
    const by = {};
    Object.keys(USERS).filter((u) => inBr(u, f) && empStatus(u) !== "Terminated").forEach((u) => { const x = (by[USERS[u].nationality || "—"] ||= { Male: 0, Female: 0 }); x[USERS[u].gender === "Female" ? "Female" : "Male"]++; });
    const rows = Object.entries(by).sort((a, b) => b[1].Male + b[1].Female - a[1].Male - a[1].Female).map(([n, x]) => [t(n), x.Male, x.Female, x.Male + x.Female]);
    const tot = rows.reduce((a, r) => [a[0] + r[1], a[1] + r[2]], [0, 0]);
    return { headers: ["Nationality", "Male", "Female", "Total"], rows,
      chart: `<div class="kpis"><div class="kpi"><small>${t("Male")}</small><b>${tot[0]}</b></div><div class="kpi"><small>${t("Female")}</small><b>${tot[1]}</b></div></div>${bars(rows.map((r) => [r[0], r[3]]))}` }; } },
  su_certs: { title: "Certifications expiring", desc: "Medical licenses and clinical certificates that expired or expire in the next 90 days.", branch: true, build: (f) => {
    suEnsure();
    const list = [...(S.certifications || []).map((c) => ({ empId: c.empId, name: c.name, number: c.number, expiry: c.expiry })), ...suAllDocs().filter((d) => /licen|certif/i.test(d.type)).map((d) => ({ empId: d.empId, name: d.type, number: d.number, expiry: d.expiry }))]
      .filter((c) => c.expiry && USERS[c.empId] && inBr(c.empId, f) && empStatus(c.empId) !== "Terminated" && daysBetween(todayIso(), c.expiry) <= 90).sort((a, b) => a.expiry.localeCompare(b.expiry));
    const rows = list.map((c) => [userName(c.empId), t(branchOf(c.empId).name), t(USERS[c.empId].title), c.name, c.number || "—", fmtDate(c.expiry), daysBetween(todayIso(), c.expiry), t(suDocState(c.expiry))]);
    return { headers: ["Employee", "Branch", "Job title", "Certificate", "Number", "Expiry date", "Days left", "Status"], rows, chart: suExpKpis(rows, 6) }; } },
});

/* ===================================================================== */
/* Help Center / ZenAcademy (replaces the "support" placeholder)          */
/* ===================================================================== */
// [category, question, steps[]]. Written for this offline demo.
const SU_FAQ = [
  ["Leaves", "How do I request a leave?", ["On the Home page choose Request a Leave (or Approvals & Requests → New request → Time Off).", "Pick the leave type and dates; the days and your remaining balance are calculated for you.", "Submit. It goes to your direct manager; follow it under My Requests."]],
  ["Leaves", "How is my leave balance calculated?", ["Annual leave accrues through the year; Available Balance is what you can use today.", "Up to End of Year shows what you will have by 31 December.", "Each branch has its own entitlements (System Preferences → Leave policies)."]],
  ["Approvals", "How do I approve or reject a request?", ["Open Approvals & Requests; requests waiting for you are on the Pending tab.", "Open a request to see its details and approval chain, then Approve or Reject.", "ZenHR lets you reject without a reason; write one anyway so the employee knows why."]],
  ["Approvals", "How do I change who approves a request type?", ["System Preferences → Approvals → Edit on the request type.", "Add, remove or reorder steps (direct manager, Finance, HR, a named person) and set auto-skip days.", "Save. The new chain applies to requests submitted after the change."]],
  ["Payroll", "How do I run payroll for a month?", ["Payroll → Manage Salaries; review the Pre-Payroll Checks first.", "Calculate, check the salaries, then submit the batch for approval (Finance, then the CEO).", "After approval, send payslips and export the bank file."]],
  ["Payroll", "How do social insurance and tax rates reach payroll?", ["System Preferences → Social Insurance / Income Tax / End of Service hold dated records per branch.", "The record whose effective date has arrived is used the next time salaries are calculated.", "Approved batches keep the amounts they were approved with."]],
  ["People", "How do I onboard a new employee?", ["Employees → Add New Employee and fill in the job details.", "Choose an onboarding workflow template; its tasks are sent to the new hire.", "Follow progress under Workflows; the employee sees a Welcome page with the tasks."]],
  ["People", "How do I terminate or offboard someone?", ["Open the employee profile → Actions → Terminate Employee (note: no approval step).", "Start an offboarding workflow for clearance tasks.", "The end-of-service award follows the branch's End of Service settings."]],
  ["Time", "Why was a lateness deduction applied?", ["Each shift has a start time and grace minutes (System Preferences → Shifts & Schedules).", "Arriving after the grace period deducts part of a day based on the lateness tiers.", "HR can excuse a day on the Attendance Sheet; excused days are not deducted."]],
  ["Settings", "How do I add a custom field to employee profiles?", ["System Preferences → Custom Fields → Add custom field.", "Choose a type (text, number, date or list) and whether it applies to all branches or one country.", "The field appears on the profile under Additional Info."]],
  ["Settings", "How do I switch the interface to Arabic?", ["Use the language button in the bottom bar of this demo (in ZenHR: the top bar).", "Every screen switches to Arabic and right-to-left.", "Letters and notification templates have separate English and Arabic wording."]],
];
const SU_COURSES = [
  { id: "emp", title: "ZenHR basics for employees", lessons: ["Find your way around the Home page", "Request a leave", "Read your payslip", "Generate an HR letter"] },
  { id: "mgr", title: "Approvals for managers", lessons: ["Where approvals arrive", "Approve or reject with a reason", "Auto-skip and delegation"] },
  { id: "pay", title: "Payroll administrator track", lessons: ["Pre-payroll checks", "Calculate and review salaries", "Batch approvals", "Payslips and the bank file"] },
  { id: "adm", title: "HR admin setup", lessons: ["Company structure and work locations", "Leave and loan policies", "Statutory values per branch", "Users and roles"] },
];
Object.assign(AR, {
  "How do I request a leave?": "كيف أطلب إجازة؟", "On the Home page choose Request a Leave (or Approvals & Requests → New request → Time Off).": "من الصفحة الرئيسية اختر طلب إجازة (أو الموافقات والطلبات ← طلب جديد ← إجازة).",
  "Pick the leave type and dates; the days and your remaining balance are calculated for you.": "اختر نوع الإجازة والتواريخ؛ تُحسب الأيام ورصيدك المتبقي تلقائياً.", "Submit. It goes to your direct manager; follow it under My Requests.": "أرسل الطلب. يذهب إلى مديرك المباشر؛ تابعه في طلباتي.",
  "How is my leave balance calculated?": "كيف يُحسب رصيد إجازتي؟", "Annual leave accrues through the year; Available Balance is what you can use today.": "تُستحق الإجازة السنوية على مدار العام؛ الرصيد المتاح هو ما يمكنك استخدامه اليوم.",
  "Up to End of Year shows what you will have by 31 December.": "حتى نهاية العام يوضح ما سيكون لديك بحلول 31 ديسمبر.", "Each branch has its own entitlements (System Preferences → Leave policies).": "لكل فرع استحقاقاته (إعدادات النظام ← سياسات الإجازات).",
  "How do I approve or reject a request?": "كيف أوافق على طلب أو أرفضه؟", "Open Approvals & Requests; requests waiting for you are on the Pending tab.": "افتح الموافقات والطلبات؛ الطلبات التي تنتظرك في تبويب قيد الانتظار.",
  "Open a request to see its details and approval chain, then Approve or Reject.": "افتح الطلب لرؤية تفاصيله وسلسلة الموافقات، ثم وافق أو ارفض.", "ZenHR lets you reject without a reason; write one anyway so the employee knows why.": "يسمح ZenHR بالرفض دون سبب؛ اكتب سبباً على أي حال ليعرف الموظف.",
  "How do I change who approves a request type?": "كيف أغيّر من يوافق على نوع طلب؟", "System Preferences → Approvals → Edit on the request type.": "إعدادات النظام ← الموافقات ← تعديل على نوع الطلب.",
  "Add, remove or reorder steps (direct manager, Finance, HR, a named person) and set auto-skip days.": "أضف أو احذف أو رتّب الخطوات (المدير المباشر، المالية، الموارد البشرية، شخص محدد) وحدد أيام التخطي التلقائي.",
  "Save. The new chain applies to requests submitted after the change.": "احفظ. تنطبق السلسلة الجديدة على الطلبات المقدمة بعد التغيير.",
  "How do I run payroll for a month?": "كيف أشغّل رواتب شهر؟", "Payroll → Manage Salaries; review the Pre-Payroll Checks first.": "الرواتب ← إدارة الرواتب؛ راجع فحوصات ما قبل الرواتب أولاً.",
  "Calculate, check the salaries, then submit the batch for approval (Finance, then the CEO).": "احسب، راجع الرواتب، ثم أرسل الدفعة للموافقة (المالية ثم الرئيس التنفيذي).", "After approval, send payslips and export the bank file.": "بعد الموافقة أرسل قسائم الرواتب وصدّر ملف البنك.",
  "How do social insurance and tax rates reach payroll?": "كيف تصل نسب التأمينات والضرائب إلى الرواتب؟", "System Preferences → Social Insurance / Income Tax / End of Service hold dated records per branch.": "إعدادات النظام ← التأمينات الاجتماعية / ضريبة الدخل / نهاية الخدمة تحتوي سجلات مؤرخة لكل فرع.",
  "The record whose effective date has arrived is used the next time salaries are calculated.": "يُستخدم السجل الذي حلّ تاريخ سريانه عند احتساب الرواتب التالي.", "Approved batches keep the amounts they were approved with.": "الدفعات المعتمدة تحتفظ بالمبالغ التي اعتُمدت بها.",
  "How do I onboard a new employee?": "كيف أُعيّن موظفاً جديداً؟", "Employees → Add New Employee and fill in the job details.": "الموظفون ← إضافة موظف جديد وأدخل تفاصيل الوظيفة.",
  "Choose an onboarding workflow template; its tasks are sent to the new hire.": "اختر قالب سير عمل التعيين؛ تُرسل مهامه للموظف الجديد.", "Follow progress under Workflows; the employee sees a Welcome page with the tasks.": "تابع التقدم في سير العمل؛ يرى الموظف صفحة ترحيب بالمهام.",
  "How do I terminate or offboard someone?": "كيف أنهي خدمة موظف؟", "Open the employee profile → Actions → Terminate Employee (note: no approval step).": "افتح ملف الموظف ← الإجراءات ← إنهاء خدمة الموظف (ملاحظة: بدون خطوة موافقة).",
  "Start an offboarding workflow for clearance tasks.": "ابدأ سير عمل إنهاء الخدمة لمهام إخلاء الطرف.", "The end-of-service award follows the branch's End of Service settings.": "تتبع مكافأة نهاية الخدمة إعدادات نهاية الخدمة للفرع.",
  "Why was a lateness deduction applied?": "لماذا طُبّق خصم تأخير؟", "Each shift has a start time and grace minutes (System Preferences → Shifts & Schedules).": "لكل وردية وقت بداية ودقائق سماح (إعدادات النظام ← الورديات والجداول).",
  "Arriving after the grace period deducts part of a day based on the lateness tiers.": "الوصول بعد فترة السماح يخصم جزءاً من يوم حسب شرائح التأخير.", "HR can excuse a day on the Attendance Sheet; excused days are not deducted.": "يمكن للموارد البشرية إعفاء يوم من كشف الحضور؛ الأيام المعفاة لا تُخصم.",
  "How do I add a custom field to employee profiles?": "كيف أضيف حقلاً مخصصاً لملفات الموظفين؟", "System Preferences → Custom Fields → Add custom field.": "إعدادات النظام ← الحقول المخصصة ← إضافة حقل مخصص.",
  "Choose a type (text, number, date or list) and whether it applies to all branches or one country.": "اختر النوع (نص، رقم، تاريخ أو قائمة) وهل ينطبق على كل الفروع أو دولة واحدة.", "The field appears on the profile under Additional Info.": "يظهر الحقل في الملف ضمن المعلومات الإضافية.",
  "How do I switch the interface to Arabic?": "كيف أحوّل الواجهة إلى العربية؟", "Use the language button in the bottom bar of this demo (in ZenHR: the top bar).": "استخدم زر اللغة في الشريط السفلي لهذا العرض (في ZenHR: الشريط العلوي).",
  "Every screen switches to Arabic and right-to-left.": "تتحول كل الشاشات إلى العربية ومن اليمين لليسار.", "Letters and notification templates have separate English and Arabic wording.": "للخطابات وقوالب الإشعارات صياغة منفصلة بالإنجليزية والعربية.",
  "ZenHR basics for employees": "أساسيات ZenHR للموظفين", "Find your way around the Home page": "التعرف على الصفحة الرئيسية", "Request a leave": "طلب إجازة", "Read your payslip": "قراءة قسيمة الراتب", "Generate an HR letter": "إنشاء خطاب موارد بشرية",
  "Approvals for managers": "الموافقات للمديرين", "Where approvals arrive": "أين تصل الموافقات", "Approve or reject with a reason": "الموافقة أو الرفض مع سبب", "Auto-skip and delegation": "التخطي التلقائي والتفويض",
  "Payroll administrator track": "مسار مسؤول الرواتب", "Pre-payroll checks": "فحوصات ما قبل الرواتب", "Calculate and review salaries": "احتساب ومراجعة الرواتب", "Batch approvals": "موافقات الدفعات", "Payslips and the bank file": "قسائم الرواتب وملف البنك",
  "HR admin setup": "إعداد مسؤول الموارد البشرية", "Company structure and work locations": "هيكل الشركة ومواقع العمل", "Leave and loan policies": "سياسات الإجازات والقروض", "Statutory values per branch": "القيم القانونية لكل فرع", "Users and roles": "المستخدمون والأدوار",
});
const suUi = { q: "", cat: "" };
const suFaqText = (f) => [f[1], ...f[2], t(f[1]), ...f[2].map((s) => t(s))].join(" ").toLowerCase();
const suFaqHidden = (f) => (suUi.cat && f[0] !== suUi.cat) || (suUi.q && !suFaqText(f).includes(suUi.q.toLowerCase()));
registerPage("support", {
  label: "Support", nav: false, title: () => t("Help Center"),
  render: () => {
    suEnsure();
    const A = S.academy, cats = [...new Set(SU_FAQ.map((f) => f[0]))];
    const shown = SU_FAQ.filter((f) => !suFaqHidden(f)).length;
    const faq = SU_FAQ.map((f, i) => `<details class="su-art" data-su-art="${i}" ${suFaqHidden(f) ? "hidden" : ""}><summary><span class="chip s-info">${esc(t(f[0]))}</span> ${esc(t(f[1]))}</summary><ol>${f[2].map((s) => `<li>${esc(t(s))}</li>`).join("")}</ol></details>`).join("");
    const courses = SU_COURSES.map((c) => {
      const done = c.lessons.filter((_, i) => A.done?.[`${c.id}.${i}`]).length, pct = Math.round((done / c.lessons.length) * 100);
      return `<div class="tile su-course"><div class="su-row"><b>${esc(t(c.title))}</b><span class="grow"></span><small class="muted">${done} / ${c.lessons.length} ${t("lessons done")}</small></div>
        <div class="progress"><i style="inline-size:${pct}%"></i></div>${c.lessons.map((l, i) => `<label class="set-check"><input type="checkbox" data-su-lesson="${c.id}.${i}" ${A.done?.[`${c.id}.${i}`] ? "checked" : ""}> ${esc(t(l))}</label>`).join("")}</div>`;
    }).join("");
    const qs = (A.questions || []).map((x) => `<li><span>${esc(x.text)}</span><small class="muted">${esc(userName(x.by))} · ${fmtDate(x.at)}</small><a class="danger-link" data-act="su-q-rm" data-id="${x.id}">${t("Remove")}</a></li>`).join("");
    return `<section class="glass su-help"><div class="panel-head"><h3>${ic("help", 20)} ${t("Help Center")} · ${t("ZenAcademy")}</h3></div>
        <p class="muted">${t("Written for this offline demo. In ZenHR, the Help Center links to ZenAcademy videos and the live support chat.")}</p>
        <div class="su-search">${ic("search")}<input type="search" id="suHelpQ" placeholder="${esc(t("Search help articles"))}" value="${esc(suUi.q)}" aria-label="${esc(t("Search help articles"))}"></div>
        <div class="pills">${["", ...cats].map((c) => `<a class="pill ${suUi.cat === c ? "on" : ""}" data-act="su-help-cat" data-cat="${esc(c)}">${esc(t(c || "All"))}</a>`).join("")}</div></section>
      <div class="su-help-grid"><section class="classic"><div class="classic-head"><h2>${t("Frequently asked questions")}</h2></div><div class="su-faq">${faq}<div class="info" data-su-none ${shown ? "hidden" : ""}>${t("No articles match your search.")}</div></div></section>
        <div class="su-side"><section class="classic"><div class="classic-head"><h2>${t("Courses")}</h2></div><div class="su-courses">${courses}</div></section>
        <section class="classic"><div class="classic-head"><h2>${t("Contact ZenHR support")}</h2></div><p class="muted">${t("This offline demo has no support line. Raise questions with ZenHR during the live session; note them here so nothing is forgotten.")}</p>
          <form class="form" id="suQForm" onsubmit="return false">${field("Question for the live session", `<textarea name="q" maxlength="400" rows="3"></textarea>`, true)}
          <div class="su-row"><button class="btn primary" data-act="su-q-add">${t("Save question")}</button>${qs ? `<button class="btn text" data-act="su-q-csv">${ic("export")} ${t("Download question list")}</button>` : ""}</div></form>
          <div class="section-title">${t("Questions to ask")}</div>${qs ? `<ul class="su-qs">${qs}</ul>` : `<p class="muted">${t("No questions saved yet.")}</p>`}</section></div></div>`;
  },
});
document.addEventListener("input", (e) => {
  if (e.target.id !== "suHelpQ") return;
  suUi.q = e.target.value.trim();
  let n = 0;
  $$("[data-su-art]").forEach((el) => { const hide = suFaqHidden(SU_FAQ[+el.dataset.suArt]); el.hidden = hide; if (!hide) n++; });
  const none = $("[data-su-none]"); if (none) none.hidden = n > 0;
});
document.addEventListener("change", (e) => {
  const el = e.target.closest?.("[data-su-lesson]"); if (!el) return;
  suEnsure(); (S.academy.done ||= {})[el.dataset.suLesson] = el.checked; if (!el.checked) delete S.academy.done[el.dataset.suLesson];
  suDone("Course progress saved");
});
registerActions({
  "su-help-cat": (el) => { suUi.cat = el.dataset.cat || ""; render(); },
  "su-q-add": () => {
    const f = $("#suQForm"), h = formErrors(f); h.need("q", "Question for the live session");
    if (h.v("q") && h.v("q").length < 5) h.bad("q", t("Write at least 5 characters"));
    if (h.errors.length) return;
    suEnsure(); (S.academy.questions ||= []).push({ id: uid("q"), text: h.v("q"), by: me(), at: now() }); suDone("Question saved");
  },
  "su-q-rm": (el) => { S.academy.questions = (S.academy.questions || []).filter((x) => x.id !== el.dataset.id); suDone("Question removed"); },
  "su-q-csv": () => { downloadFile(`questions-for-zenhr-${todayIso()}.csv`, toCsv([[t("Question for the live session"), t("Added by"), t("Date")], ...(S.academy.questions || []).map((x) => [x.text, userName(x.by), fmtDate(x.at)])])); toast(t("CSV exported")); },
});
