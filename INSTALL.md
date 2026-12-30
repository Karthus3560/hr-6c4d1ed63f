# Install on your PC (Windows)

About 20 minutes, most of it waiting.

## 1. Install Odoo 19 Community

1. Download the official installer: https://nightly.odoo.com/19.0/nightly/windows/odoo_19.0.latest.exe (about 290 MB).
2. Run it and keep every default (it installs Odoo and its PostgreSQL database in `C:\Program Files`).
   Approve the Windows admin prompt.

Odoo Community is free and open source (LGPL v3).

## 2. Get this project

Clone the repository (or download it as a ZIP and unpack it), for example to `C:\OdooHR`.

    git clone https://github.com/Karthus3560/hr-6c4d1ed63f.git C:\OdooHR

## 3. Set it up (once)

Right-click `install.ps1` and choose **Run with PowerShell**. If Windows blocks the script, open PowerShell in
the folder and run:

    powershell -ExecutionPolicy Bypass -File .\install.ps1

It creates the database `hr_zen` with Odoo's demo employees and applicants and loads our module.
It takes 5 to 10 minutes.

## 4. Start it

Double-click `start-odoo.bat`, wait about a minute, then open http://localhost:8070

- Login for this local demo database: user `admin`, password `admin`.
  This is Odoo's default for a new demo database. It only works on your own PC; change it before giving
  anyone else access.
- Keep the black window open while you use Odoo. Close it to stop.

## 5. Get updates

    git pull

then start `start-odoo.bat` again. It reloads the module every time it starts.

## Where things are

| In Odoo | What |
|---|---|
| Recruitment > Vacancy Requests | Ask for a position; Direct Manager then HR approve |
| Recruitment > Applications | The pipeline: Applied to Hired, with the action buttons on each application |
| Recruitment > Interviews, Offers | Scores from 1 to 5; offers with salary and allowances |
| Employees > Employees | Employee file: number, status, Family / Documents / Assets tabs, Payroll tab with allowances |
| Employees > Contracts | Pending employees, contracts ending in 60 days, salary adjustments |
| Employees > Onboarding | Onboarding and offboarding checklists, tasks to do, templates |
| Job Board | For every employee: open positions, my checklist, my tasks, my vacancy requests |

`ODOO-DETAILS.md` lists every rule that was built, in order. `index.html` is the clickable mock-up used as the design.

## Check that it works (optional)

    "C:\Program Files\Odoo 19.0.<version>\python\python.exe" "C:\Program Files\Odoo 19.0.<version>\server\odoo-bin" shell -c odoo-dev.conf -d hr_zen --log-level=warn < tests\test_recruitment.py

Each test prints its results and rolls everything back, so it leaves no data behind.
Stop `start-odoo.bat` first.
