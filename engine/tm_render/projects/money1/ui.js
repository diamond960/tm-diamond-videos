// LANDSCAPE long video (1920x1080): Make Money With $0, Part 2 - 5 ways to make money with free AI.
// Layout = the TM_Diamond long-video template: chapter tracker on top, main panel (#vp) left, TM DIAMOND side panel
// (chapter n/N + up next) right, cartoon presenter bottom-right, captions under the panel.
const VPW = 1308, VPH = 816, VPFULL = { x: 800, y: 500, z: 0.8175 };
const WINS = { tx: "w_tx", gp: "w_gp" };
const WINPAGES = { tx: [null], gp: [null] };
const LIGHTWIN = new Set([]);
const FRAME = { tx: { x: 800, y: 500, z: 0.8175 }, gp: { x: 800, y: 500, z: 0.8175 } };
const WXI = ["Settings"];
const SELRX = /^zz_$/, ROWX = /^zz_$/;
const MAXZ = 1.25;
const pageShow = p => [p];
const TITLE = "MAKE MONEY WITH $0 · PART 1";
const NEXT = { hook: "Way 1: Product descriptions", f1: "Way 2: Short clips", f2: "Way 3: Flyers", f3: "Way 4: CVs", f4: "Way 5: Digital products",
  f5: "Pick your way", f6: "3 rules before you start", f7: "Part 3: Nigeria, for free", cta: "Part 3: Nigeria, for free" };
const E = (c) => `<span class="emo">${c}</span>`;   // sizes come from ui.css
// ---------- text slides (full panel) ----------
const LI = (id, ic, a, b) => `<div class="li" id="${id}"><div class="lic">${ic}</div><div><b>${a}</b>${b ? `<i>${b}</i>` : ""}</div></div>`;
const TC = (id, ic, a, b) => `<div class="tc" id="${id}"><div class="tci">${ic}</div><b>${a}</b><i>${b}</i></div>`;
const WAYS = [
 ["w1", "WAY 1", "PRODUCT <span class='y'>DESCRIPTIONS</span>", [["\u{1F6CD}️", "Who pays", "Instagram vendors & online shops"], ["✍️", "Your job", "AI draft + the real size, colors, price"], ["\u{1F4E6}", "Your offer", "A pack of 5 descriptions"]]],
 ["w2", "WAY 2", "SHORT <span class='y'>CLIPS</span>", [["\u{1F399}️", "Who pays", "Podcasters, pastors, coaches, YouTubers"], ["✂️", "Your job", "AI hooks + cut and caption in a free app"], ["\u{1F501}", "Your offer", "3 free clips, then a weekly package"]]],
 ["w3", "WAY 3", "FLYERS FOR <span class='y'>LOCAL BUSINESSES</span>", [["\u{1F3EA}", "Who pays", "Salons, churches, schools, shops"], ["\u{1F3A8}", "Your job", "AI text + a free Canva template"], ["\u{1F4F2}", "Your offer", "A ready picture they can post"]]],
 ["w4", "WAY 4", "CVs & <span class='y'>COVER LETTERS</span>", [["\u{1F393}", "Who pays", "Graduates and job seekers"], ["✅", "Your job", "AI rewrite + check every detail"], ["✉️", "Your offer", "CV + cover letter together"]]],
 ["w5", "WAY 5", "DIGITAL <span class='y'>PRODUCTS</span>", [["\u{1F4D8}", "What", "Planner, recipe book, study guide"], ["\u{1F5A8}️", "Make it", "AI outline → Canva → PDF"], ["\u{1F3EA}", "Sell it", "Selar or Gumroad: free to start, a fee only when you sell"]]]];
function txWin() {
 const pg = (k, h) => `<div class="tpg" id="tp_${k}">${h}</div>`;
 return `<div class="win sl" id="w_tx" style="left:0;top:0;width:1600px;height:1000px">` +
  WAYS.map(([k, kick, big, cards]) => pg(k, `<div class="kick">${kick}</div><div class="big">${big}</div><div class="tcrow">${cards.map(([e, a, b], i) => TC(`${k}c${i + 1}`, E(e), a, b)).join("")}</div>`)).join("") +
  pg("pick", `<div class="kick">PICK ONE</div><div class="big">WHICH WAY IS <span class="y">YOURS?</span></div><div class="lis">${LI("pk1", E("\u270D\uFE0F"), "You like writing", "\u2192 Product descriptions or CVs")}${LI("pk2", E("\u{1F3AC}"), "You like videos", "\u2192 Short clips")}${LI("pk3", E("\u{1F3A8}"), "You like design", "\u2192 Flyers")}${LI("pk4", E("\u{1F9E0}"), "You know a subject well", "\u2192 A digital product")}</div>`) +
  pg("rules", `<div class="kick red">BEFORE YOU START</div><div class="big">3 <span class="y">RULES</span></div><div class="lis">${LI("ru1", E("\u{1F50D}"), "Always check what AI writes", "It can make mistakes — you are the editor")}${LI("ru2", E("\u{1F91D}"), "Never promise what you can't deliver", "")}${LI("ru3", E("\u{1F6AB}"), "Pay money to get paid? It's a scam", "“Honest employers … will never ask you to pay to get a job.” — U.S. FTC")}</div>`) +
  pg("recap", `<div class="kick">PART 2 RECAP</div><div class="big">5 WAYS WITH <span class="y">FREE AI</span></div><div class="rcp">${[["rc1", "\u{1F6CD}️", "Product descriptions"], ["rc2", "\u{1F3AC}", "Short clips"], ["rc3", "\u{1F3A8}", "Flyers"], ["rc4", "\u{1F4C4}", "CVs"], ["rc5", "\u{1F4D8}", "Digital products"]].map(([id, e, n]) => `<div class="rc" id="${id}">${E(e)}<b>${n}</b></div>`).join("")}</div>` +
   `<div class="nxt" id="rc_next"><span>NEXT</span> PART 3: Make money online in Nigeria, for free</div>`) + `</div>`;
}
const GPN = {"desc": {"t": 12, "a": 8}, "hooks": {"t": 11, "a": 8}, "flyer": {"t": 15, "a": 8}, "cv": {"t": 17, "a": 8}, "planner": {"t": 14, "a": 8}};   // frame counts per real capture set (long07_01 desc, long07_02 the rest)
// ---------- the real ChatGPT screen (captured on the Windows capture PC, no login) ----------
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">WAY 1</div><div class="big2" id="gp_head">ASK <span class="y">FREE AI</span></div></div>` +
  `<div class="gpf" id="gp_frame"><img id="gp_img" src="gp/desc_empty.jpg"></div></div>`;
}
// ---------- side panel + presenter wrapper ----------
function side() {
 return `<div id="side"><div class="sdh"><span class="sdl">TM</span><div><b>TM DIAMOND</b><i>${TITLE}</i></div></div>` +
  `<div class="sdbox"><i>WAY</i><div class="sdn"><b id="sd_n"></b><span id="sd_of">/ 5</span></div><div class="sdt" id="sd_t">Make money with $0</div></div>` +
  `<div class="sdbox sdup"><i>UP NEXT</i><div class="sdu" id="sd_u">#1 What you need</div></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "who thinks AI will take their job", badge: "\u{1F916} AI WORKS FOR ME", bw: "work" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#128553;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + gpWin();
 const sh = document.createElement("div"); sh.id = "shr"; sh.innerHTML = SHARE_HTML(); $("vp").appendChild(sh);
 const sd = document.createElement("div"); sd.innerHTML = side(); $("stage").appendChild(sd.firstChild);
 const pw = document.createElement("div"); pw.id = "presw"; $("stage").insertBefore(pw, $("pres")); pw.appendChild($("pres"));
}
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const TXP = ["w1", "w2", "w3", "w4", "w5", "pick", "rules", "recap"];
const REV = { rc: ["rc", 5], ru: ["ru", 3], pk: ["pk", 4] };
["w1", "w2", "w3", "w4", "w5"].forEach(k => REV[k] = [k + "c", 3]);
const SET0 = { tx: "w1", rc: "0", ru: "0", pk: "0", w1: "0", w2: "0", w3: "0", w4: "0", w5: "0", rcn: "0", gpx: "desc_empty" };
const GPH = { desc: ["WAY 1", "PRODUCT <span class='y'>DESCRIPTIONS</span>"], hooks: ["WAY 2", "CLIP <span class='y'>HOOKS</span>"], flyer: ["WAY 3", "FLYER <span class='y'>TEXT</span>"],
  cv: ["WAY 4", "CV <span class='y'>REWRITE</span>"], planner: ["WAY 5", "PRODUCT <span class='y'>OUTLINE</span>"] };
const SETF = {
 tx: v => TXP.forEach(k => VIS("tp_" + k, k === v)),
 rcn: v => $("rc_next").classList.toggle("on", v === "1"),
 gpx: v => { const k = v.split("_")[0]; if (GPH[k]) { $("gp_kick").textContent = GPH[k][0]; $("gp_head").innerHTML = GPH[k][1]; } }
};
Object.entries(REV).forEach(([k, [pre, n]]) => { SETF[k] = v => { for (let i = 1; i <= n; i++) $(pre + i).classList.toggle("on", i <= +v); }; });
function evAt(k, t) { const L2 = EV.set[k] || []; let c = null; for (const e of L2) { if (e.t <= t) c = e; else break; } return c; }
let lastImg = "";
function CUSTOM(t) {
 $("tb").style.visibility = "hidden";
 { const hk = S.findIndex(s2 => s2.seg !== "hook"), inHook = hk > 0 && t < S[hk].start - 0.3, q = inHook ? 1 : clamp(1 - (t - S[hk].start + 0.3) / 0.4);
   $("gp_frame").style.transform = q > 0 ? `translate(${300 * q}px,${70 * q}px) scale(${1 - 0.38 * q})` : "none"; $("gp_frame").style.transformOrigin = "100% 50%";
   document.querySelector(".gpk").style.opacity = 1 - q; }
 // real ChatGPT frames per way: <set>_empty -> <set>_type (typing frames spread to the next event) -> <set>_typed -> <set>_ans (answer streams in)
 { const e = evAt("gpx", t); let src = "gp/desc_empty.jpg";
   if (e) { const [k, ph] = e.v.split("_"), N = GPN[k];
     if (ph === "empty") src = `gp/${k}_empty.jpg`;
     else if (ph === "type") { const L2 = EV.set.gpx, nx = L2[L2.indexOf(e) + 1], d = nx ? nx.t - e.t : 3; src = `gp/${k}_t${String(Math.min(N.t - 1, Math.floor(clamp((t - e.t) / d) * N.t))).padStart(2, "0")}.jpg`; }
     else if (ph === "typed") src = `gp/${k}_t${String(N.t - 1).padStart(2, "0")}.jpg`;
     else if (ph === "ans") src = `gp/${k}_a${Math.min(N.a - 1, Math.floor((t - e.t) / 0.55))}.jpg`; }
   if (src !== lastImg) { $("gp_img").src = src; lastImg = src; } }
 // side panel: way n/5, its name, up next
 { const si = S.findIndex(s2 => t < s2.end + 0.25); const seg = (S[Math.max(0, si)] || S[S.length - 1]).seg; const m = SC.segs[seg] || {};
   const n = seg.startsWith("f") ? +seg.slice(1) : 0;
   const nTxt = n >= 1 && n <= 5 ? String(n) : (n >= 6 ? "!" : (seg === "cta" ? "✓" : "–"));
   if ($("sd_n").textContent !== nTxt) { $("sd_n").textContent = nTxt; $("sd_t").textContent = m.name || "Make money with $0"; $("sd_u").textContent = NEXT[seg] || ""; } }
 // share card on the cta sentence that says "send"
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F604}" : "\u{1F629}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
