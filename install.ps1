# Sets up our Odoo (Odoo 19 Community + the zen_hr module) on this PC.
# Run AFTER installing Odoo 19 Community with its Windows installer (see INSTALL.md).
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$odoo = Get-ChildItem 'C:\Program Files' -Directory -Filter 'Odoo 19*' | Sort-Object Name -Descending | Select-Object -First 1
if (-not $odoo) { Write-Host 'Odoo 19 is not installed in C:\Program Files. Install it first (see INSTALL.md).' -ForegroundColor Red; exit 1 }
$odooDir = $odoo.FullName
$line = Select-String -Path "$odooDir\server\odoo.conf" -Pattern '^db_password\s*=\s*(.*)$' | Select-Object -First 1
$dbPassword = if ($line) { $line.Matches[0].Groups[1].Value.Trim() } else { 'odoo' }

@"
[options]
; Our own Odoo run: the installed Odoo 19 code + the addons folder of this project. Port 8070.
addons_path = $odooDir\server\odoo\addons,$root\addons
data_dir = $root\odoo-data
db_host = localhost
db_port = 5432
db_user = odoo
db_password = $dbPassword
db_name = hr_zen
dbfilter = ^hr_zen$
http_port = 8070
http_interface = 127.0.0.1
list_db = False
pg_path = $odooDir\PostgreSQL\bin
"@ | Set-Content -Path "$root\odoo-dev.conf" -Encoding ASCII
New-Item -ItemType Directory -Force "$root\odoo-data" | Out-Null

Write-Host "Creating the database 'hr_zen' with the HR apps and our module. This takes 5 to 10 minutes..."
& "$odooDir\python\python.exe" "$odooDir\server\odoo-bin" -c "$root\odoo-dev.conf" -d hr_zen -i hr_recruitment,zen_hr --with-demo --stop-after-init --log-level=warn
if ($LASTEXITCODE -ne 0) { Write-Host 'The setup failed. Read the messages above.' -ForegroundColor Red; exit 1 }
Write-Host 'Done. Double-click start-odoo.bat, then open http://localhost:8070' -ForegroundColor Green
