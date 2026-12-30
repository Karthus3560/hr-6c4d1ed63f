@echo off
rem Starts our Odoo (Odoo 19 + the zen_hr module) on http://localhost:8070 . Keep this window open.
cd /d "%~dp0"
set "ODOO="
for /d %%D in ("C:\Program Files\Odoo 19*") do set "ODOO=%%D"
if not defined ODOO ( echo Odoo 19 is not installed. See INSTALL.md & pause & exit /b 1 )
if not exist odoo-dev.conf ( echo Run install.ps1 first. See INSTALL.md & pause & exit /b 1 )
"%ODOO%\python\python.exe" "%ODOO%\server\odoo-bin" -c odoo-dev.conf -d hr_zen -u zen_hr
