/* Shell and small view kit for the prototype: Odoo-style navbar, control panel, kanban/list/form pieces, dialogs,
   chatter and notifications. Each HR app (recruitment.js, employees.js, later contracts/onboarding/payroll)
   registers itself with registerApp() and draws its screens with the helpers below.
   Everything is sample data kept in the browser (localStorage); nothing is sent anywhere. */
"use strict";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const DAY = 86400000;
const STORE = "odoo-hr-zen-v1";

let S = null;                       // persisted state
const SEEDS = [];                   // functions that create the sample data
const APPS = {};                    // registered apps
const ACTIONS = {};                 // data-act handlers
const BIND_HOOKS = {};              // per collection: { check(rec, field, val) -> error text, after(rec, field, old, val) }
const GUIDE = { steps: [], current: () => 0 };
const ui = { dropdown: null, dialogOk: null, refocus: false, search: {} };
let route = { app: "home", view: "", q: {} };

const registerApp = (key, def) => { APPS[key] = { key, ...def }; };
const registerActions = (o) => Object.assign(ACTIONS, o);

/* ------------------------------------------------------------------ state */
function save() { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { /* private mode: keep in memory */ } }
function resetState() {
  S = { v: 1, me: "salim", seq: {}, ui: { guide: true, detail: true, zx: true } };
  SEEDS.forEach((f) => f());
  save();
}
function load() {
  try { S = JSON.parse(localStorage.getItem(STORE)); } catch (e) { S = null; }
  if (!S || S.v !== 1) resetState();
}
const uid = (p) => `${p}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const nextSeq = (p) => { S.seq[p] = (S.seq[p] || 0) + 1; return `${p}-${String(S.seq[p]).padStart(4, "0")}`; };

/* ------------------------------------------------------------------ dates and money */
const pad2 = (n) => String(n).padStart(2, "0");
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const isoOf = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const now = () => Date.now();
const todayIso = () => isoOf(new Date());
const relIso = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return isoOf(d); };
const relTs = (n, h = 10) => { const d = new Date(); d.setDate(d.getDate() + n); d.setHours(h, 0, 0, 0); return d.getTime(); };
const toDate = (v) => (typeof v === "number" ? new Date(v) : new Date(String(v).length === 10 ? `${v}T00:00` : v));
const fmtDate = (v) => { if (!v) return ""; const d = toDate(v); return `${pad2(d.getDate())} ${MON[d.getMonth()]} ${d.getFullYear()}`; };
const fmtDateTime = (v) => { if (!v) return ""; const d = toDate(v); return `${fmtDate(v)}, ${pad2(d.getHours())}:${pad2(d.getMinutes())}`; };
function relTime(ts) {
  const m = Math.floor((now() - ts) / 60000);
  if (m < 1) return "now";
  if (m < 60) return `${m} minute${m === 1 ? "" : "s"} ago`;
  if (m < 1440) { const h = Math.floor(m / 60); return `${h} hour${h === 1 ? "" : "s"} ago`; }
  const d = Math.floor(m / 1440);
  return d <= 30 ? `${d} day${d === 1 ? "" : "s"} ago` : fmtDate(ts);
}
const money = (n, cur) => `${Number(n || 0).toLocaleString("en-US")} ${cur}`;

/* ------------------------------------------------------------------ people (EMP and BRANCHES come from data.js) */
const emp = (k) => EMP[k] || (S.hires && S.hires[k]) || null;
const empName = (k) => (emp(k) ? emp(k).name : "—");
const me = () => S.me;
const hasRole = (r, u = me()) => ((emp(u) || {}).roles || []).includes(r);
const isSuper = (u = me()) => hasRole("super", u);
const isHR = (u = me()) => hasRole("hr", u) || isSuper(u);
const reportsOf = (u) => Object.keys(EMP).filter((k) => EMP[k].dm === u);
const isManager = (u = me()) => reportsOf(u).length > 0;
const branch = (code) => BRANCHES[code] || BRANCHES.EG;

function avatar(name, color, cls = "") {
  const ini = String(name || "?").trim().split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  let h = 0; for (const c of String(name)) h = (h * 31 + c.charCodeAt(0)) % 360;
  return `<span class="o_avatar ${cls}" style="background:${color || `hsl(${h} 38% 46%)`}" title="${esc(name)}">${esc(ini)}</span>`;
}
const empAvatar = (k, cls = "") => (k === "system" ? avatar("Odoo Bot", "#71639e", cls) : avatar(empName(k), (emp(k) || {}).color, cls));
const empChip = (k) => (k && emp(k) ? `<span class="o_avatar_name">${empAvatar(k)} ${esc(empName(k))}</span>` : `<span class="muted">—</span>`);
const empStack = (keys) => `<span class="o_avatar_stack">${keys.map((k) => empAvatar(k)).join("")}</span>`;

/* ------------------------------------------------------------------ small UI helpers */
// Marker for anything that standard Odoo doesn't have and is added to carry ZenHR's workflow.
const zx = (title = "Added to standard Odoo for the ZenHR workflow") => `<sup class="zx" title="${esc(title)}">+</sup>`;
const tag = (label, color = "grey") => `<span class="o_tag c-${color}">${esc(label)}</span>`;
const stars = (n, max = 5) => { const k = Math.round(n); return `<span class="o_stars" title="${Number(n).toFixed(1)} / ${max}">${"★".repeat(k)}<span class="off">${"★".repeat(max - k)}</span></span>`; };
const options = (list, sel, blank = true) => `${blank ? `<option value=""></option>` : ""}${list.map((x) => { const [v, l] = Array.isArray(x) ? x : [x, x]; return `<option value="${esc(v)}" ${String(v) === String(sel ?? "") ? "selected" : ""}>${esc(l)}</option>`; }).join("")}`;
const empOptions = (keys, sel) => options(keys.map((k) => [k, `${empName(k)} (${emp(k).title})`]), sel);

function notify(msg, type = "success", title = "") {
  const el = document.createElement("div");
  el.className = `o_notification ${type}`;
  el.innerHTML = `${title ? `<b>${esc(title)}</b>` : ""}${[].concat(msg).map(esc).join("<br>")}`;
  $("#toasts").append(el);
  setTimeout(() => el.remove(), type === "danger" || type === "warning" ? 6000 : 3500);
}

function controlPanel({ title, back = null, primary = "", buttons = "", search = "", right = "" }) {
  const crumb = back
    ? `<div class="o_breadcrumb stacked"><a class="o_back" href="${back.href}">${esc(back.label)}</a><span class="o_last">${esc(title)} <i class="fa fa-cog"></i></span></div>`
    : `<div class="o_breadcrumb"><span class="o_last">${esc(title)} <i class="fa fa-cog"></i></span></div>`;
  return `<div class="o_control_panel"><div class="o_cp_left">${primary}${crumb}${buttons}</div><div class="o_cp_center">${search}</div><div class="o_cp_right">${right}</div></div>`;
}
const searchKey = () => `${route.app}/${route.view}`;
const searchVal = () => ui.search[searchKey()] || "";
function searchBox({ facets = [], placeholder = "Search...", panel = "" }) {
  const open = ui.dropdown === "search";
  return `<div class="o_searchview"><i class="oi oi-search"></i>${facets.map((f) => `<span class="o_facet"><i class="fa ${f.icon || "fa-filter"}"></i><span>${esc(f.label)}</span>${f.href ? `<a href="${f.href}" title="Remove">×</a>` : f.act ? `<a data-act="${f.act}" title="Remove">×</a>` : ""}</span>`).join("")}
    <input class="o_searchview_input" placeholder="${esc(placeholder)}" value="${esc(searchVal())}" aria-label="Search">
    ${panel ? `<button class="o_search_toggle" data-act="dropdown" data-key="search" title="Filters"><i class="fa fa-caret-down"></i></button>${open ? `<div class="dropdown-menu o_search_panel">${panel}</div>` : ""}` : ""}</div>`;
}
const pager = (n) => `<span class="o_pager">${n ? `1-${n} / ${n}` : "0 / 0"}</span>`;
const switcher = (views) => `<span class="o_switch_view">${views.map((v) => `<a href="${v.href}" class="${v.on ? "on" : ""}" title="${esc(v.title)}"><i class="${v.icon}"></i></a>`).join("")}</span>`;

// headers: "Label" or { label, cls, zx }. rows: { attrs, cls, cells: [html or { html, cls }] }.
function listView(headers, rows, { empty = "No records found", check = true, foot = "" } = {}) {
  if (!rows.length) return `<div class="o_nocontent"><i class="fa fa-folder-open-o"></i><b>${esc(empty)}</b></div>`;
  const th = headers.map((h) => (typeof h === "string" ? `<th>${esc(h)}</th>` : `<th class="${h.cls || ""}">${esc(h.label)}${h.zx ? zx() : ""}</th>`)).join("");
  const tr = rows.map((r) => `<tr class="${r.cls || ""}" ${r.attrs || ""}>${check ? `<td class="o_check"><i class="fa fa-square-o"></i></td>` : ""}${r.cells.map((c) => (typeof c === "object" && c !== null ? `<td class="${c.cls || ""}">${c.html}</td>` : `<td>${c ?? ""}</td>`)).join("")}</tr>`).join("");
  return `<table class="o_list_view"><thead><tr>${check ? `<th class="o_check"><i class="fa fa-square-o"></i></th>` : ""}${th}</tr></thead><tbody>${tr}</tbody>${foot ? `<tfoot>${foot}</tfoot>` : ""}</table>`;
}

// stages: ["A", "B"]; current: one of them. clickAct makes the steps clickable (data-v = stage).
function statusbar(stages, current, { clickAct = "", attrs = "", refused = "" } = {}) {
  const i = stages.indexOf(current);
  const items = stages.map((s, k) => `<button class="o_arrow_button ${k === i ? "current" : k < i ? "done" : ""} ${clickAct ? "clickable" : ""}" ${clickAct ? `data-act="${clickAct}" data-v="${esc(s)}" ${attrs}` : "tabindex=\"-1\""}><span>${esc(s)}</span></button>`);
  if (refused) items.push(`<button class="o_arrow_button refused" tabindex="-1"><span>${esc(refused)}</span></button>`);
  return `<div class="o_statusbar_status">${items.join("")}</div>`;
}
const statButton = ({ icon, value, text, act = "", href = "", attrs = "", z = false }) =>
  `<${href ? `a href="${href}"` : `button ${act ? `data-act="${act}"` : ""}`} class="oe_stat_button" ${attrs}><i class="fa ${icon}"></i><span><span class="o_stat_value">${value}</span><span class="o_stat_text">${esc(text)}${z ? zx() : ""}</span></span></${href ? "a" : "button"}>`;

// One label + value row of a form group.
const row = (label, html, z = false) => `<label>${esc(label)}${z ? zx() : ""}</label><div>${html}</div>`;
const fld = (label, html, { req = false, z = false, hint = "" } = {}) =>
  `<label>${esc(label)}${req ? ` <span style="color:var(--danger)">*</span>` : ""}${z ? zx() : ""}</label><div>${html}${hint ? `<small class="muted" style="flex-basis:100%">${hint}</small>` : ""}</div>`;
// Inline-editable field bound to S[coll] record: saved on change, like an Odoo form.
function bound(coll, rec, field, { type = "text", opts = null, cls = "", ro = false, ph = "" } = {}) {
  const b = `data-bind="${coll}:${rec.id}:${field}"`, v = rec[field] ?? "", dis = ro ? "disabled" : "";
  if (type === "select") return `<select class="o_input ${cls}" ${b} ${dis}>${opts}</select>`;
  if (type === "textarea") return `<textarea class="o_input ${cls}" ${b} ${dis} placeholder="${esc(ph)}">${esc(v)}</textarea>`;
  if (type === "checkbox") return `<input type="checkbox" ${b} ${dis} ${v ? "checked" : ""}>`;
  return `<input class="o_input ${cls}" type="${type === "num" ? "number" : type}" ${type === "num" ? `data-type="num" min="0"` : ""} ${b} ${dis} value="${esc(v)}" placeholder="${esc(ph)}">`;
}

/* ------------------------------------------------------------------ chatter (Odoo's message log on the right of a form) */
const logOn = (rec, text, track = null, by = me()) => { (rec.log = rec.log || []).unshift({ at: now(), by, text, track }); };
function chatter(coll, rec) {
  let last = "";
  const msgs = (rec.log || []).map((l) => {
    const day = isoOf(new Date(l.at)), label = day === todayIso() ? "Today" : day === relIso(-1) ? "Yesterday" : fmtDate(l.at);
    const sep = label !== last ? `<div class="o_date_sep">${label}</div>` : ""; last = label;
    const body = `${l.text ? esc(l.text) : ""}${l.track ? `<ul><li>${l.track.from ? `${esc(l.track.from)} <i class="fa fa-long-arrow-right"></i> ` : ""}<b>${esc(l.track.to)}</b> <span>(${esc(l.track.field)})</span></li></ul>` : ""}`;
    return `${sep}<div class="o_message">${empAvatar(l.by)}<div><div class="o_msg_head"><b>${l.by === "system" ? "OdooBot" : esc(empName(l.by))}</b> <span class="muted">· ${relTime(l.at)}</span></div><div class="o_msg_body">${body}</div></div></div>`;
  }).join("");
  return `<aside class="o_chatter"><div class="o_chatter_topbar"><button class="btn btn-primary" data-act="chat-focus">Log note</button><button class="btn btn-secondary" data-act="chat-focus">Send message</button>
      <span class="right"><span title="Attachments"><i class="fa fa-paperclip"></i> ${rec.cv ? 1 : 0}</span><span title="Followers"><i class="fa fa-user-o"></i> 1</span></span></div>
    <div class="o_composer">${empAvatar(me(), "md")}<textarea id="chatNote" placeholder="Log an internal note..."></textarea><button class="btn btn-primary" data-act="chat-log" data-coll="${coll}" data-id="${esc(rec.id)}">Log</button></div>
    ${msgs || `<div class="muted small">No messages yet.</div>`}</aside>`;
}

/* ------------------------------------------------------------------ dialogs */
function openDialog({ title, body, okLabel = "Save", okClass = "btn-primary", onOk = null, cancelLabel = "Discard", size = "", extra = "" }) {
  ui.dialogOk = onOk;
  $("#layer").innerHTML = `<div class="modal-backdrop" data-act="backdrop"><div class="modal ${size}" role="dialog" aria-modal="true"><div class="modal-header"><h4>${title}</h4><button data-act="close" aria-label="Close">×</button></div>
    <div class="modal-body">${body}</div><div class="modal-footer">${onOk ? `<button class="btn ${okClass}" data-act="dialog-ok">${esc(okLabel)}</button>` : ""}${extra}<button class="btn btn-secondary" data-act="close">${esc(onOk ? cancelLabel : "Close")}</button></div></div></div>`;
  const first = $("#layer .modal-body input:not([type=checkbox]):not([type=radio]), #layer .modal-body select, #layer .modal-body textarea");
  if (first) first.focus();
  return $("#layer .modal");
}
function closeLayer() { $("#layer").innerHTML = ""; ui.dialogOk = null; }
const confirmDialog = ({ title, text, okLabel = "Ok", okClass = "btn-primary", onOk }) => openDialog({ title, body: `<p>${text}</p>`, okLabel, okClass, onOk, cancelLabel: "Cancel" });

// Reads and checks a dialog form. v(name) value, need(name, label), bad(name, message), done() -> true when valid.
function validator(root) {
  const errs = [];
  $$(".o_field_invalid", root).forEach((x) => x.classList.remove("o_field_invalid"));
  const el = (n) => $(`[name="${n}"]`, root);
  const v = (n) => { const e = el(n); return !e ? "" : e.type === "checkbox" ? e.checked : e.value.trim(); };
  const bad = (n, msg) => { const e = el(n); if (e) (e.type === "checkbox" || e.type === "radio" ? e.closest("div") : e).classList.add("o_field_invalid"); errs.push(msg); };
  const need = (n, label) => { if (v(n) === "") bad(n, `${label} is required`); };
  const checked = (n) => $$(`[name="${n}"]:checked`, root).map((x) => x.value);
  const done = () => { if (errs.length) notify(errs, "danger", "Invalid fields"); return !errs.length; };
  return { v, bad, need, checked, done };
}

/* ------------------------------------------------------------------ routing and rendering */
const href = (app, view = "", q = {}) => { const qs = new URLSearchParams(q).toString(); return `#/${app}${view ? `/${view}` : ""}${qs ? `?${qs}` : ""}`; };
function go(app, view, q) { const h = href(app, view, q); if (location.hash === h) render(); else location.hash = h; }
function parseHash() {
  const [path, qs = ""] = location.hash.replace(/^#\/?/, "").split("?");
  const [app, view = ""] = path.split("/");
  const q = {}; new URLSearchParams(qs).forEach((v, k) => (q[k] = v));
  route = { app: app || "home", view, q };
}

function navbar(app) {
  const isOn = (m) => (m.views || []).includes(route.view || app.home);
  const item = (m) => {
    if (m.visible && !m.visible()) return "";
    if (!m.children) return `<a href="${m.href}" class="${isOn(m) ? "on" : ""}">${esc(m.label)}${m.zx ? zx() : ""}</a>`;
    const open = ui.dropdown === `menu-${m.key}`;
    return `<div class="o_nav_item"><button class="${m.children.some(isOn) ? "on" : ""}" data-act="dropdown" data-key="menu-${m.key}">${esc(m.label)} <i class="fa fa-caret-down"></i></button>
      ${open ? `<div class="dropdown-menu">${m.children.map((c) => `<a href="${c.href}" class="${c.on && c.on() ? "on" : ""}">${esc(c.label)}${c.zx ? zx() : ""}</a>`).join("")}</div>` : ""}</div>`;
  };
  const u = emp(me()), userOpen = ui.dropdown === "user";
  return `<header class="o_main_navbar">
    <a class="o_menu_toggle" href="#/home" title="Home menu"><i class="oi oi-apps"></i></a>
    ${app ? `<a class="o_menu_brand" href="${href(app.key)}">${esc(app.name)}</a><nav class="o_menu_sections">${(app.menus || []).map(item).join("")}</nav>` : `<span class="o_menu_brand" style="display:flex;align-items:center;padding:0 .63em">HR prototype</span>`}
    <div class="o_menu_systray">
      <button class="o_systray_pill ${S.ui.guide ? "active" : ""}" data-act="toggle-guide" title="Show or hide the numbered ZenHR flow under this bar"><i class="fa fa-map-signs"></i> Flow guide</button>
      <div class="o_nav_item"><button data-act="dropdown" data-key="user">${empAvatar(me(), "o_user_avatar")} ${esc(u.name)} <i class="fa fa-caret-down"></i></button>
        ${userOpen ? `<div class="dropdown-menu right"><h6>Switch demo user</h6>${LOGINS.map(([k, label]) => `<button data-act="switch-user" data-u="${k}" class="${k === me() ? "on" : ""}">${empAvatar(k)}<span>${esc(empName(k))}<small>${esc(label)}</small></span></button>`).join("")}<hr><button data-act="reset-demo"><i class="fa fa-refresh"></i> Reset demo data</button></div>` : ""}</div>
    </div></header>`;
}

function guideBar() {
  if (!S.ui.guide || !GUIDE.steps.length) return "";
  const cur = GUIDE.current(route), step = GUIDE.steps.find((g) => g.n === cur);
  // Steps of later phases are folded into one chip, so the bar stays on one line.
  const nowSteps = GUIDE.steps.filter((g) => !g.later), later = GUIDE.steps.filter((g) => g.later);
  const steps = nowSteps.map((g) => `<a class="zx-step ${g.n === cur ? "now" : ""}" href="${g.href}"><i>${g.n}</i>${esc(g.label)}</a>`).join("")
    + (later.length ? `<a class="zx-step later ${later.some((g) => g.n === cur) ? "now" : ""}" href="#/home" title="${esc(later.map((g) => `${g.n}. ${g.label} (${g.later})`).join("  ·  "))}"><i>${later[0].n}+</i>Next: ${esc(later.map((g) => g.label.toLowerCase()).join(", "))}</a>` : "");
  const col = (h, list) => `<div><h5>${h}</h5><ul>${list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
  const detail = step && S.ui.detail && step.zen ? `<div class="zx-detail">${col("In ZenHR", step.zen)}${col("On this Odoo screen", step.odoo)}${col("Rules kept", step.rules)}</div>` : "";
  return `<div class="zx-guide"><div class="zx-steps"><span class="lbl">ZenHR flow</span>${steps}<button class="zx-legend ${S.ui.zx ? "" : "off"}" data-act="toggle-zx" title="Show or hide the dots that mark what is added to standard Odoo">= added to standard Odoo</button>
    ${step && step.zen ? `<button class="zx-toggle" data-act="toggle-detail">${S.ui.detail ? "Hide notes" : "Show notes"} <i class="fa fa-caret-${S.ui.detail ? "up" : "down"}"></i></button>` : ""}</div>${detail}</div>`;
}

function homeHtml() {
  const apps = Object.values(APPS).sort((a, b) => a.order - b.order);
  const icon = (a) => (a.img ? `<img src="${a.img}" alt="">` : `<span class="o_app_icon"><i class="fa ${a.fa}" style="color:${a.color}"></i></span>`);
  return `<div class="o_home"><div class="o_home_inner">
    <h2>ZenHR's workflow on Odoo HR screens</h2>
    <div class="muted">Clickable screens in Odoo's layout, filled with the workflow, stages and rules we documented from ZenHR. Sample data only. Open the apps in the numbered order.</div>
    <div class="o_apps">${apps.map((a) => `<a class="o_app ${a.ready ? "" : "later"}" href="${href(a.key)}"><span class="o_step">${a.order}</span>${icon(a)}<b>${esc(a.name)}</b>${tag(a.status, a.ready ? "green" : "grey")}</a>`).join("")}</div>
    ${apps.map((a) => `<div class="o_phase"><h3><span class="o_tag c-teal">${a.order}</span>${esc(a.name)} ${tag(a.status, a.ready ? "green" : "grey")}${a.ready ? `<a class="btn btn-primary btn-sm" style="margin-left:auto" href="${href(a.key)}">Open</a>` : ""}</h3>
      <div class="muted">${esc(a.summary)}</div><ul>${a.scope.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}
  </div></div>`;
}
// Screen shown for an app that is planned but not built yet.
function placeholderView(app) {
  return `${controlPanel({ title: app.name })}<div class="o_content grey"><div class="o_placeholder"><div class="o_phase"><h3>${esc(app.name)} ${tag(app.status, "grey")}</h3>
    <div class="muted">${esc(app.summary)}</div><ul>${app.scope.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div><a class="btn btn-secondary" href="#/home"><i class="oi oi-apps"></i> Back to the apps</a></div></div>`;
}

function render() {
  const root = $("#app"), old = $(".o_content"), same = root.dataset.hash === location.hash;
  const pos = old && same ? [old.scrollTop, old.scrollLeft] : [0, 0];
  const app = APPS[route.app];
  document.body.classList.toggle("zx-off", !S.ui.zx);
  let inner;
  if (!app) inner = homeHtml();
  else if (!app.views) inner = placeholderView(app);
  else inner = (app.views[route.view] || app.views[app.home])(route.q);
  root.innerHTML = `${navbar(app)}${app ? guideBar() : ""}<div class="o_action">${inner}</div>`;
  root.dataset.hash = location.hash;
  const c = $(".o_content"); if (c) { c.scrollTop = pos[0]; c.scrollLeft = pos[1]; }
  if (ui.refocus) { const i = $(".o_searchview_input"); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } ui.refocus = false; }
}

/* ------------------------------------------------------------------ events */
registerActions({
  "close": () => closeLayer(),
  "backdrop": (el, e) => { if (e.target === el) closeLayer(); },
  "dialog-ok": () => { const fn = ui.dialogOk; if (!fn) return; const r = fn($("#layer .modal")); if (r !== false && ui.dialogOk === fn) closeLayer(); },
  "dropdown": (el) => { ui.dropdown = ui.dropdown === el.dataset.key ? null : el.dataset.key; render(); },
  "toggle-guide": () => { S.ui.guide = !S.ui.guide; save(); render(); },
  "toggle-detail": () => { S.ui.detail = !S.ui.detail; save(); render(); },
  "toggle-zx": () => { S.ui.zx = !S.ui.zx; save(); render(); },
  "switch-user": (el) => { S.me = el.dataset.u; ui.dropdown = null; save(); render(); notify(`You are now ${empName(S.me)}.`, "info"); },
  "reset-demo": () => confirmDialog({ title: "Reset demo data?", text: "Everything you changed in this browser goes back to the starting sample data.", okLabel: "Reset", onOk: () => { ui.dropdown = null; resetState(); go("home"); render(); notify("Demo data reset."); } }),
  "chat-focus": () => { const t = $("#chatNote"); if (t) t.focus(); },
  "chat-log": (el) => {
    const t = $("#chatNote"), text = t ? t.value.trim() : "";
    const rec = (S[el.dataset.coll] || []).find((r) => r.id === el.dataset.id);
    if (!text || !rec) return;
    logOn(rec, text); save(); render();
  },
});

function bindChange(el) {
  const [coll, id, field] = el.dataset.bind.split(":");
  const rec = (S[coll] || []).find((r) => r.id === id);
  if (!rec) return;
  let val = el.type === "checkbox" ? el.checked : el.value;
  if (el.dataset.type === "num") val = val === "" ? 0 : +val;
  if (typeof val === "string") val = val.trim();
  const old = rec[field], hook = BIND_HOOKS[coll] || {};
  if (old === val) return;
  const err = hook.check ? hook.check(rec, field, val) : null;
  if (err) { notify(err, "danger", "Invalid field"); render(); return; }
  rec[field] = val;
  if (hook.after) hook.after(rec, field, old, val);
  save(); render();
}

function boot() {
  load();
  parseHash();
  window.addEventListener("hashchange", () => { parseHash(); closeLayer(); ui.dropdown = null; render(); });
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]"), wasOpen = ui.dropdown;
    if (wasOpen && !(el && el.dataset.act === "dropdown")) ui.dropdown = null;
    if (el && !el.disabled) {
      const link = e.target.closest("a[href]");
      const fn = ACTIONS[el.dataset.act];
      if (fn && !(link && link !== el && el.contains(link))) fn(el, e);   // a real link inside a clickable row wins
    }
    if (wasOpen && !ui.dropdown && $("#app .dropdown-menu")) render();
  });
  document.addEventListener("change", (e) => {
    const b = e.target.closest("[data-bind]"); if (b) bindChange(b);
    const c = e.target.closest("[data-change]"); if (c && ACTIONS[c.dataset.change]) ACTIONS[c.dataset.change](c, e);
  });
  document.addEventListener("input", (e) => {
    if (e.target.classList.contains("o_searchview_input")) { ui.search[searchKey()] = e.target.value; ui.refocus = true; render(); return; }
    const c = e.target.closest("[data-input]"); if (c && ACTIONS[c.dataset.input]) ACTIONS[c.dataset.input](c, e);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { if ($("#layer .modal")) closeLayer(); else if (ui.dropdown) { ui.dropdown = null; render(); } } });
  render();
}
