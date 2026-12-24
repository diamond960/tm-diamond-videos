// SHORT (1080x1920): create a new partition without any software. Real screens from the Windows capture PC (captures/part02):
// Windows + X > Disk Management, Shrink Volume on C:, New Simple Volume wizard, the new drive in This PC.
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
  pg("end", `<div class="kick">SAVE THIS</div><div class="big">NEW <span class="y">DRIVE</span></div><div class="rows">` +
   ROW("en1", "\u{1F5C2}\uFE0F", "Disk Management", "Windows + X → Disk Management") +
   ROW("en2", "\u{2702}\uFE0F", "Shrink C:", "Right-click → Shrink Volume") +
   ROW("en3", "\u{2B1B}", "Unallocated space", "Your free space, ready to use") +
   ROW("en4", "\u{2795}", "New Simple Volume", "Next → letter → name → Finish") +
   ROW("en5", "\u{1F4BB}", "Your new drive", "File Explorer → This PC") + `</div>`) + `</div>`;
}
// the warning card: the one button never to click
function dcWin() {
 return `<div class="win sl" id="w_dc" style="left:0;top:0;width:1600px;height:1000px"><div class="dcin">` +
  `<div class="kick red" id="dc_kick">WARNING</div><div class="wbig">NEVER CLICK</div><div class="wbtn">Delete Volume...</div>` +
  `<div class="wtxt">on a drive with files.<br><span class="y">It erases everything.</span></div><div class="wback">\u{1F4BE} Back up first</div></div></div>`;
}
// each real screen: which step it belongs to, the keys to show under it, or one fact line
const STEPH = ["NEW <span class='y'>PARTITION</span>", "DISK <span class='y'>MANAGEMENT</span>", "MAKE <span class='y'>SPACE</span>", "FREE <span class='y'>SPACE</span>",
  "NEW <span class='y'>VOLUME</span>", "YOUR <span class='y'>NEW DRIVE</span>"];
const SH = { desk: 0, thispc: 5, winx: 1, winx_dm: 1, dm_open: 1, dm_parts: 1, dm_c: 2, ctx_shrink: 2, querying: 2, shrink_avail: 2, shrink_amt: 2, shrink_all: 2, shrink_btn: 2,
  unalloc: 3, ctx_nsv: 3, wiz1: 4, wiz2: 4, wiz3: 4, wiz4: 4, wiz5: 4, dm_done: 5 };
const KEYS = { winx: ["WIN", "X"] };
const FACT = { winx_dm: "Click <span class='y'>Disk Management</span>", dm_open: "Built into Windows · <span class='y'>free</span>", dm_parts: "Each box = <span class='y'>a partition</span>",
  dm_c: "Right-click <span class='y'>C:</span>", ctx_shrink: "Choose <span class='y'>Shrink Volume</span>", querying: "Checking free space… <span class='y'>wait</span>",
  shrink_avail: "The most you can take: <span class='y'>5,799 MB</span>", shrink_amt: "<span class='y'>1,024 MB = 1 GB</span>", shrink_all: "All of it: <span class='y'>5,799 MB = 5.66 GB</span>", shrink_btn: "Click <span class='y'>Shrink</span> · files stay safe",
  unalloc: "Black bar = <span class='y'>Unallocated</span>", ctx_nsv: "Choose <span class='y'>New Simple Volume</span>", wiz1: "Click <span class='y'>Next</span>",
  wiz2: "Keep the full size → <span class='y'>Next</span>", wiz3: "Drive letter: <span class='y'>E</span>", wiz4: "NTFS + a name: <span class='y'>My Files</span>",
  wiz5: "Click <span class='y'>Finish</span>", dm_done: "New drive: <span class='y'>My Files (E:)</span>", thispc: "This PC → <span class='y'>My Files (E:)</span>" };
const SMALL = { winx: "Opens the quick menu" };
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">STEP 1</div><div class="big2" id="gp_head">CPU</div></div>` +
  `<div class="gpf" id="gp_frame"><img id="gp_img" src="gp/desk.jpg"></div><div class="keys" id="gp_keys"></div><div class="fact" id="gp_fact"></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "with all their files on one drive", badge: "\u2705 ORGANIZED", bw: "organized" };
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
const SET0 = { tx: "end", en: "0", gpx: "desk", dec: "0" };
const SETF = {
 tx: v => TXP.forEach(k => VIS("tp_" + k, k === v)),
 gpx: v => { const s = SH[v] || 0; $("gp_kick").textContent = s ? "STEP " + s : "INTEL VS AMD"; $("gp_head").innerHTML = STEPH[s];
   const k = KEYS[v]; $("gp_keys").innerHTML = k ? KEYROW(k) : "";
   $("gp_fact").innerHTML = k ? (SMALL[v] || "") : (FACT[v] || ""); $("gp_fact").classList.toggle("sm", !!k); },
 dec: v => { $("w_dc").dataset.s = v; }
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
   const src = `gp/${e ? e.v : "desk"}.jpg`; if (src !== lastImg) { $("gp_img").src = src; lastImg = src; } }
 { const e = evAt("dec", t), age = e ? t - e.t : 9, p = eback(clamp(age / 0.35));
   document.querySelector(".wbtn").style.transform = `scale(${lerp(0.6, 1, p)}) rotate(-2deg)`; }
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F604}" : "\u{1F914}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
