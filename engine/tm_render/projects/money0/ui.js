// LANDSCAPE long video (1920x1080): Make Money With $0, Part 1 - one service, step by step.
// Layout = the TM_Diamond long-video template: chapter tracker on top, main panel (#vp) left, TM DIAMOND side panel
// (chapter n/N + up next) right, cartoon presenter bottom-right, captions under the panel.
const VPW = 1308, VPH = 816, VPFULL = { x: 800, y: 500, z: 0.8175 };
const WINS = { tx: "w_tx", ph: "w_ph", gp: "w_gp" };
const WINPAGES = { tx: [null], ph: [null], gp: [null] };
const LIGHTWIN = new Set([]);
const FRAME = { tx: { x: 800, y: 500, z: 0.8175 }, ph: { x: 800, y: 500, z: 0.8175 }, gp: { x: 800, y: 500, z: 0.8175 } };
const WXI = ["Settings"];
const SELRX = /^zz_$/, ROWX = /^zz_$/;
const MAXZ = 1.25;
const pageShow = p => [p];
const TITLE = "MAKE MONEY WITH $0 · PART 1";
const NEXT = { hook: "#1 What you need", f1: "#2 Pick one service", f2: "#3 Make 3 samples", f3: "#4 Show your work", f4: "#5 Find 10 businesses",
  f5: "#6 The message", f6: "#7 Get paid safely", f7: "Your 7-day plan", f8: "Bonus: more clients", f9: "Part 2: free ChatGPT", cta: "Part 2: free ChatGPT" };
const E = (c) => `<span class="emo">${c}</span>`;   // sizes come from ui.css
// ---------- text slides (full panel) ----------
const LI = (id, ic, a, b) => `<div class="li" id="${id}"><div class="lic">${ic}</div><div><b>${a}</b>${b ? `<i>${b}</i>` : ""}</div></div>`;
const TC = (id, ic, a, b) => `<div class="tc" id="${id}"><div class="tci">${ic}</div><b>${a}</b><i>${b}</i></div>`;
function txWin() {
 const pg = (k, h) => `<div class="tpg" id="tp_${k}">${h}</div>`;
 return `<div class="win sl" id="w_tx" style="left:0;top:0;width:1600px;height:1000px">` +
  pg("need", `<div class="kick">STEP 1</div><div class="big">WHAT YOU NEED</div><div class="tcrow">${TC("nd1", E("\u{1F4F1}"), "A phone", "Any smartphone works")}${TC("nd2", E("\u{1F4F6}"), "Internet data", "To post and send messages")}${TC("nd3", E("\u{1F916}"), "Free apps", "ChatGPT · Canva · CapCut (free versions)")}</div><div class="cost" id="nd_cost">TOTAL COST: <b>₦0 / $0</b></div>`) +
  pg("service", `<div class="kick">STEP 2</div><div class="big">PICK <span class="y">ONE</span> SERVICE</div><div class="svl"><div class="svh">SOCIAL MEDIA POSTS<br><span>for small businesses</span></div>` +
   `<div class="frm"><span id="sv_f1">${E("\u{1F4F8}")} Photo</span><em>+</em><span id="sv_f2">${E("✍️")} Caption</span><em>+</em><span id="sv_f3">#️⃣ Hashtags</span></div></div>` +
   `<div class="svg2">${[["sv_b1", "\u{1F35E}", "Bakery"], ["sv_b2", "\u{1F487}\u{1F3FE}‍♀️", "Salon"], ["sv_b3", "\u{1F372}", "Food seller"], ["sv_b4", "\u{1F457}", "Fashion designer"]].map(([id, e, n]) => `<div class="bt" id="${id}">${E(e, 1.6)}<b>${n}</b></div>`).join("")}</div>` +
   `<div class="gap" id="sv_gap">They're busy running the business <em>→</em> <b>you post for them</b></div>`) +
  pg("show", `<div class="kick">STEP 4</div><div class="big">YOUR FREE <span class="y">SHOP WINDOW</span></div><div class="tcrow">${TC("sh1", E("\u{1F4AC}"), "WhatsApp status", "Your contacts see it daily")}${TC("sh2", E("\u{1F465}"), "Facebook", "Post it on your profile")}${TC("sh3", E("\u{1F4F7}"), "Instagram", "Post it as a reel or photo")}</div>` +
   `<div class="quote" id="sh_line">“I create social media posts for small businesses. Send me a message.”</div><div class="note" id="sh_same">${E("✅")} Same name + same photo on every app</div>`) +
  pg("find", `<div class="kick">STEP 5</div><div class="big">FIND YOUR <span class="y">FIRST 10</span></div><div class="lis">${LI("fd1", E("\u{1F6B6}\u{1F3FE}"), "Walk around your area", "Shops, salons, food sellers, designers")}${LI("fd2", E("\u{1F50E}"), "Search Instagram & Facebook", "Small businesses near you")}${LI("fd3", E("\u{1F6A9}"), "Pick pages that need help", "Rarely post · blurry photos · no captions")}${LI("fd4", E("\u{1F4DD}"), "Write them in a list", "So you can follow up")}</div>`) +
  pg("paid", `<div class="kick">STEP 7</div><div class="big">GET PAID <span class="y">SAFELY</span></div><div class="lis">${LI("pd1", E("✍️"), "Agree the price in writing", "Even a simple chat message")}${LI("pd2", "½", "Half before you start", "")}${LI("pd3", E("✅"), "Half when you deliver", "")}${LI("pd4", E("\u{1F3E6}"), "Bank transfer or your usual payment app", "")}${LI("pd5", E("\u{1F3F7}️"), "First clients: a price that's easy to say yes to", "Raise it after you get reviews")}</div>`) +
  pg("scam", `<div class="kick red">WARNING</div><div class="big">AVOID THESE <span class="r">SCAMS</span></div><div class="ftc" id="sc1"><div class="fq">“Honest employers, including the federal government, will <u>never ask you to pay to get a job</u>.”</div><div class="fs">— U.S. Federal Trade Commission, consumer.ftc.gov</div></div>` +
   `<div class="scr" id="sc2">${E("\u{1F6AB}")} Sends you money, then asks you to send part of it back <b>= SCAM</b></div><div class="scr" id="sc3">${E("\u{1F6AB}")} “Pay a fee to start” <b>= SCAM</b></div>`) +
  pg("plan", `<div class="kick">YOUR PLAN</div><div class="big">YOUR <span class="y">7-DAY</span> PLAN</div><div class="dps">${[["dp1", "DAY 1", "Make your 3 samples"], ["dp2", "DAY 2", "Post them + your one line"], ["dp3", "DAY 3\u20137", "10 new businesses a day + follow up"]].map(([id, d, t]) => `<div class="dp" id="${id}"><b>${d}</b><span>${t}</span></div>`).join("")}</div><div class="cost" id="dp4">ABOUT <b class="y2">50 BUSINESSES</b> IN ONE WEEK</div>`) +
  pg("bonus", `<div class="kick">BONUS</div><div class="big">GET <span class="y">MORE CLIENTS</span></div><div class="tcrow">${TC("bn1", E("⭐"), "Ask for a review", "Then post it")}${TC("bn2", E("\u{1F91D}"), "Ask for referrals", "“Who else needs this?”")}${TC("bn3", E("↔️"), "Before & after", "Old post next to your new one")}</div>`) +
  pg("recap", `<div class="kick">PART 1 RECAP</div><div class="big">YOUR <span class="y">₦0 / $0</span> PLAN</div><div class="rcp">${[["rc1", "\u{1F4F1}", "Phone"], ["rc2", "\u{1F916}", "Free AI"], ["rc3", "1️⃣", "One service"], ["rc4", "3️⃣", "Three samples"], ["rc5", "\u{1F51F}", "10 messages a day"]].map(([id, e, n]) => `<div class="rc" id="${id}">${E(e, 1.5)}<b>${n}</b></div>`).join("")}</div>` +
   `<div class="nxt" id="rc_next"><span>NEXT</span> PART 2: Make money with free ChatGPT</div>`) + `</div>`;
}
// ---------- phone scenes (text on the left, phone on the right) ----------
const BUB = (id, me, h) => `<div class="bub ${me ? "me" : "them"}" id="${id}">${h}</div>`;
function phWin() {
 const side = (k, kick, big, lis) => `<div class="pside" id="ps_${k}"><div class="kick">${kick}</div><div class="big2">${big}</div>${lis || ""}</div>`;
 const scr = (k, h) => `<div class="pscr" id="pp_${k}">${h}</div>`;
 const CAP = "Fresh out of the oven, made with love \u{1F35E} Nothing beats the smell of fresh bread in the morning. Come grab yours today!";
 const post = (id) => `<div class="post" id="${id}"><div class="phd"><span class="pav">SC</span><b>Sweet Crust Bakery</b></div><div class="pimg">${E("\u{1F956}\u{1F35E}\u{1F950}", 2.2)}<span class="ptag">Fresh daily</span></div><div class="pcap"><b>Sweet Crust Bakery</b> ${CAP}<div class="phs">#bakery #freshbread #smallbusiness</div></div></div>`;
 return `<div class="win sl" id="w_ph" style="left:0;top:0;width:1600px;height:1000px">` +
  side("chat", "EXAMPLE", "THE <span class='y'>MESSAGE</span>", `<div class="mtip" id="mt1">${E("✅")} Short and helpful</div><div class="mtip" id="mt2">${E("✅")} Free sample first</div><div class="mtip" id="mt3">${E("❌")} No begging, no long story</div>`) +
  side("post", "STEP 3", "SAMPLE <span class='y'>#1</span>", `<div class="mtip" id="po1">${E("\u{1F4F8}")} Clear photo, good light</div><div class="mtip" id="po2">${E("✍️")} AI caption, edited by you</div><div class="mtip" id="po3">#️⃣ A few hashtags</div>`) +
  side("status", "STEP 4", "POST IT <span class='y'>FREE</span>", `<div class="mtip" id="st1">${E("\u{1F4AC}")} WhatsApp status</div><div class="mtip" id="st2">${E("\u{1F465}")} Facebook</div><div class="mtip" id="st3">${E("\u{1F4F7}")} Instagram</div>`) +
  side("list", "STEP 5", "YOUR <span class='y'>LIST</span>", `<div class="mtip" id="ls1">${E("\u{1F4DD}")} Name + where you found them</div><div class="mtip" id="ls2">${E("\u{1F501}")} Follow up after 2 days</div>`) +
  side("follow", "STEP 6", "FOLLOW <span class='y'>UP</span>", `<div class="mtip" id="fu1">${E("\u{1F51F}")} 10 new businesses a day</div><div class="mtip" id="fu2">${E("\u{1F642}")} Ignored? That's normal</div>`) +
  `<div class="phone" id="phone"><div class="pnotch"></div><div class="pbar"><span>9:41</span><span>\u{1F4F6} 87%</span></div>` +
  scr("chat", `<div class="chd"><span class="cav">SC</span><div><b>Sweet Crust Bakery</b><i>Business account</i></div></div><div class="cbody">` +
   BUB("cb1", 1, "Hi, I love your shop! \u{1F60A} I made a free sample post for your business. Can I send it to you?") +
   BUB("cb2", 0, "Oh nice, yes please send it") +
   BUB("cb3", 1, `<div class="mini">${E("\u{1F956}\u{1F35E}", 1.4)}</div>Here it is! Photo + caption + hashtags, ready to post.`) +
   BUB("cb4", 0, "Wow, this looks good \u{1F525} How much for a week of posts?") +
   BUB("cb5", 1, "Happy to do 5 posts this week. Half before I start, half when I deliver \u{1F44D}") + `</div>`) +
  scr("post", post("pst")) +
  scr("status", `<div class="sthd"><b>Status</b><i>My status · just now</i></div><div class="stbar"><i></i></div>${post("pst2")}<div class="stline" id="st_line">I create social media posts for small businesses. Send me a message \u{1F4E9}</div>`) +
  scr("list", `<div class="nthd"><b>Notes</b><i>My first 10 businesses</i></div>${[["Sweet Crust Bakery", "Instagram · no captions"], ["Glow Salon", "Walk-in · Main St"], ["Mama T's Kitchen", "Facebook · blurry photos"], ["Ada's Fashion House", "Instagram · last post 2 months ago"], ["Fresh Fruits Corner", "Walk-in"], ["Kings Barbershop", "Facebook · no posts"], ["Bella Cakes", "Instagram"], ["Quick Print Shop", "Walk-in"], ["Green Leaf Restaurant", "Facebook"], ["Style Hub Boutique", "Instagram"]].map(([n, w], i) => `<div class="nt" id="nt${i + 1}"><span class="ntn">${i + 1}</span><div><b>${n}</b><i>${w}</i></div><span class="ntc" id="ntc${i + 1}">✓</span></div>`).join("")}`) +
  scr("follow", `<div class="chd"><span class="cav">GS</span><div><b>Glow Salon</b><i>Seen 2 days ago</i></div></div><div class="cbody">` +
   BUB("fb1", 1, "Hi, I love your salon! I made a free sample post for you. Can I send it?") +
   `<div class="seen" id="fb_seen">Seen · 2 days ago</div>` +
   BUB("fb2", 1, "Hi again \u{1F60A} just checking if you saw my message. Happy to make one free sample for you.") +
   BUB("fb3", 0, "Sorry, busy week! Yes, send it") + `</div>`) +
  `</div></div>`;
}
// ---------- the real ChatGPT screen (captured on the Windows capture PC, no login) ----------
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick">STEP 3</div><div class="big2">ASK <span class="y">FREE AI</span></div></div>` +
  `<div class="gpf" id="gp_frame"><img id="gp_img" src="gp/load.jpg"><div class="gpbox" id="gp_box"></div><div class="gpans" id="gp_ans"></div></div></div>`;
}
// ---------- side panel + presenter wrapper ----------
function side() {
 return `<div id="side"><div class="sdh"><span class="sdl">TM</span><div><b>TM DIAMOND</b><i>${TITLE}</i></div></div>` +
  `<div class="sdbox"><i>STEP</i><div class="sdn"><b id="sd_n">–</b><span id="sd_of">/ 7</span></div><div class="sdt" id="sd_t">Make money with $0</div></div>` +
  `<div class="sdbox sdup"><i>UP NEXT</i><div class="sdu" id="sd_u">#1 What you need</div></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "who says they have no money to start", badge: "\u{1F4AA} NO EXCUSE", bw: "excuse" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#128553;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + phWin() + gpWin();
 const sh = document.createElement("div"); sh.id = "shr"; sh.innerHTML = SHARE_HTML(); $("vp").appendChild(sh);
 const sd = document.createElement("div"); sd.innerHTML = side(); $("stage").appendChild(sd.firstChild);
 const pw = document.createElement("div"); pw.id = "presw"; $("stage").insertBefore(pw, $("pres")); pw.appendChild($("pres"));
}
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const TXP = ["need", "service", "show", "find", "paid", "scam", "plan", "bonus", "recap"];
const PHP = ["chat", "post", "status", "list", "follow"];
// reveal sets: key -> [prefix, count]
const REV = { nd: ["nd", 3], sv: ["sv_f", 3], svb: ["sv_b", 4], sh: ["sh", 3], fd: ["fd", 4], pd: ["pd", 5], sc: ["sc", 3], bn: ["bn", 3], rc: ["rc", 5], dp: ["dp", 3],
  mt: ["mt", 3], po: ["po", 3], st: ["st", 3], ls: ["ls", 2], fu: ["fu", 2], cb: ["cb", 5], fb: ["fb", 3], nt: ["nt", 10], ntc: ["ntc", 10] };
const SET0 = { tx: "need", ph: "chat", nd: "0", sv: "0", svb: "0", sh: "0", fd: "0", pd: "0", sc: "0", bn: "0", rc: "0", mt: "0", po: "0", st: "0", ls: "0", fu: "0",
  cb: "0", fb: "0", nt: "0", ntc: "0", gpx: "load", ndc: "0", svg: "0", shl: "0", rcn: "0", fseen: "0", stl: "0", dp: "0", dpc: "0" };
const SETF = {
 tx: v => TXP.forEach(k => VIS("tp_" + k, k === v)),
 ph: v => PHP.forEach(k => { VIS("pp_" + k, k === v); VIS("ps_" + k, k === v); }),
 ndc: v => $("nd_cost").classList.toggle("on", v === "1"), svg: v => $("sv_gap").classList.toggle("on", v === "1"),
 shl: v => { $("sh_line").classList.toggle("on", v === "1"); $("sh_same").classList.toggle("on", v === "2"); },
 rcn: v => $("rc_next").classList.toggle("on", v === "1"), fseen: v => $("fb_seen").classList.toggle("on", v === "1"),
 stl: v => $("st_line").classList.toggle("on", v === "1"), dpc: v => $("dp4").classList.toggle("on", v === "1"),
 gpx: () => {}
};
Object.entries(REV).forEach(([k, [pre, n]]) => { SETF[k] = v => { for (let i = 1; i <= n; i++) $(pre + i).classList.toggle("on", i <= +v); }; });
function evAt(k, t) { const L2 = EV.set[k] || []; let c = null; for (const e of L2) { if (e.t <= t) c = e; else break; } return c; }
const TYPEDN = 35, ANSN = 9;
let lastImg = "";
function CUSTOM(t) {
 $("tb").style.visibility = "hidden";
 { const hk = S.findIndex(s2 => s2.seg !== "hook"); const inHook = hk > 0 && t < S[hk].start - 0.3; $("ps_chat").style.opacity = inHook ? 0 : 1; }
 // real ChatGPT frames: load -> typing (frames spread between the "type" and "typed" events) -> answer streaming in
 { const e = evAt("gpx", t); let src = "gp/load.jpg";
   if (e && e.v === "type") { const L2 = EV.set.gpx, nx = L2[L2.indexOf(e) + 1], d = nx ? nx.t - e.t : 3; src = `gp/t${String(Math.min(TYPEDN - 1, Math.floor(clamp((t - e.t) / d) * TYPEDN))).padStart(2, "0")}.jpg`; }
   else if (e && e.v === "typed") src = `gp/t${TYPEDN - 1}.jpg`;
   else if (e && e.v === "ans") { src = `gp/a${Math.min(ANSN - 1, Math.floor((t - e.t) / 0.45))}.jpg`; }
   if (src !== lastImg) { $("gp_img").src = src; lastImg = src; } }
 // side panel: step n/7, its name, up next
 { const si = S.findIndex(s2 => t < s2.end + 0.25); const seg = (S[Math.max(0, si)] || S[S.length - 1]).seg; const m = SC.segs[seg] || {};
   const n = seg.startsWith("f") ? +seg.slice(1) : 0;
   const nTxt = n >= 1 && n <= 7 ? String(n) : (seg === "f8" ? "+" : (seg === "cta" ? "✓" : "–"));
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
