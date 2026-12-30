/* Performance Evaluation (cycles, OKRs, ratings, results, reports) and Disciplinary Actions.
   Stage names, default durations and the disciplinary ladder follow the ZenHR demo (Egypt branch).
   Globals for other modules: S.perf, S.disciplinary, S.discRules, window.disciplinaryDeductions. */
"use strict";

Object.assign(AR, {
  // Performance: navigation, stages, scale
  "Evaluation Cycles": "دورات التقييم", "My Evaluation": "تقييمي", "My Team": "فريقي", "Templates": "القوالب", "360 Feedback": "تقييم 360", "Beta": "تجريبي",
  "Beta in ZenHR — not included": "تجريبي في ZenHR — غير مشمول", "Writing OKRs": "كتابة الأهداف (OKRs)", "Auditing OKRs": "تدقيق الأهداف", "Auditing Results": "تدقيق النتائج",
  "Follow Up & Review": "المتابعة والمراجعة", "Outstanding": "متميز", "Exceeds Expectations": "يفوق التوقعات", "Meets Expectations": "يلبي التوقعات", "Needs Improvement": "يحتاج إلى تحسين",
  "Unsatisfactory": "غير مرضٍ", "Annual": "سنوي", "H1": "النصف الأول", "H2": "النصف الثاني", "Q1": "الربع الأول", "Q2": "الربع الثاني", "Q3": "الربع الثالث", "Q4": "الربع الرابع",
  "Not Started": "لم يبدأ", "Draft": "مسودة", "Submitted": "مُرسل", "Closed": "مغلقة", "Scheduled": "مجدولة", "Returned": "مُعاد", "Sent to Manager": "مُرسل للمدير",
  "Manager Approved": "موافقة المدير", "HR Approved": "موافقة الموارد البشرية", "Acknowledged": "تم الاطلاع", "Adjusted": "مُعدّل", "System": "النظام",
  // Performance: cycles
  "Create Cycle": "إنشاء دورة", "Create evaluation cycle": "إنشاء دورة تقييم", "Start now": "ابدأ الآن", "Close cycle": "إغلاق الدورة", "Move to next stage": "الانتقال إلى المرحلة التالية",
  "Send reminders": "إرسال تذكيرات", "Change dates": "تغيير التواريخ", "View summary": "عرض الملخص", "All cycles": "كل الدورات", "Template": "القالب", "Branches": "الفروع", "Year": "السنة",
  "Period": "الفترة", "Auto-advance": "الانتقال التلقائي", "On": "مفعّل", "Off": "غير مفعّل", "Current Stage": "المرحلة الحالية", "Name": "الاسم", "Open": "فتح", "Cycle": "الدورة",
  "Each cycle runs through five stages: Writing OKRs, Auditing OKRs, Performance Evaluation, Auditing Results, Follow Up & Review. Reminders go out when a stage starts and the day before it ends.": "تمر كل دورة بخمس مراحل: كتابة الأهداف، تدقيق الأهداف، تقييم الأداء، تدقيق النتائج، المتابعة والمراجعة. تُرسل التذكيرات عند بدء المرحلة وقبل نهايتها بيوم.",
  "until closed": "حتى الإغلاق", "Closed on": "أُغلقت في", "Starts on": "تبدأ في", "open until HR closes the cycle": "مفتوحة حتى تغلق الموارد البشرية الدورة", "time is up": "انتهى الوقت",
  "days": "أيام", "ends": "تنتهي", "ends tomorrow": "تنتهي غداً", "has started": "بدأت", "has ended": "انتهت", "Cycle started": "بدأت الدورة", "Cycle closed": "أُغلقت الدورة", "Cycle created": "تم إنشاء الدورة",
  "the cycle is closed and the results are final.": "أُغلقت الدورة وأصبحت النتائج نهائية.", "automatic: the stage time ran out": "تلقائي: انتهت مدة المرحلة", "Reminder": "تذكير", "Reminders sent": "أُرسلت التذكيرات",
  "Reminders sent to": "أُرسلت التذكيرات إلى", "people": "أشخاص", "Nobody has open work in this stage": "لا يوجد عمل مفتوح لأحد في هذه المرحلة", "Dates changed": "تم تغيير التواريخ",
  "open item(s) in this stage": "عنصر مفتوح في هذه المرحلة", "Nothing is open in this stage. You can move to the next stage.": "لا يوجد شيء مفتوح في هذه المرحلة. يمكنك الانتقال إلى المرحلة التالية.",
  "No history yet.": "لا يوجد سجل بعد.", "Employees in this cycle": "الموظفون في هذه الدورة", "Cycle history": "سجل الدورة", "Self-evaluation": "التقييم الذاتي", "Manager evaluation": "تقييم المدير",
  "Score": "الدرجة", "Result": "النتيجة", "Follow Up": "المتابعة", "OKRs": "الأهداف", "Results become final and read-only.": "تصبح النتائج نهائية وللقراءة فقط.", "The cycle moves to": "تنتقل الدورة إلى",
  "Everyone in the cycle is notified.": "يتم إشعار جميع المشاركين في الدورة.", "open item(s) will be left behind": "عنصر مفتوح سيبقى دون إكمال", "Move": "انتقال", "Stage changed": "تم تغيير المرحلة",
  "Durations are in days. The last stage stays open until HR closes the cycle.": "المدد بالأيام. تبقى المرحلة الأخيرة مفتوحة حتى تغلق الموارد البشرية الدورة.",
  "Move to the next stage automatically when a stage's days run out (checked each day)": "الانتقال تلقائياً إلى المرحلة التالية عند انتهاء أيام المرحلة (يُفحص يومياً)",
  "Cycle start date": "تاريخ بدء الدورة", "Current stage started on": "بدأت المرحلة الحالية في", "Start date": "تاريخ البدء", "The start date can't be in the past": "لا يمكن أن يكون تاريخ البدء في الماضي",
  "The current stage can't start in the future": "لا يمكن أن تبدأ المرحلة الحالية في المستقبل", "It can't start before the previous stage": "لا يمكن أن تبدأ قبل المرحلة السابقة", "Enter 1 to 90 days": "أدخل من 1 إلى 90 يوماً",
  "Dates updated": "تم تحديث التواريخ", "Summary": "الملخص", "OKRs approved by HR": "أهداف وافقت عليها الموارد البشرية", "Self-evaluations submitted": "تقييمات ذاتية مُرسلة",
  "Manager evaluations submitted": "تقييمات مدراء مُرسلة", "Results approved": "نتائج معتمدة", "Open in this stage": "المفتوح في هذه المرحلة", "Nothing open.": "لا يوجد شيء مفتوح.", "Export CSV": "تصدير CSV",
  "Default durations follow ZenHR: Writing OKRs 5 days, Auditing OKRs 3, Performance Evaluation 10, Auditing Results 5, then Follow Up & Review until closed.": "المدد الافتراضية كما في ZenHR: كتابة الأهداف 5 أيام، تدقيق الأهداف 3، تقييم الأداء 10، تدقيق النتائج 5، ثم المتابعة والمراجعة حتى الإغلاق.",
  "Annual Evaluation": "التقييم السنوي", "Enter a year between 2020 and 2035": "أدخل سنة بين 2020 و2035", "Pick at least one branch": "اختر فرعاً واحداً على الأقل", "Pick at least one employee": "اختر موظفاً واحداً على الأقل",
  "A cycle with this name exists": "توجد دورة بهذا الاسم", "2026 Annual Evaluation": "التقييم السنوي 2026", "2025 Annual Evaluation": "التقييم السنوي 2025",
  // Performance: one evaluation
  "You aren't part of an evaluation cycle yet.": "أنت لست ضمن دورة تقييم بعد.", "You aren't part of an evaluation cycle. Use My Team or Evaluation Cycles to follow others.": "أنت لست ضمن دورة تقييم. استخدم فريقي أو دورات التقييم لمتابعة الآخرين.",
  "None of your team is in an evaluation cycle.": "لا أحد من فريقك ضمن دورة تقييم.", "This cycle doesn't exist.": "هذه الدورة غير موجودة.", "This employee isn't part of this cycle.": "هذا الموظف ليس ضمن هذه الدورة.", "No cycles yet.": "لا توجد دورات بعد.",
  "Nothing to do": "لا يوجد ما تفعله", "item(s) waiting for you": "عنصر بانتظارك", "Waiting for you": "بانتظارك", "You don't have access to this evaluation.": "ليس لديك صلاحية لعرض هذا التقييم.", "Back": "رجوع",
  "Final score": "الدرجة النهائية", "Shared at Follow Up & Review": "تظهر في مرحلة المتابعة والمراجعة", "Waiting for ratings": "بانتظار التقييمات", "returned the OKRs": "أعاد الأهداف",
  "No objectives written yet.": "لم تُكتب أهداف بعد.", "Objectives (OKRs)": "الأهداف (OKRs)", "Return to employee": "إعادة إلى الموظف", "Approve OKRs": "الموافقة على الأهداف", "Return with comment": "إعادة مع تعليق",
  "Approve OKRs (HR audit)": "الموافقة على الأهداف (تدقيق الموارد البشرية)", "Objective": "الهدف", "Key results": "النتائج الرئيسية", "Weight": "الوزن", "Target": "المستهدف", "Self rating": "التقييم الذاتي",
  "Manager rating": "تقييم المدير", "Manager note": "ملاحظة المدير", "Your rating": "تقييمك", "Comment": "تعليق", "What went well, what was hard": "ما الذي سار جيداً وما الذي كان صعباً", "Save draft": "حفظ كمسودة",
  "Submit self-evaluation": "إرسال التقييم الذاتي", "Self score": "الدرجة الذاتية", "Not submitted yet.": "لم يُرسل بعد.", "No objectives to rate.": "لا توجد أهداف لتقييمها.", "Objectives": "الأهداف",
  "General factors": "العوامل العامة", "General factor": "العامل العام", "Rating": "التقييم", "Note": "ملاحظة", "Overall comment": "التعليق العام", "Calculated score": "الدرجة المحسوبة", "Submit evaluation": "إرسال التقييم",
  "The direct manager hasn't rated yet.": "لم يقيّم المدير المباشر بعد.", "Adjust score": "تعديل الدرجة", "Approve result": "اعتماد النتيجة", "Objectives score": "درجة الأهداف", "General factors score": "درجة العوامل العامة",
  "Scale: Outstanding ≥ 4.5 · Exceeds Expectations ≥ 3.5 · Meets Expectations ≥ 2.5 · Needs Improvement ≥ 1.5 · Unsatisfactory below 1.5.": "المقياس: متميز ≥ 4.5 · يفوق التوقعات ≥ 3.5 · يلبي التوقعات ≥ 2.5 · يحتاج إلى تحسين ≥ 1.5 · غير مرضٍ أقل من 1.5.",
  "HR adjustments (audit trail)": "تعديلات الموارد البشرية (سجل التدقيق)", "By": "بواسطة", "From": "من", "To": "إلى", "Acknowledge result": "تأكيد الاطلاع على النتيجة", "Add development action": "إضافة إجراء تطوير",
  "Acknowledged by the employee on": "اطلع عليها الموظف في", "Development action": "إجراء التطوير", "Due date": "تاريخ الاستحقاق", "Added on": "أُضيف في", "No development actions yet": "لا توجد إجراءات تطوير بعد",
  "Activity": "النشاط", "No activity yet.": "لا يوجد نشاط بعد.", "Your next step": "خطوتك التالية", "Waiting for": "بانتظار", "Nothing is open for this employee in this stage.": "لا يوجد شيء مفتوح لهذا الموظف في هذه المرحلة.",
  "Remove": "حذف", "Title": "العنوان", "e.g. Raise customer retention": "مثال: رفع نسبة الاحتفاظ بالعملاء", "One key result per line": "نتيجة رئيسية واحدة في كل سطر", "Weight %": "الوزن %",
  "Total weight (must be 100%)": "مجموع الأوزان (يجب أن يكون 100%)", "Add objective": "إضافة هدف", "Load from OKR template": "تحميل من قالب أهداف", "Submit to manager": "إرسال إلى المدير",
  "Rate everything to see the score": "قيّم كل البنود لرؤية الدرجة", "Pick an OKR template first": "اختر قالب أهداف أولاً", "Template loaded — edit it and submit": "تم تحميل القالب — عدّله ثم أرسله", "Draft saved": "تم حفظ المسودة",
  "Weight must be more than 0": "يجب أن يكون الوزن أكبر من 0", "Weights must total 100%": "يجب أن يكون مجموع الأوزان 100%", "now": "حالياً", "submitted OKRs for your review": "أرسل أهدافه لمراجعتك",
  "OKRs submitted to your manager": "تم إرسال الأهداف إلى مديرك", "Your OKRs were approved by your manager": "وافق مديرك على أهدافك", "OKRs ready for HR audit": "أهداف جاهزة لتدقيق الموارد البشرية", "OKRs approved": "تمت الموافقة على الأهداف",
  "HR approved your OKRs": "وافقت الموارد البشرية على أهدافك", "Return OKRs to the employee": "إعادة الأهداف إلى الموظف", "The employee edits the objectives and submits them again. A comment is required.": "يعدّل الموظف الأهداف ويرسلها مرة أخرى. التعليق إلزامي.",
  "What needs to change?": "ما الذي يجب تغييره؟", "Return": "إعادة", "Your OKRs were returned": "أُعيدت أهدافك", "OKRs returned to the employee": "أُعيدت الأهداف إلى الموظف", "Rating for": "تقييم",
  "Rate every objective before you submit": "قيّم كل هدف قبل الإرسال", "submitted a self-evaluation": "أرسل تقييماً ذاتياً", "Self-evaluation submitted": "تم إرسال التقييم الذاتي", "Evaluation submitted": "تم إرسال التقييم",
  "rated": "قيّم", "Current score": "الدرجة الحالية", "Every change is kept in the audit trail.": "يُحفظ كل تغيير في سجل التدقيق.", "New score (1–5)": "الدرجة الجديدة (1–5)", "New score": "الدرجة الجديدة",
  "Reason": "السبب", "Save adjustment": "حفظ التعديل", "The score must be between 1 and 5": "يجب أن تكون الدرجة بين 1 و5", "Score adjusted": "تم تعديل الدرجة", "Result approved": "تم اعتماد النتيجة",
  "acknowledged the evaluation result": "اطلع على نتيجة التقييم", "Result acknowledged": "تم تأكيد الاطلاع على النتيجة", "Action": "الإجراء", "e.g. Negotiation course": "مثال: دورة في التفاوض", "Add": "إضافة",
  "The due date can't be in the past": "لا يمكن أن يكون تاريخ الاستحقاق في الماضي", "New development action": "إجراء تطوير جديد", "Development action added": "تمت إضافة إجراء التطوير",
  // Performance: open work and tasks
  "Fix and resubmit your OKRs": "عدّل أهدافك وأعد إرسالها", "Write and submit your OKRs": "اكتب أهدافك وأرسلها", "Review the OKRs of": "راجع أهداف", "Audit the OKRs of": "دقّق أهداف",
  "Complete your self-evaluation": "أكمل تقييمك الذاتي", "Rate": "قيّم", "Audit the result of": "دقّق نتيجة", "Acknowledge your evaluation result": "اطلع على نتيجة تقييمك وأكّدها", "Add development actions for": "أضف إجراءات تطوير لـ",
  "Write your OKRs": "اكتب أهدافك", "Review your team's OKRs": "راجع أهداف فريقك", "Audit OKRs": "دقّق الأهداف", "Rate your team": "قيّم فريقك", "Audit evaluation results": "دقّق نتائج التقييم",
  "Add development actions": "أضف إجراءات التطوير", "pending": "معلّق",
  // Performance: log lines
  "OKRs submitted to the direct manager": "أُرسلت الأهداف إلى المدير المباشر", "OKRs approved by the direct manager": "وافق المدير المباشر على الأهداف", "Manager evaluation submitted": "تم إرسال تقييم المدير",
  "Result acknowledged by the employee": "اطلع الموظف على النتيجة", "OKRs saved as draft": "حُفظت الأهداف كمسودة", "Result approved by HR": "اعتمدت الموارد البشرية النتيجة",
  // Performance: templates and reports
  "Evaluation Templates": "قوالب التقييم", "General Factors": "العوامل العامة", "OKR Templates": "قوالب الأهداف", "Add template": "إضافة قالب", "Add factor": "إضافة عامل", "Add OKR template": "إضافة قالب أهداف",
  "Add evaluation template": "إضافة قالب تقييم", "Objectives weight": "وزن الأهداف", "General factors weight": "وزن العوامل العامة", "Objectives weight %": "وزن الأهداف %", "General factors weight %": "وزن العوامل العامة %",
  "Rating scale": "مقياس التقييم", "Used in cycles": "مستخدم في الدورات", "Used in templates": "مستخدم في القوالب", "Factor": "العامل", "Description": "الوصف", "Department": "القسم", "All departments": "كل الأقسام",
  "Pick at least one factor": "اختر عاملاً واحداً على الأقل", "A template with this name exists": "يوجد قالب بهذا الاسم", "Template added": "تمت إضافة القالب", "This factor exists": "هذا العامل موجود",
  "Factor added": "تمت إضافة العامل", "Fill one to three objectives. Weights must total 100%.": "املأ من هدف إلى ثلاثة أهداف. يجب أن يكون مجموع الأوزان 100%.", "OKR template added": "تمت إضافة قالب الأهداف",
  "Annual Evaluation Template": "قالب التقييم السنوي", "Sales Evaluation Template": "قالب تقييم المبيعات", "Sales OKRs": "أهداف المبيعات", "Customer Success OKRs": "أهداف نجاح العملاء", "General OKRs": "أهداف عامة",
  "Deliver the main goals of the role": "تحقيق الأهداف الرئيسية للوظيفة", "Learn and grow": "التعلم والتطور", "Teamwork": "العمل الجماعي", "Communication": "التواصل", "Attendance": "الحضور",
  "Customer Focus": "التركيز على العميل", "Initiative": "المبادرة", "Works well with others and shares knowledge.": "يعمل جيداً مع الآخرين ويشارك المعرفة.", "Clear, timely and respectful communication.": "تواصل واضح وفي الوقت المناسب ومحترم.",
  "Punctual; follows the schedule and leave rules.": "منضبط في المواعيد ويلتزم بالجدول وقواعد الإجازات.", "Puts the client's needs first.": "يضع احتياجات العميل أولاً.", "Acts without waiting to be asked.": "يبادر دون انتظار أن يُطلب منه.",
  "Evaluated": "تم تقييمهم", "Average score": "متوسط الدرجة", "Adjusted by HR": "عدّلتها الموارد البشرية", "You see your direct reports only.": "ترى مرؤوسيك المباشرين فقط.",
  "This cycle is still running; scores can change.": "هذه الدورة ما زالت جارية؛ قد تتغير الدرجات.", "Distribution by rating": "التوزيع حسب التقييم", "By department": "حسب القسم", "Employee results": "نتائج الموظفين",
  "Employment No.": "الرقم الوظيفي", "adjusted": "مُعدّلة", "Above target": "أعلى من المستهدف", "On target": "على المستهدف", "Below target": "أقل من المستهدف",
  "Sales": "المبيعات", "Customer Success": "نجاح العملاء", "Finance": "المالية", "Operations": "العمليات", "Human Resources": "الموارد البشرية", "Management": "الإدارة",
  "Chief Executive Officer": "الرئيس التنفيذي", "VP of Sales": "نائب الرئيس للمبيعات", "VP of Customer Success": "نائب الرئيس لنجاح العملاء", "VP of Operations": "نائب الرئيس للعمليات", "Finance Manager": "مدير المالية",
  "Solution Delivery Manager": "مدير تسليم الحلول", "Head of HR": "رئيس الموارد البشرية", "Senior Account Executive": "مسؤول حسابات أول", "Account Executive": "مسؤول حسابات",
  // Disciplinary
  "Employee Management": "إدارة الموظفين", "Disciplinary Actions": "الإجراءات التأديبية", "Disciplinary Rules": "قواعد الإجراءات التأديبية", "Disciplinary Actions List": "قائمة الإجراءات التأديبية",
  "Employee name": "اسم الموظف", "Employment Number": "الرقم الوظيفي", "Effective date": "تاريخ السريان", "Disciplinary Action rule": "قاعدة الإجراء التأديبي", "Disciplinary Action Type": "نوع الإجراء التأديبي",
  "Deduction Type": "نوع الخصم", "Drop After": "يسقط بعد", "Fixed": "ثابت", "Rule": "القاعدة", "Step": "الخطوة", "step": "الخطوة", "Step 1": "الخطوة 1", "Step 2": "الخطوة 2", "Step 3": "الخطوة 3", "Step 4": "الخطوة 4",
  "Hide Filters": "إخفاء الفلاتر", "Show Filters": "إظهار الفلاتر", "Edit": "تعديل", "Add rule": "إضافة قاعدة", "Edit rule": "تعديل القاعدة", "months": "أشهر", "Drop After (months)": "يسقط بعد (أشهر)",
  "You see your own disciplinary actions and, if you manage a team, your team's approved actions.": "ترى إجراءاتك التأديبية، وإن كنت تدير فريقاً ترى الإجراءات المعتمدة لفريقك.",
  "Each rule has a 4-step ladder. A new action takes the next step based on the employee's approved actions for the same rule that haven't dropped yet. Each action drops after the set number of months from its effective date.": "لكل قاعدة سلّم من 4 خطوات. يأخذ الإجراء الجديد الخطوة التالية بناءً على إجراءات الموظف المعتمدة للقاعدة نفسها التي لم تسقط بعد. يسقط كل إجراء بعد عدد الأشهر المحدد من تاريخ سريانه.",
  "Disciplinary Action Details": "تفاصيل الإجراء التأديبي", "Why this step": "سبب هذه الخطوة", "Added by": "أضافه", "Approved by": "اعتمده", "Rule ladder": "سلّم القاعدة",
  "Amount = basic salary ÷ 30 ×": "المبلغ = الراتب الأساسي ÷ 30 ×", "basic": "أساسي", "Approved deductions go to the payroll of the effective month.": "تُضاف الخصومات المعتمدة إلى رواتب شهر السريان.",
  "Delete": "حذف", "Pick an employee, a rule and a date to see which step applies.": "اختر موظفاً وقاعدة وتاريخاً لمعرفة الخطوة المطبقة.", "Drops after": "يسقط بعد", "drops": "يسقط",
  "Drafts aren't counted until they're approved.": "لا تُحتسب المسودات حتى تُعتمد.", "Only HR can add disciplinary actions": "فقط الموارد البشرية يمكنها إضافة إجراءات تأديبية", "Add Disciplinary Action": "إضافة إجراء تأديبي",
  "Save as Draft": "حفظ كمسودة", "Saved as draft": "تم الحفظ كمسودة", "Approve disciplinary action?": "اعتماد الإجراء التأديبي؟", "The employee is notified. A deduction goes to the payroll of the effective month.": "سيتم إشعار الموظف. يُضاف الخصم إلى رواتب شهر السريان.",
  "The step changed since the draft was saved": "تغيرت الخطوة منذ حفظ المسودة", "A disciplinary action was approved": "تم اعتماد إجراء تأديبي", "Disciplinary action approved": "تم اعتماد الإجراء التأديبي",
  "Delete draft?": "حذف المسودة؟", "Are you sure? You will not be able to revert this action.": "هل أنت متأكد؟ لن تتمكن من التراجع عن هذا الإجراء.", "Draft deleted": "تم حذف المسودة",
  "Changes apply to new actions; saved actions keep their step.": "تُطبق التغييرات على الإجراءات الجديدة؛ تحتفظ الإجراءات المحفوظة بخطوتها.", "Enter 1 to 24 months": "أدخل من 1 إلى 24 شهراً", "Rule saved": "تم حفظ القاعدة",
  "Disciplinary actions to approve": "إجراءات تأديبية بانتظار الاعتماد", "Disciplinary deduction": "خصم تأديبي", "active approved action(s) for this rule": "إجراء معتمد ساري لهذه القاعدة",
  "No active approved actions for this rule": "لا توجد إجراءات معتمدة سارية لهذه القاعدة", "older action(s) already dropped": "إجراء أقدم سقط بالفعل", "the last step is repeated": "تتكرر الخطوة الأخيرة",
  "Written Warning": "إنذار كتابي", "10% of a day's pay deduction": "خصم 10% من أجر يوم", "15% of a day's pay deduction": "خصم 15% من أجر يوم", "20% of a day's pay deduction": "خصم 20% من أجر يوم",
  "1 day's pay deduction": "خصم أجر يوم واحد", "2 days' pay deduction": "خصم أجر يومين", "3 days' pay deduction": "خصم أجر ثلاثة أيام",
  "Smoking in the work place where it is prohibited": "التدخين في مكان العمل حيث يُمنع ذلك", "Fighting with colleagues or creating any form of riots in the work place": "الشجار مع الزملاء أو إثارة أي شكل من أشكال الشغب في مكان العمل",
  "Absence without written permission or accepted reason during the contractual year": "الغياب دون إذن كتابي أو عذر مقبول خلال السنة التعاقدية", "Coming late to work without an accepted excuse": "التأخر عن العمل دون عذر مقبول",
  "Leaving work before the end of working hours without permission": "مغادرة العمل قبل نهاية ساعات العمل دون إذن",
});

/* ===================================================================== */
/* Performance: constants and helpers                                     */
/* ===================================================================== */
const PERF_STAGES = [
  { key: "write", label: "Writing OKRs", days: 5 },
  { key: "auditOkr", label: "Auditing OKRs", days: 3 },
  { key: "eval", label: "Performance Evaluation", days: 10 },
  { key: "auditRes", label: "Auditing Results", days: 5 },
  { key: "follow", label: "Follow Up & Review", days: 0 }, // open-ended: HR closes the cycle
];
const PERF_SCALE = [[5, "Outstanding"], [4, "Exceeds Expectations"], [3, "Meets Expectations"], [2, "Needs Improvement"], [1, "Unsatisfactory"]];
const PERF_LABELS = PERF_SCALE.map((x) => x[1]);
const PERF_PERIODS = ["Annual", "H1", "H2", "Q1", "Q2", "Q3", "Q4"];
const PERF_CHIP = {
  "Sent to Manager": "s-pending", "Manager Approved": "s-info", "HR Approved": "s-approved", "Returned": "s-rejected", "Submitted": "s-approved",
  "Acknowledged": "s-approved", "Closed": "s-withdrawn", "Scheduled": "s-waiting", "Adjusted": "s-reqcancel",
  "Outstanding": "s-approved", "Exceeds Expectations": "s-info", "Meets Expectations": "s-waiting", "Needs Improvement": "s-pending", "Unsatisfactory": "s-rejected",
};
const pchip = (s) => `<span class="chip ${PERF_CHIP[s] || STATUS_CLASS[s] || "s-waiting"}">${esc(t(s))}</span>`;
const perfLabel = (s) => (s == null ? "" : s >= 4.5 ? PERF_LABELS[0] : s >= 3.5 ? PERF_LABELS[1] : s >= 2.5 ? PERF_LABELS[2] : s >= 1.5 ? PERF_LABELS[3] : PERF_LABELS[4]);
const f2 = (n) => (n == null ? "—" : Number(n).toFixed(2));
const perfLink = (q) => "#/performance?" + new URLSearchParams(q).toString();
const perfCyc = (id) => S.perf.cycles.find((c) => c.id === id);
const perfTpl = (c) => S.perf.templates.find((x) => x.id === c.templateId) || S.perf.templates[0];
const perfMgr = (emp) => USERS[emp]?.dm || null;
// HR audits everyone; the HR head's own evaluation is audited by the Super Admin.
const perfAuditor = (emp) => (emp === "salim" ? "magdy" : "salim");
// Strict visibility: the employee, their direct manager, HR.
const perfCanSee = (emp, u = me()) => u === emp || perfMgr(emp) === u || isHR(u);
const perfStageEnd = (c) => (c.durations[c.stage] ? addDays(c.starts[c.stage], c.durations[c.stage]) : null);
const perfAt = (daysAgo, h = 10) => { const d = new Date(today().getTime() - daysAgo * DAY); d.setHours(h, 0, 0, 0); return d.getTime(); };
const perfObj = (title, krs, weight, target) => ({ id: uid("o"), title, krs, weight, target, self: null, mgr: null, mgrNote: "" });
const perfNewEval = (empId) => ({ empId, okr: "Not Started", objectives: [], okrNotes: [], selfStatus: "Not Started", selfComment: "", mgrStatus: "Not Started", mgrComment: "", factors: {}, result: "Pending", adjustments: [], ack: null, devActions: [], log: [] });
const perfLog = (ev, text, by = me(), at = now()) => ev.log.unshift({ at, by, text });
const perfWho = (u) => (u === "system" ? t("System") : userName(u));

// Score = weighted objective ratings (template objective weight, 70% by default) + average general factor (30%).
function perfObjScore(ev, kind = "mgr") {
  const o = ev.objectives;
  if (!o.length || o.some((x) => !x[kind])) return null;
  const tw = o.reduce((a, x) => a + (+x.weight || 0), 0) || 100;
  return o.reduce((a, x) => a + (+x.weight || 0) * x[kind], 0) / tw;
}
function perfFacScore(ev, tpl) {
  const v = tpl.factors.map((f) => +ev.factors[f] || 0);
  return !v.length || v.some((x) => !x) ? null : v.reduce((a, b) => a + b, 0) / v.length;
}
function perfCalc(ev, tpl) {
  const a = perfObjScore(ev);
  if (a == null) return null;
  if (!tpl.factors.length) return a;
  const b = perfFacScore(ev, tpl);
  return b == null ? null : (a * tpl.objWeight + b * tpl.factorWeight) / 100;
}
function perfFinal(ev, tpl) { const adj = ev.adjustments[ev.adjustments.length - 1]; return adj ? adj.to : perfCalc(ev, tpl); }

/* ===================================================================== */
/* Performance: sample data                                               */
/* ===================================================================== */
const PERF_SEED_OKRS = {
  abdel: [["Raise customer retention", "Renewal rate of 92% or more\nNo more than 4 churned accounts", 40, "92% renewal"], ["Shorten onboarding", "Average go-live in 30 days or less", 30, "≤ 30 days"], ["Grow customer satisfaction", "NPS survey every quarter\nNPS of 55 or more", 30, "NPS ≥ 55"]],
  ruba: [["Hit the annual sales target", "Book EGP 24M in new and renewal contracts", 50, "EGP 24M"], ["Open the Gulf market", "Sign 5 new clients in KSA and UAE", 25, "5 clients"], ["Build the sales team", "Hire and ramp 2 account executives", 25, "2 hires"]],
  feryal: [["Close new business", "Book EGP 6M in new contracts", 50, "EGP 6M"], ["Keep a healthy pipeline", "Pipeline at 3× the quarterly quota", 30, "3× quota"], ["Keep the CRM up to date", "Every opportunity updated weekly", 20, "100% updated"]],
  sayed: [["Close new business", "Book EGP 3M in new contracts", 50, "EGP 3M"], ["Book discovery meetings", "120 qualified meetings in the year", 30, "120 meetings"], ["Get product certified", "Pass the product certification by Q2", 20, "Certified"]],
  bahgat: [["Close the books on time", "Month-end close in 5 working days or less", 40, "≤ 5 days"], ["Cut payroll errors", "No corrections after payment", 30, "0 corrections"], ["Improve budget accuracy", "Budget variance of 5% or less", 30, "≤ 5%"]],
  salim: [["Move HR to one system", "All HR processes live in the HR system", 40, "100% live"], ["Lower attrition", "Voluntary attrition of 10% or less", 30, "≤ 10%"], ["Roll out a training plan", "Every employee gets 16+ training hours", 30, "16 hours"]],
  rua: [["Run operations on budget", "Operating cost within 3% of budget", 40, "±3%"], ["Improve delivery quality", "Fewer than 2 escalations per month", 30, "< 2 / month"], ["Automate reporting", "Weekly ops report fully automated", 30, "Automated"]],
  amgad: [["Deliver projects on time", "90% of milestones on the planned date", 50, "90%"], ["Document the delivery process", "Playbook published and used", 25, "Published"], ["Grow the delivery team's skills", "2 certifications in the team", 25, "2 certifications"]],
};
const PERF_FACTORS_SEED = [
  { name: "Teamwork", desc: "Works well with others and shares knowledge." },
  { name: "Communication", desc: "Clear, timely and respectful communication." },
  { name: "Attendance", desc: "Punctual; follows the schedule and leave rules." },
  { name: "Customer Focus", desc: "Puts the client's needs first." },
  { name: "Initiative", desc: "Acts without waiting to be asked." },
];

function seedPerformance() {
  S.perf = {
    factors: PERF_FACTORS_SEED.map((f) => ({ ...f })),
    templates: [
      { id: "tpl-annual", name: "Annual Evaluation Template", objWeight: 70, factorWeight: 30, factors: ["Teamwork", "Communication", "Attendance"] },
      { id: "tpl-sales", name: "Sales Evaluation Template", objWeight: 80, factorWeight: 20, factors: ["Teamwork", "Customer Focus"] },
    ],
    okrTemplates: [
      { id: "okr-sales", name: "Sales OKRs", dept: "Sales", objectives: PERF_SEED_OKRS.feryal.map(([title, krs, weight, target]) => ({ title, krs, weight, target })) },
      { id: "okr-cs", name: "Customer Success OKRs", dept: "Customer Success", objectives: PERF_SEED_OKRS.abdel.map(([title, krs, weight, target]) => ({ title, krs, weight, target })) },
      { id: "okr-gen", name: "General OKRs", dept: "", objectives: [{ title: "Deliver the main goals of the role", krs: "Agree 3 measurable results with your manager", weight: 60, target: "3 results" }, { title: "Learn and grow", krs: "Finish 2 courses", weight: 40, target: "2 courses" }] },
    ],
    cycles: [],
  };
  const build = (emp, okrs) => okrs.map(([title, krs, weight, target]) => perfObj(title, krs, weight, target));

  // 2026: running, now in "Performance Evaluation" (day 5 of 10). Some people are rated, some aren't.
  const c26 = { id: "cyc-2026", name: "2026 Annual Evaluation", templateId: "tpl-annual", branches: ["Egypt Branch"], year: 2026, period: "Annual", status: "Active",
    stage: 2, durations: [5, 3, 10, 5, 0], starts: [relIso(-12), relIso(-7), relIso(-4)], autoAdvance: true, createdBy: "salim", createdAt: perfAt(14), log: [], evals: {} };
  const plan = {
    abdel: { self: [4, 4, 5] }, ruba: { self: [5, 4, 4] }, feryal: { self: [4, 4, 5] }, sayed: {},
    bahgat: { self: [4, 4, 3], mgr: [4, 5, 3], fac: [4, 4, 5], note: "Strong year; the budget work needs more follow-up." },
    salim: { self: [5, 4, 4], mgr: [4, 4, 4], fac: [4, 5, 4], note: "Good progress on the HR system move." },
  };
  for (const [emp, p] of Object.entries(plan)) {
    const ev = perfNewEval(emp);
    ev.objectives = build(emp, PERF_SEED_OKRS[emp]);
    ev.okr = "HR Approved";
    perfLog(ev, "OKRs submitted to the direct manager", emp, perfAt(10));
    perfLog(ev, "OKRs approved by the direct manager", perfMgr(emp), perfAt(9));
    perfLog(ev, "OKRs approved by HR", perfAuditor(emp), perfAt(6));
    if (p.self) { p.self.forEach((r, i) => (ev.objectives[i].self = r)); ev.selfStatus = "Submitted"; ev.selfComment = "I reached most of my targets this year."; perfLog(ev, "Self-evaluation submitted", emp, perfAt(2)); }
    if (p.mgr) {
      p.mgr.forEach((r, i) => { ev.objectives[i].mgr = r; ev.objectives[i].mgrNote = r >= 4 ? "Above target" : "On target"; });
      ["Teamwork", "Communication", "Attendance"].forEach((f, i) => (ev.factors[f] = p.fac[i]));
      ev.mgrStatus = "Submitted"; ev.mgrComment = p.note; perfLog(ev, "Manager evaluation submitted", perfMgr(emp), perfAt(1));
    }
    c26.evals[emp] = ev;
  }
  c26.log.push({ at: perfAt(12), by: "salim", text: "Cycle created" });

  // 2025: closed, with final scores for the Reports tab.
  const c25 = { id: "cyc-2025", name: "2025 Annual Evaluation", templateId: "tpl-annual", branches: ["Egypt Branch"], year: 2025, period: "Annual", status: "Closed",
    stage: 4, durations: [5, 3, 10, 5, 0], starts: ["2025-12-01", "2025-12-06", "2025-12-09", "2025-12-19", "2025-12-24"], closedAt: "2026-01-15", autoAdvance: true, createdBy: "salim", createdAt: parseDate("2025-11-28").getTime(), log: [], evals: {} };
  const past = {
    abdel: [[4, 5, 4], [4, 5, 4]], ruba: [[5, 5, 4], [5, 4, 5]], rua: [[4, 3, 4], [4, 4, 3]], bahgat: [[3, 3, 4], [3, 4, 3]],
    amgad: [[2, 3, 2], [3, 2, 2]], salim: [[4, 4, 4], [4, 4, 5]], feryal: [[5, 4, 5], [5, 5, 4]], sayed: [[3, 2, 3], [3, 3, 2]],
  };
  for (const [emp, [mgr, fac]] of Object.entries(past)) {
    const ev = perfNewEval(emp);
    ev.objectives = build(emp, PERF_SEED_OKRS[emp]);
    ev.objectives.forEach((o, i) => { o.mgr = mgr[i]; o.self = Math.min(5, mgr[i] + (i === 1 ? 1 : 0)); o.mgrNote = mgr[i] >= 4 ? "Above target" : mgr[i] === 3 ? "On target" : "Below target"; });
    ["Teamwork", "Communication", "Attendance"].forEach((f, i) => (ev.factors[f] = fac[i]));
    Object.assign(ev, { okr: "HR Approved", selfStatus: "Submitted", mgrStatus: "Submitted", result: "Approved", mgrComment: "Thanks for the work this year.", selfComment: "A good year overall.", ack: { at: parseDate("2026-01-08").getTime() } });
    if (emp === "amgad") ev.adjustments.push({ at: parseDate("2025-12-21").getTime(), by: "salim", from: perfCalc(ev, S.perf.templates[0]), to: 2.6, reason: "Two delayed projects were caused by a client freeze, not by the employee." });
    if (["amgad", "sayed", "bahgat"].includes(emp)) ev.devActions.push({ text: emp === "amgad" ? "Project management course and monthly check-ins" : emp === "sayed" ? "Shadow a senior account executive for one quarter" : "Budget forecasting training", due: "2026-04-30", by: perfMgr(emp), at: parseDate("2026-01-05").getTime() });
    perfLog(ev, "Result acknowledged by the employee", emp, ev.ack.at);
    c25.evals[emp] = ev;
  }
  c25.log.push({ at: parseDate("2026-01-15").getTime(), by: "salim", text: "Cycle closed" });
  S.perf.cycles.push(c26, c25);
}

/* ===================================================================== */
/* Performance: stage engine (advance, reminders, open work)              */
/* ===================================================================== */
// Everything still open in the cycle's current stage: [{ to, kind, empId, text }].
function perfOpenWork(c) {
  if (c.status !== "Active") return [];
  const out = [], add = (to, kind, empId, text) => { if (to) out.push({ to, kind, empId, text }); };
  for (const ev of Object.values(c.evals)) {
    const e = ev.empId, m = perfMgr(e), n = userName(e);
    if (c.stage === 0 || c.stage === 1) {
      if (["Not Started", "Draft", "Returned"].includes(ev.okr)) add(e, "write", e, t(ev.okr === "Returned" ? "Fix and resubmit your OKRs" : "Write and submit your OKRs"));
      else if (ev.okr === "Sent to Manager") add(m, "review", e, `${t("Review the OKRs of")} ${n}`);
      else if (c.stage === 1 && ev.okr === "Manager Approved") add(perfAuditor(e), "audit-okr", e, `${t("Audit the OKRs of")} ${n}`);
    }
    if (c.stage === 2) {
      if (ev.selfStatus !== "Submitted") add(e, "self", e, t("Complete your self-evaluation"));
      if (ev.mgrStatus !== "Submitted") add(m, "rate", e, `${t("Rate")} ${n}`);
    }
    if (c.stage === 3 && ev.result !== "Approved") add(perfAuditor(e), "audit-res", e, `${t("Audit the result of")} ${n}`);
    if (c.stage === 4) {
      if (!ev.ack) add(e, "ack", e, t("Acknowledge your evaluation result"));
      if (!ev.devActions.length) add(m, "dev", e, `${t("Add development actions for")} ${n}`);
    }
  }
  return out;
}
// Simulates ZenHR's stage start/end emails with in-app notifications.
function perfBroadcast(c, text) {
  const sent = new Set();
  const send = (u, link) => { if (u && !sent.has(u)) { sent.add(u); notify(u, text, null, link); } };
  Object.keys(c.evals).forEach((e) => send(e, perfLink({ tab: "my", cycle: c.id })));
  Object.keys(c.evals).forEach((e) => send(perfMgr(e), perfLink({ tab: "team", cycle: c.id })));
  send("salim", perfLink({ tab: "cycles", cycle: c.id }));
}
function perfAdvance(c, auto = false) {
  const by = auto ? "system" : me(), how = auto ? ` (${t("automatic: the stage time ran out")})` : "";
  if (c.status === "Scheduled") {
    c.status = "Active"; c.stage = 0; c.starts = [todayIso()];
    c.log.push({ at: now(), by, text: `${t("Cycle started")}${how}` });
    perfBroadcast(c, `${c.name}: ${t(PERF_STAGES[0].label)} ${t("has started")} (${t("ends")} ${fmtDate(perfStageEnd(c))}).`);
    return;
  }
  const ended = t(PERF_STAGES[c.stage].label);
  if (c.stage >= PERF_STAGES.length - 1) {
    c.status = "Closed"; c.closedAt = todayIso();
    c.log.push({ at: now(), by, text: t("Cycle closed") });
    perfBroadcast(c, `${c.name}: ${t("the cycle is closed and the results are final.")}`);
    return;
  }
  c.stage++; c.starts[c.stage] = todayIso();
  const end = perfStageEnd(c), next = t(PERF_STAGES[c.stage].label);
  c.log.push({ at: now(), by, text: `${ended} → ${next}${how}` });
  perfBroadcast(c, `${c.name}: ${ended} ${t("has ended")}. ${next} ${t("has started")}${end ? ` (${t("ends")} ${fmtDate(end)})` : ""}.`);
}
function perfSendReminders(c) {
  const by = {};
  perfOpenWork(c).forEach((w) => (by[w.to] ||= []).push(w));
  for (const [u, list] of Object.entries(by)) {
    const link = list.some((w) => w.empId !== u) ? (isHR(u) && list.some((w) => w.kind.startsWith("audit")) ? perfLink({ tab: "cycles", cycle: c.id }) : perfLink({ tab: "team", cycle: c.id })) : perfLink({ tab: "my", cycle: c.id });
    notify(u, `${t("Reminder")}: ${c.name} — ${list.map((w) => w.text).join("; ")}.`, null, link);
  }
  c.log.push({ at: now(), by: me(), text: `${t("Reminders sent")}: ${Object.keys(by).length}` });
  return Object.keys(by).length;
}
// Demo clock +1 day: start scheduled cycles, remind the day before a stage ends, auto-advance when it runs out.
DAY_HOOKS.push(() => {
  if (!S.perf) return;
  for (const c of S.perf.cycles) {
    if (c.status === "Scheduled" && c.starts[0] <= todayIso()) { perfAdvance(c, true); continue; }
    if (c.status !== "Active" || !c.autoAdvance) continue;
    const end = perfStageEnd(c);
    if (!end) continue;
    const left = daysBetween(todayIso(), end);
    if (left <= 0) perfAdvance(c, true);
    else if (left === 1) perfOpenWork(c).forEach((w) => notify(w.to, `${c.name}: ${t(PERF_STAGES[c.stage].label)} ${t("ends tomorrow")} — ${w.text}.`, null, w.to === w.empId ? perfLink({ tab: "my", cycle: c.id }) : perfLink({ tab: "eval", cycle: c.id, emp: w.empId })));
  }
});

/* ===================================================================== */
/* Performance: page                                                      */
/* ===================================================================== */
function perfTabs(u) {
  const mgr = reportsOf(u).length > 0;
  return [...(isHR(u) ? [["cycles", "Evaluation Cycles"]] : []), ["my", "My Evaluation"], ...(mgr ? [["team", "My Team"]] : []),
    ...(isHR(u) ? [["templates", "Templates"]] : []), ...(isHR(u) || mgr ? [["reports", "Reports"]] : [])];
}
registerPage("performance", {
  label: "Performance Evaluation", icon: "perf", order: 8, dot: true,
  render: (q) => { perfEnsure(); return perfPage(q); },
  after: () => { const o = $("#perfOkrForm"); if (o) perfWeightSum(o); const r = $("#perfRateForm"); if (r) perfRateLive(r); },
});

function perfPage(q) {
  const u = me(), tabs = perfTabs(u);
  let tab = q.tab || (isHR(u) ? "cycles" : "my");
  if (tab !== "eval" && !tabs.some(([k]) => k === tab)) tab = "my";
  const teamPending = perfOpenWork(S.perf.cycles.find((c) => c.status === "Active") || { status: "" }).filter((w) => w.to === u && w.empId !== u).length;
  const on = (k) => tab === k || (tab === "eval" && (q.from || "my") === k);
  const pills = `<div class="pills">${tabs.map(([k, l]) => `<a class="pill ${on(k) ? "on" : ""}" href="${perfLink({ tab: k })}">${t(l)}${k === "team" && teamPending ? `<span class="n">${teamPending}</span>` : ""}</a>`).join("")}
    <a class="pill" href="#/feedback360" title="${esc(t("Beta in ZenHR"))}">${t("360 Feedback")} <small>${t("Beta")}</small></a></div>`;
  let body = "";
  if (tab === "cycles") body = q.cycle ? perfCycleDetail(q.cycle) : perfCyclesList();
  else if (tab === "my") body = perfMyTab(q);
  else if (tab === "team") body = perfTeamTab(q);
  else if (tab === "templates") body = perfTemplatesTab();
  else if (tab === "reports") body = perfReportsTab(q);
  else if (tab === "eval") { const c = perfCyc(q.cycle); body = c ? perfEvalView(c, q.emp, q.from || "my") : perfEmpty("This cycle doesn't exist."); }
  return pills + body;
}
const perfEmpty = (msg) => `<section class="glass"><div class="tile empty-state">${ic("perf", 34)}<b>${t(msg)}</b></div></section>`;

function perfStepsBar(c) {
  let plan = c.starts[0] || todayIso();
  return `<div class="steps-bar">${PERF_STAGES.map((st, i) => {
    const start = c.starts[i] || plan;
    const end = c.starts[i + 1] && i < c.stage ? c.starts[i + 1] : c.durations[i] ? addDays(start, c.durations[i]) : i === PERF_STAGES.length - 1 && c.closedAt ? c.closedAt : null;
    plan = end || start;
    const cls = c.status === "Closed" || (c.status === "Active" && i < c.stage) ? "done" : c.status === "Active" && i === c.stage ? "now" : "";
    return `<div class="s ${cls}"><b>${i + 1}. ${t(st.label)}</b>${fmtDate(start)}${end ? ` → ${fmtDate(end)}` : ` → ${t("until closed")}`}${st.days ? ` · ${c.durations[i]} ${t("days")}` : ""}</div>`;
  }).join("")}</div>`;
}
function perfStageNote(c) {
  if (c.status === "Closed") return `${t("Closed on")} ${fmtDate(c.closedAt)}`;
  if (c.status === "Scheduled") return `${t("Starts on")} ${fmtDate(c.starts[0])}`;
  const end = perfStageEnd(c);
  if (!end) return `${t(PERF_STAGES[c.stage].label)} · ${t("open until HR closes the cycle")}`;
  const left = daysBetween(todayIso(), end);
  return `${t(PERF_STAGES[c.stage].label)} · ${t("ends")} ${fmtDate(end)} (${left > 0 ? `${left} ${t("days left")}` : t("time is up")})`;
}

/* ---------- Evaluation Cycles (HR) ---------- */
function perfCyclesList() {
  const rows = S.perf.cycles.slice().sort((a, b) => b.year - a.year).map((c) => [
    `<a href="${perfLink({ tab: "cycles", cycle: c.id })}">${esc(t(c.name))}</a>`, esc(t(perfTpl(c).name)), esc(c.branches.map((b) => t(b)).join(", ")), c.year, esc(t(c.period)),
    c.status === "Active" ? esc(t(PERF_STAGES[c.stage].label)) : "—", pchip(c.status), Object.keys(c.evals).length, `<a href="${perfLink({ tab: "cycles", cycle: c.id })}">${t("View")}</a>`]);
  return classicCard({ title: "Evaluation Cycles", actions: `<button class="btn primary" data-act="perf-new-cycle">${ic("plus")} ${t("Create Cycle")}</button>`,
    intro: `<p class="perf-intro">${t("Each cycle runs through five stages: Writing OKRs, Auditing OKRs, Performance Evaluation, Auditing Results, Follow Up & Review. Reminders go out when a stage starts and the day before it ends.")}</p>`,
    body: dataTable(["Name", "Template", "Branches", "Year", "Period", "Current Stage", "Status", "Employees", "Actions"], rows) });
}
function perfEvalRow(c, ev, from) {
  const tpl = perfTpl(c), s = perfFinal(ev, tpl);
  return [empCell(ev.empId), esc(userName(perfMgr(ev.empId)) || "—"), pchip(ev.okr), pchip(ev.selfStatus), pchip(ev.mgrStatus),
    s == null ? "—" : `<b>${f2(s)}</b> <small class="muted">${esc(t(perfLabel(s)))}</small>`, pchip(ev.adjustments.length && ev.result !== "Approved" ? "Adjusted" : ev.result),
    ev.ack ? pchip("Acknowledged") : "—", `<a href="${perfLink({ tab: "eval", cycle: c.id, emp: ev.empId, from })}">${t("Open")}</a>`];
}
function perfCycleDetail(id) {
  const c = perfCyc(id);
  if (!c) return perfEmpty("This cycle doesn't exist.");
  const tpl = perfTpl(c), work = perfOpenWork(c), active = c.status !== "Closed";
  const btns = `${active ? `<button class="btn primary" data-act="perf-next" data-cycle="${c.id}">${t(c.status === "Scheduled" ? "Start now" : c.stage >= 4 ? "Close cycle" : "Move to next stage")}</button>` : ""}
    ${c.status === "Active" ? `<button class="btn" data-act="perf-remind" data-cycle="${c.id}">${ic("send")} ${t("Send reminders")}</button>` : ""}
    ${active ? `<button class="btn" data-act="perf-dates" data-cycle="${c.id}">${ic("calendar")} ${t("Change dates")}</button>` : ""}
    <button class="btn" data-act="perf-summary" data-cycle="${c.id}">${t("View summary")}</button>`;
  const rows = Object.values(c.evals).map((ev) => perfEvalRow(c, ev, "cycles"));
  return `<section class="glass"><div class="panel-head"><h3>${esc(t(c.name))} ${pchip(c.status)}</h3><a href="${perfLink({ tab: "cycles" })}">← ${t("All cycles")}</a></div>
    ${perfStepsBar(c)}
    <div class="perf-meta"><span>${t("Template")}: <b>${esc(t(tpl.name))}</b></span><span>${t("Branches")}: <b>${esc(c.branches.map((b) => t(b)).join(", "))}</b></span><span>${t("Year")}: <b>${c.year}</b></span><span>${t("Period")}: <b>${esc(t(c.period))}</b></span><span>${esc(perfStageNote(c))}</span>${c.status === "Active" ? `<span>${t("Auto-advance")}: <b>${t(c.autoAdvance ? "On" : "Off")}</b></span>` : ""}</div>
    <div class="perf-actions">${btns}</div>
    ${work.length ? `<div class="banner info">${ic("info")} ${work.length} ${t("open item(s) in this stage")}: ${esc(work.slice(0, 4).map((w) => w.text).join("; "))}${work.length > 4 ? "…" : ""}</div>` : c.status === "Active" ? `<div class="banner info">${ic("check")} ${t("Nothing is open in this stage. You can move to the next stage.")}</div>` : ""}
    </section>
    ${classicCard({ title: "Employees in this cycle", body: dataTable(["Employee", "Direct Manager", "OKRs", "Self-evaluation", "Manager evaluation", "Score", "Result", "Follow Up", "Actions"], rows) })}
    ${classicCard({ title: "Cycle history", body: `<div class="perf-log">${c.log.slice().reverse().map((l) => `<div><small>${fmtDateTime(l.at)}</small> <b>${esc(perfWho(l.by))}</b> — ${esc(t(l.text))}</div>`).join("") || `<div class="note">${t("No history yet.")}</div>`}</div>` })}`;
}

/* ---------- My Evaluation / My Team ---------- */
function perfCyclePicker(list, cur, tab) {
  if (list.length < 2) return "";
  return `<div class="perf-picker">${t("Cycle")}: ${list.map((c) => `<a class="fchip ${c.id === cur.id ? "on" : ""}" href="${perfLink({ tab, cycle: c.id })}">${esc(t(c.name))}</a>`).join("")}</div>`;
}
function perfMyTab(q) {
  const u = me(), mine = S.perf.cycles.filter((c) => c.evals[u] && c.status !== "Scheduled");
  const c = (q.cycle && mine.find((x) => x.id === q.cycle)) || mine.find((x) => x.status === "Active") || mine[0];
  if (!c) return perfEmpty(isHR(u) || reportsOf(u).length ? "You aren't part of an evaluation cycle. Use My Team or Evaluation Cycles to follow others." : "You aren't part of an evaluation cycle yet.");
  return perfCyclePicker(mine, c, "my") + perfEvalView(c, u, "my");
}
function perfTeamTab(q) {
  const u = me(), reps = reportsOf(u);
  const list = S.perf.cycles.filter((c) => c.status !== "Scheduled" && reps.some((r) => c.evals[r]));
  const c = (q.cycle && list.find((x) => x.id === q.cycle)) || list.find((x) => x.status === "Active") || list[0];
  if (!c) return perfEmpty("None of your team is in an evaluation cycle.");
  const evs = reps.filter((r) => c.evals[r]).map((r) => c.evals[r]);
  const work = perfOpenWork(c).filter((w) => w.to === u && w.empId !== u);
  const rows = evs.map((ev) => { const w = work.filter((x) => x.empId === ev.empId); const r = perfEvalRow(c, ev, "team"); r.splice(1, 1); r.push(w.length ? `<span class="perf-todo">${esc(w.map((x) => x.text).join("; "))}</span>` : `<span class="muted">${t("Nothing to do")}</span>`); return r; });
  return perfCyclePicker(list, c, "team") + `<section class="glass"><div class="panel-head"><h3>${esc(t(c.name))} ${pchip(c.status)}</h3><span class="muted">${esc(perfStageNote(c))}</span></div>${perfStepsBar(c)}
    ${work.length ? `<div class="banner warn">${ic("warn")} ${work.length} ${t("item(s) waiting for you")}.</div>` : ""}</section>
    ${classicCard({ title: "My Team", body: dataTable(["Employee", "OKRs", "Self-evaluation", "Manager evaluation", "Score", "Result", "Follow Up", "Actions", "Waiting for you"], rows) })}`;
}

/* ---------- One employee's evaluation ---------- */
const perfRatingSelect = (name, val, w = null) => `<select name="${name}" ${w != null ? `data-weight="${w}"` : ""}><option value="">${t("Select")}</option>${PERF_SCALE.map(([v, l]) => `<option value="${v}" ${+val === v ? "selected" : ""}>${v} – ${esc(t(l))}</option>`).join("")}</select>`;
const perfRatingText = (v) => (v ? `<b>${v}</b> <small class="muted">${esc(t(PERF_SCALE.find((x) => x[0] === +v)[1]))}</small>` : "—");

function perfEvalView(c, emp, from) {
  const u = me(), ev = c.evals[emp], tpl = perfTpl(c), mgr = perfMgr(emp);
  if (!ev) return perfEmpty("This employee isn't part of this cycle.");
  if (!perfCanSee(emp)) return `<div class="banner risk">${ic("lock")} ${t("You don't have access to this evaluation.")}</div>`;
  const isEmp = u === emp, isMgr = u === mgr, isHRx = isHR(u) && u !== emp;
  const active = c.status === "Active", st = c.status === "Closed" ? 5 : c.status === "Scheduled" ? -1 : c.stage;
  const showResult = !isEmp || st >= 4; // employees see results from Follow Up & Review
  const score = perfFinal(ev, tpl), U = USERS[emp], da = `data-cycle="${c.id}" data-emp="${emp}"`;
  const backTo = from && from !== "my" ? perfLink({ tab: from, cycle: c.id }) : "";

  const head = `<section class="glass perf-head">
    <div class="emp-card">${avatar(emp)}<div><b>${esc(userName(emp))}</b><small>#${U.no} • ${esc(t(U.title))} • ${esc(t(U.dept))}</small><br><small>${t("Direct Manager")}: ${mgr ? esc(userName(mgr)) : "—"} · ${esc(t(c.name))}</small></div></div>
    <span class="grow"></span>${backTo ? `<a href="${backTo}">← ${t("Back")}</a>` : ""}
    <div class="tile perf-score"><small>${t("Final score")}</small>${showResult && score != null ? `<b>${f2(score)}</b>${pchip(perfLabel(score))}` : `<b>—</b><small>${t(isEmp && st < 4 ? "Shared at Follow Up & Review" : "Waiting for ratings")}</small>`}</div></section>
    <section class="glass">${perfStepsBar(c)}<div class="muted perf-stage-note">${esc(perfStageNote(c))}</div>${perfNextStepBanner(c, ev, { isEmp, isMgr, isHRx })}</section>`;

  // 1) Objectives (OKRs)
  const okrEditable = active && isEmp && ((st === 0 && ["Not Started", "Draft", "Returned"].includes(ev.okr)) || (st === 1 && ev.okr === "Returned"));
  const notes = ev.okrNotes.map((n) => `<div class="banner warn">${ic("warn")} <span><b>${esc(userName(n.by))}</b> ${t("returned the OKRs")} (${fmtDateTime(n.at)}): “${esc(n.text)}”</span></div>`).join("");
  const showSelf = st >= 2, showMgr = st >= 2 && showResult;
  let okrBody;
  if (okrEditable) okrBody = perfOkrEditor(c, ev);
  else if (!ev.objectives.length) okrBody = `<div class="note">${t("No objectives written yet.")}</div>`;
  else okrBody = dataTable(["#", "Objective", "Key results", "Weight", "Target", ...(showSelf ? ["Self rating"] : []), ...(showMgr ? ["Manager rating", "Manager note"] : [])],
    ev.objectives.map((o, i) => [i + 1, `<b>${esc(o.title)}</b>`, `<span class="perf-krs">${esc(o.krs)}</span>`, `${o.weight}%`, esc(o.target), ...(showSelf ? [perfRatingText(o.self)] : []), ...(showMgr ? [perfRatingText(o.mgr), esc(o.mgrNote || "")] : [])]));
  let okrActions = "";
  if (active && st <= 1 && isMgr && ev.okr === "Sent to Manager") okrActions = `<button class="btn text danger" data-act="perf-okr-return" ${da}>${t("Return to employee")}</button><button class="btn primary" data-act="perf-okr-mgr" ${da}>${t("Approve OKRs")}</button>`;
  if (active && st === 1 && isHRx && ["Sent to Manager", "Manager Approved"].includes(ev.okr)) okrActions = `<button class="btn text danger" data-act="perf-okr-return" ${da}>${t("Return with comment")}</button><button class="btn primary" data-act="perf-okr-hr" ${da}>${t("Approve OKRs (HR audit)")}</button>`;
  const okrCard = classicCard({ title: "Objectives (OKRs)", actions: `${pchip(ev.okr)}${okrActions}`, body: notes + okrBody });

  // 2) Self-evaluation
  let selfCard = "";
  if (st >= 2) {
    const selfEditable = active && st === 2 && isEmp && ev.selfStatus !== "Submitted" && ev.objectives.length;
    selfCard = classicCard({ title: "Self-evaluation", actions: pchip(ev.selfStatus), body: selfEditable
      ? `<form class="form" id="perfSelfForm" novalidate>${ev.objectives.map((o, i) => `<div class="perf-rate-row"><div><b>${esc(o.title)}</b><small>${esc(o.target)} · ${o.weight}%</small></div>${field("Your rating", perfRatingSelect(`s${i}`, o.self), true)}</div>`).join("")}
        ${field("Comment", `<textarea name="selfComment" placeholder="${t("What went well, what was hard")}">${esc(ev.selfComment)}</textarea>`)}</form>
        <div class="perf-actions"><span class="grow"></span><button class="btn" data-act="perf-self-save" ${da}>${t("Save draft")}</button><button class="btn primary" data-act="perf-self-submit" ${da}>${t("Submit self-evaluation")}</button></div>`
      : ev.selfStatus === "Submitted" ? `<div class="box"><dl class="kv"><dt>${t("Self score")}</dt><dd>${f2(perfObjScore(ev, "self"))}</dd><dt>${t("Comment")}</dt><dd>${esc(ev.selfComment || "—")}</dd></dl></div>`
      : `<div class="note">${t(ev.objectives.length ? "Not submitted yet." : "No objectives to rate.")}</div>` });
  }

  // 3) Manager evaluation (objective ratings + general factors)
  let mgrCard = "";
  if (st >= 2 && showResult) {
    const mgrEditable = active && st === 2 && isMgr && ev.mgrStatus !== "Submitted" && ev.objectives.length;
    mgrCard = classicCard({ title: "Manager evaluation", actions: pchip(ev.mgrStatus), body: mgrEditable
      ? `<form class="form" id="perfRateForm" novalidate data-ow="${tpl.objWeight}" data-fw="${tpl.factorWeight}">
        <div class="section-title">${t("Objectives")} (${tpl.objWeight}%)</div>
        ${ev.objectives.map((o, i) => `<div class="perf-rate-row"><div><b>${esc(o.title)}</b><small>${esc(o.target)} · ${o.weight}% · ${t("Self rating")}: ${o.self || "—"}</small></div>${field("Rating", perfRatingSelect(`m${i}`, o.mgr, o.weight), true)}${field("Note", `<input name="n${i}" value="${esc(o.mgrNote)}">`)}</div>`).join("")}
        <div class="section-title">${t("General factors")} (${tpl.factorWeight}%)</div>
        ${tpl.factors.map((f, j) => `<div class="perf-rate-row"><div><b>${esc(t(f))}</b><small>${esc(t(S.perf.factors.find((x) => x.name === f)?.desc || ""))}</small></div>${field("Rating", perfRatingSelect(`f${j}`, ev.factors[f]), true)}</div>`).join("")}
        ${field("Overall comment", `<textarea name="mgrComment">${esc(ev.mgrComment)}</textarea>`, true)}
        <div class="field calc"><span>${t("Calculated score")}</span><b data-live>—</b></div></form>
        <div class="perf-actions"><span class="grow"></span><button class="btn" data-act="perf-rate-save" ${da}>${t("Save draft")}</button><button class="btn primary" data-act="perf-rate-submit" ${da}>${t("Submit evaluation")}</button></div>`
      : ev.mgrStatus === "Submitted" || Object.keys(ev.factors).length ? `${dataTable(["General factor", "Rating"], tpl.factors.map((f) => [esc(t(f)), perfRatingText(ev.factors[f])]))}<div class="box perf-gap"><dl class="kv"><dt>${t("Overall comment")}</dt><dd>${esc(ev.mgrComment || "—")}</dd></dl></div>`
      : `<div class="note">${t("The direct manager hasn't rated yet.")}</div>` });
  }

  // 4) Result (score, HR audit and adjustments)
  let resultCard = "";
  if (st >= 2 && showResult) {
    const calc = perfCalc(ev, tpl), o = perfObjScore(ev), f = perfFacScore(ev, tpl);
    const hrAct = active && st === 3 && isHRx ? `<button class="btn" data-act="perf-adjust" ${da}>${t("Adjust score")}</button>${ev.result !== "Approved" ? `<button class="btn primary" data-act="perf-result-ok" ${da}>${t("Approve result")}</button>` : ""}` : "";
    resultCard = classicCard({ title: "Result", actions: `${pchip(ev.result)}${hrAct}`, body: `<div class="kpis">
        <div class="kpi"><small>${t("Objectives score")} × ${tpl.objWeight}%</small><b>${f2(o)}</b></div>
        <div class="kpi"><small>${t("General factors score")} × ${tpl.factorWeight}%</small><b>${f2(f)}</b></div>
        <div class="kpi"><small>${t("Calculated score")}</small><b>${f2(calc)}</b></div>
        <div class="kpi"><small>${t("Final score")}</small><b>${f2(score)}</b> ${score != null ? pchip(perfLabel(score)) : ""}</div></div>
      <div class="note">${t("Scale: Outstanding ≥ 4.5 · Exceeds Expectations ≥ 3.5 · Meets Expectations ≥ 2.5 · Needs Improvement ≥ 1.5 · Unsatisfactory below 1.5.")}</div>
      ${ev.adjustments.length ? `<div class="section-title">${t("HR adjustments (audit trail)")}</div>${dataTable(["Date", "By", "From", "To", "Reason"], ev.adjustments.map((a) => [fmtDateTime(a.at), esc(userName(a.by)), f2(a.from), `<b>${f2(a.to)}</b>`, esc(a.reason)]))}` : ""}` });
  }

  // 5) Follow Up & Review
  let followCard = "";
  if (st >= 4) {
    const canAck = active && isEmp && !ev.ack, canDev = active && (isMgr || isHRx);
    followCard = classicCard({ title: "Follow Up & Review", actions: `${ev.ack ? pchip("Acknowledged") : pchip("Pending")}${canAck ? `<button class="btn primary" data-act="perf-ack" ${da}>${t("Acknowledge result")}</button>` : ""}${canDev ? `<button class="btn" data-act="perf-dev" ${da}>${ic("plus")} ${t("Add development action")}</button>` : ""}`,
      body: `${ev.ack ? `<div class="note">${t("Acknowledged by the employee on")} ${fmtDateTime(ev.ack.at)}.</div>` : ""}
        ${dataTable(["Development action", "Due date", "Added by", "Added on"], ev.devActions.map((d) => [esc(d.text), fmtDate(d.due), esc(userName(d.by)), fmtDate(d.at)]), "No development actions yet")}` });
  }

  const logCard = classicCard({ title: "Activity", body: `<div class="perf-log">${ev.log.slice(0, 14).map((l) => `<div><small>${fmtDateTime(l.at)}</small> <b>${esc(perfWho(l.by))}</b> — ${esc(t(l.text))}</div>`).join("") || `<div class="note">${t("No activity yet.")}</div>`}</div>` });
  return head + okrCard + selfCard + mgrCard + resultCard + followCard + logCard;
}

// Tells the viewer what is expected from them right now.
function perfNextStepBanner(c, ev, { isEmp, isMgr, isHRx }) {
  if (c.status !== "Active") return "";
  const w = perfOpenWork(c).filter((x) => x.empId === ev.empId && (x.to === me() || (isHRx && x.kind.startsWith("audit"))));
  if (w.length) return `<div class="banner warn">${ic("warn")} ${t("Your next step")}: <b>${esc(w.map((x) => x.text).join("; "))}</b></div>`;
  const others = perfOpenWork(c).filter((x) => x.empId === ev.empId);
  return others.length ? `<div class="banner info">${ic("info")} ${t("Waiting for")}: ${esc(others.map((x) => `${userName(x.to)} (${x.text})`).join("; "))}</div>` : `<div class="banner info">${ic("check")} ${t("Nothing is open for this employee in this stage.")}</div>`;
}

function perfOkrEditor(c, ev) {
  const key = `${c.id}|${ev.empId}`;
  const objs = ui.perfDraft?.key === key ? ui.perfDraft.objs : ev.objectives.length ? ev.objectives : [perfObj("", "", 100, "")];
  const tpls = S.perf.okrTemplates;
  return `<form class="form" id="perfOkrForm" novalidate data-key="${key}">
    ${objs.map((o, i) => `<div class="perf-obj-row" data-row="${i}" data-id="${esc(o.id || "")}">
      <div class="perf-obj-head"><b>${t("Objective")} ${i + 1}</b>${objs.length > 1 ? `<button type="button" class="btn text danger" data-act="perf-obj-del" data-i="${i}">${ic("trash")} ${t("Remove")}</button>` : ""}</div>
      ${field("Title", `<input name="t${i}" value="${esc(o.title)}" placeholder="${t("e.g. Raise customer retention")}">`, true)}
      ${field("Key results", `<textarea name="k${i}" rows="2" placeholder="${t("One key result per line")}">${esc(o.krs)}</textarea>`)}
      <div class="row2">${field("Weight %", `<input type="number" name="w${i}" data-w min="1" max="100" value="${esc(o.weight)}">`, true)}${field("Target", `<input name="g${i}" value="${esc(o.target)}">`, true)}</div></div>`).join("")}
    <div class="field calc"><span>${t("Total weight (must be 100%)")}</span><b data-wsum>—</b><input type="hidden" name="wtotal"></div></form>
    <div class="perf-actions"><button class="btn" data-act="perf-obj-add">${ic("plus")} ${t("Add objective")}</button>
      <select id="perfOkrTpl" class="perf-select">${opts(tpls.map((x) => [x.id, x.name]))}</select><button class="btn text" data-act="perf-obj-tpl">${t("Load from OKR template")}</button>
      <span class="grow"></span><button class="btn" data-act="perf-okr-save" data-cycle="${c.id}" data-emp="${ev.empId}">${t("Save draft")}</button><button class="btn primary" data-act="perf-okr-submit" data-cycle="${c.id}" data-emp="${ev.empId}">${t("Submit to manager")}</button></div>`;
}
function perfReadOkr(form) {
  return $$(".perf-obj-row", form).map((row) => { const i = row.dataset.row, v = (n) => (form.elements[n]?.value || "").trim(); return { id: row.dataset.id || uid("o"), title: v(`t${i}`), krs: v(`k${i}`), weight: +v(`w${i}`) || 0, target: v(`g${i}`), self: null, mgr: null, mgrNote: "" }; });
}
function perfWeightSum(form) {
  const sum = $$("[data-w]", form).reduce((a, el) => a + (+el.value || 0), 0);
  const b = $("[data-wsum]", form); b.textContent = `${sum}%`; b.classList.toggle("perf-bad", sum !== 100);
  form.elements.wtotal.value = sum;
  return sum;
}
function perfRateLive(form) {
  const ow = +form.dataset.ow, fw = +form.dataset.fw;
  const objs = $$("select[name^=m]", form), facs = $$("select[name^=f]", form);
  const b = $("[data-live]", form);
  if (objs.some((s) => !s.value) || facs.some((s) => !s.value)) { b.textContent = t("Rate everything to see the score"); return; }
  const tw = objs.reduce((a, s) => a + +s.dataset.weight, 0) || 100;
  const o = objs.reduce((a, s) => a + +s.dataset.weight * +s.value, 0) / tw;
  const f = facs.length ? facs.reduce((a, s) => a + +s.value, 0) / facs.length : 0;
  const sc = facs.length ? (o * ow + f * fw) / 100 : o;
  b.textContent = `${f2(sc)} · ${t(perfLabel(sc))}`;
}

/* ---------- Templates (HR) ---------- */
function perfTemplatesTab() {
  const P = S.perf;
  const used = (id) => P.cycles.filter((c) => c.templateId === id).length;
  return classicCard({ title: "Evaluation Templates", actions: `<button class="btn primary" data-act="perf-new-tpl">${ic("plus")} ${t("Add template")}</button>`,
      body: dataTable(["Name", "Objectives weight", "General factors weight", "General factors", "Rating scale", "Used in cycles"], P.templates.map((x) => [`<b>${esc(t(x.name))}</b>`, `${x.objWeight}%`, `${x.factorWeight}%`, esc(x.factors.map((f) => t(f)).join(", ") || "—"), `1–5`, used(x.id)])) })
    + classicCard({ title: "General Factors", actions: `<button class="btn" data-act="perf-new-factor">${ic("plus")} ${t("Add factor")}</button>`,
      body: dataTable(["Factor", "Description", "Used in templates"], P.factors.map((f) => [`<b>${esc(t(f.name))}</b>`, esc(t(f.desc)), P.templates.filter((x) => x.factors.includes(f.name)).length])) })
    + classicCard({ title: "OKR Templates", actions: `<button class="btn" data-act="perf-new-okrtpl">${ic("plus")} ${t("Add OKR template")}</button>`,
      body: dataTable(["Name", "Department", "Objectives"], P.okrTemplates.map((x) => [`<b>${esc(t(x.name))}</b>`, esc(x.dept ? t(x.dept) : t("All departments")), `<ul class="perf-ul">${x.objectives.map((o) => `<li>${esc(o.title)} <small class="muted">(${o.weight}%)</small></li>`).join("")}</ul>`])) });
}

/* ---------- Reports ---------- */
function perfScope(u = me()) { return isHR(u) ? null : new Set(reportsOf(u)); }
function perfReportRows(c) {
  const tpl = perfTpl(c), scope = perfScope();
  return Object.values(c.evals).filter((ev) => !scope || scope.has(ev.empId)).map((ev) => ({ ev, emp: ev.empId, o: perfObjScore(ev), f: perfFacScore(ev, tpl), s: perfFinal(ev, tpl), adj: ev.adjustments.length > 0 }));
}
function perfReportsTab(q) {
  const list = S.perf.cycles.filter((c) => c.status !== "Scheduled").sort((a, b) => (a.status === "Closed") - (b.status === "Closed") || b.year - a.year);
  const c = (q.cycle && perfCyc(q.cycle)) || list.find((x) => x.status === "Closed") || list[0];
  if (!c) return perfEmpty("No cycles yet.");
  const rows = perfReportRows(c), scored = rows.filter((r) => r.s != null);
  const avg = scored.length ? scored.reduce((a, r) => a + r.s, 0) / scored.length : null;
  const dist = PERF_LABELS.map((l) => [l, scored.filter((r) => perfLabel(r.s) === l).length]);
  const depts = [...new Set(rows.map((r) => USERS[r.emp].dept))].map((d) => { const rs = scored.filter((r) => USERS[r.emp].dept === d); const a = rs.length ? rs.reduce((x, r) => x + r.s, 0) / rs.length : null; return [esc(t(d)), rows.filter((r) => USERS[r.emp].dept === d).length, rs.length, f2(a), a != null ? pchip(perfLabel(a)) : "—"]; });
  return `${perfCyclePicker(list, c, "reports")}
    <div class="kpis"><div class="kpi"><small>${t("Employees")}</small><b>${rows.length}</b></div><div class="kpi"><small>${t("Evaluated")}</small><b>${scored.length}</b></div>
      <div class="kpi"><small>${t("Average score")}</small><b>${f2(avg)}</b></div><div class="kpi"><small>${t("Adjusted by HR")}</small><b>${rows.filter((r) => r.adj).length}</b></div></div>
    ${perfScope() ? `<div class="banner info">${ic("info")} ${t("You see your direct reports only.")}</div>` : ""}
    ${c.status !== "Closed" ? `<div class="banner warn">${ic("warn")} ${t("This cycle is still running; scores can change.")}</div>` : ""}
    <div class="two-col">${classicCard({ title: "Distribution by rating", body: `<div class="perf-dist">${dist.map(([l, n]) => `<div class="perf-bar-row"><span>${esc(t(l))}</span><span class="perf-bar"><i style="inline-size:${scored.length ? (n / scored.length) * 100 : 0}%"></i></span><b>${n}</b></div>`).join("")}</div>` })}
      ${classicCard({ title: "By department", body: dataTable(["Department", "Employees", "Evaluated", "Average score", "Rating"], depts) })}</div>
    ${classicCard({ title: "Employee results", actions: `<button class="btn text" data-act="perf-csv" data-cycle="${c.id}">${t("Export CSV")} ${ic("export")}</button>`,
      body: dataTable(["Employment No.", "Employee", "Department", "Direct Manager", "Objectives score", "General factors score", "Final score", "Rating"], rows.map((r) => [USERS[r.emp].no, `<a href="${perfLink({ tab: "eval", cycle: c.id, emp: r.emp, from: "reports" })}">${esc(userName(r.emp))}</a>`, esc(t(USERS[r.emp].dept)), esc(userName(perfMgr(r.emp)) || "—"), f2(r.o), f2(r.f), `<b>${f2(r.s)}</b>${r.adj ? ` <small class="muted">(${t("adjusted")})</small>` : ""}`, r.s != null ? pchip(perfLabel(r.s)) : "—"])) })}`;
}

/* ===================================================================== */
/* Performance: actions                                                   */
/* ===================================================================== */
const perfCtx = (el) => { const c = perfCyc(el.dataset.cycle); return { c, ev: c?.evals[el.dataset.emp], tpl: c && perfTpl(c) }; };
const perfDone = (msg) => { save(); toast(msg); render(); };

registerActions({
  "perf-obj-add": () => { const f = $("#perfOkrForm"), objs = perfReadOkr(f); objs.push(perfObj("", "", 0, "")); ui.perfDraft = { key: f.dataset.key, objs }; render(); },
  "perf-obj-del": (el) => { const f = $("#perfOkrForm"), objs = perfReadOkr(f); objs.splice(+el.dataset.i, 1); ui.perfDraft = { key: f.dataset.key, objs }; render(); },
  "perf-obj-tpl": () => {
    const f = $("#perfOkrForm"), x = S.perf.okrTemplates.find((o) => o.id === $("#perfOkrTpl").value);
    if (!x) { toast(t("Pick an OKR template first"), true); return; }
    ui.perfDraft = { key: f.dataset.key, objs: x.objectives.map((o) => perfObj(o.title, o.krs, o.weight, o.target)) }; render(); toast(t("Template loaded — edit it and submit"));
  },
  "perf-okr-save": (el) => {
    const { ev } = perfCtx(el), form = $("#perfOkrForm");
    ev.objectives = perfReadOkr(form).filter((o) => o.title || o.krs || o.target); ev.okr = ev.okr === "Returned" ? "Returned" : "Draft";
    ui.perfDraft = null; perfLog(ev, "OKRs saved as draft"); perfDone(t("Draft saved"));
  },
  "perf-okr-submit": (el) => {
    const { c, ev } = perfCtx(el), form = $("#perfOkrForm"), h = formErrors(form), objs = perfReadOkr(form);
    objs.forEach((o, i) => { h.need(`t${i}`, "Title"); h.need(`g${i}`, "Target"); if (!(o.weight > 0)) h.bad(`w${i}`, t("Weight must be more than 0")); });
    const sum = perfWeightSum(form);
    if (sum !== 100) h.bad("wtotal", `${t("Weights must total 100%")} (${t("now")} ${sum}%)`);
    if (h.errors.length) { toast(h.errors[0], true); return; }
    ev.objectives = objs; ui.perfDraft = null;
    const m = perfMgr(ev.empId);
    ev.okr = m ? "Sent to Manager" : "Manager Approved";
    perfLog(ev, "OKRs submitted to the direct manager");
    if (m) notify(m, `${userName(ev.empId)} ${t("submitted OKRs for your review")} (${c.name}).`, null, perfLink({ tab: "eval", cycle: c.id, emp: ev.empId, from: "team" }));
    perfDone(t("OKRs submitted to your manager"));
  },
  "perf-okr-mgr": (el) => {
    const { c, ev } = perfCtx(el);
    ev.okr = "Manager Approved"; perfLog(ev, "OKRs approved by the direct manager");
    notify(ev.empId, `${t("Your OKRs were approved by your manager")} (${c.name}).`, null, perfLink({ tab: "my", cycle: c.id }));
    if (c.stage === 1) notify(perfAuditor(ev.empId), `${t("OKRs ready for HR audit")}: ${userName(ev.empId)} (${c.name}).`, null, perfLink({ tab: "eval", cycle: c.id, emp: ev.empId, from: "cycles" }));
    perfDone(t("OKRs approved"));
  },
  "perf-okr-hr": (el) => {
    const { c, ev } = perfCtx(el);
    ev.okr = "HR Approved"; perfLog(ev, "OKRs approved by HR");
    notify(ev.empId, `${t("HR approved your OKRs")} (${c.name}).`, null, perfLink({ tab: "my", cycle: c.id }));
    perfDone(t("OKRs approved"));
  },
  "perf-okr-return": (el) => {
    const { c, ev } = perfCtx(el);
    confirmModal({ title: t("Return OKRs to the employee"), text: t("The employee edits the objectives and submits them again. A comment is required."),
      body: `<form class="form" novalidate>${field("Comment", `<textarea name="note" placeholder="${t("What needs to change?")}"></textarea>`, true)}</form>`, okLabel: t("Return"), okClass: "danger",
      onOk: (m) => {
        const h = formErrors($("form", m)); h.need("note", "Comment"); if (h.errors.length) return false;
        ev.okr = "Returned"; ev.okrNotes.push({ by: me(), at: now(), text: h.v("note") }); perfLog(ev, `OKRs returned: “${h.v("note")}”`);
        notify(ev.empId, `${t("Your OKRs were returned")}: “${h.v("note")}” (${c.name}).`, null, perfLink({ tab: "my", cycle: c.id }));
        perfDone(t("OKRs returned to the employee"));
      } });
  },
  "perf-self-save": (el) => {
    const { ev } = perfCtx(el), form = $("#perfSelfForm");
    ev.objectives.forEach((o, i) => (o.self = +form.elements[`s${i}`].value || null)); ev.selfComment = form.elements.selfComment.value.trim();
    perfDone(t("Draft saved"));
  },
  "perf-self-submit": (el) => {
    const { c, ev } = perfCtx(el), form = $("#perfSelfForm"), h = formErrors(form);
    ev.objectives.forEach((o, i) => h.need(`s${i}`, `${t("Rating for")} “${o.title}”`));
    if (h.errors.length) { toast(t("Rate every objective before you submit"), true); return; }
    ev.objectives.forEach((o, i) => (o.self = +h.v(`s${i}`))); ev.selfComment = h.v("selfComment"); ev.selfStatus = "Submitted";
    perfLog(ev, "Self-evaluation submitted");
    const m = perfMgr(ev.empId); if (m) notify(m, `${userName(ev.empId)} ${t("submitted a self-evaluation")} (${c.name}).`, null, perfLink({ tab: "eval", cycle: c.id, emp: ev.empId, from: "team" }));
    perfDone(t("Self-evaluation submitted"));
  },
  "perf-rate-save": (el) => {
    const { ev, tpl } = perfCtx(el), form = $("#perfRateForm");
    ev.objectives.forEach((o, i) => { o.mgr = +form.elements[`m${i}`].value || null; o.mgrNote = form.elements[`n${i}`].value.trim(); });
    tpl.factors.forEach((f, j) => (ev.factors[f] = +form.elements[`f${j}`].value || null)); ev.mgrComment = form.elements.mgrComment.value.trim();
    if (ev.mgrStatus === "Not Started") ev.mgrStatus = "Draft";
    perfDone(t("Draft saved"));
  },
  "perf-rate-submit": (el) => {
    const { c, ev, tpl } = perfCtx(el), form = $("#perfRateForm"), h = formErrors(form);
    ev.objectives.forEach((o, i) => h.need(`m${i}`, `${t("Rating for")} “${o.title}”`));
    tpl.factors.forEach((f, j) => h.need(`f${j}`, `${t("Rating for")} “${t(f)}”`));
    h.need("mgrComment", "Overall comment");
    if (h.errors.length) { toast(h.errors[0], true); return; }
    ev.objectives.forEach((o, i) => { o.mgr = +h.v(`m${i}`); o.mgrNote = h.v(`n${i}`); });
    tpl.factors.forEach((f, j) => (ev.factors[f] = +h.v(`f${j}`))); ev.mgrComment = h.v("mgrComment"); ev.mgrStatus = "Submitted";
    perfLog(ev, `Manager evaluation submitted (score ${f2(perfCalc(ev, tpl))})`);
    notify(perfAuditor(ev.empId), `${userName(me())} ${t("rated")} ${userName(ev.empId)} (${c.name}).`, null, perfLink({ tab: "eval", cycle: c.id, emp: ev.empId, from: "cycles" }));
    perfDone(t("Evaluation submitted"));
  },
  "perf-adjust": (el) => {
    const { ev, tpl } = perfCtx(el), cur = perfFinal(ev, tpl);
    confirmModal({ title: t("Adjust score"), text: `${t("Current score")}: ${f2(cur)}. ${t("Every change is kept in the audit trail.")}`,
      body: `<form class="form" novalidate>${field("New score (1–5)", `<input type="number" name="score" min="1" max="5" step="0.01" value="${cur != null ? cur.toFixed(2) : ""}">`, true)}${field("Reason", `<textarea name="reason"></textarea>`, true)}</form>`, okLabel: t("Save adjustment"),
      onOk: (m) => {
        const h = formErrors($("form", m)); h.need("score", "New score"); h.need("reason", "Reason");
        const s = +h.v("score"); if (h.v("score") && (s < 1 || s > 5)) h.bad("score", t("The score must be between 1 and 5"));
        if (h.errors.length) return false;
        ev.adjustments.push({ at: now(), by: me(), from: cur, to: +s.toFixed(2), reason: h.v("reason") });
        perfLog(ev, `Score adjusted by HR: ${f2(cur)} → ${s.toFixed(2)} (${h.v("reason")})`);
        perfDone(t("Score adjusted"));
      } });
  },
  "perf-result-ok": (el) => { const { ev } = perfCtx(el); ev.result = "Approved"; perfLog(ev, "Result approved by HR"); perfDone(t("Result approved")); },
  "perf-ack": (el) => {
    const { c, ev } = perfCtx(el);
    ev.ack = { at: now() }; perfLog(ev, "Result acknowledged by the employee");
    const m = perfMgr(ev.empId); if (m) notify(m, `${userName(ev.empId)} ${t("acknowledged the evaluation result")} (${c.name}).`, null, perfLink({ tab: "eval", cycle: c.id, emp: ev.empId, from: "team" }));
    perfDone(t("Result acknowledged"));
  },
  "perf-dev": (el) => {
    const { c, ev } = perfCtx(el);
    confirmModal({ title: t("Add development action"), body: `<form class="form" novalidate>${field("Action", `<textarea name="text" placeholder="${t("e.g. Negotiation course")}"></textarea>`, true)}${field("Due date", `<input type="date" name="due" min="${todayIso()}">`, true)}</form>`, okLabel: t("Add"),
      onOk: (m) => {
        const h = formErrors($("form", m)); h.need("text", "Action"); h.need("due", "Due date");
        if (h.v("due") && h.v("due") < todayIso()) h.bad("due", t("The due date can't be in the past"));
        if (h.errors.length) return false;
        ev.devActions.push({ text: h.v("text"), due: h.v("due"), by: me(), at: now() }); perfLog(ev, `Development action added: ${h.v("text")}`);
        notify(ev.empId, `${t("New development action")}: ${h.v("text")} (${c.name}).`, null, perfLink({ tab: "my", cycle: c.id }));
        perfDone(t("Development action added"));
      } });
  },
  "perf-next": (el) => {
    const c = perfCyc(el.dataset.cycle), open = perfOpenWork(c), last = c.stage >= 4 && c.status === "Active";
    const next = c.status === "Scheduled" ? PERF_STAGES[0].label : last ? "" : PERF_STAGES[c.stage + 1].label;
    confirmModal({ title: t(c.status === "Scheduled" ? "Start now" : last ? "Close cycle" : "Move to next stage"),
      text: last ? t("Results become final and read-only.") : `${t("The cycle moves to")} “${t(next)}”. ${t("Everyone in the cycle is notified.")}`,
      body: open.length ? `<div class="banner warn">${ic("warn")} ${open.length} ${t("open item(s) will be left behind")}: ${esc(open.slice(0, 5).map((w) => w.text).join("; "))}${open.length > 5 ? "…" : ""}</div>` : "",
      okLabel: t(last ? "Close cycle" : "Move"), onOk: () => { perfAdvance(c); perfDone(t(last ? "Cycle closed" : "Stage changed")); } });
  },
  "perf-remind": (el) => { const c = perfCyc(el.dataset.cycle), n = perfSendReminders(c); save(); render(); toast(n ? `${t("Reminders sent to")} ${n} ${t("people")}` : t("Nobody has open work in this stage")); },
  "perf-dates": (el) => {
    const c = perfCyc(el.dataset.cycle), cur = Math.max(c.stage, 0);
    confirmModal({ title: t("Change dates"), wide: true, text: t("Durations are in days. The last stage stays open until HR closes the cycle."),
      body: `<form class="form" novalidate>${field(c.status === "Scheduled" ? "Cycle start date" : "Current stage started on", `<input type="date" name="start" value="${c.starts[cur]}">`, true)}
        <div class="perf-grid4">${PERF_STAGES.slice(0, 4).map((s, i) => field(s.label, `<input type="number" name="d${i}" min="1" max="90" value="${c.durations[i]}" ${i < c.stage && c.status === "Active" ? "disabled" : ""}>`, true)).join("")}</div>
        <label class="perf-check"><input type="checkbox" name="auto" ${c.autoAdvance ? "checked" : ""}> ${t("Move to the next stage automatically when a stage's days run out (checked each day)")}</label></form>`,
      okLabel: t("Save"), onOk: (m) => {
        const form = $("form", m), h = formErrors(form); h.need("start", "Start date");
        if (c.status === "Scheduled" && h.v("start") && h.v("start") < todayIso()) h.bad("start", t("The start date can't be in the past"));
        if (c.status === "Active" && h.v("start") > todayIso()) h.bad("start", t("The current stage can't start in the future"));
        if (c.status === "Active" && cur > 0 && h.v("start") < c.starts[cur - 1]) h.bad("start", t("It can't start before the previous stage"));
        PERF_STAGES.slice(0, 4).forEach((s, i) => { const d = form.elements[`d${i}`]; if (!d.disabled && !(Number.isInteger(+d.value) && +d.value >= 1 && +d.value <= 90)) h.bad(`d${i}`, t("Enter 1 to 90 days")); });
        if (h.errors.length) return false;
        c.starts[cur] = h.v("start"); PERF_STAGES.slice(0, 4).forEach((s, i) => { const d = form.elements[`d${i}`]; if (!d.disabled) c.durations[i] = +d.value; });
        c.autoAdvance = form.elements.auto.checked; c.log.push({ at: now(), by: me(), text: "Dates changed" });
        perfDone(t("Dates updated"));
      } });
  },
  "perf-summary": (el) => {
    const c = perfCyc(el.dataset.cycle), tpl = perfTpl(c), evs = Object.values(c.evals), n = (f) => evs.filter(f).length;
    const scored = evs.map((ev) => perfFinal(ev, tpl)).filter((s) => s != null);
    const work = perfOpenWork(c);
    confirmModal({ title: `${t("Summary")}: ${esc(t(c.name))}`, wide: true,
      body: `<div class="kpis perf-kpis-sm"><div class="kpi"><small>${t("Employees")}</small><b>${evs.length}</b></div><div class="kpi"><small>${t("OKRs approved by HR")}</small><b>${n((e) => e.okr === "HR Approved")}</b></div>
        <div class="kpi"><small>${t("Self-evaluations submitted")}</small><b>${n((e) => e.selfStatus === "Submitted")}</b></div><div class="kpi"><small>${t("Manager evaluations submitted")}</small><b>${n((e) => e.mgrStatus === "Submitted")}</b></div>
        <div class="kpi"><small>${t("Results approved")}</small><b>${n((e) => e.result === "Approved")}</b></div><div class="kpi"><small>${t("Acknowledged")}</small><b>${n((e) => e.ack)}</b></div>
        <div class="kpi"><small>${t("Average score")}</small><b>${f2(scored.length ? scored.reduce((a, b) => a + b, 0) / scored.length : null)}</b></div></div>
        <div class="section-title">${t("Open in this stage")}</div>${work.length ? `<ul class="perf-ul">${work.map((w) => `<li><b>${esc(userName(w.to))}</b>: ${esc(w.text)}</li>`).join("")}</ul>` : `<div class="note">${t("Nothing open.")}</div>`}`,
      okLabel: t("Export CSV"), onOk: () => { perfExportCsv(c); return false; } });
  },
  "perf-csv": (el) => perfExportCsv(perfCyc(el.dataset.cycle)),
  "perf-new-cycle": () => perfCycleForm(),
  "perf-new-tpl": () => {
    confirmModal({ title: t("Add evaluation template"), body: `<form class="form" novalidate>${field("Name", `<input name="name">`, true)}
      <div class="row2">${field("Objectives weight %", `<input type="number" name="ow" value="70" min="0" max="100">`, true)}${field("General factors weight %", `<input type="number" name="fw" value="30" min="0" max="100">`, true)}</div>
      <div class="field"><label>${t("General factors")}</label><div class="perf-checks" data-f>${S.perf.factors.map((f) => `<label class="perf-check"><input type="checkbox" name="fac" value="${esc(f.name)}"> ${esc(t(f.name))}</label>`).join("")}</div></div></form>`,
      okLabel: t("Save"), onOk: (m) => {
        const form = $("form", m), h = formErrors(form); h.need("name", "Name");
        const ow = +h.v("ow"), fw = +h.v("fw"), facs = $$("[name=fac]:checked", form).map((x) => x.value);
        if (ow + fw !== 100) h.bad("fw", t("Weights must total 100%"));
        if (fw > 0 && !facs.length) { h.errors.push("x"); $("[data-f]", form).insertAdjacentHTML("afterend", `<div class="err">${t("Pick at least one factor")}</div>`); }
        if (S.perf.templates.some((x) => x.name.toLowerCase() === h.v("name").toLowerCase())) h.bad("name", t("A template with this name exists"));
        if (h.errors.length) return false;
        S.perf.templates.push({ id: uid("tpl"), name: h.v("name"), objWeight: ow, factorWeight: fw, factors: fw > 0 ? facs : [] });
        perfDone(t("Template added"));
      } });
  },
  "perf-new-factor": () => {
    confirmModal({ title: t("Add factor"), body: `<form class="form" novalidate>${field("Factor", `<input name="name">`, true)}${field("Description", `<textarea name="desc"></textarea>`)}</form>`, okLabel: t("Save"),
      onOk: (m) => { const h = formErrors($("form", m)); h.need("name", "Factor"); if (S.perf.factors.some((f) => f.name.toLowerCase() === h.v("name").toLowerCase())) h.bad("name", t("This factor exists")); if (h.errors.length) return false;
        S.perf.factors.push({ name: h.v("name"), desc: h.v("desc") }); perfDone(t("Factor added")); } });
  },
  "perf-new-okrtpl": () => {
    const depts = [...new Set(Object.values(USERS).map((x) => x.dept))];
    confirmModal({ title: t("Add OKR template"), wide: true, body: `<form class="form" novalidate><div class="row2">${field("Name", `<input name="name">`, true)}${field("Department", `<select name="dept"><option value="">${t("All departments")}</option>${opts(depts, "", false)}</select>`)}</div>
      ${[0, 1, 2].map((i) => `<div class="perf-grid3">${field(`${t("Objective")} ${i + 1}`, `<input name="t${i}">`, i === 0)}${field("Weight %", `<input type="number" name="w${i}" min="0" max="100">`, i === 0)}${field("Target", `<input name="g${i}">`)}</div>`).join("")}
      <div class="note">${t("Fill one to three objectives. Weights must total 100%.")}</div></form>`, okLabel: t("Save"),
      onOk: (m) => {
        const h = formErrors($("form", m)); h.need("name", "Name"); h.need("t0", "Objective");
        const objs = [0, 1, 2].filter((i) => h.v(`t${i}`)).map((i) => ({ title: h.v(`t${i}`), krs: "", weight: +h.v(`w${i}`) || 0, target: h.v(`g${i}`) }));
        [0, 1, 2].forEach((i) => { if (h.v(`t${i}`) && !(+h.v(`w${i}`) > 0)) h.bad(`w${i}`, t("Weight must be more than 0")); });
        if (objs.length && objs.reduce((a, o) => a + o.weight, 0) !== 100) h.bad("w0", t("Weights must total 100%"));
        if (h.errors.length) return false;
        S.perf.okrTemplates.push({ id: uid("okr"), name: h.v("name"), dept: h.v("dept"), objectives: objs }); perfDone(t("OKR template added"));
      } });
  },
});

function perfCycleForm() {
  const people = activePeople().filter((u) => u !== "magdy");
  const y = today().getFullYear();
  confirmModal({ title: t("Create evaluation cycle"), wide: true, text: t("Default durations follow ZenHR: Writing OKRs 5 days, Auditing OKRs 3, Performance Evaluation 10, Auditing Results 5, then Follow Up & Review until closed."),
    body: `<form class="form" novalidate>${field("Name", `<input name="name" value="${y + 1} ${t("Annual Evaluation")}">`, true)}
      <div class="row2">${field("Template", `<select name="tpl">${opts(S.perf.templates.map((x) => [x.id, x.name]), S.perf.templates[0].id)}</select>`, true)}${field("Branches", `<label class="perf-check"><input type="checkbox" name="branch" value="Egypt Branch" checked> ${t("Egypt Branch")}</label>`, true)}</div>
      <div class="perf-grid3">${field("Year", `<input type="number" name="year" value="${y + 1}" min="2020" max="2035">`, true)}${field("Period", `<select name="period">${opts(PERF_PERIODS, "Annual", false)}</select>`, true)}${field("Start date", `<input type="date" name="start" min="${todayIso()}" value="${todayIso()}">`, true)}</div>
      <div class="perf-grid4">${PERF_STAGES.slice(0, 4).map((s, i) => field(s.label, `<input type="number" name="d${i}" min="1" max="90" value="${s.days}">`, true)).join("")}</div>
      <div class="field"><label>${t("Employees")}<i>*</i></label><div class="perf-checks" data-people>${people.map((u) => `<label class="perf-check"><input type="checkbox" name="emp" value="${u}" checked> ${esc(userName(u))}</label>`).join("")}</div></div>
      <label class="perf-check"><input type="checkbox" name="auto" checked> ${t("Move to the next stage automatically when a stage's days run out (checked each day)")}</label></form>`,
    okLabel: t("Create Cycle"), onOk: (m) => {
      const form = $("form", m), h = formErrors(form);
      h.need("name", "Name"); h.need("tpl", "Template"); h.need("year", "Year"); h.need("start", "Start date");
      const emps = $$("[name=emp]:checked", form).map((x) => x.value), branches = $$("[name=branch]:checked", form).map((x) => x.value);
      if (h.v("year") && (+h.v("year") < 2020 || +h.v("year") > 2035)) h.bad("year", t("Enter a year between 2020 and 2035"));
      if (h.v("start") && h.v("start") < todayIso()) h.bad("start", t("The start date can't be in the past"));
      if (!branches.length) h.bad("branch", t("Pick at least one branch"));
      if (!emps.length) { h.errors.push("x"); $("[data-people]", form).insertAdjacentHTML("afterend", `<div class="err">${t("Pick at least one employee")}</div>`); }
      [0, 1, 2, 3].forEach((i) => { const v = +h.v(`d${i}`); if (!(Number.isInteger(v) && v >= 1 && v <= 90)) h.bad(`d${i}`, t("Enter 1 to 90 days")); });
      if (S.perf.cycles.some((c) => c.name.toLowerCase() === h.v("name").toLowerCase())) h.bad("name", t("A cycle with this name exists"));
      if (h.errors.length) return false;
      const c = { id: uid("cyc"), name: h.v("name"), templateId: h.v("tpl"), branches, year: +h.v("year"), period: h.v("period"), status: "Scheduled", stage: 0,
        durations: [0, 1, 2, 3].map((i) => +h.v(`d${i}`)).concat(0), starts: [h.v("start")], autoAdvance: form.elements.auto.checked, createdBy: me(), createdAt: now(), log: [{ at: now(), by: me(), text: "Cycle created" }], evals: {} };
      emps.forEach((u) => (c.evals[u] = perfNewEval(u)));
      S.perf.cycles.push(c);
      if (c.starts[0] <= todayIso()) perfAdvance(c);
      save(); toast(t("Cycle created")); go("performance", { tab: "cycles", cycle: c.id });
    } });
}
function perfExportCsv(c) {
  const tpl = perfTpl(c);
  downloadFile(`${c.name.replace(/\W+/g, "-")}.csv`, toCsv([["Employment No.", "Employee", "Department", "Direct Manager", "OKRs", "Self-evaluation", "Manager evaluation", "Objectives score", "General factors score", "Calculated score", "Final score", "Rating", "Adjusted", "Result", "Acknowledged"],
    ...perfReportRows(c).map((r) => [USERS[r.emp].no, USERS[r.emp].name, USERS[r.emp].dept, USERS[perfMgr(r.emp)]?.name || "", r.ev.okr, r.ev.selfStatus, r.ev.mgrStatus, f2(r.o), f2(r.f), f2(perfCalc(r.ev, tpl)), f2(r.s), perfLabel(r.s), r.adj ? "Yes" : "No", r.ev.result, r.ev.ack ? fmtDate(r.ev.ack.at) : ""])]));
}

// Dashboard "My Tasks".
const PERF_TASK = {
  write: ["Write your OKRs", "my"], review: ["Review your team's OKRs", "team"], "audit-okr": ["Audit OKRs", "cycles"], self: ["Complete your self-evaluation", "my"],
  rate: ["Rate your team", "team"], "audit-res": ["Audit evaluation results", "cycles"], ack: ["Acknowledge your evaluation result", "my"], dev: ["Add development actions", "team"],
};
registerTaskProvider((u) => {
  if (!S.perf) return [];
  const out = [];
  for (const c of S.perf.cycles) {
    const by = {};
    perfOpenWork(c).filter((w) => w.to === u).forEach((w) => (by[w.kind] ||= []).push(w));
    for (const [k, list] of Object.entries(by)) {
      const [label, tab] = PERF_TASK[k];
      const many = tab !== "my";
      out.push({ label: `${t(label)}${many ? `: ${list.length} ${t("pending")}` : ""} — ${c.name}`, link: perfLink(tab === "cycles" && !isHR(u) ? { tab: "eval", cycle: c.id, emp: list[0].empId } : { tab, cycle: c.id }) });
    }
  }
  return out;
});

/* ===================================================================== */
/* Disciplinary Actions                                                   */
/* ===================================================================== */
const DISC_PEN = {
  W: { label: "Written Warning" },
  P10: { label: "10% of a day's pay deduction", pct: 10 },
  P15: { label: "15% of a day's pay deduction", pct: 15 },
  P20: { label: "20% of a day's pay deduction", pct: 20 },
  D1: { label: "1 day's pay deduction", days: 1 },
  D2: { label: "2 days' pay deduction", days: 2 },
  D3: { label: "3 days' pay deduction", days: 3 },
};
const discRule = (id) => S.discRules.find((r) => r.id === id);
// Fixed deduction: a percentage of a day's pay or whole days, where a day = basic salary / 30.
const discAmount = (emp, code) => { const p = DISC_PEN[code], day = (USERS[emp]?.basic || 0) / 30; return +(p.pct ? (day * p.pct) / 100 : p.days ? day * p.days : 0).toFixed(2); };
const discAddMonths = (iso, n) => { const d = parseDate(iso); return isoDate(new Date(d.getFullYear(), d.getMonth() + n, d.getDate())); };

// The ladder: count the employee's approved actions for the same rule that haven't dropped yet on this date.
function discNextStep(emp, ruleId, effective, excludeId = null) {
  const rule = discRule(ruleId);
  const same = S.disciplinary.filter((a) => a.id !== excludeId && a.empId === emp && a.ruleId === ruleId && a.status === "Approved" && a.effective <= effective);
  const active = same.filter((a) => a.dropAfter > effective).sort((a, b) => a.effective.localeCompare(b.effective));
  const step = Math.min(active.length, rule.ladder.length - 1);
  return { step, code: rule.ladder[step], active, dropped: same.length - active.length, maxed: active.length >= rule.ladder.length, of: rule.ladder.length };
}
function discReason(info) {
  const head = info.active.length
    ? `${info.active.length} ${t("active approved action(s) for this rule")}: ${info.active.map((a) => `${fmtDate(a.effective)} (${t("step")} ${a.step + 1}, ${t("drops")} ${fmtDate(a.dropAfter)})`).join(", ")}`
    : t("No active approved actions for this rule");
  const drop = info.dropped ? ` · ${info.dropped} ${t("older action(s) already dropped")}` : "";
  return `${head}${drop} → ${t("step")} ${info.step + 1} ${t("of")} ${info.of}${info.maxed ? ` (${t("the last step is repeated")})` : ""}.`;
}

function seedDisciplinary() {
  S.discRules = [
    { id: "dr-smoke", name: "Smoking in the work place where it is prohibited", ladder: ["W", "P10", "P15", "P20"], dropMonths: 6 },
    { id: "dr-fight", name: "Fighting with colleagues or creating any form of riots in the work place", ladder: ["W", "D1", "D2", "D3"], dropMonths: 6 },
    { id: "dr-absence", name: "Absence without written permission or accepted reason during the contractual year", ladder: ["W", "D1", "D2", "D3"], dropMonths: 6 },
    { id: "dr-late", name: "Coming late to work without an accepted excuse", ladder: ["W", "P10", "P15", "P20"], dropMonths: 6 },
    { id: "dr-leave", name: "Leaving work before the end of working hours without permission", ladder: ["W", "P15", "P20", "D1"], dropMonths: 6 },
  ];
  S.disciplinary = [];
  const list = [
    ["feryal", "dr-smoke", "2026-03-10", "Approved", "Smoking in the meeting room corridor."], ["sayed", "dr-absence", "2026-04-05", "Approved", "Absent on Apr 5 with no notice."],
    ["feryal", "dr-smoke", "2026-06-15", "Approved", "Second time, reported by facilities."], ["amgad", "dr-late", "2026-07-01", "Approved", "Late 45 minutes, third time this month."],
    ["sayed", "dr-absence", "2026-08-20", "Approved", "Absent on Aug 20 with no notice."], ["abdel", "dr-leave", "2026-09-14", "Approved", "Left at 2 PM without permission."],
    ["sayed", "dr-fight", "2026-10-12", "Approved", "Argument with a colleague in the sales area."],
    ["sayed", "dr-absence", "2026-11-16", "Draft", "Absent on Nov 16, no written permission."], ["feryal", "dr-smoke", "2026-11-18", "Draft", "Smoking near the reception."],
    ["amgad", "dr-late", "2026-11-20", "Draft", "Late 50 minutes."],
  ];
  for (const [emp, ruleId, effective, status, notes] of list) {
    const info = discNextStep(emp, ruleId, effective);
    S.disciplinary.push({ id: uid("d"), empId: emp, ruleId, step: info.step, code: info.code, effective, dropAfter: discAddMonths(effective, 6), status, amount: discAmount(emp, info.code), notes,
      reason: discReason(info), createdBy: "salim", createdAt: parseDate(effective).getTime(), approvedBy: status === "Approved" ? "salim" : null, approvedAt: status === "Approved" ? parseDate(effective).getTime() + DAY : null });
  }
}

// For the payroll module: approved deductions whose effective date is in that month (monthIndex 0 = January).
window.disciplinaryDeductions = (u, year, monthIndex) => (S?.disciplinary || [])
  .filter((a) => a.empId === u && a.status === "Approved" && a.amount > 0 && +a.effective.slice(0, 4) === +year && +a.effective.slice(5, 7) - 1 === +monthIndex)
  .map((a) => ({ label: `${t("Disciplinary deduction")}: ${t(DISC_PEN[a.code].label)} — ${t(discRule(a.ruleId)?.name || "")}`, amount: a.amount }));

const discCanSee = (a, u = me()) => isHR(u) || a.empId === u || (a.status === "Approved" && perfMgr(a.empId) === u);
ui.disc = { filters: false, emp: "", rule: "", from: "", to: "", search: "" };

registerPage("disciplinary", {
  label: "Disciplinary Actions", icon: "employees", nav: false, match: ["employees"],
  render: (q) => { perfEnsure(); return discPage(q); },
});

function discPage(q) {
  const u = me(), hr = isHR(u), f = ui.disc;
  let tab = q.tab || "approved";
  if (!hr && tab !== "approved") tab = "approved";
  const pills = `<div class="pills"><a class="pill" href="#/employees">${t("Employee Management")}</a><a class="pill ${tab !== "rules" ? "on" : ""}" href="#/disciplinary">${t("Disciplinary Actions")}</a>${hr ? `<a class="pill ${tab === "rules" ? "on" : ""}" href="#/disciplinary?tab=rules">${t("Disciplinary Rules")}</a>` : ""}</div>`;
  if (tab === "rules") return pills + discRulesCard();
  const base = S.disciplinary.filter((a) => discCanSee(a));
  const appr = base.filter((a) => a.status === "Approved"), drafts = hr ? base.filter((a) => a.status === "Draft") : [];
  let rows = (tab === "draft" ? drafts : appr).slice().sort((a, b) => b.effective.localeCompare(a.effective));
  if (f.emp) rows = rows.filter((a) => a.empId === f.emp);
  if (f.rule) rows = rows.filter((a) => a.ruleId === f.rule);
  if (f.from) rows = rows.filter((a) => a.effective >= f.from);
  if (f.to) rows = rows.filter((a) => a.effective <= f.to);
  if (f.search) { const s = f.search.toLowerCase(); rows = rows.filter((a) => `${USERS[a.empId].name} ${USERS[a.empId].ar} ${USERS[a.empId].no} ${discRule(a.ruleId).name} ${t(discRule(a.ruleId).name)}`.toLowerCase().includes(s)); }
  ui.discRows = rows.map((a) => a.id);
  const emps = [...new Set(base.map((a) => a.empId))];
  const filterBar = f.filters ? `<div class="filters disc-filters">
      <span class="fchip">${t("Employee")}: <select data-disc-filter="emp"><option value="">${t("All")}</option>${emps.map((e) => `<option value="${e}" ${f.emp === e ? "selected" : ""}>${esc(userName(e))}</option>`).join("")}</select></span>
      <span class="fchip">${t("Rule")}: <select data-disc-filter="rule"><option value="">${t("All")}</option>${S.discRules.map((r) => `<option value="${r.id}" ${f.rule === r.id ? "selected" : ""}>${esc(t(r.name))}</option>`).join("")}</select></span>
      <span class="fchip">${t("From")}: <input type="date" data-disc-filter="from" value="${f.from}"></span><span class="fchip">${t("To")}: <input type="date" data-disc-filter="to" value="${f.to}"></span>
      ${f.emp || f.rule || f.from || f.to || f.search ? `<a data-act="disc-reset">${t("Reset")}</a>` : ""}</div>` : "";
  const table = dataTable(["Employee name", "Employment Number", "Effective date", "Disciplinary Action rule", "Disciplinary Action Type", "Deduction Type", "Drop After"],
    rows.map((a) => [`<a data-act="disc-view" data-did="${a.id}">${esc(userName(a.empId))}</a>`, USERS[a.empId].no, fmtDate(a.effective), esc(t(discRule(a.ruleId).name)), esc(t(DISC_PEN[a.code].label)), a.amount > 0 ? t("Fixed") : "—", fmtDate(a.dropAfter)]));
  return pills + `<div class="disc-page">` + classicCard({
    title: "Disciplinary Actions List",
    actions: hr ? `<button class="btn primary" data-act="disc-add">${ic("plus")} ${t("Add")}</button>` : "",
    intro: hr ? "" : `<p class="perf-intro">${t("You see your own disciplinary actions and, if you manage a team, your team's approved actions.")}</p>`,
    tabs: [{ label: "Approved", href: "#/disciplinary?tab=approved", on: tab === "approved", count: appr.length }, ...(hr ? [{ label: "Draft", href: "#/disciplinary?tab=draft", on: tab === "draft", count: drafts.length }] : [])],
    body: `<div class="toolbar disc-tools"><button class="btn" data-act="disc-filters">${t(f.filters ? "Hide Filters" : "Show Filters")}</button>
      <span class="searchwrap">${ICON.search}<input type="search" data-disc-search placeholder="${t("Search...")}" value="${esc(f.search)}"></span><span class="grow"></span>
      <span class="muted disc-pp">${t("Results per page")} <span class="fchip">10 ▾</span></span><button class="btn text" data-act="disc-export">${t("Export")} ${ic("export")}</button></div>${filterBar}${table}`,
  }) + "</div>";
}

function discRulesCard() {
  const rows = S.discRules.map((r) => [`<b>${esc(t(r.name))}</b>`, ...r.ladder.map((c) => esc(t(DISC_PEN[c].label))), `${r.dropMonths} ${t("months")}`, `<a data-act="disc-rule-edit" data-rid="${r.id}">${t("Edit")}</a>`]);
  return classicCard({ title: "Disciplinary Rules", actions: `<button class="btn primary" data-act="disc-rule-edit">${ic("plus")} ${t("Add rule")}</button>`,
    intro: `<p class="perf-intro">${t("Each rule has a 4-step ladder. A new action takes the next step based on the employee's approved actions for the same rule that haven't dropped yet. Each action drops after the set number of months from its effective date.")}</p>`,
    body: dataTable(["Rule", "Step 1", "Step 2", "Step 3", "Step 4", "Drop After", "Actions"], rows) });
}

function discDrawer(a) {
  const r = discRule(a.ruleId), U = USERS[a.empId], hr = isHR();
  return drawer({ title: t("Disciplinary Action Details"), chipHtml: chip(a.status),
    body: `<div class="emp-card">${avatar(a.empId)}<div><b>${esc(userName(a.empId))}</b><small>#${U.no} • ${esc(t(U.title))}</small><br><small>${t("Email")}&nbsp;&nbsp; ${esc(U.email)}</small></div></div>
      <div class="section-title">${t("Details")}</div><div class="box"><dl class="kv">
        <dt>${t("Disciplinary Action rule")}</dt><dd>${esc(t(r.name))}</dd><dt>${t("Step")}</dt><dd>${a.step + 1} ${t("of")} ${r.ladder.length}</dd>
        <dt>${t("Disciplinary Action Type")}</dt><dd>${esc(t(DISC_PEN[a.code].label))}</dd><dt>${t("Deduction Type")}</dt><dd>${a.amount > 0 ? t("Fixed") : "—"}</dd>
        <dt>${t("Amount")}</dt><dd>${a.amount > 0 ? money(a.amount) : "—"}</dd><dt>${t("Effective date")}</dt><dd>${fmtDate(a.effective)}</dd><dt>${t("Drop After")}</dt><dd>${fmtDate(a.dropAfter)}</dd>
        <dt>${t("Why this step")}</dt><dd>${esc(a.reason)}</dd><dt>${t("Notes")}</dt><dd>${esc(a.notes || "—")}</dd>
        <dt>${t("Added by")}</dt><dd>${esc(userName(a.createdBy))} · ${fmtDateTime(a.createdAt)}</dd>${a.approvedBy ? `<dt>${t("Approved by")}</dt><dd>${esc(userName(a.approvedBy))} · ${fmtDateTime(a.approvedAt)}</dd>` : ""}</dl></div>
      <div class="section-title">${t("Rule ladder")}</div><div class="steps-bar">${r.ladder.map((c, i) => `<div class="s ${i < a.step ? "done" : i === a.step ? "now" : ""}"><b>${t("Step")} ${i + 1}</b>${esc(t(DISC_PEN[c].label))}</div>`).join("")}</div>
      ${a.amount > 0 ? `<div class="note">${t("Amount = basic salary ÷ 30 ×")} ${DISC_PEN[a.code].pct ? `${DISC_PEN[a.code].pct}%` : DISC_PEN[a.code].days} (${money(U.basic)} ${t("basic")}). ${t("Approved deductions go to the payroll of the effective month.")}</div>` : ""}`,
    footer: `<button class="btn" data-act="print">${ic("print")} ${t("Print")}</button><span class="grow"></span>
      ${hr && a.status === "Draft" ? `<button class="btn text danger" data-act="disc-delete" data-did="${a.id}">${t("Delete")}</button><button class="btn primary" data-act="disc-approve" data-did="${a.id}">${t("Approve")}</button>` : ""}` });
}

function discLive() {
  const form = $("#discForm"); if (!form) return;
  const v = (n) => form.elements[n].value, box = $("[data-disc-step]", form);
  if (!v("emp") || !v("rule") || !v("effective")) { box.innerHTML = t("Pick an employee, a rule and a date to see which step applies."); return; }
  const info = discNextStep(v("emp"), v("rule"), v("effective")), amt = discAmount(v("emp"), info.code);
  box.innerHTML = `<b>${t("Step")} ${info.step + 1} ${t("of")} ${info.of}: ${esc(t(DISC_PEN[info.code].label))}</b>${amt > 0 ? ` — ${money(amt)} (${t("Fixed")})` : ""}<br>${esc(discReason(info))}<br>${t("Drops after")} ${fmtDate(discAddMonths(v("effective"), discRule(v("rule")).dropMonths))}. ${t("Drafts aren't counted until they're approved.")}`;
}

const discFind = (el) => S.disciplinary.find((a) => a.id === el.dataset.did);
registerActions({
  "disc-filters": () => { ui.disc.filters = !ui.disc.filters; render(); },
  "disc-reset": () => { Object.assign(ui.disc, { emp: "", rule: "", from: "", to: "", search: "" }); render(); },
  "disc-view": (el) => openLayer(discDrawer(discFind(el))),
  "disc-add": () => {
    if (!isHR()) { toast(t("Only HR can add disciplinary actions"), true); return; }
    openLayer(drawer({ title: t("Add Disciplinary Action"), id: "discDrawer",
      body: `<form class="form" id="discForm" novalidate>${field("Employee", `<select name="emp">${empOptions(activePeople())}</select>`, true)}
        ${field("Disciplinary Action rule", `<select name="rule">${opts(S.discRules.map((r) => [r.id, r.name]))}</select>`, true)}
        ${field("Effective date", `<input type="date" name="effective" value="${todayIso()}">`, true)}
        <div class="info" data-disc-step></div>${field("Notes", `<textarea name="notes" placeholder="${t("Add Notes Here")}"></textarea>`)}</form>`,
      footer: `<span class="grow"></span><button class="btn" data-act="close">${t("Cancel")}</button><button class="btn primary" data-act="disc-save">${t("Save as Draft")}</button>` }));
    discLive();
  },
  "disc-save": () => {
    const form = $("#discForm"), h = formErrors(form);
    h.need("emp", "Employee"); h.need("rule", "Disciplinary Action rule"); h.need("effective", "Effective date");
    if (h.errors.length) { toast(h.errors[0], true); return; }
    const emp = h.v("emp"), ruleId = h.v("rule"), eff = h.v("effective"), info = discNextStep(emp, ruleId, eff);
    const a = { id: uid("d"), empId: emp, ruleId, step: info.step, code: info.code, effective: eff, dropAfter: discAddMonths(eff, discRule(ruleId).dropMonths), status: "Draft",
      amount: discAmount(emp, info.code), notes: h.v("notes"), reason: discReason(info), createdBy: me(), createdAt: now(), approvedBy: null, approvedAt: null };
    S.disciplinary.push(a); save(); closeLayer(); toast(t("Saved as draft"));
    go("disciplinary", { tab: "draft" }); setTimeout(() => openLayer(discDrawer(a)), 0);
  },
  "disc-approve": (el) => {
    const a = discFind(el);
    // Re-check the ladder at approval time: another action may have been approved since the draft was saved.
    const info = discNextStep(a.empId, a.ruleId, a.effective, a.id), amt = discAmount(a.empId, info.code);
    const changed = info.step !== a.step;
    confirmModal({ title: t("Approve disciplinary action?"), text: t("The employee is notified. A deduction goes to the payroll of the effective month."),
      body: `<div class="box"><dl class="kv"><dt>${t("Employee")}</dt><dd>${esc(userName(a.empId))}</dd><dt>${t("Disciplinary Action Type")}</dt><dd>${esc(t(DISC_PEN[info.code].label))} (${t("step")} ${info.step + 1})</dd><dt>${t("Amount")}</dt><dd>${amt > 0 ? money(amt) : "—"}</dd></dl></div>${changed ? `<div class="banner warn perf-gap">${ic("warn")} ${t("The step changed since the draft was saved")}: ${esc(discReason(info))}</div>` : ""}`,
      okLabel: t("Approve"), onOk: () => {
        Object.assign(a, { step: info.step, code: info.code, amount: amt, reason: discReason(info), status: "Approved", approvedBy: me(), approvedAt: now() });
        notify(a.empId, `${t("A disciplinary action was approved")}: ${t(DISC_PEN[a.code].label)} — ${t(discRule(a.ruleId).name)} (${fmtDate(a.effective)}).`, null, "#/disciplinary");
        save(); closeLayer(); toast(t("Disciplinary action approved")); go("disciplinary", { tab: "approved" });
      } });
  },
  "disc-delete": (el) => {
    const a = discFind(el);
    confirmModal({ title: t("Delete draft?"), text: t("Are you sure? You will not be able to revert this action."), okLabel: t("Delete"), okClass: "danger",
      onOk: () => { S.disciplinary = S.disciplinary.filter((x) => x.id !== a.id); save(); closeLayer(); render(); toast(t("Draft deleted")); } });
  },
  "disc-export": () => {
    const rows = (ui.discRows || []).map((id) => S.disciplinary.find((a) => a.id === id)).filter(Boolean);
    downloadFile("disciplinary-actions.csv", toCsv([["Employee name", "Employment Number", "Effective date", "Disciplinary Action rule", "Disciplinary Action Type", "Deduction Type", "Amount (EGP)", "Drop After", "Status"],
      ...rows.map((a) => [USERS[a.empId].name, USERS[a.empId].no, a.effective, discRule(a.ruleId).name, DISC_PEN[a.code].label, a.amount > 0 ? "Fixed" : "", a.amount, a.dropAfter, a.status])]));
  },
  "disc-rule-edit": (el) => {
    const r = el.dataset.rid ? discRule(el.dataset.rid) : { name: "", ladder: ["W", "P10", "P15", "P20"], dropMonths: 6 };
    const pen = Object.entries(DISC_PEN).map(([k, p]) => [k, p.label]);
    confirmModal({ title: t(el.dataset.rid ? "Edit rule" : "Add rule"), wide: true, text: t("Changes apply to new actions; saved actions keep their step."),
      body: `<form class="form" novalidate>${field("Rule", `<textarea name="name" rows="2">${esc(r.name)}</textarea>`, true)}
        <div class="perf-grid4">${[0, 1, 2, 3].map((i) => field(`${t("Step")} ${i + 1}`, `<select name="s${i}">${opts(pen, r.ladder[i])}</select>`, true)).join("")}</div>
        ${field("Drop After (months)", `<input type="number" name="drop" min="1" max="24" value="${r.dropMonths}">`, true)}</form>`,
      okLabel: t("Save"), onOk: (m) => {
        const h = formErrors($("form", m)); h.need("name", "Rule"); [0, 1, 2, 3].forEach((i) => h.need(`s${i}`, `${t("Step")} ${i + 1}`)); h.need("drop", "Drop After");
        const d = +h.v("drop"); if (h.v("drop") && !(Number.isInteger(d) && d >= 1 && d <= 24)) h.bad("drop", t("Enter 1 to 24 months"));
        if (h.errors.length) return false;
        const ladder = [0, 1, 2, 3].map((i) => h.v(`s${i}`));
        if (el.dataset.rid) Object.assign(r, { name: h.v("name"), ladder, dropMonths: d }); else S.discRules.push({ id: uid("dr"), name: h.v("name"), ladder, dropMonths: d });
        perfDone(t("Rule saved"));
      } });
  },
});
registerTaskProvider((u) => {
  if (!S.disciplinary || !isHR(u)) return [];
  const n = S.disciplinary.filter((a) => a.status === "Draft").length;
  return n ? [{ label: `${t("Disciplinary actions to approve")}: ${n} (${t("Draft")})`, link: "#/disciplinary?tab=draft" }] : [];
});

/* ===================================================================== */
/* Wiring: seeds, lazy data for older saved states, form events           */
/* ===================================================================== */
function perfEnsure() {
  let changed = false;
  if (!S.perf) { seedPerformance(); changed = true; }
  if (!S.disciplinary || !S.discRules) { seedDisciplinary(); changed = true; }
  if (changed) save();
}
registerSeed(() => { seedPerformance(); seedDisciplinary(); });
// Rail: highlight "Employees" while on the Disciplinary page (the employees page owns the rail item).
const discLinkRail = () => { const p = PAGES.employees; if (p && !(p.match || []).includes("disciplinary")) p.match = [...(p.match || []), "disciplinary"]; };
discLinkRail();
window.addEventListener("DOMContentLoaded", () => {
  discLinkRail();
  if (S && (!S.perf || !S.disciplinary)) { perfEnsure(); render(); } else if (S && route.page === "disciplinary") render();
});
document.addEventListener("submit", (e) => { if (e.target.closest("#view, #layer, .modal")) e.preventDefault(); });
document.addEventListener("input", (e) => {
  const okr = e.target.closest("#perfOkrForm"); if (okr && e.target.matches("[data-w]")) perfWeightSum(okr);
  const rate = e.target.closest("#perfRateForm"); if (rate) perfRateLive(rate);
  if (e.target.closest("#discForm")) discLive();
  if (e.target.matches("[data-disc-search]")) { ui.disc.search = e.target.value; const pos = e.target.selectionStart; render(); const s = $("[data-disc-search]"); if (s) { s.focus(); s.setSelectionRange(pos, pos); } }
});
document.addEventListener("change", (e) => {
  const rate = e.target.closest("#perfRateForm"); if (rate) perfRateLive(rate);
  if (e.target.closest("#discForm")) discLive();
  if (e.target.dataset.discFilter) { ui.disc[e.target.dataset.discFilter] = e.target.value; render(); }
});
