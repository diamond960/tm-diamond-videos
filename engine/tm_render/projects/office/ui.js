// SHORT (1080x1920): 8 office keyboard shortcuts (Excel + Word). Real screens: captures/office01 (LibreOffice, same keys).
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
  `<div class="tpg tp5 tp8" id="tp_end"><div class="kick">SAVE THIS</div><div class="big">8 OFFICE <span class='y'>SHORTCUTS</span></div><div class="g8">` +
  [["Fill down","Ctrl","D"],["Total","Alt","="],["Today's date","Ctrl",";"],["Money","Ctrl","1"],["Replace all","Ctrl","H"],["Capitals","Shift","F3"],["Link","Ctrl","K"],["New page","Ctrl","Enter"]].map((r,i)=>`<div class="row" id="en${i+1}"><div><i>${i<4?"EXCEL":"WORD"}</i><b>${r[0]}</b><div class="kcs">${KEYROW([r[1],r[2]])}</div></div></div>`).join("") + `</div></div>` +
  `<div id="cnt"><i>HOLD THE POWER BUTTON</i><b id="cnt_n">40</b><i>SECONDS</i></div></div>`;
}
const STEPH = ["8 FAST <span class='y'>KEYS</span>", "FILL <span class='y'>DOWN</span>", "INSTANT <span class='y'>TOTAL</span>", "TODAY'S <span class='y'>DATE</span>", "MONEY <span class='y'>FORMAT</span>", "REPLACE <span class='y'>ALL</span>", "FIX <span class='y'>CAPITALS</span>", "MAKE A <span class='y'>LINK</span>", "NEW <span class='y'>PAGE</span>"];
const SH = { start: 0, dcell: 1, dsel: 1, dkey: 1, ddone: 1, scell: 2, sform: 2, sdone: 2, tcell: 3, tdone: 3, msel: 4, mdlg: 4, mcur: 4, mok: 4, mdone: 4, clow: 6, csel: 6, ctit: 6, csen: 6, cup: 6, doc: 5, ropen: 5, rtype: 5, rdone: 5, rfix: 5, lsel: 7, ldlg: 7, ltyp: 7, ldone: 7, bcur: 8, bkey: 8, bdone: 8 };
const KEYS = { dkey: ["Ctrl", "D"], ddone: ["Ctrl", "D"], sform: ["Alt", "="], sdone: ["Alt", "="], tdone: ["Ctrl", ";"], mdlg: ["Ctrl", "1"], mcur: ["Ctrl", "1"], mok: ["Ctrl", "1"], mdone: ["Ctrl", "1"], ctit: ["Shift", "F3"], csen: ["Shift", "F3"], cup: ["Shift", "F3"], ropen: ["Ctrl", "H"], rtype: ["Ctrl", "H"], rdone: ["Ctrl", "H"], rfix: ["Ctrl", "H"], ldlg: ["Ctrl", "K"], ltyp: ["Ctrl", "K"], ldone: ["Ctrl", "K"], bkey: ["Ctrl", "Enter"], bdone: ["Ctrl", "Enter"] };
const SMALL = { dkey: "Copies the formula down", ddone: "Every row is done", sform: "Then press Enter", sdone: "There is your total", tdone: "Today's date is in", mdlg: "Opens Format Cells", mcur: "Click Currency", mok: "Then click OK", mdone: "Now it's money", ctit: "Press again to change it", csen: "Press again to change it", cup: "Stop when it looks right", ropen: "Opens Find and Replace", rtype: "Wrong word, then correct word", rdone: "Click Replace All", rfix: "Every mistake is fixed", ldlg: "Opens the link box", ltyp: "Paste the web address", ldone: "The words are now a link", bkey: "Starts a new page", bdone: "Straight to the next page" };
const FACT = { start: "", dcell: "Click the <span class='y'>formula cell</span>", dsel: "Drag to the <span class='y'>last row</span>", scell: "Click the <span class='y'>empty cell</span>", tcell: "Click any <span class='y'>empty cell</span>", msel: "Select the <span class='y'>numbers</span>", clow: "All <span class='y'>small letters</span>?", csel: "Select the <span class='y'>title</span>", doc: "<span class='y'>Jonson</span> should be Johnson", lsel: "Select the <span class='y'>words</span>", bcur: "Click where it <span class='y'>should start</span>" };
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">FIX 1</div><div class="big2" id="gp_head">CPU</div></div>` +
  `<div class="gpf" id="gp_frame"><img id="gp_img" src="gp/start.jpg"></div><div class="keys" id="gp_keys"></div><div class="fact" id="gp_fact"></div><div class="src">Shown in LibreOffice. Same keys in Excel and Word.</div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "who still uses the mouse", badge: "\u{1F354} FREE LUNCH", bw: "lunch" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#129300;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + gpWin();
 const sh = document.createElement("div"); sh.id = "shr"; sh.innerHTML = SHARE_HTML(); $("vp").appendChild(sh);
}
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const TXP = ["end"];
const REV = { en: ["en", 8] };
const SET0 = { tx: "end", en: "0", gpx: "start", cnt: "0" };
const SETF = {
 tx: v => TXP.forEach(k => VIS("tp_" + k, k === v)),
 gpx: v => { const s = SH[v] || 0; $("gp_kick").textContent = s ? `#${s} · ${s < 5 ? "EXCEL" : "WORD"}` : "OFFICE"; $("gp_head").innerHTML = STEPH[s];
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
   const src = `gp/${e ? e.v : "start"}.jpg`; if (src !== lastImg) { $("gp_img").src = src; lastImg = src; } }
 { const e = evAt("cnt", t), on = e && e.v === "1", a = on ? t - e.t : 0, nx = on ? (EV.set.cnt || []).find(x => x.t > e.t) : null, d = nx ? nx.t - e.t : 2.5; $("cnt").style.opacity = on ? clamp(a / 0.15) : 0; if (on) $("cnt_n").textContent = Math.max(0, Math.round(40 * (1 - clamp(a / (d - 0.25))))); }
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F929}" : "\u{1F914}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
