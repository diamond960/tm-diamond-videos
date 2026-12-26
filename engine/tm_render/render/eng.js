// Generic Windows-tutorial engine. Needs from the UI file: buildUI, WINS, WINPAGES, pageShow, FRAME, LIGHTWIN, WXI.
// Optional: ONPAGE(win,p), PREMEASURE(), POSTMEASURE(), SETF{el:fn}, SET0{el:v}, AFTERCH(), CUSTOM(t), ROWX, SELRX
const TL = TLD, FEAT = FEATD, SC = SCD;
const DUR = TL.duration, END = DUR + 1.35, S = TL.sentences;
const $ = id => document.getElementById(id);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, x) => a + (b - a) * x;
const eo = x => 1 - Math.pow(1 - clamp(x), 3);
const eio = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const eback = x => { x = clamp(x); const c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const isFix = id => /^f\d+$/.test(id);
const SEGL = []; S.forEach((s, i) => { const L = SEGL[SEGL.length - 1]; if (!L || L.id !== s.seg) SEGL.push({ id: s.seg, start: s.start, si: [i] }); else L.si.push(i); });
SEGL.forEach((g, i) => { g.end = i < SEGL.length - 1 ? SEGL[i + 1].start : END; g.meta = SC.segs[g.id] || {}; });
const SEGM = {}; SEGL.forEach(g => SEGM[g.id] = g);
const HM = (SEGM.hook || {}).meta || {};
const segAt = t => SEGL.find(g => t >= g.start && t < g.end) || SEGL[SEGL.length - 1];
const CAPS = []; S.forEach((s, si) => s.caps.forEach(c => { if (!/[A-Za-z0-9]/.test(c.text) && CAPS.length) { CAPS[CAPS.length - 1].end = Math.max(CAPS[CAPS.length - 1].end, c.end); return; } CAPS.push({ ...c, si, seg: s.seg }); }));
const capT = (seg, text) => { const c = CAPS.find(c => c.seg === seg && c.text === text); if (!c) console.log("NOCAP", seg, text); return c ? c : { start: 1e9, end: 1e9 }; };
const MONO = new Set(SC.mono);
const SAY = SC.sents.map(s => s.say.split(/\s+/).map(w => w.toLowerCase().replace(/[^a-z0-9]/g, "")));
function wordT(si, w, k) { const ws = SAY[si]; let c = -1, idx = -1; for (let i = 0; i < ws.length; i++) if (ws[i] === w) { c++; if (c === k) { idx = i; break; } } if (idx < 0) { console.log("NOWORD", si, w, k); return S[si].start; } const cap = S[si].caps.find(cc => idx >= cc.w0 && idx < cc.w0 + cc.n); if (!cap) return S[si].start; return cap.start + (cap.end - cap.start) * (idx - cap.w0) / cap.n; }
function T(si, a) { if (!a) return S[si].start; if (a.w !== undefined) return wordT(si, a.w, a.k || 0) + (a.o || 0); if (a.s !== undefined) return S[si].start + a.s; return S[si].start; }
const ROWRX = typeof ROWX !== "undefined" ? ROWX : /^(sv_|su_|pr_|dm_|nc_)/;
const SELR = typeof SELRX !== "undefined" ? SELRX : /^(sv_|su_|pr_|dm_)/;
buildUI();
const D = {}, PAGEOF = {}, WINOF = {};
function rel(e) { const dr = $("desk").getBoundingClientRect(), r = e.getBoundingClientRect(); return { x: r.left - dr.left, y: r.top - dr.top, w: r.width, h: r.height, cx: r.left - dr.left + r.width / 2, cy: r.top - dr.top + r.height / 2 }; }
function showPage(win, p) { const w = $(WINS[win]); w.querySelectorAll(".pg").forEach(e => e.style.display = "none"); if (p) pageShow(p).forEach(id => { const e = $(id); if (e) e.style.display = "block"; else console.log("NOPAGE", id); }); if (typeof ONPAGE === "function") ONPAGE(win, p); }
if (typeof PREMEASURE === "function") PREMEASURE();
Object.entries(WINS).forEach(([k, wid]) => { const w = $(wid); D[wid] = rel(w); const pl = WINPAGES[k] || [null]; pl.forEach(p => { if (p) showPage(k, p); w.querySelectorAll("[id]").forEach(e => { if (D[e.id] || e.offsetParent === null) return; D[e.id] = rel(e); WINOF[e.id] = k; if (p) PAGEOF[e.id] = p; }); }); if (pl[0]) showPage(k, null); });
document.querySelectorAll("#desk [id]").forEach(e => { if (!D[e.id] && e.offsetParent !== null) D[e.id] = rel(e); });
if (typeof POSTMEASURE === "function") POSTMEASURE();
// ---------- events ----------
const SFX = []; const sfx = (t, k, g = 1) => { if (t >= 0 && t < END) SFX.push({ t: +t.toFixed(3), k, g }); };
const EV = { win: {}, page: {}, chk: {}, drop: {}, set: {}, type: {}, hl: [], card: [], keys: [], pops: [], foc: [], frames: [], sel: [], blk: [] };
const push = (o, k, v) => (o[k] = o[k] || []).push(v);
const CURP = [];
const FX = SEGL.filter(g => isFix(g.id)); const F1 = FX.length ? FX[0].start : (SEGM.cta ? SEGM.cta.start : END);
if (HM.hw) { push(EV.win, HM.hw, { t: -1, open: true }); if (HM.hp) push(EV.page, HM.hw, { t: -1, p: HM.hp }); }
function openWin(t, w, p) { push(EV.win, w, { t, open: true }); if (p) push(EV.page, w, { t, p }); sfx(t, "swoosh", 0.45); EV.frames.push({ t, w }); }
function clickAt(t, el, rc) { CURP.push({ t, el, click: 1, rc }); sfx(t, "click", 0.9); }
SC.sents.forEach((sent, si) => sent.act.forEach(a => {
 const t = T(si, a.at);
 switch (a.k) {
  case "keys": { const gap = a.gap || 0.16, p = a.keys.map((_, i) => t + i * gap); EV.keys.push({ a: t - 0.35, b: (a.to ? T(si, a.to) : p[p.length - 1]) + 0.6, k: a.keys, p }); sfx(t - 0.35, "pop", 0.35); p.forEach(x => sfx(x, "thock", 1)); break; }
  case "open": openWin(t, a.win, a.page); break;
  case "close": push(EV.win, a.win, { t, open: false }); EV.frames.push({ t, w: null, close: 1 }); break;
  case "page": push(EV.page, a.win, { t, p: a.page }); break;
  case "click": { clickAt(t, a.el, a.rc); if (a.dbl) { CURP.push({ t: t + 0.14, el: a.el, click: 1 }); sfx(t + 0.14, "click", 0.9); } if (a.page) push(EV.page, a.page[0], { t: t + 0.12, p: a.page[1] }); if (a.chk !== undefined) push(EV.chk, a.el, { t: t + 0.04, v: a.chk });
   if (SELR.test(a.el)) EV.sel.push({ t, el: a.el }); if (!a.nocam) EV.foc.push({ a: t - 0.5, b: t + 0.7, el: a.focus || a.el }); break; }
  case "menu": { const tp = T(si, a.pickAt), kind = a.wx ? "wx" : (a.lt ? "lt" : "dk"); if (!a.nocur0) clickAt(t, a.el, a.rc);
   if (a.rc && SELR.test(a.el)) EV.sel.push({ t, el: a.el });
   const P = { a: t + 0.08, b: tp + 0.1, kind, items: a.wx ? WXI : a.items, anchor: a.el, pick: a.pick, tp, dis: a.dis || [], rc: a.rc, up: a.up, left: a.left }; EV.pops.push(P); CURP.push({ t: tp - 0.05, pop: P, click: 1 }); sfx(tp, "click", 0.9); sfx(t + 0.08, "pop", 0.3);
   if (!a.nocam) EV.foc.push({ a: t - 0.5, b: P.b + 0.4, el: a.el, pop: P }); break; }
  case "drop": { const tp = T(si, a.pickAt); clickAt(t, a.el); const P = { a: t + 0.08, b: tp + 0.1, kind: LIGHTWIN.has(WINOF[a.el]) ? "dropl" : "drop", items: a.opts, anchor: a.el, pick: a.v, tp, dis: [] }; EV.pops.push(P); CURP.push({ t: tp - 0.05, pop: P, click: 1 }); sfx(tp, "click", 0.9); sfx(t + 0.08, "pop", 0.3); push(EV.drop, a.el, { t: tp, v: a.v }); EV.foc.push({ a: t - 0.5, b: tp + 0.6, el: a.el, pop: P }); break; }
  case "set": push(EV.set, a.el, { t, v: a.v, txt: a.txt }); if (a.snd) sfx(t, a.snd === 1 ? "chime" : a.snd, 0.7); else if (/^(on|ok|Running|live|done|back)$/.test(a.v)) sfx(t, "ding", 0.55); if (a.gflash) EV.blk.push(t); break;
  case "hl": EV.hl.push({ a: t, b: t + a.d, els: a.els }); sfx(t, "blip", 0.3); if (!a.nocam) EV.foc.push({ a: t - 0.15, b: t + a.d, els: a.els, hl: 1 }); break;
  case "card": EV.card.push({ a: t, b: t + a.d, lb: a.lb, t: a.t }); sfx(t, "pop", 0.45); break;
  case "type": { const tb = T(si, a.to); push(EV.type, a.el, { a: t, b: tb, text: a.text }); const n = a.text.length; let last = -1; for (let i = 0; i < n; i++) { const tt = t + (tb - t) * i / n; if (tt - last >= 0.05) { sfx(tt, "type", 0.45); last = tt; } } break; }
 }
}));
Object.values(EV.win).forEach(L => L.sort((a, b) => a.t - b.t)); Object.values(EV.page).forEach(L => L.sort((a, b) => a.t - b.t)); Object.values(EV.set).forEach(L => L.sort((a, b) => a.t - b.t));
EV.pops.sort((a, b) => a.a - b.a); CURP.sort((a, b) => a.t - b.t); EV.sel.sort((a, b) => a.t - b.t);
const lastEv = (L, t) => { let r = null; if (L) for (const e of L) { if (e.t <= t) r = e; else break; } return r; };
const isOpen = (w, t) => { const e = lastEv(EV.win[w], t); return e ? e.open : false; };
const openT = (w, t) => { const e = lastEv(EV.win[w], t); return e && e.open ? e.t : null; };
const pageAt = (w, t) => { const e = lastEv(EV.page[w], t); return e ? e.p : null; };
function posAt(id) { const b = D[id]; if (!b) { console.log("NOPOS", id); return { x: 800, y: 500, w: 10, h: 10, cx: 800, cy: 500 }; } return b; }
function popGeom(P) { const items = P.items, n = items.length;
 if (P.kind === "wx") { const an = D.t_start; let y = 0; const ys = items.map(it => { const yy = y; y += it === "|" ? 9 : 26; return yy; }); const h = y + 12, x = an.x - 4, top = 952 - h - 6; return { x, y: top, w: 300, h, c: items.map((it, i) => ({ cx: x + 80, cy: top + 6 + ys[i] + 13 })) }; }
 const an = posAt(P.anchor), ml = Math.max(...items.map(s => s.length)), drop = P.kind === "drop" || P.kind === "dropl", w = Math.max(drop ? an.w : 210, ml * 8 + 44), h = n * 34 + 8;
 let x, y; if (drop) { x = an.x; y = an.y + an.h + 2; } else if (P.rc) { x = an.cx - 58; y = an.cy + 8; if (ROWRX.test(P.anchor)) x = Math.min(an.cx, an.x + 120) - 8; } else if (P.left) { x = an.x; y = an.y + an.h + 2; } else { x = an.x + an.w - w; y = an.y + an.h + 4; }
 if (P.up) y = an.y - h - 4;
 if (x + w > 1596) x = 1596 - w; if (y + h > 990) y = 990 - h; return { x, y, w, h, c: items.map((_, i) => ({ cx: x + Math.min(w / 2, 90), cy: y + 4 + 34 * i + 17 })) }; }
function curTarget(p) { if (p.el) { const r = posAt(p.el); const rowish = ROWRX.test(p.el); return { x: rowish ? Math.min(r.cx, r.x + 120) : r.cx, y: r.cy + 4 }; } if (p.pop) { const g = popGeom(p.pop), i = p.pop.items.indexOf(p.pop.pick); if (i < 0) console.log("NOPICK", p.pop.pick); return { x: g.c[Math.max(0, i)].cx, y: g.c[Math.max(0, i)].cy + 4 }; } return { x: 800, y: 500 }; }
CURP.forEach(p => { const q = curTarget(p); p.x = q.x; p.y = q.y; });
function curAt(t) { if (!CURP.length || t <= CURP[0].t - 0.6) return null; let prev = { x: CURP[0].x + 120, y: CURP[0].y + 140, t: CURP[0].t - 0.7 }; for (const p of CURP) { if (t < p.t) { const d = Math.min(0.5, Math.max(0.12, p.t - prev.t - 0.02)), s = p.t - d; if (t <= s) return { x: prev.x, y: prev.y }; const e = eio((t - s) / d); return { x: lerp(prev.x, p.x, e), y: lerp(prev.y, p.y, e) }; } prev = p; } return { x: prev.x, y: prev.y }; }
// ---------- camera ----------
const VW = typeof VPW !== "undefined" ? VPW : 1028, VH = typeof VPH !== "undefined" ? VPH : 950, FULL = typeof VPFULL !== "undefined" ? VPFULL : { x: 800, y: 500, z: 0.645 };   // landscape projects set VPW/VPH/VPFULL in ui.js
function topWin(t) { let best = null, bt = -1e9; Object.keys(WINS).forEach(w => { const o = openT(w, t); if (o !== null && o > bt) { bt = o; best = w; } }); return best; }
const frameAt = t => { const w = topWin(t); return w ? (FRAME[w] || FULL) : FULL; };
function focBox(f) { const els = f.els || [f.el]; let bx = null; els.forEach(id => { const r = posAt(id); bx = bx ? { x: Math.min(bx.x, r.x), y: Math.min(bx.y, r.y), x2: Math.max(bx.x2, r.x + r.w), y2: Math.max(bx.y2, r.y + r.h) } : { x: r.x, y: r.y, x2: r.x + r.w, y2: r.y + r.h }; });
 if (!f.els && f.el && !f.pop && bx.x2 - bx.x < 130 && f.el !== "t_start") { if (bx.x > 1000) bx.x = Math.min(bx.x, bx.x2 - 380); else bx.x2 = Math.max(bx.x2, bx.x + 380); }
 if (ROWRX.test(f.el || (f.els || [])[0] || "")) bx.x2 = Math.min(bx.x2, bx.x + 640);
 if (f.pop) { const g = popGeom(f.pop); bx = { x: Math.min(bx.x, g.x), y: Math.min(bx.y, g.y), x2: Math.max(bx.x2, g.x + g.w), y2: Math.max(bx.y2, g.y + g.h) }; }
 return { x: bx.x, y: bx.y, w: bx.x2 - bx.x, h: bx.y2 - bx.y }; }
const CAM = []; const cam = (t, x, y, z, d) => CAM.push({ t, x, y, z, d });
{ const hc = HM.hc || (HM.hw && FRAME[HM.hw]) || FULL; cam(-1, hc.x, hc.y, hc.z, 0.01); cam(0.02, hc.x, hc.y, hc.z2 || hc.z * 1.08, Math.max(0.5, F1 - 0.3)); }
{ const F = frameAt(F1 - 0.2); cam(F1 - 0.2, F.x, F.y, F.z, 0.4); }
const FOC = EV.foc.filter(f => f.a > F1 - 0.3).sort((a, b) => a.a - b.a);
const CKF = []; FOC.forEach(f => CKF.push({ t: f.a, f })); EV.frames.filter(f => f.t > F1 - 0.3).forEach(fr => CKF.push({ t: fr.t, fr })); CKF.sort((a, b) => a.t - b.t);
let curB = -1;
CKF.forEach((k, i) => { if (k.fr) { if (k.fr.w) { const tt = Math.max(k.t + 0.05, curB - 0.1), F = FRAME[k.fr.w] || FULL; cam(tt, F.x, F.y, F.z, 0.45); curB = Math.max(curB, tt + 0.6); } else if (k.t > curB) { const F = frameAt(k.t + 0.05); cam(k.t + 0.05, F.x, F.y, F.z, 0.45); } return; }
 const f = k.f, bx = focBox(f); let z = clamp(Math.min(VW / (bx.w + 160), VH / (bx.h + 300)), 1.0, typeof MAXZ !== "undefined" ? MAXZ : (f.hl ? 1.7 : 1.65));
 cam(Math.max(f.a, curB - 0.05), bx.x + bx.w / 2, bx.y + bx.h / 2, z, 0.45); curB = Math.max(curB, f.b);
 const nx = CKF.slice(i + 1).find(q => q.f); if (!nx || nx.t > f.b + 1.3) { const F = frameAt(f.b + 0.05); cam(f.b, F.x, F.y, F.z, 0.5); } });
SEGL.forEach(g => { if (isFix(g.id)) { const F = frameAt(g.start - 0.2); if (!CKF.some(k => k.t > g.start - 0.4 && k.t < g.start + 0.8)) cam(g.start - 0.2, F.x, F.y, F.z, 0.45); } });
if (SEGM.cta) cam(SEGM.cta.start - 0.1, FULL.x, FULL.y, FULL.z, 0.5);
CAM.sort((a, b) => a.t - b.t);
function camAt(t) { const at = (f, k, tt) => { const e = eio((tt - k.t) / k.d); return { x: lerp(f.x, k.x, e), y: lerp(f.y, k.y, e), lz: lerp(f.lz, Math.log(k.z), e) }; };
 let from = { x: CAM[0].x, y: CAM[0].y, lz: Math.log(CAM[0].z) }, seg = CAM[0];
 for (let j = 1; j < CAM.length && CAM[j].t <= t; j++) { from = at(from, seg, CAM[j].t); seg = CAM[j]; }
 return at(from, seg, t); }
// ---------- overlays ----------
const CHN = HM.chips || [];
if (CHN.length) $("chips").innerHTML = CHN.map((t, i) => `<div class="chip" id="ch${i + 1}"><div class="nb">${i + 1}</div>${t}</div>`).join(""); else $("chips").style.display = "none";
const wt = (si, w, k = 0) => wordT(si, w, k);
const HOOK = (HM.hk || []).map(L => ({ a: L.cap ? capT("hook", L.cap).start : L.w ? wt(L.si || 0, L.w, L.k || 0) + (L.o || 0) : (L.t || 0), b: F1, y: L.y, h: L.h }));
HOOK.forEach((L2, i) => { const d = document.createElement("div"); d.className = "hl2"; d.id = "hk" + i; d.style.top = L2.y + "px"; d.innerHTML = L2.h; $("hook").appendChild(d); });
sfx(0.02, "impact", 0.85); HOOK.forEach((L2, i) => { if (i) sfx(L2.a, "pop", 0.5); });
FX.forEach(g => sfx(g.start, "whoosh", 0.5));
const ctaS = SEGM.cta ? SEGM.cta.start : END + 10, cSave = SEGM.cta ? capT("cta", "Save this,").start : END + 10, cFol = SEGM.cta ? capT("cta", "and follow").start : END + 10;
sfx(cSave, "pop", 0.6); sfx(cFol, "pop", 0.6); sfx(cFol + 1.0, "click", 1); sfx(cFol + 1.05, "ding", 0.9);
EV.blk.forEach(t => sfx(t, "impact", 0.35));
SFX.sort((a, b) => a.t - b.t); window.SFX = SFX;
CH.build($("pres")); ACTOR.setup(capT, END); CH.update(ACTOR.state(4.1));
const headClone = (tr, w, h) => { const hc = document.getElementById("k_head").cloneNode(true); hc.removeAttribute("id"); hc.querySelectorAll("[id]").forEach(e => e.removeAttribute("id")); hc.setAttribute("transform", tr); const sv = document.createElementNS("http://www.w3.org/2000/svg", "svg"); sv.setAttribute("width", w); sv.setAttribute("height", h); sv.appendChild(hc); return sv; };
$("avHost").appendChild(headClone("translate(56,64) scale(0.27)", 112, 112));
if (typeof AFTERCH === "function") AFTERCH();
const CACHE = {}; const setC = (k, v, fn) => { if (CACHE[k] !== v) { CACHE[k] = v; fn(v); } };
const CHKS = Object.keys(EV.chk); const CHK0 = {}; CHKS.forEach(id => CHK0[id] = $(id).classList.contains("on") ? 1 : 0);
const DROP0 = {}; Object.keys(EV.drop).forEach(id => DROP0[id] = $(id).querySelector(".ddv").textContent);
const SETK = Object.keys(EV.set); const SETD = {}; SETK.forEach(id => { const tx = EV.set[id].some(e => e.txt); SETD[id] = (typeof SET0 !== "undefined" && SET0[id] !== undefined) ? SET0[id] : (tx && $(id) ? $(id).textContent : ""); });
const valAt = (L, t, d0) => { const e = lastEv(L, t); return e ? e.v : d0; };
let lastCapKey = null, lastKeys = null, lastChips = null, lastBan = null, lastTip = null, lastSel = null;
const AIRK = '<svg width="44" height="44" viewBox="0 0 20 20"><path d="M9 2.5c0-1 2-1 2 0v5.5l6 3.5v2l-6-1.8V16l2 1.5V19l-3-.8-3 .8v-1.5l2-1.5v-4.3L3 13.5v-2l6-3.5z" fill="#1a1c22"/></svg>';
const CAMK = '<svg width="50" height="40" viewBox="0 0 26 20"><rect x="1.5" y="4" width="16" height="12" rx="2.5" fill="none" stroke="#1a1c22" stroke-width="2.2"/><path d="M17.5 8.5l6-3.5v10l-6-3.5z" fill="#1a1c22"/><path d="M2 1l21 18" stroke="#1a1c22" stroke-width="2.2" stroke-linecap="round"/></svg>';
const WINK = '<svg width="40" height="40" viewBox="0 0 24 24"><path fill="#1a1c22" d="M2 4.2l8.4-1.2v8.2H2zM11.6 2.8L22 1.4v9.8H11.6zM2 12.6h8.4v8.2L2 19.6zM11.6 12.6H22v9.8l-10.4-1.4z"/></svg>';
const keyHtml = k => k === "Win" ? WINK + "Win" : k === "AIR" ? AIRK + '<span style="font-size:30px">F12</span>' : k === "CAM" ? CAMK + '<span style="font-size:30px">F10</span>' : esc(k);
window.render = function (t) {
 const g = segAt(t), id = g.id, m = g.meta;
 let si = S.findIndex((s, i) => t >= s.start && (i === S.length - 1 || t < S[i + 1].start)); if (si < 0) si = 0;
 const isHook = t < F1, isCTA = t >= ctaS - 0.02;
 $("bg").style.transform = `scale(${1.02 + 0.03 * Math.sin(t / 9)}) translate(${8 * Math.sin(t / 7)}px,${10 * Math.cos(t / 8)}px)`;
 $("prog").style.width = (100 * clamp(t / (END - 0.3))) + "%";
 if (CHN.length) { const ord = id === "hook" ? 0 : id === "cta" ? CHN.length + 1 : (isFix(id) ? +id.slice(1) : 0);
  if (ord !== lastChips) { lastChips = ord; CHN.forEach((_, j) => { const i = j + 1, e = $("ch" + i); e.className = "chip" + (i === ord ? " act" : (i < ord ? " done" : "")); e.firstChild.innerHTML = i < ord ? '<svg width="22" height="22" viewBox="0 0 26 26"><path d="M5 13.5l5 5 11-12" stroke="#062b13" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>' : String(i); }); }
  CHN.forEach((_, j) => { const i = j + 1, e = $("ch" + i), a = F1 + 0.1 * j, p = clamp((t - a) / 0.25); const pop = i === ord ? 1 + 0.08 * (1 - eo((t - g.start) / 0.35)) : 1; e.style.opacity = eo(p); e.style.transform = `scale(${lerp(0.6, 1, eback(p)) * pop})`; }); }
 const c = camAt(t); const z = Math.exp(c.lz); let x = c.x, y = c.y;
 x = 1600 * z > VW ? clamp(x, VW / (2 * z), 1600 - VW / (2 * z)) : 800; y = 1000 * z > VH ? clamp(y, VH / (2 * z), 1000 - VH / (2 * z)) : 500;
 let shx = 0, shy = 0; if (t < 0.3) { const q = 1 - t / 0.3; shx = 12 * q * Math.sin(t * 95); shy = 9 * q * Math.cos(t * 80); }
 $("desk").style.transform = `translate(${VW / 2 - x * z + shx}px,${VH / 2 - y * z + shy}px) scale(${z})`;
 Object.entries(WINS).forEach(([w, wid]) => { const o = openT(w, t), on = o !== null; const el = $(wid);
  setC("v_" + w, on, v => el.style.visibility = v ? "visible" : "hidden");
  if (on) { const p = o < 0 ? 1 : clamp((t - o) / 0.22); el.style.transform = p < 1 ? `scale(${lerp(0.94, 1, eo(p))})` : "none"; el.style.opacity = p < 1 ? clamp((t - o) / 0.12) : 1; el.style.zIndex = Math.round(10 + Math.max(0, o) * 5); const pg = pageAt(w, t); setC("p_" + w, pg, v => { if ((WINPAGES[w] || [null])[0] !== null) showPage(w, v); }); } });
 if ($("tb_set") && WINS.set) setC("tbset", isOpen("set", t), v => $("tb_set").classList.toggle("on", v));
 // states
 CHKS.forEach(k => setC("ck_" + k, valAt(EV.chk[k], t, CHK0[k]), v => { const e = $(k); e.classList.toggle("on", !!v); const lb = e.querySelector(".tgl"); if (lb) lb.textContent = v ? "On" : "Off"; }));
 Object.keys(EV.drop).forEach(k => setC("dd_" + k, valAt(EV.drop[k], t, DROP0[k]), v => $(k).querySelector(".ddv").textContent = v));
 SETK.forEach(k => setC("s_" + k, valAt(EV.set[k], t, SETD[k]), v => { if (typeof SETF !== "undefined" && SETF[k]) SETF[k](v, t); else if ($(k)) { if (EV.set[k].some(e => e.txt)) $(k).textContent = v; else $(k).dataset.st = v; } }));
 { const sv = (lastEv(EV.sel, t) || {}).el || null; if (sv !== lastSel) { if (lastSel && $(lastSel)) $(lastSel).classList.remove("sel"); if (sv && $(sv)) $(sv).classList.add("sel"); lastSel = sv; } }
 Object.keys(EV.type).forEach(k => { const L = EV.type[k]; const T2 = [...L].reverse().find(q => t >= q.a - 0.5); let txt = ""; if (T2) txt = T2.text.slice(0, Math.round(T2.text.length * clamp((t - T2.a) / (T2.b - T2.a)))); setC("ty_" + k, txt, v => $(k).textContent = v); const car = $(k + "car"); if (car) car.style.visibility = (T2 && t >= T2.a && t < T2.b) || Math.floor(t * 2.6) % 2 === 0 ? "inherit" : "hidden"; });
 // popups
 { const P = EV.pops.find(p => t >= p.a && t < p.b); const kind = P ? P.kind : null; const elFor = k => k === "wx" ? "wx" : (k === "lt" || k === "dropl") ? "popl" : "pop";
  ["pop", "popl", "wx"].forEach(e => setC("vis_" + e, !!P && elFor(kind) === e, v => $(e).style.visibility = v ? "visible" : "hidden"));
  if (P) { const g2 = popGeom(P), el = $(elFor(kind)); el.style.left = g2.x + "px"; el.style.top = g2.y + "px"; if (kind !== "wx") el.style.width = g2.w + "px";
   const hov = t >= P.tp - 0.3 ? P.pick : null; const key = P.a + "|" + hov;
   setC("popc_" + elFor(kind), key, () => { if (kind === "wx") { if (!el.dataset.built) { el.innerHTML = WXI.map(it => it === "|" ? "<hr>" : `<div>${esc(it)}</div>`).join(""); el.dataset.built = 1; } el.querySelectorAll("div").forEach(d => d.classList.toggle("hov", d.textContent === hov)); } else { const cur = (kind === "drop" || kind === "dropl") ? $(P.anchor).querySelector(".ddv").textContent : null; el.innerHTML = P.items.map(it => `<div class="${it === hov ? "hov " : ""}${P.dis.includes(it) ? "dis " : ""}${it === cur ? "sel" : ""}">${esc(it)}</div>`).join(""); } });
   const p = eo((t - P.a) / 0.15); el.style.opacity = p; el.style.transform = `translateY(${(1 - p) * (kind === "wx" || P.up ? 12 : -6)}px)`; } }
 // cursor
 const anyWin = CURP.some(p => t >= p.t - 1.2 && t < p.t + 1.6) || EV.pops.some(p => t >= p.a - 0.6 && t < p.b + 0.3);
 const cp = curAt(t), cOn = cp && !isHook && !isCTA && anyWin;
 setC("curv", !!cOn, v => $("cur").style.display = v ? "block" : "none");
 if (cOn) { const pr = CURP.some(p => p.click && t >= p.t - 0.03 && t < p.t + 0.1); $("cur").style.transform = `translate(${cp.x}px,${cp.y}px) scale(${pr ? 0.85 : 1})`;
  const rc = CURP.find(p => p.click && t >= p.t && t < p.t + 0.42); if (rc) { const q = (t - rc.t) / 0.42, rr = lerp(8, 40, eo(q)); Object.assign($("rip").style, { opacity: 1 - q, left: (rc.x - rr) + "px", top: (rc.y - 4 - rr) + "px", width: 2 * rr + "px", height: 2 * rr + "px", borderColor: rc.rc ? "#4cc2ff" : "#FFD60A" }); } else $("rip").style.opacity = 0; } else $("rip").style.opacity = 0;
 // highlights
 { let hh = ""; EV.hl.filter(h => t >= h.a && t < h.b).forEach(h => { const o = Math.min(clamp((t - h.a) / 0.12), clamp((h.b - t) / 0.1)); h.els.forEach((e, k) => { const r = posAt(e); const ee = t - h.a - k * 0.08; if (ee < 0) return; const s = lerp(1.1, 1, eo(ee / 0.22)); hh += `<div class="hlb" style="left:${r.x - 5}px;top:${r.y - 4}px;width:${r.w + 10}px;height:${r.h + 8}px;opacity:${Math.min(o, clamp(ee / 0.12))};transform:scale(${s})"></div>`; }); }); setC("hls", hh, v => $("hls").innerHTML = v); }
 // tip card
 { const q = EV.card.find(q => t >= q.a && t < q.b); if (q) { if (lastTip !== q) { lastTip = q; $("tipl").textContent = q.lb; $("tipt").textContent = q.t; } const e = t - q.a; $("tipc").style.opacity = Math.min(clamp(e / 0.15), clamp((q.b - t) / 0.15)); $("tipc").style.transform = `translateY(${(1 - eo(e / 0.3)) * 60}px)`; } else $("tipc").style.opacity = 0; }
 // keys
 const ka = EV.keys.filter(k => t >= k.a && t < k.b).pop();
 if (ka) { const kk = ka.k.join("+") + ka.a; if (lastKeys !== kk) { $("keys").innerHTML = ka.k.map((k, i) => (i ? '<div class="kp">+</div>' : "") + `<div class="kc" id="kc${i}">${keyHtml(k)}</div>`).join(""); lastKeys = kk; }
  const e = t - ka.a; $("keys").style.opacity = Math.min(clamp(e / 0.1), clamp((ka.b - t) / 0.15)); $("keys").style.transform = `translateY(${(1 - eo(e / 0.2)) * 40}px) scale(${lerp(0.7, 1, eback(e / 0.25))})`;
  ka.k.forEach((k, i) => { const el = $("kc" + i), p = ka.p[i]; el.classList.toggle("dn", t >= p && t < p + 0.14); el.classList.toggle("lit", t >= p); });
 } else { $("keys").style.opacity = 0; lastKeys = null; }
 $("t_start").classList.toggle("on", EV.pops.some(p => p.kind === "wx" && t >= p.a && t < p.b));
 // hook
 const hbg = HM.hbg !== undefined ? HM.hbg : 0.85;
 $("hookbg").style.opacity = hbg * (isHook ? 1 : clamp(1 - (t - F1) / 0.15));
 HOOK.forEach((L2, i) => { const e = $("hk" + i), on = t >= L2.a - 0.03 && t < L2.b; e.style.display = on ? "block" : "none"; if (!on) return; const p = L2.a <= 0 ? 1 : eo((t - L2.a + 0.03) / 0.18); e.style.opacity = p; e.style.transform = `translateY(${(1 - p) * 46}px) scale(${lerp(0.8, 1, L2.a <= 0 ? 1 : eback((t - L2.a + 0.03) / 0.26))})`; e.style.filter = p < 1 ? `blur(${(1 - p) * 10}px)` : "none"; });
 // banner
 const BD = 0.85, bn = isFix(id) && t - g.start < BD ? g : null; let dim = 0, fl = 0; /* no white flash: frame 1 must be readable (owner 2026-12-26) */
 if (bn) { const e = t - g.start; if (lastBan !== id) { $("sb1").textContent = m.b1 || ("FIX " + m.n); $("sb2").textContent = m.name || ""; $("sb2").style.display = m.name ? "block" : "none"; lastBan = id; }
  const X = d => { const q = e - d; return q < 0.25 ? lerp(-1200, 0, eback(q / 0.25)) : q < 0.6 ? 0 : lerp(0, 1200, eio((q - 0.6) / 0.25)); };
  $("sban").style.visibility = "visible"; $("sb1").style.transform = `translateX(${X(0)}px) skewX(-8deg)`; $("sb2").style.transform = `translateX(${X(0.06)}px) skewX(-8deg)`;
  dim = Math.min(clamp(e / 0.12), clamp((BD - e) / 0.2)); fl = Math.max(fl, 0.3 * clamp(1 - e / 0.12)); } else $("sban").style.visibility = "hidden";
 if (isCTA) dim = Math.max(dim, 0.6 * clamp((t - ctaS) / 0.3));
 $("vpdim").style.opacity = dim; $("flash").style.opacity = fl;
 { let bk = 0; EV.blk.forEach(b => { const e = t - b; if (e >= -0.08 && e < 0.45) bk = Math.max(bk, e < 0 ? 1 + e / 0.08 : 1 - e / 0.45); }); $("blk").style.opacity = bk; }
 // captions
 const cap = isHook && t < 0.05 ? null : CAPS.find((cc, j) => t >= cc.start - 0.03 && t < cc.end + 0.3 && !(CAPS[j + 1] && t >= CAPS[j + 1].start - 0.03));
 if (cap) { const ws = cap.text.split(" "), wt2 = ws.map(w => w.replace(/[^A-Za-z0-9_]/g, "").length + 1.5), tot = wt2.reduce((a, b) => a + b, 0); let acc = 0, cu = -1; ws.forEach((w, i) => { if (t >= cap.start + (cap.end - cap.start) * acc / tot - 0.02) cu = i; acc += wt2[i]; });
  const key = cap.start + "|" + cu; if (key !== lastCapKey) { lastCapKey = key; $("cap").innerHTML = MONO.has(cap.text) ? `<span class="cmono">${esc(cap.text.replace(/[.,]$/, ""))}</span>` : ws.map((w, i) => `<span class="w ${i < cu ? "" : i === cu ? "now" : "fut"}">${esc(w)}</span>`).join(""); }
  const e = t - cap.start + 0.03; $("cap").style.display = "block"; $("cap").style.opacity = clamp(e / 0.06); $("cap").style.transform = `translateY(${(1 - eo(e / 0.15)) * 20}px) scale(${lerp(0.82, 1, eback(e / 0.2))})`;
 } else { $("cap").style.display = "none"; lastCapKey = null; }
 CH.update(ACTOR.state(t));
 const sst = t - S[si].start, punch = 0.02 * (1 - eo(sst / 0.28));
 $("pres").style.transform = `translate(0px,450px) scale(${0.6 * (1 + punch + 0.004 * Math.min(sst, 3))})`;
 if (typeof CUSTOM === "function") CUSTOM(t);
 $("cta").style.display = isCTA ? "block" : "none";
 if (isCTA) { const se = t - cSave; $("save").style.opacity = clamp(se / 0.12) * (t < cFol ? 1 : clamp(1 - (t - cFol) / 0.2)); $("save").style.transform = `scale(${lerp(0.7, 1, eback(se / 0.35))})`;
  const fe = t - cFol; $("follow").style.opacity = t < cFol ? 0 : clamp(fe / 0.12); $("follow").style.transform = `scale(${lerp(0.7, 1, eback(fe / 0.35))})`;
  const tap = cFol + 1.0, fo = t >= tap + 0.08; $("fbtn").textContent = fo ? "Following" : "Follow"; $("fbtn").style.background = fo ? "#2a2d35" : "#FFD60A"; $("fbtn").style.color = fo ? "#fff" : "#111"; $("fbtn").style.width = fo ? "280px" : "230px"; $("fbtn").style.transform = `scale(${t >= tap && t < tap + 0.16 ? 0.9 : 1})`;
  const he = t - (cFol + 0.5); $("hand").style.opacity = t < cFol + 0.5 || t > tap + 0.6 ? 0 : clamp(he / 0.1) * clamp((tap + 0.6 - t) / 0.15);
  $("hand").style.left = lerp(980, 790, eo(he / 0.45)) + "px"; $("hand").style.top = lerp(1060, 832, eo(he / 0.45)) + "px"; $("hand").style.transform = `scale(${t >= tap && t < tap + 0.16 ? 0.8 : 1})`; }
};
window.TOTAL = END;
render(0);
