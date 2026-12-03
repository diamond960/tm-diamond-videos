// SHORT (1080x1920): Intel vs AMD processors. Real screens from the Windows capture PC (captures/cpu01): Settings > About,
// Task Manager > Performance, Intel's own naming page, AMD's own product pages and the Tom's Hardware comparison (Nov 2026).
const WINS = { tx: "w_tx", gp: "w_gp", dc: "w_dc" };
const WINPAGES = { tx: [null], gp: [null], dc: [null] };
const LIGHTWIN = new Set([]);
// the desk is 1600x1000: show its middle 1082x1000 at z 0.95 so everything stays big on a phone
const VPFULL = { x: 800, y: 500, z: 0.95 };
const FRAME = { tx: { x: 800, y: 500, z: 0.95 }, gp: { x: 800, y: 500, z: 0.95 }, dc: { x: 800, y: 500, z: 0.95 } };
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
 const pg = (k, h) => `<div class="tpg" id="tp_${k}">${h}</div>`;
 return `<div class="win sl" id="w_tx" style="left:0;top:0;width:1600px;height:1000px">` +
  pg("end", `<div class="kick">SAVE THIS</div><div class="big">CHOOSE <span class="y">RIGHT</span></div><div class="rows">` +
   ROW("en1", "\u{1F50D}", "Check your chip", "Settings → System → About") +
   ROW("en2", "\u{1F4F6}", "Tier", "5 · 7 · 9 — bigger = stronger") +
   ROW("en3", "\u{1F195}", "Generation", "First digit — bigger = newer") +
   ROW("en4", "\u{1F524}", "Letters", "K · F · H · U · G · X3D") +
   ROW("en5", "\u{1F3AF}", "Pick for what you do", "Gaming: AMD X3D · Value: Intel") + `</div>`) + `</div>`;
}
// the name decoder card: two real chip names split into brand / tier / generation / letters
function dcWin() {
 const P2 = (cls, t, lab) => `<span class="dp ${cls}">${t}${lab ? `<em>${lab}</em>` : ""}</span>`;
 const NAME = (who, brand, tier, gen, rest, suf) => `<div class="dn"><div class="dw">${who}</div><div class="dl">` +
   P2("db", brand) + P2("dt", tier, "TIER") + `<span class="dsp"></span>` + P2("dg", gen, "GEN") + P2("dr", rest) + P2("ds", suf, "LETTERS") + `</div></div>`;
 return `<div class="win sl" id="w_dc" style="left:0;top:0;width:1600px;height:1000px"><div class="dcin">` +
  `<div class="kick" id="dc_kick">HOW TO READ IT</div>` +
  NAME("INTEL", "Core Ultra", "7", "2", "65", "K") + NAME("AMD", "Ryzen", "7", "9", "800", "X3D") +
  `<div class="drule" id="dc_rule"><b>SAME TIER</b><span>+</span><b>SAME GENERATION</b><i>not just the brand</i></div>` +
  `<div class="dnote" id="dc_note"></div></div></div>`;
}
// each real screen: which step it belongs to, the keys to show under it, or one fact line
const STEPH = ["INTEL <span class='y'>VS AMD</span>", "WHAT IS A <span class='y'>CPU?</span>", "CHECK <span class='y'>YOURS</span>", "READ THE <span class='y'>NAME</span>",
  "THE <span class='y'>LETTERS</span>", "WHICH TO <span class='y'>BUY</span>"];
const SH = { tm_cpu: 1, intel_top: 1, amd_top: 1, set_open: 2, set_system: 2, set_about_seen: 2, set_about: 2, tm_open: 2, tm_name: 2,
  intel_tier: 3, amd_tier: 3, intel_k: 4, intel_f: 4, intel_hx: 4, intel_u: 4, amd_g: 4, amd_x3d: 4, toms_top: 5, toms_gaming: 5, toms_value: 5, toms_am5: 5 };
const KEYS = { set_open: ["WIN", "I"], tm_open: ["Ctrl", "Shift", "Esc"] };
const FACT = { tm_cpu: "The CPU = your computer's <span class='y'>brain</span>", intel_top: "<span class='y'>Intel</span> makes processors", amd_top: "<span class='y'>AMD</span> makes processors",
  set_system: "Click <span class='y'>System</span>", set_about_seen: "Scroll down → <span class='y'>About</span>", set_about: "Processor: <span class='y'>Intel or AMD</span>",
  tm_name: "Performance → <span class='y'>CPU name</span>", intel_tier: "Intel: Core Ultra <span class='y'>5 · 7 · 9</span>", amd_tier: "AMD: Ryzen <span class='y'>3 · 5 · 7 · 9</span>",
  intel_k: "<span class='y'>K</span> = unlocked, high performance", intel_f: "<span class='y'>F</span> = needs a graphics card", intel_hx: "<span class='y'>H · HX</span> = more power (laptops)",
  intel_u: "<span class='y'>U</span> = saves battery", amd_g: "<span class='y'>G</span> = graphics built in", amd_x3d: "<span class='y'>X3D</span> = extra cache for games",
  toms_top: "Tom's Hardware · updated Nov 2026", toms_gaming: "Gaming: <span class='y'>AMD X3D</span>", toms_value: "Value: <span class='y'>Intel</span>", toms_am5: "Upgrade later: <span class='y'>AMD AM5</span>" };
const SMALL = { set_open: "Opens Settings", tm_open: "Opens Task Manager" };
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">STEP 1</div><div class="big2" id="gp_head">CPU</div></div>` +
  `<div class="gpf" id="gp_frame"><img id="gp_img" src="gp/intel_top.jpg"></div><div class="keys" id="gp_keys"></div><div class="fact" id="gp_fact"></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "about to buy a new laptop", badge: "✅ RIGHT CHIP", bw: "wrong" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#129300;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + gpWin() + dcWin();
 const sh = document.createElement("div"); sh.id = "shr"; sh.innerHTML = SHARE_HTML(); $("vp").appendChild(sh);
}
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const TXP = ["end"];
const REV = { en: ["en", 5] };
const SET0 = { tx: "end", en: "0", gpx: "intel_top", dec: "0" };
const DNOTE = { tier: "<span class='y'>7</span> beats <span class='y'>5</span>", gen: "<span class='y'>2</span>65 = Series 2 · <span class='y'>9</span>800 = 9000 series", suf: "The letters tell you <span class='y'>what it's built for</span>", rule: "", "0": "" };
const SETF = {
 tx: v => TXP.forEach(k => VIS("tp_" + k, k === v)),
 gpx: v => { const s = SH[v] || 0; $("gp_kick").textContent = s ? "STEP " + s : "INTEL VS AMD"; $("gp_head").innerHTML = STEPH[s];
   const k = KEYS[v]; $("gp_keys").innerHTML = k ? KEYROW(k) : "";
   $("gp_fact").innerHTML = k ? (SMALL[v] || "") : (FACT[v] || ""); $("gp_fact").classList.toggle("sm", !!k); },
 dec: v => { $("w_dc").dataset.s = v; $("dc_note").innerHTML = DNOTE[v] || ""; $("dc_kick").textContent = v === "rule" ? "GOLDEN RULE" : "HOW TO READ IT"; }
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
   const src = `gp/${e ? e.v : "intel_top"}.jpg`; if (src !== lastImg) { $("gp_img").src = src; lastImg = src; } }
 { const e = evAt("dec", t), age = e ? t - e.t : 9, p = eback(clamp(age / 0.35));
   document.querySelectorAll("#w_dc em").forEach(el => { el.style.transform = `translateX(-50%) scale(${lerp(0.4, 1, p)})`; });
   $("dc_rule").style.transform = `scale(${lerp(0.7, 1, p)})`; $("dc_note").style.opacity = clamp(age / 0.3); }
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F604}" : "\u{1F914}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
