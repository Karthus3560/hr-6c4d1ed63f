# Build spec for modules (read before writing a module)

Offline look-alike of ZenHR (HR system) for a CEO walkthrough before a large purchase.
It must **look and behave like ZenHR** so the move to the real product feels familiar, and run
**fully offline** by double-clicking `index.html` (no network, no CDN, no ES modules: classic
`<script>` files sharing globals; `file://` blocks module imports).

Reference material (read these):
- `../zenhr-workflow-report.html` and `../raw-notes.md`: what ZenHR does, rules, chains, wording.
- `js/core.js`: the API you build on. `js/requests.js`, `js/approvals.js`, `js/dashboard.js`: worked examples.
- `styles.css`: existing classes. Reuse them; put new CSS only in your own `css/<module>.css`.

## Rules
- Write ONLY your own files: `js/<module>.js` and `css/<module>.css`. Do NOT edit core.js, requests.js,
  approvals.js, dashboard.js, index.html, styles.css, i18n.js. If you need a core change, describe it in your
  final report instead.
- Sample data only (invented). No real people, no network calls, no external fonts/scripts/images.
- Every user-visible string goes through `t("English text")`, and you add Arabic for your strings with
  `Object.assign(AR, { "English text": "النص العربي", ... })` at the top of your file.
- Escape any data you put in HTML with `esc()`.
- Must pass `node --check js/<module>.js`.
- Keep the code readable: plain functions, short comments where the business rule isn't obvious.

## Core API (globals from core.js)
- State: `S` (persisted with `save()`), `registerSeed(fn)` (runs on first load / Reset, after all scripts load;
  create your sample data in `S.<yourKey>`), `DAY_HOOKS.push(fn)` (called when the demo clock moves +1 day).
- Time: `now()`, `today()`, `todayIso()`, `relIso(n)` (ISO date n days from demo-today), `isoDate`, `parseDate`,
  `fmtDate`, `fmtDateTime`, `addDays(iso, n)`, `daysBetween(a, b)`, `MONTHS`, `money(n, "EGP")`, `num3`.
- People: `USERS` (keys: magdy, ruba, abdel, rua, bahgat, amgad, salim, feryal, sayed; fields name, ar, no, title, dept,
  section, dm (manager key), roles, basic, housing, transport (EGP/month), joined, nationality, gender, email, login),
  `userName(u)`, `avatar(u, "sm")`, `empCell(u)`, `activePeople()`, `reportsOf(u)`.
  `S.employment[u] = { status: "Active" | "Suspended" | "Terminated", ... }` (missing = Active).
  `S.extraUsers[key]` holds people added in the demo; they are merged into `USERS` on load. If you add a person at
  runtime, put them in both `S.extraUsers` and `USERS`.
- Roles: `me()`, `isSuper()`, `isHR()`, `isFinance()`, `hasRole(r)`. Login users: magdy (Super Admin, manager of
  everyone at the top), salim (HR admin + approvals officer), bahgat (financial officer), abdel and ruba (employees;
  ruba manages feryal and sayed).
- Pages: `registerPage(key, { label, icon, order, render(q) => html, title?, after?(q), nav?, match?: [otherKeys] })`.
  Route is `#/<key>?a=b`; `go(key, query)`; `route.q`. Nav orders already used: dashboard 1, approvals 2, tasks 6,
  integrations 11, zenai 12. Use: employees 3, payroll 4, time 5, documents 7, performance 8, workflows 9,
  reports 10; settings is `nav:false` (bottom link `#/settings`). Sub-pages: register with `nav:false` and
  `match` on the parent so the rail highlights it, or use `?tab=` on one page.
- Actions: buttons use `data-act="name"`; register handlers with `registerActions({ name: (el, event, req) => {} })`.
  Prefix your action names with your module (e.g. `pay-calc`) to avoid clashes.
- UI helpers: `chip(status)`, `toast(msg, isError)`, `confirmModal({title, text, body, okLabel, okClass, onOk(el), wide})`,
  `openLayer(html)` / `closeLayer()`, `drawer({title, chipHtml, body, footer})` (right-side panel),
  `classicCard({title, tabs:[{label, href, on, count}], actions, body, intro})` and `dataTable(headers, rows)` for the
  older ZenHR pages, `field(label, inputHtml, required, hint)`, `opts(list, selected)`, `empOptions(userKeys)`,
  `formErrors(formEl)` -> `{v, bad, need, errors}`, `ic(name, size)`, `ICON`, `downloadFile(name, text)`, `toCsv(rows)`.
  Glass style (newer ZenHR pages): `<section class="glass">`, `.tile`, `.pills/.pill`, `.btn .primary .text .danger`,
  `.kpis/.kpi`, `.steps-bar .s(.done|.now)`, `.progress>i`, `.checklist .item`, `.two-col`, `.banner(.warn|.risk|.info)`,
  `.letter-paper`, `.form` + `.field` + `.row2` + `.calc`, `.box` + `dl.kv`.
- Approvals engine: `registerRequestType(key, def)` (see requests.js for the def shape: label, singular, prefix,
  detail, form, chain [slots: dm, dm2, finance, officer, hradmin, admin or a user key], addable, adminOnly,
  formHtml, onInput, validate, details, extra, approveSummary, apply, reverse, onReject, cancellable).
  `newRequest(type, empId, fields, notes, at?, by?)`, `actOn`, `approveAll(req, at)`, `currentStep(req)`, `notify(to, text, reqId?, link?)`.
  Approved requests are in `S.requests` with `status === "Approved"`; fields per type are in requests.js.
- Dashboard tasks: `registerTaskProvider((u) => [{ label, link: "#/..." }])`.
- Statuses with colours: Pending, Waiting / Draft, Draft, Approved, Sent To Employee, Completed, Active, Paid, Confirmed,
  Seen, Sent, In Progress, Unpaid, Rejected, Terminated, Overdue, Withdrawn, Cancelled, Not Started, Suspended,
  Late, Absent, On Leave, Present, Day Off, Missing Punch.

## What ZenHR's screens look like (observed 23 Nov 2026)
- Newer pages (dashboard, approvals): glass panels on a light blue gradient, white tiles radius 24, pill tabs
  (active = dark #2a303b), teal primary buttons (#008483, radius 32), right-side drawers 600px radius 24.
- Older pages (Manage Salaries, Salary Batches, Disciplinary Actions, Employee Management): white card,
  page title top-left, underline tabs, a "Show Filters"/"Filters" control, search box + "Results per page 10",
  classic table with navy column headers, small status pills, text-link actions (e.g. "Approvals  Batch  Errors
  Revert to Draft"), "Showing 1 - 3 of 3 results" + page number. Use `classicCard` + `dataTable`.
- Manage Salaries: top panel "Pre-Payroll Checks — Review payroll before processing" with buttons "View Validations",
  "View AI Analysis", link "What is the Payroll Run Error Detector?", and a "Payroll Run Status: At risk" donut with
  Missing information (27) / Warning (1) / Critical (1). Below: tabs Salaries | Salary Batches, teal "Calculate".
  Salaries table: Employment Number, Employee Name, Year, Month, From Date, To Date, Basic Salary, Net Income, Termination.
  Salary Batches table: Year, Month, Level (Branch), Name (Egypt Branch), Status (Sent To Employee / Approved /
  Waiting / Draft), Details links: Approvals, Batch, Errors, Revert to Draft.
- Disciplinary Actions List: "+ Add" button, tabs Approved (n) / Draft (n), Filters, table: Employee name, Employment
  Number, Effective date, Disciplinary Action rule (e.g. "Smoking in the work place where it is prohibited",
  "Fighting with colleagues or creating any form of riots in the work place", "Absence without written permission or
  accepted reason during the contractual year"), Disciplinary Action Type (Written Warning...), Deduction Type
  (Fixed), Drop After (date 6 months later).
- Employee Management: intro sentence, "+ Add New Employee", "Import Employees", filter chip "Employee status: Active -
  Not suspended, Active - Suspended", table: Employment No., Employee Name (teal link + photo), Job Role, Work
  Location (Head Office), Department, Section.
- Employee profile tabs: Profile, Bank Accounts, Family Info, Documents, Assets, Disciplinary Actions, Contracts...;
  Actions menu: Offboard Employee, Terminate Employee. Salary is blurred until clicked.
- Onboarding (employee view): "Welcome to <Company>, <Name>! 👋", first-day countdown, progress bar %, numbered task
  cards with Completed/Pending chips and "Open Task".
