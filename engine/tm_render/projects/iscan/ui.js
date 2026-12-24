// SHORT (1080x1920): scan documents to PDF on iPhone, no app. Real pages: captures/iphonescan01 (Apple Support).
const WINS = { tx: "w_tx", gp: "w_gp" };
const WINPAGES = { tx: [null], gp: [null] };
const LIGHTWIN = new Set([]);
// the desk is 1600x1000: show its middle 1082x1000 at z 0.95 so everything stays big on a phone
const VPFULL = { x: 800, y: 500, z: 0.95 };
const FRAME = { tx: { x: 800, y: 500, z: 0.95 }, gp: { x: 800, y: 500, z: 0.95 } };
const WXI = ["Settings"];
const SELRX = /^zz_$/, ROWX = /^zz_$/;
const MAXZ = 1.25;
const pageShow = p => [p];
const E = (c) => `<span class="emo">${c}</span>`;
const WLOGO = `<svg width="46" height="46" viewBox="0 0 24 24"><path fill="#fff" d="M2 2h9.5v9.5H2zM12.5 2H22v9.5h-9.5zM2 12.5h9.5V22H2zM12.5 12.5H22V22h-9.5z"/></svg>`;
const KC = k => k === "WIN" ? `<span class="kc kwin">${WLOGO}</span>` : `<span class="kc">${k}</span>`;
const KEYROW = ks => ks.map(KC).join(`<span class="kp">+</span>`);
const ROW = (id, ic, a, b) => `<div class="row" id="${id}"><div class="ric">${E(ic)}</div><div><b>${a}</b><i>${b}</i></div></div>`;
function txWin() {
 const pg = (k, kick, big, rows, red) => `<div class="tpg tp5" id="tp_${k}"><div class="kick${red ? " red" : ""}">${kick}</div><div class="big">${big}</div><div class="rows">${rows.join("")}</div></div>`;
 return `<div class="win sl" id="w_tx" style="left:0;top:0;width:1600px;height:1000px">` +
  pg("op", "STEP 1", "OPEN THE <span class='y'>SCANNER</span>", [ROW("op1", "\u{1F4C1}", "Open the Files app", "The blue folder, already on iPhone"), ROW("op2", "\u22EF", "Tap the three dots", "The More button, at the top"), ROW("op3", "\u{1F4C4}", "Tap Scan Documents", "The camera opens")]) +
  pg("sc", "STEP 2", "SCAN <span class='y'>THE PAPER</span>", [ROW("sc1", "\u{1F4A1}", "Dark table, good light", "Paper flat, phone above it"), ROW("sc2", "\u2194\uFE0F", "Drag the corners", "To the edges of the page"), ROW("sc3", "\u2705", "Tap Keep Scan", "Happy with it? Keep it"), ROW("sc4", "\u{1F4DA}", "More pages? Keep scanning", "They go into one document")]) +
  pg("nm", "STEP 3", "NAME <span class='y'>IT</span>", [ROW("nm1", "\u2705", "School Certificate", "Easy to find later"), ROW("nm2", "\u274C", "Scanned Document 12", "What was this again?")]) +
  pg("wr", "BE CAREFUL", "WHO GETS <span class='y'>IT?</span>", [ROW("wr1", "\u{1FAAA}", "ID, passport, bank papers", "Scammers want these"), ROW("wr2", "\u{1F50E}", "Check the person first", "Then send it")], 1) +
  pg("end", "SAVE THIS", "PAPER TO <span class='y'>PDF</span>", [ROW("en1", "\u{1F4C1}", "Files app", "Tap the three dots"), ROW("en2", "\u{1F4C4}", "Scan Documents", "Auto mode, or tap the shutter"), ROW("en3", "\u{1F4BE}", "Save", "Choose a place, clear name"), ROW("en4", "\u{1F4E4}", "Share", "Touch and hold the file")]) +
  `<div id="cnt"><i>HOLD THE POWER BUTTON</i><b id="cnt_n">40</b><i>SECONDS</i></div></div>`;
}
const STEPH = ["PAPER TO <span class='y'>PDF</span>", "OPEN THE <span class='y'>SCANNER</span>", "SCAN <span class='y'>THE PAPER</span>", "SAVE <span class='y'>IT</span>", "SEND <span class='y'>IT</span>", "PREVIEW <span class='y'>APP</span>"];
const SH = { head: 0, files: 1, auto: 2, save: 3, send: 4, prev: 5, prevpdf: 5 };
const KEYS = {}, SMALL = {};
const FACT = { head: "", files: "Apple's <span class='y'>own steps</span>", auto: "Auto mode <span class='y'>scans by itself</span>", save: "Choose a place → <span class='y'>Save</span>", send: "Touch and hold → <span class='y'>Share</span>", prev: "Preview → <span class='y'>Scan Documents</span>", prevpdf: "Opens as <span class='y'>a PDF</span>" };
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">STEP 1</div><div class="big2" id="gp_head">CPU</div></div>` +
  `<div class="gpf" id="gp_frame"><img id="gp_img" src="gp/head.jpg"></div><div class="keys" id="gp_keys"></div><div class="fact" id="gp_fact"></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "who sends crooked photos", badge: "\u{1F4C4} CLEAN PDF", bw: "thank" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#129300;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + gpWin();
 const sh = document.createElement("div"); sh.id = "shr"; sh.innerHTML = SHARE_HTML(); $("vp").appendChild(sh);
}
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const TXP = ["op", "sc", "nm", "wr", "end"];
const REV = { en: ["en", 4], op: ["op", 3], sc: ["sc", 4], nm: ["nm", 2], wr: ["wr", 2] };
const SET0 = { tx: "op", en: "0", op: "0", sc: "0", nm: "0", wr: "0", gpx: "head", cnt: "0" };
const SETF = {
 tx: v => TXP.forEach(k => VIS("tp_" + k, k === v)),
 gpx: v => { const s = SH[v] || 0; $("gp_kick").textContent = s ? (s === 5 ? "FASTER" : "STEP " + s) : "IPHONE"; $("gp_head").innerHTML = STEPH[s];
   const k = KEYS[v]; $("gp_keys").innerHTML = k ? KEYROW(k) : "";
   $("gp_fact").innerHTML = k ? (SMALL[v] || "") : (FACT[v] || ""); $("gp_fact").classList.toggle("sm", !!k); },
 cnt: v => {}
};
Object.entries(REV).forEach(([k, [pre, n]]) => { SETF[k] = v => { for (let i = 1; i <= n; i++) $(pre + i).classList.toggle("on", i <= +v); }; });
function evAt(k, t) { const L2 = EV.set[k] || []; let c = null; for (const e of L2) { if (e.t <= t) c = e; else break; } return c; }
let lastImg = "";
function CUSTOM(t) {
 $("tb").style.visibility = "hidden";
 { const hk = S.findIndex(s2 => s2.seg !== "hook"), inHook = hk > 0 && t < S[hk].start - 0.3, q = inHook ? 1 : clamp(1 - (t - S[hk].start + 0.3) / 0.4);
   const e = evAt("gpx", t), age = e ? t - e.t : 0, z = 1 + 0.05 * clamp(age / 6);
   $("gp_frame").style.transformOrigin = "50% 100%";
   $("gp_frame").style.transform = q > 0 ? `translate(0px,${235 * q}px) scale(${1 - 0.12 * q})` : "none";
   $("gp_img").style.transformOrigin = "50% 50%"; $("gp_img").style.transform = q > 0 ? "none" : `scale(${z})`;
   document.querySelector(".gpk").style.opacity = 1 - q; $("gp_fact").style.opacity = 1 - q; $("gp_keys").style.opacity = 1 - q;
   const kq = e && KEYS[e.v] ? clamp(age / 0.35) : 1; $("gp_keys").style.transform = `scale(${lerp(0.6, 1, eback(kq))})`;
   const fq = e && !KEYS[e.v] ? clamp(age / 0.3) : 1; $("gp_fact").style.transform = `translateY(${(1 - eio(fq)) * 24}px)`;
   const src = `gp/${e ? e.v : "head"}.jpg`; if (src !== lastImg) { $("gp_img").src = src; lastImg = src; } }
 { const e = evAt("cnt", t), on = e && e.v === "1", a = on ? t - e.t : 0, nx = on ? (EV.set.cnt || []).find(x => x.t > e.t) : null, d = nx ? nx.t - e.t : 2.5; $("cnt").style.opacity = on ? clamp(a / 0.15) : 0; if (on) $("cnt_n").textContent = Math.max(0, Math.round(40 * (1 - clamp(a / (d - 0.25))))); }
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F929}" : "\u{1F914}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
