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
  pg("acc", "STEP 1", "FREE <span class='y'>ACCOUNT</span>", [ROW("ac1", "\ud83d\udccd", "Real name and address", "The free account asks for them"), ROW("ac2", "\ud83d\udd0e", "Broadcom checks them", "It can take a while"), ROW("ac3", "\u26d4", "Fake details", "Can block your download")]) +
  pg("dl", "STEP 2", "FIND <span class='y'>THE FILE</span>", [ROW("dw1", "\ud83d\udce5", "My Downloads", "After you log in"), ROW("dw2", "\ud83c\udd93", "Free Software Downloads", "No payment needed"), ROW("dw3", "\u2705", "VMware Workstation Pro", "Newest version for Windows")]) +
  `<div class="tpg tp5" id="tp_gray"><div class="kick">STEP 2</div><div class="big">THE <span class='y'>GRAY BUTTON</span></div><div class="gbx"><div class="gck" id="g_ck">✓</div><b>I agree to the Terms</b></div><div class="gdl" id="g_dl">⬇ DOWNLOAD</div><i class="gil">Simple drawing, not the real page</i></div>` +
  pg("wiz", "STEP 3", "INSTALL <span class='y'>IT</span>", [ROW("wz1", "\ud83d\udcdc", "Next, then accept", "Tick the license box"), ROW("wz2", "\ud83d\udee0\ufe0f", "Next, then Install", "Normal settings are fine"), ROW("wz3", "\ud83c\udfc1", "Finish", "Restart if it asks")]) +
  pg("first", "STEP 4", "RUN <span class='y'>IT</span>", [ROW("fr1", "\u2795", "Create a New Virtual Machine", "On the Home tab"), ROW("fr2", "\ud83d\udcbf", "Choose the setup file (ISO)", "Windows or Ubuntu"), ROW("fr3", "\ud83d\udda5\ufe0f", "A second computer", "Inside your computer")]) +
  `<div class="tpg tp5" id="tp_pip"><div class="kick">FREE</div><div class="big">A PC INSIDE <span class='y'>YOUR PC</span></div><div class="mon"><div class="mtx">YOUR PC</div><div class="vmw" id="vmw"><div class="vmt"><i></i><i></i><i></i>VIRTUAL MACHINE</div><div class="vmd">SECOND PC</div></div></div><div class="mst"></div></div>` +
  `<div id="cnt"><i>HOLD THE POWER BUTTON</i><b id="cnt_n">40</b><i>SECONDS</i></div></div>`;
}
const STEPH = ["$0", "FREE <span class='y'>ACCOUNT</span>", "GRAY <span class='y'>BUTTON</span>", "INSTALL <span class='y'>IT</span>", "ONE <span class='y'>CHECK</span>"];
const SH = { rel: 0, reg: 1, guide2: 3, tm: 4, tmv: 4 };
const KEYS = {}, SMALL = {};
const FACT = { prod: "", rel: "", tm: "Performance → <span class='y'>CPU</span>", tmv: "Virtualization: <span class='y'>Enabled</span>", portal: "<span class='y'>support.broadcom.com</span>", reg: "Click <span class='y'>Register</span>", sign: "Log in with your <span class='y'>new account</span>", guide: "From the <span class='y'>official guide</span>", guide2: "<span class='y'>Double-click</span> the file" };
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">FIX 1</div><div class="big2" id="gp_head">CPU</div></div>` +
  `<div class="gpf" id="gp_frame"><img id="gp_img" src="gp/rel.jpg"></div><div class="keys" id="gp_keys"></div><div class="fact" id="gp_fact"></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "who still uses cracked software", badge: "\u{1F6E1}\uFE0F SAFE", bw: "software" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#129300;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + gpWin();
 const sh = document.createElement("div"); sh.id = "shr"; sh.innerHTML = SHARE_HTML(); $("vp").appendChild(sh);
}
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const TXP = ["acc", "dl", "gray", "wiz", "first", "pip"];
const REV = { ac: ["ac", 3], dw: ["dw", 3], wz: ["wz", 3], fr: ["fr", 3] };
const SET0 = { tx: "acc", ac: "0", dw: "0", wz: "0", fr: "0", gb: "0", gpx: "rel", cnt: "0" };
const SETF = {
 tx: v => TXP.forEach(k => VIS("tp_" + k, k === v)),
 gpx: v => { const s = SH[v] || 0; $("gp_kick").textContent = s ? "STEP " + s : "FREE"; $("gp_head").innerHTML = STEPH[s];
   const k = KEYS[v]; $("gp_keys").innerHTML = k ? KEYROW(k) : "";
   $("gp_fact").innerHTML = k ? (SMALL[v] || "") : (FACT[v] || ""); $("gp_fact").classList.toggle("sm", !!k); },
 gb: v => { $("g_ck").classList.toggle("on", +v >= 1); $("g_dl").classList.toggle("on", +v >= 1); $("g_dl").textContent = v === "2" ? "✓ DOWNLOADING" : "⬇ DOWNLOAD"; },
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
   const src = `gp/${e ? e.v : "rel"}.jpg`; if (src !== lastImg) { $("gp_img").src = src; lastImg = src; } }
 { const e = evAt("tx", t), q = e && e.v === "pip" ? eback(clamp((t - e.t - 0.25) / 0.5)) : 0; $("vmw").style.transform = `scale(${q})`; }
 { const e = evAt("cnt", t), on = e && e.v === "1", a = on ? t - e.t : 0, nx = on ? (EV.set.cnt || []).find(x => x.t > e.t) : null, d = nx ? nx.t - e.t : 2.5; $("cnt").style.opacity = on ? clamp(a / 0.15) : 0; if (on) $("cnt_n").textContent = Math.max(0, Math.round(40 * (1 - clamp(a / (d - 0.25))))); }
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F929}" : "\u{1F914}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
