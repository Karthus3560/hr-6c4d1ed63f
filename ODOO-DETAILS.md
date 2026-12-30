# Odoo HR with the Zen workflow

**New here? Follow `INSTALL.md`.**

Two things live in this folder.

## 1. The real Odoo (the product)

- Odoo 19 Community, installed with its Windows installer (with its own PostgreSQL).
- Our code is the module `addons/zen_hr`. Nothing inside Odoo itself is changed.
- Start: double-click `start-odoo.bat`, wait about a minute, open http://localhost:8070
- Login (local demo database only): user `admin`, password `admin`. Change it before anyone else gets access.
- Database: `hr_zen`, created with Odoo's demo employees and applicants.
- After changing the module's code, restart `start-odoo.bat` (it reloads the module).

### What the module does today (Recruitment, in order)

1. Vacancy Requests: a manager asks for a position; Direct Manager approves, then HR. Approval opens the job
   position; a request for a position that is already open adds positions to it. Reject needs a reason.
2. Job Positions: salary range, hiring status (Open / On Hold / Closed), internal job board switch.
3. Applications: stages Applied, Shortlisted, Interview Scheduled, Interview Completed, Selected, Hired.
   One stage at a time; each step has its condition.
4. Interviews: scheduled from a shortlisted application; each interviewer gives a score from 1 to 5.
5. Offers: basic salary + housing + transportation, start date; warning (only) when outside the range.
6. Hire: only after an accepted offer; creates the employee with the wage and contract start date from the offer.
7. Job Board (every employee): open positions to apply to, and "My Vacancy Requests".

### Employees and Contracts (built)

8. Employee file: employee number (unique, automatic), status Pending / Active / Terminated, tabs for Family,
   Documents (expired and expiring-soon marks) and Assets. Checks: unique work email, age 18 or more.
   Pending employee: Activate Now or Cancel Hire. Terminate uses Odoo's departure form (reason required).
9. Contracts: basic salary plus housing and transportation allowances on the Payroll tab. Renew Contract
   creates the new contract at once. A new basic salary becomes a Salary Adjustment request approved by
   Direct Manager, then Finance, then CEO; if rejected, the contract keeps the old salary.
   Employees > Contracts: Pending Employees, Ending in 60 Days, Salary Adjustments.
   Who approves as Finance and CEO is set by two user groups (Settings > Users): "Salary Adjustments: Finance
   approval" and "Salary Adjustments: CEO approval". The admin user has both for now.

Tests: `tests/test_recruitment.py` and `tests/test_employees_contracts.py`.

### Onboarding and Offboarding (built)

10. Templates (Employees > Onboarding > Templates): when to send (on the day, or N days before), arrival time,
    place, contact person, welcome message and the tasks. Each task has a type, who does it (employee, HR or
    direct manager) and days allowed. Offboarding templates only take custom, upload and asset tasks.
11. A checklist starts by itself when an applicant is hired (template marked "Use at Hire"), or from the
    employee with Start Onboarding / Start Offboarding. It stays Scheduled until its send date (daily job),
    or HR clicks Send Now.
12. Tasks write to the employee file when completed: profile (birth date, phone, emergency contact),
    uploaded document, bank account, family member, asset given. Offboarding's asset task marks assets returned.
13. The employee sees "My Checklist" and "My Tasks" under Job Board: countdown, progress %, tasks.
    HR is told in the checklist's message log as each task is completed.

Tests: `tests/test_onboarding.py`.

Next: Payroll. Odoo's Payroll app is Enterprise only, so this needs a decision first.
Note: Odoo's Payroll app is not part of the free Community edition.

## 2. The clickable mock-up (the spec)

Open `index.html`. It shows the same workflow as screens, with notes on what comes from ZenHR and what is
Odoo. It covers Recruitment, Employees and Contracts and is the design reference for the module.

`reference/` (not in the repository) holds confidential source material. Do not share it.
