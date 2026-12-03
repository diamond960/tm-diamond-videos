// SHORT (1080x1920): 5 legit survey apps that pay, and where each one works. Real pages from the Windows capture PC (long08_01/02).
const WINS = { tx: "w_tx", gp: "w_gp" };
const WINPAGES = { tx: [null], gp: [null] };
const LIGHTWIN = new Set([]);
// the desk is 1600x1000: show its middle 1082x1000 at z 0.95 so text stays big on a phone
const VPFULL = { x: 800, y: 500, z: 0.95 };
const FRAME = { tx: { x: 800, y: 500, z: 0.95 }, gp: { x: 800, y: 500, z: 0.95 } };
const WXI = ["Settings"];
const SELRX = /^zz_$/, ROWX = /^zz_$/;
const MAXZ = 1.25;
const pageShow = p => [p];
const E = (c) => `<span class="emo">${c}</span>`;
const ROW = (id, ic, a, b) => `<div class="row" id="${id}"><div class="ric">${E(ic)}</div><div><b>${a}</b><i>${b}</i></div></div>`;
const APPS = [
 ["s1", "TOLUNA", [["\u{1F30D}", "Works in", "70+ countries · incl. Nigeria, Kenya, Ghana"], ["\u{1F381}", "Pays with", "Gift cards or cash"], ["\u{1F465}", "Members", "81 million+"]]],
 ["s2", "FREECASH", [["\u{1F4B5}", "PayPal", "From $5 · Nigeria is on the list"], ["☝️", "First cash out", "$25"], ["\u{1F381}", "Also", "Gift cards or crypto"]]],
 ["s3", "GOOGLE <span class='y'>OPINION REWARDS</span>", [["\u{1F4B3}", "Pays with", "Play credit, or PayPal every $2"], ["\u{1F30D}", "Works in", "39 countries · 18+"], ["\u{1F6AB}", "Not yet in", "Nigeria, Kenya, Ghana"]]],
 ["s4", "PROLIFIC", [["\u{1F393}", "What", "Paid research studies"], ["\u{1F4B5}", "Pay", "At least £6 / $8 an hour"], ["\u{1F30D}", "Who", "Adults in most OECD countries"]]],
 ["s5", "SURVEY <span class='y'>JUNKIE</span>", [["\u{1F4B5}", "Cash out", "From $5 (500 points)"], ["\u{1F4B3}", "Pays with", "PayPal, bank, gift cards"], ["\u{1F30D}", "Who", "18+ in US, Canada, Australia, UK"]]]];
function txWin() {
 const pg = (k, h) => `<div class="tpg" id="tp_${k}">${h}</div>`;
 return `<div class="win sl" id="w_tx" style="left:0;top:0;width:1600px;height:1000px">` +
  APPS.map(([k, big, rows], i) => pg(k, `<div class="kick">APP ${i + 1} / 5</div><div class="big">${big}</div><div class="rows">${rows.map(([e, a, b], j) => ROW(`${k}r${j + 1}`, e, a, b)).join("")}</div>`)).join("") +
  pg("rule", `<div class="kick red">1 RULE</div><div class="big">NEVER PAY <span class="y">TO GET PAID</span></div><div class="rows">${ROW("ru1", "\u{1F193}", "Real survey apps are free", "Free to join, free to use")}${ROW("ru2", "\u{1F6AB}", "Asked to pay first?", "It's a scam: close it")}</div>`) +
  pg("end", `<div class="kick">THE FULL LIST</div><div class="big">ALL <span class="y">9 APPS</span></div><div class="rows">${ROW("en1", "\u{1F4FA}", "On TM Diamond", "With where each one works")}</div>`) + `</div>`;
}
// real page + one big fact line under it
const GPH = { sj: [5, "SURVEY <span class='y'>JUNKIE</span>"], toluna: [1, "TOLUNA"], tolpdf: [1, "TOLUNA <span class='y'>PANELS</span>"], fclim: [2, "FREECASH <span class='y'>CASH OUT</span>"],
  fcpp: [2, "FREECASH <span class='y'>PAYPAL LIST</span>"], gorpay: [3, "GOOGLE <span class='y'>REWARDS</span>"], gor: [3, "GOOGLE <span class='y'>COUNTRIES</span>"], prolpay: [4, "PROLIFIC <span class='y'>PAY</span>"] };
const FACT = { toluna_100: "Brands pay Toluna → <span class='y'>Toluna pays you</span>", tolpdf_z: "Nigeria: <span class='y'>130,035</span> Toluna members", fclim_z: "PayPal from <span class='y'>$5</span> · first cash out $25",
  fcpp_z: "Nigeria ✔ <span class='y'>on the PayPal list</span>", gorpay_z: "Google pays you <span class='y'>via PayPal</span>", gor_z1: "39 countries · <span class='r'>not Nigeria</span>",
  prolpay_z1: "At least <span class='y'>£6 / $8</span> an hour", sj_z2: "Cash out from <span class='y'>$5</span>", sj_z1: "18+ · <span class='y'>US, Canada, Australia, UK</span>" };
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">APP 1</div><div class="big2" id="gp_head">TOLUNA</div></div>` +
  `<div class="gpf" id="gp_frame"><img id="gp_img" src="gp/sj_100.jpg"></div><div class="fact" id="gp_fact"></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "who's on their phone all day", badge: "\u{1F4F1} MY PHONE PAYS ME", bw: "pay" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#128553;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + gpWin();
 const sh = document.createElement("div"); sh.id = "shr"; sh.innerHTML = SHARE_HTML(); $("vp").appendChild(sh);
}
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const TXP = ["s1", "s2", "s3", "s4", "s5", "rule", "end"];
const REV = { ru: ["ru", 2], en: ["en", 1] };
["s1", "s2", "s3", "s4", "s5"].forEach(k => REV[k] = [k + "r", 3]);
const SET0 = { tx: "s1", ru: "0", en: "0", s1: "0", s2: "0", s3: "0", s4: "0", s5: "0", gpx: "sj_100" };
const SETF = {
 tx: v => TXP.forEach(k => VIS("tp_" + k, k === v)),
 gpx: v => { const k = v.replace(/_[^_]*$/, ""), h = GPH[k]; if (h) { $("gp_kick").textContent = "APP " + h[0]; $("gp_head").innerHTML = h[1]; } $("gp_fact").innerHTML = FACT[v] || ""; }
};
Object.entries(REV).forEach(([k, [pre, n]]) => { SETF[k] = v => { for (let i = 1; i <= n; i++) $(pre + i).classList.toggle("on", i <= +v); }; });
function evAt(k, t) { const L2 = EV.set[k] || []; let c = null; for (const e of L2) { if (e.t <= t) c = e; else break; } return c; }
let lastImg = "";
function CUSTOM(t) {
 $("tb").style.visibility = "hidden";
 { const hk = S.findIndex(s2 => s2.seg !== "hook"), inHook = hk > 0 && t < S[hk].start - 0.3, q = inHook ? 1 : clamp(1 - (t - S[hk].start + 0.3) / 0.4);
   const e = evAt("gpx", t), age = e ? t - e.t : 0, z = 1 + 0.05 * clamp(age / 6);
   // hook: the real page sits low under the hook text; afterwards a slow push-in from the moment each page appears
   $("gp_frame").style.transformOrigin = "50% 100%";
   $("gp_frame").style.transform = q > 0 ? `translate(0px,${235 * q}px) scale(${1 - 0.12 * q})` : "none";
   $("gp_img").style.transformOrigin = "50% 35%"; $("gp_img").style.transform = q > 0 ? "none" : `scale(${z})`;
   document.querySelector(".gpk").style.opacity = 1 - q; $("gp_fact").style.opacity = 1 - q;
   const src = `gp/${e ? e.v : "sj_100"}.jpg`; if (src !== lastImg) { $("gp_img").src = src; lastImg = src; } }
 // share card on the cta sentence that says "send"
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F604}" : "\u{1F629}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
