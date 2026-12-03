// SHORT (1080x1920): how to create multiple virtual desktops in Windows. Real screens from the Windows capture PC (captures/vd03, vd04).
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
const ROW = (id, ic, a, b) => `<div class="row" id="${id}"><div class="ric">${E(ic)}</div><div><b>${a}</b>${b}</div></div>`;
const KS = ks => `<div class="kcs">${KEYROW(ks)}</div>`;
const TXT = t => `<i>${t}</i>`;
function txWin() {
 const pg = (k, h) => `<div class="tpg" id="tp_${k}">${h}</div>`;
 return `<div class="win sl" id="w_tx" style="left:0;top:0;width:1600px;height:1000px">` +
  pg("end", `<div class="kick">SAVE THIS</div><div class="big">6 <span class="y">STEPS</span></div><div class="rows" style="gap:12px;margin-top:22px">` +
   ROW("en1", "\u{1F5C2}️", "Open Task View", KS(["WIN", "Tab"])) + ROW("en2", "➕", "New desktop", KS(["WIN", "Ctrl", "D"])) +
   ROW("en3", "✏️", "Name it", TXT("Click the name, type, Enter")) + ROW("en4", "\u{1F449}", "Move an app", TXT("Drag the window onto a desktop")) +
   ROW("en5", "\u{1F501}", "Switch", KS(["WIN", "Ctrl", "← →"])) + ROW("en6", "✖️", "Close", KS(["WIN", "Ctrl", "F4"])) + `</div>`) + `</div>`;
}
// each real screen: which step it belongs to, the keys to show under it, or one fact line
const STEPH = ["VIRTUAL <span class='y'>DESKTOPS</span>", "TASK <span class='y'>VIEW</span>", "NEW <span class='y'>DESKTOP</span>", "NAME <span class='y'>IT</span>", "MOVE <span class='y'>AN APP</span>", "SWITCH", "CLOSE <span class='y'>IT</span>"];
const SH = { desk: 0, tv_btn: 1, tv_open: 1, tv_new: 2, tv_two: 2, win_ctrl_d: 2, tv_three: 2, rn_click: 3, rn_typed: 3, rn_done: 3, ctx: 3,
  tv_desk1: 4, ctx_moveto: 4, after_move: 4, desk1_without: 4, on_school: 5, back_desk1: 5, tv_on_school: 6, closed_school: 6, tv_final: 6 };
const KEYS = { tv_open: ["WIN", "Tab"], win_ctrl_d: ["WIN", "Ctrl", "D"], tv_three: ["WIN", "Ctrl", "D"], on_school: ["WIN", "Ctrl", "→"], back_desk1: ["WIN", "Ctrl", "←"],
  closed_school: ["WIN", "Ctrl", "F4"] };
const FACT = { desk: "One screen. <span class='y'>Too many apps.</span>", tv_btn: "Click <span class='y'>Task View</span> on the taskbar", tv_new: "Click <span class='y'>New desktop</span>",
  tv_two: "Desktop 2: <span class='y'>empty and ready</span>", rn_click: "Click the <span class='y'>name</span>", rn_typed: "Type a name → <span class='y'>Enter</span>",
  rn_done: "Now it's called <span class='y'>School</span>", ctx: "Right-click → <span class='y'>Choose background</span>", tv_desk1: "Find the app in <span class='y'>Task View</span>",
  ctx_moveto: "Move to \u2192 <span class='y'>School</span>", after_move: "Notepad left this desktop \u2714", desk1_without: "Desktop 1: <span class='y'>Notepad is gone</span>",
  tv_on_school: "On School, Notepad is open", tv_final: "Notepad is <span class='y'>still open</span> ✔" };
const SMALL = { on_school: "Go right", back_desk1: "Go back left", closed_school: "Closes the desktop you're on", tv_open: "or press", win_ctrl_d: "Shortcut: new desktop instantly", tv_three: "Shortcut: new desktop instantly" };
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">STEP 1</div><div class="big2" id="gp_head">TASK VIEW</div></div>` +
  `<div class="gpf" id="gp_frame"><img id="gp_img" src="gp/desk.jpg"></div><div class="keys" id="gp_keys"></div><div class="fact" id="gp_fact"></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "with ten apps open on one screen", badge: "\u{1F5A5}️ 3 DESKTOPS NOW", bw: "thank" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#128553;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + gpWin();
 const sh = document.createElement("div"); sh.id = "shr"; sh.innerHTML = SHARE_HTML(); $("vp").appendChild(sh);
}
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const TXP = ["end"];
const REV = { en: ["en", 6] };
const SET0 = { tx: "end", en: "0", gpx: "desk" };
const SETF = {
 tx: v => TXP.forEach(k => VIS("tp_" + k, k === v)),
 gpx: v => { const s = SH[v] || 0; $("gp_kick").textContent = s ? "STEP " + s : "WINDOWS 11"; $("gp_head").innerHTML = STEPH[s];
   const k = KEYS[v]; $("gp_keys").innerHTML = k ? KEYROW(k) : "";
   $("gp_fact").innerHTML = k ? (SMALL[v] || "") : (FACT[v] || ""); $("gp_fact").classList.toggle("sm", !!k); }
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
   const src = `gp/${e ? e.v : "desk"}.jpg`; if (src !== lastImg) { $("gp_img").src = src; lastImg = src; } }
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F604}" : "\u{1F629}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
