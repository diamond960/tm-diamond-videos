// LANDSCAPE long video (1920x1080): Your first day on the IT help desk - 12 tickets, 12 commands.
const VPW = 1308, VPH = 816, VPFULL = { x: 800, y: 500, z: 0.8175 };
const WINS = { tx: "w_tx", gp: "w_gp" };
const WINPAGES = { tx: [null], gp: [null] };
const LIGHTWIN = new Set([]);
const FRAME = { tx: { x: 800, y: 500, z: 0.8175 }, gp: { x: 800, y: 500, z: 0.8175 } };
const WXI = ["Settings"];
const SELRX = /^zz_$/, ROWX = /^zz_$/;
const MAXZ = 1.25;
const pageShow = p => [p];
const E = c => `<span class="emo">${c}</span>`;
const Y = s => `<span class='y'>${s}</span>`;
const TK = [ // time, who, dept, face, what they say, tag
 ["9:00 AM", "David", "Sales", "\u{1F624}", "My PC is so slow. And yes, I already restarted it.", "SLOW PC"],
 ["9:20 AM", "Amina", "HR", "\u{1F937}", "Can you connect to my computer? It's the black one.", "REMOTE HELP"],
 ["10:10 AM", "Grace", "Accounting", "\u{1F629}", "I pressed print 14 times. Nothing came out!", "PRINTER"],
 ["10:40 AM", "Sarah", "Finance", "\u{1F512}", "It won't let me sign in. I KNOW my password is right.", "SIGN-IN"],
 ["11:15 AM", "Tunde", "Marketing", "\u{1F631}", "THE WEBSITE IS DOWN!!!", "WEBSITE"],
 ["11:50 AM", "Kemi", "Design", "\u{1F914}", "One site won't open. Everything else works.", "NETWORK"],
 ["12:30 PM", "Director's assistant", "Front office", "\u{1F6A8}", "The budget file is GONE. The meeting is in 5 minutes.", "LOST FILE"],
 ["1:45 PM", "Chidi", "Developer", "\u{1F9D1}\u200D\u{1F4BB}", "My app won't start: port 8080 is already in use.", "PORT"],
 ["2:20 PM", "Sarah", "Finance", "\u{1F645}", "I'm in! But this file says: Access denied.", "PERMISSIONS"],
 ["3:05 PM", "The new intern", "IT", "\u{1F62D}", "'python' is not recognized as an internal or external command.", "PATH"],
 ["3:50 PM", "The server team", "IT", "\u{1F4DC}", "The backup failed last night. Nobody knows why.", "LOG FILE"],
 ["4:40 PM", "Your boss", "The big office", "\u{1F454}", "Move everything from my old PC to the new one. Before 5.", "\u26A0\uFE0F DANGEROUS"]];
const B2 = { // slides: kicker, title, items [emoji, line, small]
 open: ["BEFORE YOU START", `OPEN ${Y("COMMAND PROMPT")}`, [["\u2328\uFE0F", "Windows + R", "Opens the Run box"], ["\u25B6\uFE0F", "Type cmd, press Enter", "Normal Command Prompt"], ["\u{1F6E1}\uFE0F", "Need to change something?", "Start → Command Prompt → Run as administrator"]]],
 b1: ["TICKET 1 · WHY IT WORKS", `RESTART vs ${Y("SHUT DOWN")}`, [["|", "The pipe", "Hands one command's result to the next"], ["1\uFE0F\u20E3", "One line, not a full page", "find keeps only the line you want"], ["\u{1F4A4}", "Shut down + Fast Startup", "Windows saves its core and loads it again"], ["\u{1F504}", "Restart", "The clean start"]]],
 b3: ["TICKET 3 · WHY IT WORKS", `THE PRINT ${Y("SPOOLER")}`, [["\u{1F5A8}\uFE0F", "A waiting line for print jobs", "Every document stands in it"], ["\u{1F6A7}", "One job jams", "Everyone behind it waits"], ["\u{1F6E1}\uFE0F", "Run as administrator", "net stop spooler → net start spooler"], ["\u{1F9F9}", "Still jammed? Empty the folder", "C:\\Windows\\System32\\spool\\PRINTERS"]]],
 b4: ["TICKET 4 · THE TRAP", `WHY WAS IT ${Y("OFF?")}`, [["\u270B", "Ask before you press Enter", "Accounts are switched off for a reason"], ["\u{1F6AA}", "People leave companies", "Their accounts get disabled"], ["\u{1F575}\uFE0F", "A nice voice is not proof", "Confirm with HR or your manager"], ["\u{1F3E2}", "Company network: add /domain", "net user sarah /domain"]]],
 b5: ["TICKET 5 · READ THE NUMBER", `WHAT IT ${Y("MEANS")}`, [["\u2705", "200 = the site is fine", "The problem is on your side"], ["\u{1F50D}", "404 = page not found", "The site works, that page doesn't"], ["\u{1F525}", "500, 502, 503 = server trouble", "It's them, not you"], ["\u{1F6AB}", "403 = you can't come in", "The site is refusing you"]]],
 b6: ["TICKET 6 · WHY IT WORKS", `THE INTERNET'S ${Y("PHONE BOOK")}`, [["\u{1F522}", "Every site has a number", "Computers don't know names"], ["\u{1F4D6}", "DNS server = phone book", "Name in, number out"], ["\u{1F310}", "Google (8.8.8.8) finds it…", "…but your own server doesn't?"], ["\u{1F3AF}", "Then your DNS is guilty", "Not the website"]]],
 b7: ["TICKET 7 · THE PARTS", `FIND ${Y("ANY FILE")}`, [["\u{1F4C2}", "/s", "Look inside every folder"], ["\u{1F4CD}", "/b", "Just show me the path"], ["\u{1F4C4}", "*.docx", "Every Word document on the PC"]]],
 b8: ["TICKET 8 · WHY IT WORKS", `WHAT'S A ${Y("PORT?")}`, [["\u{1F6AA}", "A numbered door", "Programs wait behind it"], ["1\uFE0F\u20E3", "One door, one program", "The second one gets an error"]]],
 b9: ["TICKET 9 · THE RULE", `LEAST ${Y("PRIVILEGE")}`, [["\u{1F511}", "F = full control", "R = read · M = modify"], ["\u2696\uFE0F", "Give only what they need", "Nothing more"], ["\u{1F4B5}", "The file is called payroll", "Should she see it at all?"], ["\u{1F64B}", "Ask the file's owner first", "Then grant"]]],
 b10: ["TICKET 10 · WHY IT WORKS", `WHAT IS ${Y("PATH?")}`, [["\u{1F4C1}", "Windows looks in certain folders", "Not the whole PC"], ["\u{1F4CB}", "That list is called PATH", "Not on the list = not recognized"], ["\u23F3", "set PATH is temporary", "Gone when you close the window"], ["\u{1F4CC}", "Keep it forever", "Start → environment variables → Path"]]],
 b11: ["TICKET 11 · THE PARTS", `READ LOGS ${Y("FAST")}`, [["\u{1F522}", "/n", "Shows the line numbers"], ["\u{1F520}", "/i", "Ignores CAPITAL letters"], ["\u{1F50E}", "failed · denied · timeout", "Try other words too"], ["\u{1F60E}", "400 lines → 3 lines", "You look like you read it all"]]],
 b12: ["TICKET 12 · DANGER", `<span class='r'>/MIR</span> = MIRROR`, [["\u{1FA9E}", "/MIR means mirror", "It is not a normal copy"], ["\u{1F46F}", "Makes both folders identical", "New folder = exact copy of the old one"], ["\u{1F5D1}\uFE0F", "Extra files get DELETED", "No Recycle Bin"], ["\u{1F6DF}", "/L = list only", "A rehearsal. Nothing is touched"]]],
 b12b: ["PRO TIP", `DON'T WAIT ${Y("ALL NIGHT")}`, [["\u{1F40C}", "Default: 1,000,000 tries", "30 seconds between each one"], ["2\uFE0F\u20E3", "/R:2", "Try twice"], ["5\uFE0F\u20E3", "/W:5", "Wait five seconds, then move on"]]]
};
const SPD = [["\u{1F5A8}\uFE0F", "Printer jammed?", "net stop / start spooler"], ["\u{1F4C4}", "Lost file?", "dir *name* /s /b"], ["\u{1F310}", "Site down?", "curl -I"], ["\u{1F6AA}", "Port in use?", "netstat -ano"], ["\u{1F4DC}", "Giant log?", "findstr /n /i"], ["\u{1F504}", "Really restarted?", "systeminfo | find"]];
const RC = [["systeminfo | find", "Last restart"], ["hostname · whoami", "Which PC, who"], ["net stop spooler", "Printer"], ["net user", "Accounts"], ["curl -I", "Site up?"], ["nslookup", "DNS"], ["dir /s /b", "Find files"], ["netstat -ano", "Ports"], ["icacls", "File access"], ["where", "PATH"], ["findstr /n /i", "Logs"], ["robocopy /E", "Copy"]];
const WALL = ["I restarted it!", "The black one", "Printed 14 times", "Can't sign in", "SITE IS DOWN!!", "One site fails", "File is GONE", "Port in use", "Access denied", "Not recognized", "Backup failed", "Move my files"];
const LI = (id, ic, a, b) => `<div class="li" id="${id}"><div class="lic">${ic === "|" ? "<b class='pip'>|</b>" : E(ic)}</div><div><b>${a}</b><i>${b}</i></div></div>`;
const TITLE = "IT HELP DESK · DAY 1";
const CMD = { t1: 'systeminfo | find "Boot Time"', t2a: "hostname", t2b: "whoami", t3a: "net stop spooler", t3b: "net start spooler", t4a: "net user sarah | more", t4b: "net user sarah /active:yes", t4c: 'net user sarah | find "active"',
 t5a: "curl -I https://www.microsoft.com", t5b: "curl -I …my-broken-shop.com", t6a: "nslookup youtube.com", t6b: "nslookup youtube.com 8.8.8.8", t7: "dir C:\\Users\\*budget* /s /b", t8a: "netstat -ano | findstr :8080", t8b: 'tasklist /fi "PID eq 5672"', t8c: "taskkill /pid 5672 /f",
 t9a: "icacls Shared\\payroll.xlsx", t9b: "icacls … /grant sarah:R", t9c: "icacls Shared\\payroll.xlsx", t10a: "python --version", t10b: "where python", t10c: "set PATH=%PATH%;C:\\Python", t10d: "where python", t10e: "python --version",
 t11a: "type server.log", t11b: 'findstr /n /i "error" server.log', t12a: "robocopy OldPC NewPC /E", t12b: "robocopy OldPC NewPC /MIR /L" };
function txWin() {
 const pg = (k, h) => `<div class="tpg" id="tp_${k}">${h}</div>`;
 return `<div class="win sl" id="w_tx" style="left:0;top:0;width:1600px;height:1000px">` +
  TK.map(([t, w, d, f, q, tag], i) => pg(`q${i + 1}`, `<div class="tkc${i === 11 ? " dng" : ""}"><div class="tkh"><b>TICKET #${i + 1}</b><span class="tkt">${tag}</span><i>${t}</i></div>` +
   `<div class="tkm"><div class="tka">${E(f)}</div><div><b>${w}</b><i>${d}</i></div><div class="tks">OPEN</div></div><div class="tkq">“${q}”</div></div>`)).join("") +
  Object.entries(B2).map(([k, [kick, big, items]]) => pg(k, `<div class="kick${k === "b12" || k === "b4" ? " red" : ""}">${kick}</div><div class="big">${big}</div><div class="lis">${items.map(([e, a, b], j) => LI(`${k}_${j + 1}`, e, a, b)).join("")}</div>`)).join("") +
  pg("wall", `<div class="wall">${TK.map(([t, w, d, f, q, tag], i) => `<div class="wl${i === 11 ? " wd" : ""}" id="wl_${i + 1}"><div class="wlh"><b>#${i + 1}</b><span>${tag}</span></div><div class="wlb">${E(f)}<i>${WALL[i]}</i></div></div>`).join("")}</div>`) +
  pg("score", `<div class="kick">LUNCH BREAK</div><div class="big">HOW MANY DID ${Y("YOU GET?")}</div><div class="lscr"><b>6</b><i>closed</i><span>/</span><b class="y">12</b><i>tickets</i></div><div class="scn">Write your score in the comments \u{1F447}</div>`) +
  pg("speed", `<div class="kick">5:00 PM</div><div class="big">SPEED ${Y("ROUND")}</div><div class="spd">${SPD.map(([e, a, b], j) => `<div class="sp"><div class="spq" id="speed_${2 * j + 1}">${E(e)}<b>${a}</b></div><div class="spa" id="speed_${2 * j + 2}">${b}</div></div>`).join("")}</div>`) +
  pg("recap", `<div class="kick">DAY 1 COMPLETE</div><div class="big">12 TICKETS ${Y("CLOSED")}</div><div class="rcg">${RC.map(([a, b], j) => `<div class="rci" id="rc_${j + 1}"><b>${a}</b><i>${b}</i></div>`).join("")}</div>` +
   `<div class="nxt" id="rc_bonus"><span>BONUS</span> any command | clip</div><div class="nxt n2" id="rc_next"><span>NEXT</span> How to get a remote job</div>`) + `</div>`;
}
const GPN = [...new Set(SCD.sents.flatMap(s => s.act.filter(a => a.k === "set" && a.el === "gpx").map(a => a.v)))];
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">TICKET 1</div><div class="cmdl" id="gp_head"></div></div>` +
  `<div class="gpf" id="gp_frame">${GPN.map(n => `<img class="gi" id="gi_${n}" src="gp/${n}.jpg">`).join("")}</div></div>`;
}
function side() {
 return `<div id="side"><div class="sdh"><span class="sdl">TM</span><div><b>TM DIAMOND</b><i>${TITLE}</i></div></div>` +
  `<div class="sdbox"><i>TICKETS CLOSED</i><div class="sdn"><b id="sd_n">0</b><span id="sd_of">/ 12</span></div><div class="sdt" id="sd_t"></div></div>` +
  `<div class="sdbox sdup"><i>TIME</i><div class="sdu" id="sd_u">8:59 AM</div></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "who “already restarted it”", badge: "\u{1F50E} PROOF", bw: "proof" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#128580;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + gpWin();
 const add = (id, h) => { const d = document.createElement("div"); d.id = id; d.innerHTML = h; $("vp").appendChild(d); };
 add("shr", SHARE_HTML()); add("qz", `<div class="qzt" id="qz_t">WHAT WOULD YOU TYPE?</div><div class="qzn" id="qz_n">3</div>`); add("stp", `<div class="stin">TICKET CLOSED \u2713</div>`);
 const sd = document.createElement("div"); sd.innerHTML = side(); $("stage").appendChild(sd.firstChild);
 const pw = document.createElement("div"); pw.id = "presw"; $("stage").insertBefore(pw, $("pres")); pw.appendChild($("pres"));
}
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const TXP = [...TK.map((_, i) => `q${i + 1}`), ...Object.keys(B2), "wall", "score", "speed", "recap"];
const REV = { speed: 12, rc: 12 }; Object.entries(B2).forEach(([k, v]) => REV[k] = v[2].length);
const SET0 = { tx: "q1", rcn: "0", gpx: GPN[0], done: "0", quiz: "0" }; Object.keys(REV).forEach(k => SET0[k] = "0");
const SETF = {
 tx: v => TXP.forEach(k => VIS("tp_" + k, k === v)),
 rcn: v => { $("rc_bonus").classList.toggle("on", +v >= 1); $("rc_next").classList.toggle("on", +v >= 2); },
 done: v => { $("sd_n").textContent = v; }, quiz: v => { if (v !== "0") $("qz_t").textContent = v === "1" ? "WHAT WOULD YOU TYPE?" : "GUESS WHAT HAPPENS"; },
 gpx: v => { const m = v.match(/^(t(\d+)[a-e]?)_/); if (m) { $("gp_kick").textContent = "TICKET " + m[2]; const c = CMD[m[1]] || ""; $("gp_head").textContent = c; $("gp_head").style.fontSize = Math.min(58, 1950 / c.length) + "px"; } }
};
Object.entries(REV).forEach(([k, n]) => { SETF[k] = v => { for (let i = 1; i <= n; i++) $(`${k}_${i}`).classList.toggle("on", i <= +v); }; });
function evAt(k, t) { const L2 = EV.set[k] || []; let c = null; for (const e of L2) { if (e.t <= t) c = e; else break; } return c; }
let lastImg = null;
function CUSTOM(t) {
 $("tb").style.visibility = "hidden";
 { const hk = S.findIndex(s2 => s2.seg !== "hook"), inHook = hk > 0 && t < S[hk].start - 0.3, q = inHook ? 1 : clamp(1 - (t - S[hk].start + 0.3) / 0.4);
   $("gp_frame").style.transformOrigin = "50% 50%";
   const e = evAt("gpx", t), age = e ? t - e.t : 0, z = 1 + 0.035 * clamp(age / 7);
   $("gp_frame").style.transform = q > 0 ? `scale(${1 + 0.12 * q})` : (e && /_z$/.test(e.v) && age < 0.3 ? `scale(${lerp(0.97, 1, eo(age / 0.3))})` : "none");
   document.querySelector(".gpk").style.opacity = 1 - q;
   const nm = e ? e.v : GPN[0]; if (nm !== lastImg) { if (lastImg) $("gi_" + lastImg).style.visibility = "hidden"; $("gi_" + nm).style.visibility = "inherit"; lastImg = nm; }
   $("gi_" + nm).style.transform = `scale(${z})`; }
 if (t < 24) TK.forEach((_, i) => { const a = clamp((t - 0.9 - i * 0.42) / 0.3), el = $("wl_" + (i + 1)); el.style.opacity = clamp(a * 2); const hot = i === 11 && t > 9 ? 1 + 0.05 * Math.sin(t * 7) : 1; el.style.transform = `scale(${lerp(0.5, 1, eback(a)) * hot})`; })
 { const e = evAt("done", t), a = e ? t - e.t : 99, q = a < 1.7 ? Math.min(clamp(a / 0.14), 1 - clamp((a - 1.45) / 0.25)) : 0; $("stp").style.opacity = q; $("stp").style.transform = `rotate(-7deg) scale(${lerp(1.7, 1, eo(clamp(a / 0.2)))})`;
   $("sd_n").style.transform = `scale(${1 + 0.35 * Math.max(0, 1 - a / 0.4)})`; }
 { const e = evAt("quiz", t), on = e && e.v !== "0", a = on ? t - e.t : 0; $("qz").style.opacity = on ? clamp(a / 0.15) : 0; if (on) { const nx = (EV.set.quiz || []).find(x => x.t > e.t), d = nx ? nx.t - e.t : 2.4, k = Math.min(2, Math.floor(3 * a / d)); $("qz_n").textContent = 3 - k; $("qz_n").style.transform = `scale(${1.25 - 0.25 * eo(((3 * a / d) % 1) / 0.4)})`; } }
 { const si = S.findIndex(s2 => t < s2.end + 0.25); const seg = (S[Math.max(0, si)] || S[S.length - 1]).seg; const m = SC.segs[seg] || {}; const n = seg.startsWith("f") ? +seg.slice(1) : 0;
   const tm = seg === "hook" ? "8:59 AM" : seg === "cta" ? "5:01 PM" : TK[n - 1][0]; if ($("sd_u").textContent !== tm) { $("sd_u").textContent = tm; $("sd_t").textContent = m.name || (seg === "cta" ? "Going home" : "12 people waiting"); } if (!$("sd_t").textContent) $("sd_t").textContent = "12 people waiting"; }
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F605}" : "\u{1F644}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
