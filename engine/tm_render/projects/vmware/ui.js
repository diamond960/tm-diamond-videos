// SHORT (1080x1920): install VMware Workstation Pro (free). Real screens: captures/vmware01 (Broadcom pages, official 26H2 guide) + captures/cpu01 (Task Manager).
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
  pg("req", "STEP 1", "CHECK <span class='y'>YOUR PC</span>", [ROW("rq1", "\ud83d\udcbb", "64-bit PC, 2017 or later", "Intel or AMD"), ROW("rq2", "\ud83e\udde0", "4 GB of RAM or more", "More is better"), ROW("rq3", "\ud83d\udcbe", "About 3 GB free", "Plus space for each machine")]) +
  pg("acc", "STEP 2", "FREE <span class='y'>ACCOUNT</span>", [ROW("ac1", "\ud83d\udce7", "Enter your email", "One you can open now"), ROW("ac2", "\ud83d\udd11", "Paste the code", "They email it to you"), ROW("ac3", "\ud83d\udccd", "Real name, country, address", "Broadcom checks them"), ROW("ac4", "\u23f3", "Wrong details?", "Your download can be delayed")]) +
  pg("dl", "STEP 3", "FIND <span class='y'>THE FILE</span>", [ROW("dw1", "\ud83d\udce5", "My Downloads", "After you log in"), ROW("dw2", "\ud83c\udd93", "Free Software Downloads", "No payment, no card"), ROW("dw3", "\u2705", "VMware Workstation Pro", "Choose this one")]) +
  pg("dl2", "STEP 3", "DOWNLOAD <span class='y'>IT</span>", [ROW("dx1", "\ud83e\ude9f", "Newest version, Windows", "26H2 is the latest now"), ROW("dx2", "\u2611\ufe0f", "Tick the terms box", "The icon is gray until you do"), ROW("dx3", "\u2b07\ufe0f", "Click the download icon", "Save the .exe file"), ROW("dx4", "\u23f3", "Verification pending?", "Wait, then try again")]) +
  pg("wiz", "STEP 4", "INSTALL <span class='y'>IT</span>", [ROW("wz1", "\ud83d\udcdc", "Next, accept the license", "Tick the box to continue"), ROW("wz2", "\u27a1\ufe0f", "Keep clicking Next", "The normal settings are fine"), ROW("wz3", "\ud83d\udee0\ufe0f", "Install, then Finish", "It takes a few minutes"), ROW("wz4", "\ud83d\udd04", "Restart your PC", "If it asks you to")]) +
  pg("first", "STEP 5", "OPEN <span class='y'>IT</span>", [ROW("fr1", "\ud83d\udd13", "No license key", "It's free now"), ROW("fr2", "\u2795", "Create a New Virtual Machine", "On the Home tab"), ROW("fr3", "\ud83d\udcbf", "Choose your ISO file", "Ubuntu, Windows, and more"), ROW("fr4", "\ud83d\udda5\ufe0f", "Follow the steps", "A second computer in a window")]) +
  pg("end", "SAVE THIS", "5 <span class='y'>STEPS</span>", [ROW("en1", "\ud83d\udcbb", "Check your PC", "Virtualization: Enabled"), ROW("en2", "\ud83d\udc64", "Free Broadcom account", "Use your real details"), ROW("en3", "\u2b07\ufe0f", "Download", "Only from Broadcom"), ROW("en4", "\ud83d\udee0\ufe0f", "Install", "Next, Install, Finish"), ROW("en5", "\ud83d\udda5\ufe0f", "Open it", "Create a New Virtual Machine")]) +
  `<div id="cnt"><i>HOLD THE POWER BUTTON</i><b id="cnt_n">40</b><i>SECONDS</i></div></div>`;
}
const STEPH = ["FREE <span class='y'>VMWARE</span>", "CHECK <span class='y'>YOUR PC</span>", "FREE <span class='y'>ACCOUNT</span>", "DOWNLOAD <span class='y'>IT</span>", "INSTALL <span class='y'>IT</span>", "OPEN <span class='y'>IT</span>"];
const SH = { prod: 0, rel: 0, tm: 1, tmv: 1, portal: 2, reg: 2, sign: 3, guide: 4, guide2: 4 };
const KEYS = {}, SMALL = {};
const FACT = { prod: "", rel: "", tm: "Performance → <span class='y'>CPU</span>", tmv: "Virtualization: <span class='y'>Enabled</span>", portal: "<span class='y'>support.broadcom.com</span>", reg: "Click <span class='y'>Register</span>", sign: "Log in with your <span class='y'>new account</span>", guide: "From the <span class='y'>official guide</span>", guide2: "<span class='y'>Double-click</span> the file" };
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">FIX 1</div><div class="big2" id="gp_head">CPU</div></div>` +
  `<div class="gpf" id="gp_frame"><img id="gp_img" src="gp/prod.jpg"></div><div class="keys" id="gp_keys"></div><div class="fact" id="gp_fact"></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "who loves cracked software", badge: "\u{1F6E1}\uFE0F SAFE", bw: "cold" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#129300;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + gpWin();
 const sh = document.createElement("div"); sh.id = "shr"; sh.innerHTML = SHARE_HTML(); $("vp").appendChild(sh);
}
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const TXP = ["req", "acc", "dl", "dl2", "wiz", "first", "end"];
const REV = { rq: ["rq", 3], ac: ["ac", 4], dw: ["dw", 3], dx: ["dx", 4], wz: ["wz", 4], fr: ["fr", 4], en: ["en", 5] };
const SET0 = { tx: "req", rq: "0", ac: "0", dw: "0", dx: "0", wz: "0", fr: "0", en: "0", gpx: "prod", cnt: "0" };
const SETF = {
 tx: v => TXP.forEach(k => VIS("tp_" + k, k === v)),
 gpx: v => { const s = SH[v] || 0; $("gp_kick").textContent = s ? "STEP " + s : "FREE"; $("gp_head").innerHTML = STEPH[s];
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
   const src = `gp/${e ? e.v : "prod"}.jpg`; if (src !== lastImg) { $("gp_img").src = src; lastImg = src; } }
 { const e = evAt("cnt", t), on = e && e.v === "1", a = on ? t - e.t : 0, nx = on ? (EV.set.cnt || []).find(x => x.t > e.t) : null, d = nx ? nx.t - e.t : 2.5; $("cnt").style.opacity = on ? clamp(a / 0.15) : 0; if (on) $("cnt_n").textContent = Math.max(0, Math.round(40 * (1 - clamp(a / (d - 0.25))))); }
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F929}" : "\u{1F914}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
