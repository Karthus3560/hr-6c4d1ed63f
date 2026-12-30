/* Mobile ESS replica — a phone-framed version of the ZenHR employee self-service, built from
   what the app shows on screen (same features as the web ESS) plus the mobile-only parts the
   APK revealed: geofenced / QR / biometric clock-in, biometric unlock, push notifications.
   It runs on the SAME offline data and approval engine as the desktop app, so a mobile clock-in
   or request shows up on the HR side. Everything mobile-specific is simulated and labelled. */
"use strict";

Object.assign(window.AR, {
  "Mobile preview": "معاينة الجوال", "Mobile app (preview)": "تطبيق الجوال (معاينة)", "Unlock": "فتح",
  "Unlock with Face ID": "الفتح ببصمة الوجه", "Unlock with fingerprint": "الفتح ببصمة الإصبع", "Use passcode": "استخدام رمز المرور",
  "Simulated — the real app is tested live with ZenHR.": "محاكاة — يُختبر التطبيق الحقيقي مباشرةً مع ZenHR.",
  "Good morning": "صباح الخير", "Good afternoon": "مساء الخير", "Good evening": "مساء الخير",
  "You're at": "أنت في", "Outside": "خارج", "location": "الموقع", "within": "ضمن", "m radius": "م نطاق",
  "Move closer to clock in, or send a missing-punch request.": "اقترب للتسجيل، أو أرسل طلب بصمة مفقودة.",
  "Clock In": "تسجيل الدخول", "Clock Out": "تسجيل الخروج", "Clocked in at": "سُجّل الدخول في", "Clocked out at": "سُجّل الخروج في",
  "Location (GPS)": "الموقع (GPS)", "QR code": "رمز QR", "Face ID": "بصمة الوجه", "Fingerprint": "بصمة الإصبع", "How do you want to clock in?": "كيف تريد التسجيل؟",
  "Scanning…": "جارٍ المسح…", "Scan the QR code at your location": "امسح رمز QR في موقعك", "Verifying…": "جارٍ التحقق…", "Verified": "تم التحقق",
  "Home": "الرئيسية", "Requests": "الطلبات", "Approvals": "الموافقات", "Payslips": "قسائم الرواتب", "More": "المزيد",
  "New request": "طلب جديد", "My Requests": "طلباتي", "Payslip": "قسيمة الراتب", "HR Letters": "خطابات الموارد البشرية", "Announcements": "الإعلانات",
  "Leave balances": "أرصدة الإجازات", "Quick actions": "إجراءات سريعة", "Nothing pending": "لا شيء قيد الانتظار",
  "Waiting for you": "بانتظارك", "Approve": "موافقة", "Reject": "رفض", "No payslips yet": "لا قسائم رواتب بعد",
  "Net pay": "صافي الراتب", "Earnings": "الإيرادات", "Deductions": "الاستقطاعات", "Sign out": "تسجيل الخروج",
  "Profile": "الملف الشخصي", "Simulate location": "محاكاة الموقع", "At location": "داخل الموقع", "Away": "بعيد",
  "Push notification": "إشعار", "Close": "إغلاق", "Today": "اليوم", "This is a preview": "هذه معاينة",
  "The real ZenHR app is a separate Android/iOS app. This preview copies its employee screens from what the app shows, to try offline. Test the real app live with ZenHR (scene M).":
    "تطبيق ZenHR الحقيقي تطبيق منفصل لأندرويد و iOS. هذه المعاينة تحاكي شاشات الموظف كما تظهر في التطبيق لتجربتها دون إنترنت. اختبروا التطبيق الحقيقي مباشرةً مع ZenHR (المشهد M).",
});

const MOB = { open: false, locked: true, tab: "home", atLocation: true };
const mobT = (s) => t(s);

// Which clock-in location applies to the current user (by branch).
function mobLoc() {
  const locs = S.geolocations || [];
  const br = (USERS[me()].branch || "EG");
  return locs.find((l) => (l.employees || []).includes(me())) || locs.find((l) => l.branch === br) || null;
}
function mobGreeting() { const h = new Date(now()).getHours(); return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"; }
const mobClock = () => (S.clock ||= {})[`${me()}|${todayIso()}`] || {};

/* ---------- launcher + frame ---------- */
function mobLauncher() {
  if (document.getElementById("mobLaunch")) return;
  const b = document.createElement("button");
  b.id = "mobLaunch"; b.title = t("Mobile preview"); b.innerHTML = "📱";
  b.onclick = () => { MOB.open = true; MOB.locked = true; mobPaint(); };
  document.body.appendChild(b);
}
function mobClose() { MOB.open = false; document.body.classList.remove("mob-active"); const o = document.getElementById("mobOverlay"); if (o) o.remove(); }

function mobPaint() {
  let o = document.getElementById("mobOverlay");
  if (!MOB.open) { if (o) o.remove(); document.body.classList.remove("mob-active"); return; }
  document.body.classList.add("mob-active");
  if (!o) { o = document.createElement("div"); o.id = "mobOverlay"; document.body.appendChild(o); }
  const now2 = new Date(now());
  const clockTxt = `${pad(((now2.getHours() + 11) % 12) + 1)}:${pad(now2.getMinutes())}`;
  o.innerHTML = `<div class="mob-back" data-mob="close"></div>
    <div class="mob-phone" dir="${S.lang === "ar" ? "rtl" : "ltr"}">
      <div class="mob-notch"></div>
      <div class="mob-status"><span>${clockTxt}</span><span class="mob-sig">●●●● ${t("ZenHR")} ▾ 🔋</span></div>
      <div class="mob-screen">${MOB.locked ? mobLock() : mobBody()}</div>
      ${MOB.locked ? "" : mobTabbar()}
      ${MOB.push ? `<div class="mob-push" data-mob="push-open"><b>ZenHR</b> ${esc(MOB.push)}<i data-mob="push-x">✕</i></div>` : ""}
    </div>
    <button class="mob-exit" data-mob="close">✕ ${t("Close")}</button>`;
}
// keep launcher present after every app render; show phone if open
const _mobRender = render;
render = function () { _mobRender.apply(this, arguments); mobLauncher(); if (MOB.open) mobPaint(); };

/* ---------- lock screen ---------- */
function mobLock() {
  const loc = mobLoc(), bio = loc?.bio;
  return `<div class="mob-lock">
    <div class="mob-logo">${LOGO_MARK}<span>zen<b>HR</b></span></div>
    <div class="mob-time">${new Date(now()).toLocaleDateString(S.lang === "ar" ? "ar" : "en", { weekday: "long", day: "numeric", month: "long" })}</div>
    ${avatar(me(), "big")}<div class="mob-hi">${esc(userName(me()))}</div><div class="mob-role">${esc(t(roleLabel(me())))}</div>
    <button class="mob-unlock" data-mob="unlock">${ic(bio ? "lock" : "lock", 20)} ${t(bio ? "Unlock with Face ID" : "Unlock with fingerprint")}</button>
    <div class="mob-note">${t("Simulated — the real app is tested live with ZenHR.")}</div></div>`;
}

/* ---------- body by tab ---------- */
function mobBody() {
  if (MOB.tab === "home") return mobHome();
  if (MOB.tab === "requests") return mobRequests();
  if (MOB.tab === "approvals") return mobApprovals();
  if (MOB.tab === "payslips") return mobPayslips();
  return mobMore();
}
function mobTabbar() {
  const mgr = approvalsFor(me()).length;
  const tabs = [["home", "Home", "home"], ["requests", "Requests", "tasks"], ...(isHR() || reportsOf(me()).length ? [["approvals", "Approvals", "approvals"]] : []), ["payslips", "Payslips", "payroll"], ["more", "More", "grid"]];
  return `<div class="mob-tabs">${tabs.map(([k, l, i]) => `<button class="${MOB.tab === k ? "on" : ""}" data-mob="tab" data-k="${k}">${ic(i, 20)}<span>${t(l)}</span>${k === "approvals" && mgr ? `<i class="mob-badge">${mgr}</i>` : ""}</button>`).join("")}</div>`;
}

/* ---------- home ---------- */
function mobHome() {
  const c = mobClock(), loc = mobLoc();
  const inRange = MOB.atLocation;
  const clocked = c.in && !c.out ? "in" : c.out ? "done" : "out";
  const bales = leavesFor(me()).filter((k) => !LEAVES[k].unlimited && !LEAVES[k].gender).slice(0, 4)
    .map((k) => { const b = balanceOf(me(), k); return `<div class="mob-bal"><span>${LEAVES[k].icon}</span><b>${num3(b.available)}</b><small>${esc(t(k).replace("Annual Vacations - ", ""))}</small></div>`; }).join("");
  const anns = (S.announcements || []).filter((a) => (!a.branch || a.branch === (USERS[me()].branch || "EG")) && (!a.expiry || a.expiry >= todayIso()));
  const pending = approvalsFor(me()).length;
  return `<div class="mob-scroll">
    <div class="mob-head"><div><small>${t(mobGreeting())}</small><b>${esc(userName(me()).split(" ")[0])}</b></div>${avatar(me(), "sm")}</div>
    <div class="mob-card mob-clock">
      <div class="mob-geo ${inRange ? "ok" : "bad"}">${ic(inRange ? "check" : "warn", 16)} ${inRange ? `${t("You're at")} ${esc(loc ? loc.name : "—")}` : `${t("Outside")} ${esc(loc ? loc.name : t("location"))}`}${loc ? ` · ${t("within")} ${loc.radius} ${t("m radius")}` : ""}</div>
      ${clocked === "done"
        ? `<div class="mob-clockdone">${ic("check", 22)}<b>${t("Clocked out at")} ${c.out}</b><small>${t("Clocked in at")} ${c.in} · ${esc(t(c.method || "Mobile"))}</small></div>`
        : clocked === "in"
          ? `<button class="mob-bigbtn out" data-mob="clockout">${t("Clock Out")}<small>${t("Clocked in at")} ${c.in}</small></button>`
          : inRange ? `<button class="mob-bigbtn" data-mob="clockin">${t("Clock In")}<small>${new Date(now()).toLocaleTimeString(S.lang==="ar"?"ar":"en",{hour:"2-digit",minute:"2-digit"})}</small></button>`
            : `<div class="mob-geohint">${t("Move closer to clock in, or send a missing-punch request.")}</div>`}
      <div class="mob-geotoggle">${t("Simulate location")}: <button class="${inRange ? "on" : ""}" data-mob="atloc" data-v="1">${t("At location")}</button><button class="${!inRange ? "on" : ""}" data-mob="atloc" data-v="0">${t("Away")}</button></div>
    </div>
    <div class="mob-sect">${t("Leave balances")}</div><div class="mob-bals">${bales}</div>
    <div class="mob-sect">${t("Quick actions")}</div>
    <div class="mob-qa">
      <button data-mob="newreq"><span>🌴</span>${t("New request")}</button>
      <button data-mob="tab" data-k="requests"><span>📋</span>${t("My Requests")}${pending ? "" : ""}</button>
      <button data-mob="tab" data-k="payslips"><span>💷</span>${t("Payslip")}</button>
      <button data-mob="tab" data-k="more"><span>📄</span>${t("HR Letters")}</button>
    </div>
    ${anns.length ? `<div class="mob-sect">${t("Announcements")}</div>${anns.slice(0, 3).map((a) => `<div class="mob-card mob-ann"><b>${esc(S.lang === "ar" && a.titleAr ? a.titleAr : a.title)}</b><p>${esc(S.lang === "ar" && a.bodyAr ? a.bodyAr : a.body)}</p></div>`).join("")}` : ""}
  </div>`;
}

/* ---------- requests ---------- */
function mobRequests() {
  const mine = S.requests.filter((r) => r.empId === me() || r.by === me()).sort((a, b) => b.createdAt - a.createdAt);
  return `<div class="mob-scroll">
    <div class="mob-title">${t("My Requests")}</div>
    ${mine.length ? mine.map((r) => `<button class="mob-row" data-mob="req" data-id="${r.id}"><div><b>${typeLabel(r.type)}</b><small>${esc(r.serial)} · ${fmtDate(r.createdAt)}</small></div>${chip(r.status)}</button>`).join("") : `<div class="mob-empty">${t("Nothing pending")}</div>`}
    <button class="mob-fab" data-mob="newreq">＋</button></div>`;
}

/* ---------- approvals ---------- */
function mobApprovals() {
  const list = approvalsFor(me());
  return `<div class="mob-scroll"><div class="mob-title">${t("Approvals")}</div>
    ${list.length ? list.map((r) => `<div class="mob-card mob-appr"><div class="mob-appr-h">${avatar(r.empId, "sm")}<div><b>${esc(userName(r.empId))}</b><small>${typeLabel(r.type)} · ${esc(r.serial)}</small></div></div>
      <div class="mob-appr-b">${(TYPES[r.type].approveSummary ? TYPES[r.type].approveSummary(r) : TYPES[r.type].details(r).slice(0, 2)).map(([k, v]) => `<span>${esc(t(k))}: <b>${esc(v)}</b></span>`).join("")}</div>
      <div class="mob-appr-a"><button class="mob-rej" data-mob="decide" data-id="${r.id}" data-a="reject">${t("Reject")}</button><button class="mob-app" data-mob="decide" data-id="${r.id}" data-a="approve">${t("Approve")}</button></div></div>`).join("") : `<div class="mob-empty">${t("Nothing pending")}</div>`}</div>`;
}

/* ---------- payslips ---------- */
function mobPayslips() {
  const sent = (S.payroll?.batches || []).filter((b) => b.status === "Sent To Employee" && (b.rows || []).some((r) => (r.u || r.empId) === me()))
    .sort((a, b) => (b.year - a.year) || (b.month - a.month));
  return `<div class="mob-scroll"><div class="mob-title">${t("Payslips")}</div>
    ${sent.length ? sent.map((b) => { const row = b.rows.find((r) => (r.u || r.empId) === me()); return `<button class="mob-row" data-mob="slip" data-y="${b.year}" data-m="${b.month}"><div><b>${t(MONTHS[b.month])} ${b.year}</b><small>${t("Net pay")}</small></div><b>${money(row.net, row.cur || currencyOf(me()))}</b></button>`; }).join("") : `<div class="mob-empty">${t("No payslips yet")}</div>`}</div>`;
}

/* ---------- more ---------- */
function mobMore() {
  const U = USERS[me()];
  return `<div class="mob-scroll"><div class="mob-title">${t("More")}</div>
    <div class="mob-card mob-prof">${avatar(me(), "big")}<div><b>${esc(userName(me()))}</b><small>${esc(t(U.title))} · #${U.no}</small><small>${esc(branchName(me()))}</small></div></div>
    <button class="mob-item" data-mob="letters">${ic("file", 18)} ${t("HR Letters")} <i>›</i></button>
    <button class="mob-item" data-mob="tab" data-k="payslips">${ic("payroll", 18)} ${t("Payslips")} <i>›</i></button>
    <button class="mob-item" data-mob="lang">${ic("globe", 18)} ${S.lang === "ar" ? "English" : "العربية"} <i>›</i></button>
    <div class="mob-card mob-about">${ic("info", 16)} ${t("The real ZenHR app is a separate Android/iOS app. This preview copies its employee screens from what the app shows, to try offline. Test the real app live with ZenHR (scene M).")}</div>
    <button class="mob-item danger" data-mob="lock">${ic("lock", 18)} ${t("Sign out")}</button></div>`;
}

function mobPush(text) { MOB.push = text; mobPaint(); clearTimeout(MOB.pushT); MOB.pushT = setTimeout(() => { MOB.push = null; if (MOB.open) mobPaint(); }, 4000); }

/* ---------- interactions ---------- */
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-mob]"); if (!el) return;
  e.stopPropagation();
  const act = el.dataset.mob, id = el.dataset.id, req = id && S.requests.find((r) => r.id === id);
  if (act === "close") return mobClose();
  if (act === "unlock") { MOB.locked = false; MOB.tab = "home"; return mobPaint(); }
  if (act === "lock") { MOB.locked = true; return mobPaint(); }
  if (act === "tab") { MOB.tab = el.dataset.k; return mobPaint(); }
  if (act === "atloc") { MOB.atLocation = el.dataset.v === "1"; return mobPaint(); }
  if (act === "lang") { S.lang = S.lang === "ar" ? "en" : "ar"; save(); render(); return mobPaint(); }
  if (act === "push-x") { MOB.push = null; return mobPaint(); }
  if (act === "clockin") return mobClockFlow();
  if (act === "clockout") { const k = `${me()}|${todayIso()}`; const d = new Date(now()); (S.clock ||= {})[k] ||= {}; S.clock[k].out = `${pad(d.getHours())}:${pad(d.getMinutes())}`; save(); mobPaint(); toast(t("Clocked out")); return; }
  if (act === "newreq") return mobNewReq();
  if (act === "req") { renderDesktopRequest(id); return; }
  if (act === "slip") {
    const b = (S.payroll?.batches || []).find((x) => x.year === +el.dataset.y && x.month === +el.dataset.m && x.status === "Sent To Employee" && (x.rows || []).some((r) => (r.u || r.empId) === me()));
    if (b && typeof openPayslip === "function") { document.body.classList.add("mob-form"); openPayslip(b.id, me()); } else mobSlip(+el.dataset.y, +el.dataset.m);
    return;
  }
  if (act === "letters") { S.me; go("documents", { tab: "mine" }); mobClose(); return; }
  if (act === "decide") {
    const action = el.dataset.a;
    actOn(req, me(), action, "", now());
    save(); mobPaint(); render();
    toast(t(action === "approve" ? "Requests approved successfully" : "Requests rejected successfully"));
    return;
  }
});

// Clock-in: pick method (GPS / QR / biometric offered by the location), then record it.
function mobClockFlow() {
  const loc = mobLoc();
  const methods = [["Location (GPS)", "gps"], ...(loc?.qr ? [["QR code", "qr"]] : []), ...(loc?.bio ? [["Face ID", "bio"]] : [])];
  const sheet = document.createElement("div"); sheet.className = "mob-sheet-wrap";
  sheet.innerHTML = `<div class="mob-sheet-back"></div><div class="mob-sheet"><div class="mob-sheet-h">${t("How do you want to clock in?")}</div>
    ${methods.map(([l, m]) => `<button class="mob-method" data-m="${m}">${m === "qr" ? "▦" : m === "bio" ? "☺" : "📍"} ${t(l)}</button>`).join("")}
    <button class="mob-method cancel">${t("Close")}</button></div>`;
  document.querySelector(".mob-phone").appendChild(sheet);
  sheet.addEventListener("click", (ev) => {
    const b = ev.target.closest("button"); if (!b) { if (ev.target.classList.contains("mob-sheet-back")) sheet.remove(); return; }
    if (b.classList.contains("cancel")) return sheet.remove();
    const m = b.dataset.m;
    const label = { gps: "Mobile GPS", qr: "Mobile QR", bio: "Mobile Face ID" }[m];
    const stage = document.createElement("div"); stage.className = "mob-verify";
    stage.innerHTML = `<div class="mob-verify-box">${m === "qr" ? `<div class="mob-qr">▦▦▦</div><div>${t("Scan the QR code at your location")}</div>` : `<div class="mob-scanner"></div><div>${t("Verifying…")}</div>`}</div>`;
    sheet.querySelector(".mob-sheet").replaceWith(stage);
    setTimeout(() => {
      const k = `${me()}|${todayIso()}`, d = new Date(now());
      (S.clock ||= {})[k] ||= {}; S.clock[k].in = `${pad(d.getHours())}:${pad(d.getMinutes())}`; S.clock[k].method = label;
      save(); sheet.remove(); mobPaint(); toast(`${t("Clocked in at")} ${S.clock[k].in}`);
    }, 1400);
  });
}

// New request: a mobile sheet listing types, then reuse the shared request form (same validation + engine).
function mobNewReq() {
  const types = Object.keys(TYPES).filter((k) => TYPES[k].addable !== false && !TYPES[k].adminOnly && !TYPES[k].managerOnly);
  const sheet = document.createElement("div"); sheet.className = "mob-sheet-wrap";
  sheet.innerHTML = `<div class="mob-sheet-back"></div><div class="mob-sheet"><div class="mob-sheet-h">${t("New request")}</div>
    <div class="mob-typelist">${types.map((k) => `<button class="mob-type" data-k="${k}">${typeLabel(k)}</button>`).join("")}</div>
    <button class="mob-method cancel">${t("Close")}</button></div>`;
  document.querySelector(".mob-phone").appendChild(sheet);
  sheet.addEventListener("click", (ev) => {
    const b = ev.target.closest("button"); if (!b) { if (ev.target.classList.contains("mob-sheet-back")) sheet.remove(); return; }
    if (b.classList.contains("cancel")) return sheet.remove();
    if (b.dataset.k) { sheet.remove(); document.body.classList.add("mob-form"); openForm(b.dataset.k); }
  });
}
// After the shared form submits (it calls render + go), bring the phone back and off the form.
const _mobCloseLayer = closeLayer;
closeLayer = function () { _mobCloseLayer.apply(this, arguments); document.body.classList.remove("mob-form"); if (MOB.open) mobPaint(); };

function renderDesktopRequest(id) { document.body.classList.add("mob-form"); openRequest(id); }
function mobSlip(y, m) { const r = calcSalary(me(), y, m); toast(`${t("Net pay")}: ${money(r.net, r.cur || currencyOf(me()))}`); }

// Approvals arriving while the phone is open → push banner (nice touch for the demo).
const _mobNotify = notify;
notify = function (to, text) { _mobNotify.apply(this, arguments); if (MOB.open && !MOB.locked && to === me() && /approv|waiting|reject/i.test(text || "")) mobPush(text); };

window.addEventListener("DOMContentLoaded", () => { mobLauncher(); });
