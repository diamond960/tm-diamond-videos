// SHORT (1080x1920): ASUS TUF A15 Wi-Fi disappeared, 4 fixes. Real screens: captures/asuswifi01.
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
  pg("rst", "FIX 2", "40-SECOND <span class='y'>RESET</span>", [ROW("rs1", "\u{1F50C}", "Unplug the charger", "Save your work first"), ROW("rs2", "\u{1F447}", "Hold power for 40 seconds", "Then let go"), ROW("rs3", "\u23F3", "Wait 90 seconds", "It should start by itself"), ROW("rs4", "\u{1F4F6}", "Look for your Wi-Fi", "Is it back?")]) +
  pg("usb", "FIX 4", "INTERNET <span class='y'>FROM YOUR PHONE</span>", [ROW("ub1", "\u{1F4F1}", "Phone to laptop", "Use a USB cable"), ROW("ub2", "\u{1F517}", "Turn on USB tethering", "In your phone's hotspot settings"), ROW("ub3", "\u{1F310}", "Laptop is online", "Now you can download the driver")]) +
  pg("bad", "BE HONEST", "WHEN TO <span class='y'>PAY</span>", [ROW("bd1", "\u{1F47B}", "It disappears again?", "Even after all four fixes"), ROW("bd2", "\u{1F9E9}", "The Wi-Fi card may be faulty", "Software can't fix that"), ROW("bd3", "\u{1F6E0}\uFE0F", "See a technician", "Tell him what you already tried")], 1) +
  pg("end", "SAVE THIS", "4 <span class='y'>FIXES</span>", [ROW("en1", "\u{1F4A4}", "Real shutdown", "Shift + Shut down"), ROW("en2", "\u{1F447}", "40-second reset", "Unplug, hold the power button"), ROW("en3", "\u{1FA7A}", "MyASUS test", "System Diagnosis → Wireless"), ROW("en4", "\u{1F4BE}", "Right driver", "ASUS support page, your model")]) +
  `<div id="cnt"><i>HOLD THE POWER BUTTON</i><b id="cnt_n">40</b><i>SECONDS</i></div></div>`;
}
const STEPH = ["WI-FI <span class='y'>GONE</span>", "REAL <span class='y'>SHUTDOWN</span>", "40-SECOND <span class='y'>RESET</span>", "MYASUS <span class='y'>TEST</span>", "RIGHT <span class='y'>DRIVER</span>"];
const SH = { net: 0, start: 1, pmenu: 1, faq40: 2, faqsd: 3, faqwcp: 3, drv: 4, run: 4, msinfo: 4, all: 4, mtk: 4 };
const KEYS = { run: ["WIN", "R"], pmenu: ["Shift", "Shut down"] };
const SMALL = { run: "Type msinfo32, press Enter", pmenu: "Hold Shift while you click" };
const FACT = { net: "", start: "Start → <span class='y'>Power</span>", faq40: "ASUS says: <span class='y'>40 seconds</span>", faqsd: "MyASUS → <span class='y'>System Diagnosis</span>", faqwcp: "Wireless → <span class='y'>Checkup</span>",
  drv: "ASUS page for <span class='y'>your model</span>", msinfo: "Yours is next to <span class='y'>System Model</span>", all: "Networking → <span class='y'>See All Downloads</span>", mtk: "Download <span class='y'>MediaTek WLAN</span>" };
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">FIX 1</div><div class="big2" id="gp_head">CPU</div></div>` +
  `<div class="gpf" id="gp_frame"><img id="gp_img" src="gp/net.jpg"></div><div class="keys" id="gp_keys"></div><div class="fact" id="gp_fact"></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "who has an ASUS laptop", badge: "\u{1F9E0} GENIUS", bw: "genius" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#129300;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + gpWin();
 const sh = document.createElement("div"); sh.id = "shr"; sh.innerHTML = SHARE_HTML(); $("vp").appendChild(sh);
}
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const TXP = ["rst", "usb", "bad", "end"];
const REV = { en: ["en", 4], rs: ["rs", 4], ub: ["ub", 3], bd: ["bd", 3] };
const SET0 = { tx: "rst", en: "0", rs: "0", ub: "0", bd: "0", gpx: "net", cnt: "0" };
const SETF = {
 tx: v => TXP.forEach(k => VIS("tp_" + k, k === v)),
 gpx: v => { const s = SH[v] || 0; $("gp_kick").textContent = s ? "FIX " + s : "ASUS TUF A15"; $("gp_head").innerHTML = STEPH[s];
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
   const src = `gp/${e ? e.v : "net"}.jpg`; if (src !== lastImg) { $("gp_img").src = src; lastImg = src; } }
 { const e = evAt("cnt", t), on = e && e.v === "1", a = on ? t - e.t : 0, nx = on ? (EV.set.cnt || []).find(x => x.t > e.t) : null, d = nx ? nx.t - e.t : 2.5; $("cnt").style.opacity = on ? clamp(a / 0.15) : 0; if (on) $("cnt_n").textContent = Math.max(0, Math.round(40 * (1 - clamp(a / (d - 0.25))))); }
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F929}" : "\u{1F914}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
