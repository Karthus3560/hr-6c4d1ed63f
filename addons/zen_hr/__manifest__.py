{
    'name': 'HR Workflow (Zen flow on Odoo HR)',
    'version': '19.0.3.0.0',
    'author': 'Internal',
    'category': 'Human Resources',
    'summary': 'Vacancy requests, guarded hiring stages, scored interviews, offers and hire, on top of Odoo Recruitment',
    'description': """
Adds our documented HR workflow to Odoo HR, in order:

1. Vacancy request: Direct Manager, then HR approval; approval opens the job position.
2. Job position: salary range, status (Open / On hold / Closed), internal job board.
3. Applications: Applied, Shortlisted, Interview Scheduled, Interview Completed, Selected, Hired. One stage at a time.
4. Interviews: one score from 1 to 5 per interviewer.
5. Offer: basic salary + housing + transportation, start date; accept or decline.
6. Hire: creates the employee from the accepted offer.
7. Employee file: employee number, pending status, family, documents with expiry, assets, termination.
8. Contracts: allowances, renewal, salary change approved by Direct Manager, Finance, then CEO.
9. Onboarding and offboarding: checklist templates, tasks for the employee, HR and the manager, progress.
""",
    'depends': ['hr_recruitment'],
    'data': [
        'security/zen_hr_security.xml',
        'security/ir.model.access.csv',
        'data/zen_hr_data.xml',
        'wizard/zen_reject_wizard_views.xml',
        'views/zen_vacancy_request_views.xml',
        'views/zen_interview_views.xml',
        'views/zen_offer_views.xml',
        'views/hr_job_views.xml',
        'views/hr_applicant_views.xml',
        'wizard/zen_contract_renew_wizard_views.xml',
        'views/zen_salary_adjustment_views.xml',
        'views/hr_employee_views.xml',
        'views/zen_onboarding_views.xml',
        'data/zen_onboarding_data.xml',
        'views/menus.xml',
    ],
    'application': False,
    'installable': True,
    'license': 'LGPL-3',
}
