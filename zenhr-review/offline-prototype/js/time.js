/* Time Management: My Attendance, Attendance Sheet, Shifts, Holidays.
   A day's status is worked out from S.clock (punches), S.requests (approved leave / business trips),
   S.holidays and the shift. Deductions follow ZenHR's auto-deduction idea (lateness, absence without
   permission); the lateness tier percentages are this demo's configured values, not ZenHR defaults. */
"use strict";

Object.assign(AR, {
  "My Attendance": "حضوري", "Attendance Sheet": "كشف الحضور", "Shifts": "الورديات", "Holidays": "العطل الرسمية",
  "Present": "حاضر", "Late": "متأخر", "Absent": "غائب", "On Leave": "في إجازة", "Day Off": "يوم عطلة", "Missing Punch": "بصمة ناقصة",
  "Holiday": "عطلة رسمية", "Business Trip": "رحلة عمل", "Not Started": "لم يبدأ", "Excused": "معذور", "Corrected": "تم التصحيح",
  "Clock In": "تسجيل دخول", "Clock Out": "تسجيل خروج", "Method": "الطريقة", "Shift": "الوردية", "Late (min)": "التأخير (دقيقة)",
  "Deduction": "الخصم", "Deductions": "الخصومات", "min": "د", "within grace": "ضمن فترة السماح", "Month": "الشهر", "Day": "اليوم",
  "Request missing punch": "طلب بصمة ناقصة", "Request pending": "الطلب قيد الانتظار", "Excuse": "إعفاء", "Remove excuse": "إلغاء الإعفاء",
  "Head Office Shift": "وردية المكتب الرئيسي", "ZK Machine": "جهاز ZK", "Mobile (Geolocation)": "الجوال (الموقع الجغرافي)", "QR Code": "رمز QR", "Web": "الويب",
  "Daily": "يومي", "Monthly summary": "ملخص شهري", "Work days": "أيام العمل", "Recommendations": "التوصيات",
  "Simulated: ZenHR has a recommendations engine for attendance. The wording below is invented for this offline demo.": "محاكاة: لدى ZenHR محرك توصيات للحضور. الصياغة أدناه مُعدّة لهذا العرض فقط.",
  "No recommendations right now.": "لا توجد توصيات حالياً.", "was late": "تأخر", "times in the last 30 days": "مرات خلال آخر 30 يوماً",
  "Consider a verbal warning or the lateness rule in Disciplinary Actions.": "يمكن توجيه تنبيه شفهي أو تطبيق قاعدة التأخير في الإجراءات التأديبية.",
  "was absent without permission on": "تغيّب دون إذن في", "One day's pay is deducted unless HR excuses it.": "يُخصم أجر يوم ما لم تُعفِه الموارد البشرية.",
  "has missing punches": "لديه بصمات ناقصة", "Ask for a missing punch request so the day isn't left open.": "اطلب تقديم طلب بصمة ناقصة حتى لا يبقى اليوم مفتوحاً.",
  "employees had perfect attendance in the last 30 days": "موظفين التزموا بالحضور تماماً خلال آخر 30 يوماً",
  "Working days": "أيام العمل", "Start": "البداية", "End": "النهاية", "Grace period": "فترة السماح", "Weekly off": "العطلة الأسبوعية",
  "Assigned employees": "الموظفون المعيّنون", "Edit": "تعديل", "Edit shift": "تعديل الوردية", "minutes": "دقيقة",
  "Deduction rules": "قواعد الخصم", "Configured values in this demo (ZenHR lets each company set its own).": "قيم مُعدّة في هذا العرض (يسمح ZenHR لكل شركة بضبط قيمها).",
  "Lateness within the grace period": "التأخير ضمن فترة السماح", "No deduction": "بدون خصم", "Lateness": "التأخير", "of a day": "من يوم",
  "Absence w/o permission": "غياب بدون إذن", "1 day's pay (basic ÷ 30)": "أجر يوم (الأساسي ÷ 30)", "Missing punch": "بصمة ناقصة",
  "No deduction until it is corrected or HR decides": "بدون خصم حتى يُصحَّح أو تقرر الموارد البشرية",
  "Excused by HR": "معفى من الموارد البشرية", "Clocking methods": "طرق تسجيل الحضور",
  "ZK attendance machines": "أجهزة حضور ZK", "Fingerprint / card machines sync punches into ZenHR.": "أجهزة البصمة أو البطاقة تزامن البصمات مع ZenHR.",
  "Mobile app with geolocation": "تطبيق الجوال مع الموقع الجغرافي", "Clock in only inside the allowed location radius.": "تسجيل الحضور داخل نطاق الموقع المسموح فقط.",
  "QR code (Wi-Fi / IP locked)": "رمز QR (مقيد بالشبكة / IP)", "Scan the office QR code; allowed only from the office network.": "امسح رمز المكتب؛ مسموح فقط من شبكة المكتب.",
  "Face ID / fingerprint on the phone": "بصمة الوجه / الإصبع على الجوال", "Biometric check on the phone before the punch is accepted.": "تحقق حيوي على الجوال قبل قبول البصمة.",
  "Informational: in this offline demo you clock in and out from the Dashboard.": "للعلم: في هذا العرض تسجّل الدخول والخروج من لوحة التحكم.",
  "Add Holiday": "إضافة عطلة", "Name": "الاسم", "Remove": "حذف", "Upcoming": "قادمة", "Past": "سابقة", "Holiday name": "اسم العطلة",
  "Holiday added": "تمت إضافة العطلة", "Holiday removed": "تم حذف العطلة", "Remove holiday?": "حذف العطلة؟",
  "There is already a holiday on this date": "توجد عطلة في هذا التاريخ", "Shift saved": "تم حفظ الوردية", "End must be after start": "يجب أن تكون النهاية بعد البداية",
  "Excuse this day?": "إعفاء هذا اليوم؟", "The lateness or absence stays on record but is not deducted.": "يبقى التأخير أو الغياب في السجل لكن دون خصم.",
  "Excuse saved": "تم حفظ الإعفاء", "Excuse removed": "تم إلغاء الإعفاء", "Your attendance on": "حضورك في", "was excused by HR.": "تم إعفاؤه من الموارد البشرية.",
  "Clock in and out from the Dashboard.": "سجّل الدخول والخروج من لوحة التحكم.", "Go to Dashboard": "الذهاب إلى لوحة التحكم",
  "You can only see your own attendance and your team's.": "يمكنك رؤية حضورك وحضور فريقك فقط.",
  "Deduction amounts are visible to HR and Finance only.": "مبالغ الخصم تظهر للموارد البشرية والمالية فقط.",
  "Missing punch on": "بصمة ناقصة في", "request a correction": "اطلب تصحيحاً", "View month": "عرض الشهر", "Reason": "السبب",
  "Sun": "الأحد", "Mon": "الاثنين", "Tue": "الثلاثاء", "Wed": "الأربعاء", "Thu": "الخميس", "Fri": "الجمعة", "Sat": "السبت",
  "Only HR can do this": "هذا الإجراء للموارد البشرية فقط", "attendance": "الحضور",
});

const TM_DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TM_METHODS = ["ZK Machine", "Mobile (Geolocation)", "QR Code", "Web"];
const tmMin = (s) => { const [h, m] = String(s).split(":").map(Number); return h * 60 + (m || 0); };
const tmHHMM = (m) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
const tmKey = (u, iso) => `${u}|${iso}`;
// Deterministic "random" so sample data looks the same after every reset.
function tmHash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; }

function tmDefaults() {
  return {
    // Egypt branch: Sunday–Thursday, Friday/Saturday off.
    shifts: [{ id: "ho", name: "Head Office Shift", days: [0, 1, 2, 3, 4], start: "09:00", end: "17:00", grace: 15 }],
    // Demo-configured lateness tiers: up to 60 min late = 25% of a day, more than 60 = 50%. Absence = 1 day (basic / 30).
    rules: { tier1Max: 60, tier1Pct: 25, tier2Pct: 50, absencePct: 100 },
    exceptions: {}, // "user|iso" -> { by, at, note }: excused by HR, not deducted
    filledTo: null, // last date sample punches were generated for non-login employees
    since: null,    // first day with attendance data; earlier days are not judged (no false absences)
  };
}
const tmShift = () => S.time.shifts[0];
const tmRules = () => S.time.rules;
const tmCovering = (u, iso, type) => (S.requests || []).find((r) => r.empId === u && r.type === type && ["Approved", "Request to Cancel"].includes(r.status) && r.fields.from <= iso && r.fields.to >= iso);
const tmHoliday = (iso) => (S.holidays || []).find((h) => h.date === iso);

function tmIsWorkday(u, iso) {
  const U = USERS[u];
  if (!U || (U.joined && iso < U.joined) || tmHoliday(iso)) return false;
  if (!tmShift().days.includes(parseDate(iso).getDay())) return false;
  return !tmCovering(u, iso, "timeoff") && !tmCovering(u, iso, "businesstrip");
}
function tmNormalPunch(u, iso, lateChance = 0) {
  const r = (n) => tmHash(`${u}|${iso}|${n}`);
  const start = tmMin(tmShift().start);
  let inM = start - 20 + Math.floor(r(1) * 30);              // 08:40–09:09, inside the grace period
  if (r(4) < lateChance) inM = start + 20 + Math.floor(r(5) * 30); // occasional late arrival
  const outM = tmMin(tmShift().end) + Math.floor(r(2) * 40);
  return { in: tmHHMM(inM), out: tmHHMM(outM), method: TM_METHODS[Math.floor(r(3) * 3)] };
}

/* ---------------------------- Sample data ---------------------------- */
// Scripted events, counted by workday going back from yesterday (1 = most recent workday).
const TM_SCRIPT = {
  abdel: { late: { 1: 22, 4: 35, 8: 18 } },
  sayed: { late: { 2: 75, 9: 25 } },
  ruba: { late: { 5: 12 } },   // within grace: no deduction
  feryal: { absent: [3] },
  amgad: { absent: [6] },
  rua: { noOut: [1] },         // forgot to clock out
};
function tmSeedHistory() {
  S.clock ||= {};
  for (const u of activePeople()) {
    const plan = TM_SCRIPT[u] || {};
    let wd = 0;
    for (let n = 1; n <= 21; n++) {
      const iso = relIso(-n), key = tmKey(u, iso);
      if (!tmIsWorkday(u, iso)) continue;
      wd++;
      if (S.clock[key]) continue;                    // never overwrite existing punches
      if ((plan.absent || []).includes(wd)) continue; // no punches = absence
      const rec = tmNormalPunch(u, iso);
      if (plan.late?.[wd]) rec.in = tmHHMM(tmMin(tmShift().start) + plan.late[wd]);
      if ((plan.noOut || []).includes(wd)) delete rec.out;
      S.clock[key] = rec;
    }
  }
  S.time.since = relIso(-21);
  S.time.filledTo = relIso(-1);
}
// Keeps the sheet filling as the demo clock moves: past days of employees who can't log in get sample punches.
function tmFillGaps() {
  let d = S.time.filledTo;
  if (!d) return false;
  S.clock ||= {};
  let changed = false, guard = 400;
  while (d < relIso(-1) && guard--) {
    d = addDays(d, 1);
    for (const u of activePeople()) {
      if (USERS[u].login) continue; // logged-in users keep their days exactly as they clocked them
      const key = tmKey(u, d);
      if (!S.clock[key] && tmIsWorkday(u, d)) S.clock[key] = tmNormalPunch(u, d, 0.08);
    }
    changed = true;
  }
  S.time.filledTo = d;
  return changed;
}
function tmEnsure() {
  if (!S.time) { S.time = tmDefaults(); tmSeedHistory(); save(); }
  S.time.exceptions ||= {};
  S.time.since ||= S.time.filledTo ? addDays(S.time.filledTo, -20) : relIso(-21);
  if (tmFillGaps()) save();
}
registerSeed(() => { S.time = tmDefaults(); tmSeedHistory(); });
DAY_HOOKS.push(() => { if (S.time) tmFillGaps(); });

/* ---------------------------- Daily status ---------------------------- */
function tmDeduct(x) {
  x.deduction = x.pct && !x.excused ? +((USERS[x.u].basic / 30) * x.pct / 100).toFixed(2) : 0;
  return x;
}
// Status of one person on one day, or null before they joined.
function tmDay(u, iso) {
  const U = USERS[u];
  if (!U || (U.joined && iso < U.joined) || (S.time.since && iso < S.time.since)) return null;
  const sh = tmShift(), key = tmKey(u, iso), rec = (S.clock || {})[key] || {};
  const x = { u, iso, rec, excused: S.time.exceptions[key] || null, late: 0, pct: 0, deduction: 0, kind: "", missing: "", note: "" };
  const hol = tmHoliday(iso);
  if (hol) return { ...x, status: "Holiday", note: hol.name };
  if (!sh.days.includes(parseDate(iso).getDay())) return { ...x, status: "Day Off" };
  const lv = tmCovering(u, iso, "timeoff");
  if (lv) return { ...x, status: "On Leave", note: lv.fields.leaveType };
  const bt = tmCovering(u, iso, "businesstrip");
  if (bt) return { ...x, status: "Business Trip", note: `${bt.fields.fromCity} → ${bt.fields.toCity}` };
  const past = iso < todayIso();
  if (!rec.in) {
    if (rec.out) return { ...x, status: "Missing Punch", missing: "Clock In" };
    if (!past) return { ...x, status: "Not Started" };
    // Workday, no punches, no approved leave/holiday/trip: absence without permission (system-only in ZenHR).
    return tmDeduct({ ...x, status: "Absent", kind: "absence", pct: tmRules().absencePct });
  }
  x.late = Math.max(0, tmMin(rec.in) - tmMin(sh.start));
  if (x.late > sh.grace) { x.pct = x.late > tmRules().tier1Max ? tmRules().tier2Pct : tmRules().tier1Pct; x.kind = "lateness"; }
  if (!rec.out && past) return tmDeduct({ ...x, status: "Missing Punch", missing: "Clock Out" });
  return tmDeduct({ ...x, status: x.pct ? "Late" : "Present" });
}
window.attendanceStatus = (u, iso) => { tmEnsure(); return tmDay(u, iso); };

// For payroll: unexcused lateness / absence in a month -> [{label, amount, date, kind}].
window.attendanceDeductions = (u, year, monthIndex) => {
  if (!S || !USERS[u]) return [];
  tmEnsure();
  const out = [], last = new Date(year, monthIndex + 1, 0).getDate();
  for (let d = 1; d <= last; d++) {
    const iso = isoDate(new Date(year, monthIndex, d));
    if (iso > todayIso()) break;
    const x = tmDay(u, iso);
    if (!x || !x.deduction) continue;
    const label = x.kind === "absence" ? `${t("Absence w/o permission")} — ${fmtDate(iso)}`
      : `${t("Lateness")} — ${fmtDate(iso)} (${x.late} ${t("min")}, ${x.pct}% ${t("of a day")})`;
    out.push({ label, amount: x.deduction, date: iso, kind: x.kind });
  }
  return out;
};

/* ---------------------------- Scope & helpers ---------------------------- */
// HR sees everyone; a manager sees direct and indirect reports; everyone else nobody.
function tmTeam(u = me()) {
  const active = activePeople();
  if (isHR(u)) return active;
  const out = [], walk = (m) => reportsOf(m).forEach((r) => { if (!out.includes(r)) { out.push(r); walk(r); } });
  walk(u);
  return out.filter((x) => active.includes(x));
}
const tmSeesMoney = () => isHR() || isFinance();
function tmChip(s) { return ["Holiday", "Business Trip"].includes(s) ? `<span class="chip s-info">${esc(t(s))}</span>` : chip(s); }
function tmMonthDays(month) {
  const [y, m] = month.split("-").map(Number), last = new Date(y, m, 0).getDate(), out = [];
  for (let d = 1; d <= last; d++) { const iso = `${y}-${pad(m)}-${pad(d)}`; if (iso <= todayIso()) out.push(iso); }
  return out.reverse();
}
function tmMonthOptions(sel) {
  const t0 = today();
  return [0, 1, 2, 3].map((i) => { const d = new Date(t0.getFullYear(), t0.getMonth() - i, 1), v = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
    return `<option value="${v}" ${v === sel ? "selected" : ""}>${esc(t(MONTHS[d.getMonth()]))} ${d.getFullYear()}</option>`; }).join("");
}
function tmLastWorkday() { let d = relIso(-1); for (let i = 0; i < 10; i++) { if (tmShift().days.includes(parseDate(d).getDay()) && !tmHoliday(d)) return d; d = addDays(d, -1); } return relIso(-1); }
function tmSummary(list) {
  const c = { "Present": 0, "Late": 0, "Absent": 0, "On Leave": 0, "Missing Punch": 0, excused: 0, ded: 0, work: 0 };
  for (const x of list) {
    if (!x) continue;
    if (x.status in c) c[x.status]++;
    if (!["Holiday", "Day Off"].includes(x.status)) c.work++;
    if (x.excused && x.pct) c.excused++;
    c.ded += x.deduction;
  }
  c.ded = +c.ded.toFixed(2);
  return c;
}
const tmKpis = (items) => `<div class="kpis">${items.map(([l, v, cls]) => `<div class="kpi ${cls || ""}"><small>${esc(t(l))}</small><b>${v}</b></div>`).join("")}</div>`;
const tmPendingMp = (u, iso) => S.requests.some((r) => r.type === "missingpunch" && r.empId === u && r.fields.date === iso && r.status === "Pending");

function tmStatusCell(x) {
  return `${tmChip(x.status)}${x.excused && x.pct ? ` <span class="chip s-approved">${t("Excused")}</span>` : ""}${x.rec.fixed ? ` <span class="tm-tag">${t("Corrected")}</span>` : ""}${x.note ? `<small class="muted tm-note">${esc(t(x.note))}</small>` : ""}`;
}
function tmLateCell(x) {
  if (!x.late) return "—";
  return x.late <= tmShift().grace ? `<span class="muted">${x.late} ${t("min")} (${t("within grace")})</span>` : `${x.late} ${t("min")}`;
}
function tmDedCell(x, showMoney) {
  if (!x.pct) return "—";
  if (x.excused) return `<span class="muted"><s>${x.pct}%</s></span>`;
  return showMoney ? `${money(x.deduction, currencyOf(x.u))} <small class="muted">(${x.pct}%)</small>` : `${x.pct}% ${t("of a day")}`;
}
function tmActions(x, { canMp, canExcuse }) {
  const a = [];
  if (x.status === "Missing Punch" && canMp) a.push(tmPendingMp(x.u, x.iso) ? `<span class="muted">${t("Request pending")}</span>` : `<a data-act="time-mp" data-u="${esc(x.u)}" data-d="${x.iso}" data-p="${x.missing}">${t("Request missing punch")}</a>`);
  if (canExcuse && x.pct) a.push(x.excused ? `<a data-act="time-unexcuse" data-k="${esc(tmKey(x.u, x.iso))}">${t("Remove excuse")}</a>` : `<a data-act="time-excuse" data-k="${esc(tmKey(x.u, x.iso))}">${t("Excuse")}</a>`);
  return a.join(" · ") || "—";
}
const tmDateCell = (iso) => `<b>${fmtDate(iso)}</b><small class="muted tm-note">${t(TM_DOW[parseDate(iso).getDay()])}</small>`;
const tmMethod = (x) => (x.rec.method ? esc(t(x.rec.method)) : "—");

/* ---------------------------- Page ---------------------------- */
registerPage("time", {
  label: "Time Management", icon: "time", order: 5,
  render: (q) => {
    tmEnsure();
    const team = tmTeam();
    let tab = ["mine", "sheet", "shifts", "holidays"].includes(q.tab) ? q.tab : "mine";
    const blocked = tab === "sheet" && !team.length;
    if (blocked) tab = "mine";
    const tabs = [["mine", "My Attendance"], ...(team.length ? [["sheet", "Attendance Sheet"]] : []), ["shifts", "Shifts"], ["holidays", "Holidays"]]
      .map(([k, l]) => ({ label: l, href: `#/time?tab=${k}`, on: tab === k }));
    const body = tab === "sheet" ? tmSheet(q, team) : tab === "shifts" ? tmShifts() : tab === "holidays" ? tmHolidays() : tmMine(q);
    const actions = tab === "holidays" && isHR() ? `<button class="btn primary" data-act="time-hol-add">${ic("plus")} ${t("Add Holiday")}</button>`
      : tab === "sheet" ? `<button class="btn text" data-act="time-export">${t("Export")} ${ic("export")}</button>` : "";
    return `<div class="tm">${blocked ? `<div class="banner warn">${ic("lock")} ${t("You can only see your own attendance and your team's.")}</div>` : ""}
      ${classicCard({ title: "Time Management", tabs, actions, body })}${tab === "sheet" ? tmRecoCard(team) : ""}</div>`;
  },
});

function tmMine(q) {
  const u = me(), month = /^\d{4}-\d{2}$/.test(q.m || "") ? q.m : todayIso().slice(0, 7), sh = tmShift();
  const days = tmMonthDays(month).map((iso) => tmDay(u, iso)).filter(Boolean), c = tmSummary(days);
  const rows = days.map((x) => [tmDateCell(x.iso), esc(t(sh.name)), x.rec.in || "—", x.rec.out || "—", tmMethod(x), tmStatusCell(x), tmLateCell(x), tmDedCell(x, true), tmActions(x, { canMp: true, canExcuse: false })]);
  return `<div class="tm-bar"><span class="fchip">${t("Month")}: <select data-tm-change="m">${tmMonthOptions(month)}</select></span>
      <span class="muted">${t("Shift")}: ${esc(t(sh.name))} · ${sh.start}–${sh.end} · ${t("Grace period")} ${sh.grace} ${t("minutes")}</span><span class="grow"></span>
      <span class="muted">${t("Clock in and out from the Dashboard.")}</span><button class="btn" data-act="goto" data-page="dashboard">${t("Go to Dashboard")}</button></div>
    ${tmKpis([["Present", c.Present], ["Late", c.Late], ["Absent", c.Absent], ["On Leave", c["On Leave"]], ["Missing Punch", c["Missing Punch"]], ["Deductions", money(c.ded, currencyOf(u)), c.ded ? "tm-bad" : ""]])}
    ${dataTable(["Date", "Shift", "Clock In", "Clock Out", "Method", "Status", "Late (min)", "Deduction", "Actions"], rows)}`;
}

function tmSheet(q, team) {
  const view = q.v === "monthly" ? "monthly" : "daily", showMoney = tmSeesMoney();
  const sub = `<div class="pills tm-sub"><button class="pill ${view === "daily" ? "on" : ""}" data-act="goto" data-page="time" data-q="tab=sheet&v=daily">${t("Daily")}</button><button class="pill ${view === "monthly" ? "on" : ""}" data-act="goto" data-page="time" data-q="tab=sheet&v=monthly">${t("Monthly summary")}</button>
    <span class="grow"></span>${showMoney ? "" : `<span class="muted">${t("Deduction amounts are visible to HR and Finance only.")}</span>`}</div>`;
  if (view === "monthly") {
    const month = /^\d{4}-\d{2}$/.test(q.m || "") ? q.m : todayIso().slice(0, 7), md = tmMonthDays(month);
    const rows = team.map((u) => { const c = tmSummary(md.map((iso) => tmDay(u, iso)));
      return [empCell(u), c.work, c.Present, c.Late, c.Absent, c["On Leave"], c["Missing Punch"], c.excused, ...(showMoney ? [c.ded ? money(c.ded, currencyOf(u)) : "—"] : []), `<a data-act="time-person" data-u="${esc(u)}" data-m="${month}">${t("View month")}</a>`]; });
    return `${sub}<div class="tm-bar"><span class="fchip">${t("Month")}: <select data-tm-change="m">${tmMonthOptions(month)}</select></span></div>
      ${dataTable(["Employee", "Work days", "Present", "Late", "Absent", "On Leave", "Missing Punch", "Excused", ...(showMoney ? ["Deductions"] : []), "Actions"], rows)}`;
  }
  const d = /^\d{4}-\d{2}-\d{2}$/.test(q.d || "") && q.d <= todayIso() ? q.d : tmLastWorkday();
  const list = team.map((u) => tmDay(u, d)).filter(Boolean), c = tmSummary(list), canReq = canRequestFor();
  const rows = list.map((x) => [empCell(x.u), x.rec.in || "—", x.rec.out || "—", tmMethod(x), tmStatusCell(x), tmLateCell(x), tmDedCell(x, showMoney), tmActions(x, { canMp: canReq.includes(x.u), canExcuse: isHR() })]);
  return `${sub}<div class="tm-bar"><span class="fchip">${t("Date")}: <input type="date" data-tm-change="d" value="${d}" max="${todayIso()}"></span><span class="muted">${t(TM_DOW[parseDate(d).getDay()])}${tmHoliday(d) ? ` · ${esc(t(tmHoliday(d).name))}` : ""}</span></div>
    ${tmKpis([["Present", c.Present], ["Late", c.Late], ["Absent", c.Absent], ["On Leave", c["On Leave"]], ["Missing Punch", c["Missing Punch"]]])}
    ${dataTable(["Employee", "Clock In", "Clock Out", "Method", "Status", "Late (min)", "Deduction", "Actions"], rows)}`;
}

// Simulated version of ZenHR's attendance recommendations, over the last 30 days.
function tmRecommendations(people) {
  const items = [];
  let perfect = 0;
  for (const u of people) {
    const days = []; for (let n = 30; n >= 0; n--) { const x = tmDay(u, relIso(-n)); if (x) days.push(x); }
    const lates = days.filter((x) => x.status === "Late" && !x.excused).length;
    const absents = days.filter((x) => x.status === "Absent" && !x.excused);
    const mps = days.filter((x) => x.status === "Missing Punch").length;
    if (lates >= 2) items.push({ sev: "warn", text: `${userName(u)} ${t("was late")} ${lates} ${t("times in the last 30 days")}.`, hint: t("Consider a verbal warning or the lateness rule in Disciplinary Actions.") });
    absents.forEach((x) => items.push({ sev: "risk", text: `${userName(u)} ${t("was absent without permission on")} ${fmtDate(x.iso)}.`, hint: t("One day's pay is deducted unless HR excuses it.") }));
    if (mps) items.push({ sev: "info", text: `${userName(u)} ${t("has missing punches")} (${mps}).`, hint: t("Ask for a missing punch request so the day isn't left open.") });
    if (!lates && !absents.length && !mps && days.some((x) => x.status === "Present")) perfect++;
  }
  if (perfect) items.push({ sev: "ok", text: `${perfect} ${t("employees had perfect attendance in the last 30 days")}.`, hint: "" });
  return items;
}
function tmRecoCard(team) {
  const items = tmRecommendations(team);
  return classicCard({ title: "Recommendations", body: `<div class="banner info">${ic("info")} ${t("Simulated: ZenHR has a recommendations engine for attendance. The wording below is invented for this offline demo.")}</div>
    ${items.length ? `<div class="tm-reco">${items.map((i) => `<div class="tm-reco-item ${i.sev}"><b>${esc(i.text)}</b>${i.hint ? `<small>${esc(i.hint)}</small>` : ""}</div>`).join("")}</div>` : `<div class="empty-state">${t("No recommendations right now.")}</div>`}` });
}

function tmShifts() {
  const sh = tmShift(), r = tmRules(), off = TM_DOW.filter((_, i) => !sh.days.includes(i));
  const row = [`<b>${esc(t(sh.name))}</b>`, sh.days.map((i) => t(TM_DOW[i])).join(", "), sh.start, sh.end, `${sh.grace} ${t("minutes")}`, off.map((d) => t(d)).join(", "), activePeople().length,
    isHR() ? `<a data-act="time-shift-edit">${t("Edit")}</a>` : "—"];
  const rules = [
    [`${t("Lateness within the grace period")} (≤ ${sh.grace} ${t("min")})`, t("No deduction")],
    [`${t("Lateness")} ${sh.grace + 1}–${r.tier1Max} ${t("min")}`, `${r.tier1Pct}% ${t("of a day")}`],
    [`${t("Lateness")} > ${r.tier1Max} ${t("min")}`, `${r.tier2Pct}% ${t("of a day")}`],
    [t("Absence w/o permission"), t("1 day's pay (basic ÷ 30)")],
    [t("Missing punch"), t("No deduction until it is corrected or HR decides")],
    [t("Excused by HR"), t("No deduction")],
  ];
  const methods = [["ZK attendance machines", "Fingerprint / card machines sync punches into ZenHR."], ["Mobile app with geolocation", "Clock in only inside the allowed location radius."],
    ["QR code (Wi-Fi / IP locked)", "Scan the office QR code; allowed only from the office network."], ["Face ID / fingerprint on the phone", "Biometric check on the phone before the punch is accepted."]];
  return `${dataTable(["Shift", "Working days", "Start", "End", "Grace period", "Weekly off", "Assigned employees", "Actions"], [row])}
    <div class="two-col tm-gap"><div><div class="section-title">${t("Deduction rules")}</div><div class="note tm-mb">${t("Configured values in this demo (ZenHR lets each company set its own).")}</div>
      <div class="box"><dl class="kv">${rules.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl></div></div>
    <div><div class="section-title">${t("Clocking methods")}</div><div class="note tm-mb">${t("Informational: in this offline demo you clock in and out from the Dashboard.")}</div>
      <div class="tm-methods">${methods.map(([h, d]) => `<div class="tm-method"><b>${esc(t(h))}</b><small>${esc(t(d))}</small></div>`).join("")}</div></div></div>`;
}

function tmHolidays() {
  const list = [...(S.holidays || [])].sort((a, b) => a.date.localeCompare(b.date));
  const rows = list.map((h) => [fmtDate(h.date), t(TM_DOW[parseDate(h.date).getDay()]), esc(t(h.name)), t("Public holiday"), `<span class="chip ${h.date >= todayIso() ? "s-info" : "s-waiting"}">${t(h.date >= todayIso() ? "Upcoming" : "Past")}</span>`,
    isHR() ? `<a data-act="time-hol-del" data-d="${h.date}">${t("Remove")}</a>` : "—"]);
  return dataTable(["Date", "Day", "Name", "Type", "Status", "Actions"], rows);
}

/* ---------------------------- Actions ---------------------------- */
function tmPersonDrawer(u, month) {
  if (!tmTeam().includes(u)) return;
  const days = tmMonthDays(month).map((iso) => tmDay(u, iso)).filter(Boolean), showMoney = tmSeesMoney(), canReq = canRequestFor().includes(u);
  ui.tmPerson = { u, month };
  openLayer(drawer({ title: `${esc(userName(u))} — ${t("attendance")}`, id: "tmPerson",
    body: `<div class="tm-drawer">${dataTable(["Date", "Clock In", "Clock Out", "Status", "Late (min)", "Deduction", "Actions"], days.map((x) => [tmDateCell(x.iso), x.rec.in || "—", x.rec.out || "—", tmStatusCell(x), tmLateCell(x), tmDedCell(x, showMoney), tmActions(x, { canMp: canReq, canExcuse: isHR() })]))}</div>` }));
}
function tmRefresh() { save(); render(); if (ui.tmPerson && $("#tmPerson")) tmPersonDrawer(ui.tmPerson.u, ui.tmPerson.month); }

registerActions({
  "time-mp": (el) => {
    const { u, d, p } = el.dataset;
    closeLayer();
    ACTIONS.new({ dataset: { type: "missingpunch" } });
    // Pre-fill the standard request form once approvals.js has opened it.
    setTimeout(() => { const f = $("#reqForm"); if (!f) return; if ([...f.elements.emp.options].some((o) => o.value === u)) f.elements.emp.value = u; f.elements.date.value = d; f.elements.punchType.value = p || "Clock In"; }, 80);
  },
  "time-excuse": (el) => {
    if (!isHR()) { toast(t("Only HR can do this"), true); return; }
    const key = el.dataset.k, [u, iso] = key.split("|");
    confirmModal({ title: t("Excuse this day?"), text: `${esc(userName(u))} · ${fmtDate(iso)}. ${t("The lateness or absence stays on record but is not deducted.")}`,
      body: `<div class="form">${field("Reason", `<textarea id="tmExNote"></textarea>`)}</div>`, okLabel: t("Excuse"),
      onOk: (m) => { S.time.exceptions[key] = { by: me(), at: now(), note: $("#tmExNote", m).value.trim() }; notify(u, `${t("Your attendance on")} ${fmtDate(iso)} ${t("was excused by HR.")}`, null, "#/time?tab=mine"); tmRefresh(); toast(t("Excuse saved")); } });
  },
  "time-unexcuse": (el) => { if (!isHR()) return; delete S.time.exceptions[el.dataset.k]; tmRefresh(); toast(t("Excuse removed")); },
  "time-person": (el) => tmPersonDrawer(el.dataset.u, el.dataset.m),
  "time-shift-edit": () => {
    if (!isHR()) return;
    const sh = tmShift();
    confirmModal({ title: t("Edit shift"), okLabel: t("Save"),
      body: `<form class="form" id="tmShiftForm">${field("Name", `<input name="name" value="${esc(sh.name)}">`, true)}<div class="row2">${field("Start", `<input type="time" name="start" value="${sh.start}">`, true)}${field("End", `<input type="time" name="end" value="${sh.end}">`, true)}</div>
        ${field("Grace period", `<input type="number" name="grace" min="0" max="120" value="${sh.grace}">`, true, t("minutes"))}</form>`,
      onOk: (m) => {
        const f = $("#tmShiftForm", m), h = formErrors(f);
        h.need("name", "Name"); h.need("start", "Start"); h.need("end", "End");
        if (h.v("start") && h.v("end") && tmMin(h.v("end")) <= tmMin(h.v("start"))) h.bad("end", t("End must be after start"));
        if (h.errors.length) return false;
        Object.assign(sh, { name: h.v("name"), start: h.v("start"), end: h.v("end"), grace: Math.max(0, +h.v("grace") || 0) });
        save(); render(); toast(t("Shift saved"));
      } });
  },
  "time-hol-add": () => {
    if (!isHR()) return;
    confirmModal({ title: t("Add Holiday"), okLabel: t("Save"),
      body: `<form class="form" id="tmHolForm">${field("Date", `<input type="date" name="date">`, true)}${field("Holiday name", `<input name="name">`, true)}</form>`,
      onOk: (m) => {
        const f = $("#tmHolForm", m), h = formErrors(f);
        h.need("date", "Date"); h.need("name", "Holiday name");
        if (h.v("date") && tmHoliday(h.v("date"))) h.bad("date", t("There is already a holiday on this date"));
        if (h.errors.length) return false;
        (S.holidays ||= []).push({ date: h.v("date"), name: h.v("name") });
        S.holidays.sort((a, b) => a.date.localeCompare(b.date));
        save(); render(); toast(t("Holiday added"));
      } });
  },
  "time-hol-del": (el) => {
    if (!isHR()) return;
    const hol = tmHoliday(el.dataset.d);
    if (!hol) return;
    confirmModal({ title: t("Remove holiday?"), text: `${esc(t(hol.name))} · ${fmtDate(hol.date)}`, okLabel: t("Remove"), okClass: "danger",
      onOk: () => { S.holidays = S.holidays.filter((x) => x !== hol); save(); render(); toast(t("Holiday removed")); } });
  },
  "time-export": () => {
    const team = tmTeam(), q = route.q, showMoney = tmSeesMoney();
    if (q.v === "monthly") {
      const month = /^\d{4}-\d{2}$/.test(q.m || "") ? q.m : todayIso().slice(0, 7), md = tmMonthDays(month);
      downloadFile(`attendance-${month}.csv`, toCsv([["Employee", "Employee No", "Work days", "Present", "Late", "Absent", "On Leave", "Missing Punch", "Excused", ...(showMoney ? ["Deductions"] : [])],
        ...team.map((u) => { const c = tmSummary(md.map((iso) => tmDay(u, iso))); return [USERS[u].name, USERS[u].no, c.work, c.Present, c.Late, c.Absent, c["On Leave"], c["Missing Punch"], c.excused, ...(showMoney ? [c.ded] : [])]; })]));
      return;
    }
    const d = /^\d{4}-\d{2}-\d{2}$/.test(q.d || "") ? q.d : tmLastWorkday();
    downloadFile(`attendance-${d}.csv`, toCsv([["Employee", "Employee No", "Date", "Clock In", "Clock Out", "Method", "Status", "Late (min)", ...(showMoney ? ["Deduction"] : [])],
      ...team.map((u) => tmDay(u, d)).filter(Boolean).map((x) => [USERS[x.u].name, USERS[x.u].no, x.iso, x.rec.in || "", x.rec.out || "", x.rec.method || "", x.status + (x.excused && x.pct ? " (Excused)" : ""), x.late, ...(showMoney ? [x.deduction] : [])])]));
  },
});
// Selects/date inputs: re-route with the new filter value (clicks on selects must not trigger actions).
document.addEventListener("change", (e) => {
  const el = e.target.closest?.("[data-tm-change]");
  if (!el || route.page !== "time") return;
  go("time", { ...route.q, [el.dataset.tmChange]: el.value });
});

// Dashboard task: own missing punches in the last 14 days that have no pending correction.
registerTaskProvider((u) => {
  if (!S.time) return [];
  const out = [];
  for (let n = 1; n <= 14; n++) {
    const iso = relIso(-n), x = tmDay(u, iso);
    if (x && x.status === "Missing Punch" && !tmPendingMp(u, iso)) out.push({ label: `${t("Missing punch on")} ${fmtDate(iso)} — ${t("request a correction")}`, link: "#/time?tab=mine" });
  }
  return out;
});
