# long/10 "Your first day on the IT help desk: 12 tickets, 12 commands" (landscape). Screens: captures/long10_02.
def W(w, o=0.0, k=0): return {"w": w, "k": k, "o": o}
def B(o=0.0): return {"s": o}
SEGS = []
def seg(id, s, **kw): SEGS.append(dict(seg=id, s=s, **kw))
def S(el, v, at, **kw):
    d = {"k": "set", "el": el, "v": v, "at": at}; d.update(kw); return d
def OP(w, at): return {"k": "open", "win": w, "at": at}
def CL(w, at): return {"k": "close", "win": w, "at": at}
def G(name, at, first=False):                      # a real screen; first=True also switches from the slides
    snd = "thock" if name.endswith("_r") or name.endswith("_z") else ("type" if name.endswith("_h") or name.endswith("_t") else "pop")
    a = [S("gpx", name, at, snd=snd)]
    return ([CL("tx", at), OP("gp", at)] + a) if first else a
def TX(page, at): return [CL("gp", at), OP("tx", at), S("tx", page, at)]
def C(k, n, at): return S(k, str(n), at, snd="pop")
def DONE(n, at): return S("done", str(n), at, snd="ding")
def TK(n): return [*TX(f"q{n}", B(-0.35))]
HK = [{"y": 70, "h": '<span class="anton wh" style="font-size:120px">YOUR FIRST DAY</span>', "t": 0},
      {"y": 205, "h": '<span class="anton yel" style="font-size:190px">IT HELP DESK</span>', "t": 0.35},
      {"y": 440, "h": '<span class="anton wh" style="font-size:92px">12 TICKETS.</span> <span class="anton yel" style="font-size:92px">0 TRAINING.</span>', "w": "twelve", "si": 0, "o": -0.05},
      {"y": 580, "h": '<span class="serif" style="font-size:60px">one of them deletes files…</span>', "w": "delete", "si": 1, "o": -0.1}]
seg("hook", [
 ("i", "It's your first day on the IT help desk. Nobody trained you, and twelve people are already waiting.", [S("gpx", "t8c_r", B(0.0))]),
 ("i", "One of them isn't telling you the truth. And one command can delete someone's files, if you add the wrong four characters.", [], 0.35),
 ("i", "All you have is Command Prompt. Let's see how many tickets you can solve before I do.", [], 0.5),
], hw="gp", hc={"x": 800, "y": 500, "z": 0.8175, "z2": 0.86}, hbg=0.62, hk=HK,
   chips=["Slow PC", "Who", "Printer", "Login", "Site", "DNS", "Lost", "Port", "Denied", "PATH", "Log", "Copy"])
seg("f1", [
 ("t", "Nine o'clock. Ticket one.", TK(1), 0.25),
 ("x", "David from Sales says his computer is crawling. And yes, he already restarted it.", [], 0.5),
 ("x", "Did he? Don't argue with him. Ask Windows.", [], 0.4),
 ("x", "Press Windows and R, type C M D, and press Enter. That's Command Prompt. For the tickets that change something, search for it in Start instead, and click Run as administrator.", [*TX("open", W("press", -0.2)), C("open", 1, W("windows", 0.0)), C("open", 2, W("enter", 0.0)), C("open", 3, W("administrator", 0.0))], 0.35),
 ("x", "Type {systeminfo,|system info,} then this straight line, called a pipe, then the word find, and Boot Time in quotes.", [*G("t1_h", W("type", -0.1), True), *G("t1_t", W("find", 0.0))], 0.3),
 ("x", "The pipe hands the result of the first command to the second one. So instead of a full page of details, you get one line.", [*TX("b1", W("pipe", -0.2)), C("b1", 1, W("pipe", 0.0)), C("b1", 2, W("one", 0.0))], 0.3),
 ("x", "And there it is. System Boot Time. The last time Windows really started.", [*G("t1_z", W("system", -0.3), True)], 0.4),
 ("x", "If David's screen says nine days ago, he didn't restart. But don't call him a liar yet.", [], 0.4),
 ("x", "Windows has a feature called Fast Startup. When you click Shut down, it saves the core of Windows, and loads the same thing back next time.", [*TX("b1", W("windows", -0.2)), C("b1", 3, W("shut", 0.0))], 0.3),
 ("x", "Only Restart gives you a clean start. So he turned it off and on again, and nothing was refreshed.", [C("b1", 4, W("restart", 0.0))], 0.3),
 ("x", "Tell him to click Restart. One ticket closed, and he thinks you can read minds.", [DONE(1, W("closed", 0.0))], 0.45),
], n=1, b1="9:00", name="“I already restarted it”")
seg("f2", [
 ("t", "Ticket two is Amina, from HR.", TK(2), 0.25),
 ("x", "She says: can you connect to my computer? You ask which one. She says: the black one.", [], 0.5),
 ("x", "So have her type {hostname.|host name.} That's the computer's real name on the network, the one you need to find it.", [*G("t2a_t", W("type", 0.0), True), *G("t2a_z", W("thats", -0.1))], 0.3),
 ("x", "Write it in the ticket too. When the next technician picks this up, they won't have to ask her all over again.", [], 0.3),
 ("x", "Then {whoami.|who am I.} One word, no spaces.", [*G("t2b_t", W("who", -0.1))], 0.3),
 ("x", "Before the backslash is the computer or the company network. After it is the account she's signed in with.", [*G("t2b_z", W("before", -0.1))], 0.3),
 ("x", "Remember this one. A lot of access problems are just people signed in with the wrong account.", [DONE(2, W("wrong", 0.3))], 0.45),
], n=2, b1="9:20", name="“Which computer is mine?”")
seg("f3", [
 ("t", "Ten past ten. Ticket three. The printer. It's always the printer.", TK(3), 0.3),
 ("x", "Grace pressed print fourteen times, and nothing came out.", [], 0.3),
 ("x", "What would you type? Three. Two. One.", [S("quiz", "1", W("what", 0.0), snd="pop"), S("quiz", "0", W("one", 0.45))], 0.4),
 ("x", "Windows keeps print jobs in a waiting line, called the print spooler. If one job jams, everyone behind it waits.", [*TX("b3", W("windows", -0.2)), C("b3", 1, W("spooler", 0.0)), C("b3", 2, W("jams", 0.0))], 0.3),
 ("x", "So open Command Prompt as administrator, and type {net stop spooler.|net stop spooler.}", [C("b3", 3, W("administrator", 0.0)), *G("t3a_t", W("net", -0.2), True)], 0.3),
 ("x", "Stopped. Now {net start spooler.|net start spooler.}", [*G("t3a_r", W("stopped", -0.1)), *G("t3b_t", W("net", -0.1))], 0.3),
 ("x", "Started successfully. The waiting line is moving again.", [*G("t3b_z", W("started", -0.2))], 0.3),
 ("x", "Still jammed? Stop it again, empty the folder called PRINTERS, inside System 32, spool, and then start it.", [*TX("b3", W("still", -0.2)), C("b3", 4, W("empty", 0.0))], 0.3),
 ("x", "And warn Grace. She's about to get all fourteen copies.", [DONE(3, W("fourteen", 0.2))], 0.5),
], n=3, b1="10:10", name="The printer is stuck")
seg("f4", [
 ("t", "Ticket four. This one's a trap.", TK(4), 0.35),
 ("x", "Sarah can't sign in, and she's sure her password is right.", [], 0.3),
 ("x", "Type {net user,|net user,} then her username. I'm adding pipe, more, so it stops after one page.", [*G("t4a_t", W("type", -0.1), True), *G("t4a_r", W("stops", -0.1))], 0.3),
 ("x", "Look at this line. Account active: No. Her password was never the problem. The account is switched off.", [*G("t4a_z", W("look", -0.1))], 0.3),
 ("x", "You can turn it on with {net user sarah /active:yes.|net user Sarah, slash active, colon, yes.} Check again, and now it says Yes.", [*G("t4b_t", W("net", -0.2)), *G("t4c_z", W("check", 0.0))], 0.3),
 ("x", "But here's the trap. Before you press Enter, ask why it was off.", [*TX("b4", W("but", -0.2)), C("b4", 1, W("why", 0.0))], 0.3),
 ("x", "Companies switch off accounts when someone leaves. If you turn it back on because somebody asked nicely, you may have just let a stranger in.", [C("b4", 2, W("leaves", 0.0)), C("b4", 3, W("stranger", 0.0))], 0.3),
 ("x", "So confirm with HR or your manager first. On a company network, add slash domain to check the company account, not just this PC.", [C("b4", 4, W("domain", 0.0)), DONE(4, W("pc", 0.2))], 0.5),
], n=4, b1="10:40", name="Sarah can't sign in")
seg("f5", [
 ("t", "Eleven fifteen. Everyone's shouting. The website is down!", TK(5), 0.35),
 ("x", "Is it down for everybody, or just for Tunde? One line tells you.", [], 0.3),
 ("x", "Type {curl -I|curl, dash capital I,} and the address. It's already built into Windows.", [*G("t5a_t", W("type", -0.1), True)], 0.3),
 ("x", "You don't get the page. You get the website's reply, and the number is what matters.", [*G("t5a_z", W("you", -0.1))], 0.3),
 ("x", "[200|Two hundred] means the site is fine. [404|Four oh four] means that page doesn't exist. And anything that starts with [5|five] means the server itself is in trouble.", [*TX("b5", W("two", -0.2)), C("b5", 1, W("fine", 0.0)), C("b5", 2, W("exist", 0.0)), C("b5", 3, W("server", 0.0))], 0.3),
 ("x", "You may also meet [403.|four oh three.] That's the site saying: I know you're here, and you can't come in.", [C("b5", 4, W("four", 0.0))], 0.3),
 ("x", "So this one says two hundred. The site is up. The problem is on Tunde's side.", [*G("t5a_z", W("so", -0.1), True)], 0.35),
 ("x", "But sometimes you see this instead: could not resolve host. That's a different monster, and it's your next ticket.", [*G("t5b_z", W("could", -0.3)), DONE(5, W("next", 0.0))], 0.5),
], n=5, b1="11:15", name="“The website is down!”")
seg("f6", [
 ("t", "Ticket six. One site won't open. Every other site works.", TK(6), 0.35),
 ("x", "Computers don't know names. They need a number for every website, and a DNS server is the phone book that gives it to them.", [*TX("b6", W("computers", -0.2)), C("b6", 1, W("number", 0.0)), C("b6", 2, W("phone", 0.0))], 0.3),
 ("x", "So ask the phone book. Type {nslookup,|N S lookup,} then the site.", [*G("t6a_t", W("type", -0.1), True), *G("t6a_r", W("site", 0.35))], 0.3),
 ("x", "The top tells you which server answered. Below it are the site's addresses. If you get addresses, the name works.", [*G("t6a_z", W("top", -0.1))], 0.3),
 ("x", "Here's the part most beginners miss. Add [8.8.8.8|eight, eight, eight, eight] at the end, and you're asking Google's phone book instead.", [*G("t6b_t", W("add", -0.1)), *G("t6b_z", W("googles", -0.2))], 0.3),
 ("x", "If Google finds the site and your own server doesn't, you've found the guilty one. It's your DNS, not the website.", [*TX("b6", W("if", -0.2)), C("b6", 3, W("google", 0.0)), C("b6", 4, W("guilty", 0.0))], 0.35),
 ("x", "The quick fix is to clear the old answers with {ipconfig /flushdns.|I P config, slash flush D N S.} And if it keeps happening, change the DNS server in your network settings, or tell the network team. You have proof.", [DONE(6, W("proof", 0.0))], 0.5),
], n=6, b1="11:50", name="One site won't open")
seg("f7", [
 ("t", "Halfway. Be honest, how many did you get?", [*TX("score", B(-0.35))], 0.35),
 ("x", "Write your score in the comments, and subscribe if you've learned even one. Because the afternoon gets worse.", [], 0.45),
 ("x", "Twelve thirty. The director's assistant is standing at your desk. The budget file is gone, and the meeting starts in five minutes.", [*TX("q7", W("twelve", -0.3))], 0.4),
 ("x", "She only remembers one word. Budget. That's enough.", [], 0.3),
 ("x", "Type {dir,|dir,} the folder to search, then star, budget, star. The stars mean anything can come before it, and anything can come after.", [*G("t7_h", W("type", -0.1), True), *G("t7_t", W("star", 0.0))], 0.3),
 ("x", "Slash S means look inside every folder. Slash B means just show me the path.", [*TX("b7", W("slash", -0.2)), C("b7", 1, W("slash", 0.0)), C("b7", 2, W("b", 0.0))], 0.3),
 ("x", "And here's a trick. Search for star dot docx, and you get every Word document on the PC, in one list.", [C("b7", 3, W("trick", 0.0))], 0.3),
 ("x", "It can take a minute, so breathe.", [], 0.5),
 ("x", "Found it. Public Documents, in a folder called Old, then [2024.|twenty twenty four.] Somebody had moved it.", [*G("t7_z", W("found", -0.2), True), DONE(7, W("somebody", 0.0))], 0.5),
], n=7, b1="12:30", name="The lost budget file")
seg("f8", [
 ("t", "Ticket eight is a detective story.", TK(8), 0.3),
 ("x", "A developer can't start his app. It says port [8080|eighty eighty] is already in use. By what? It doesn't say.", [], 0.4),
 ("x", "A port is like a numbered door on a computer. Only one program can normally wait behind each door.", [*TX("b8", W("a", -0.2)), C("b8", 1, W("door", 0.0)), C("b8", 2, W("one", 0.0))], 0.3),
 ("x", "First clue: {netstat -ano,|net stat, dash A N O,} pipe, {findstr,|find S T R,} and the port.", [*G("t8a_t", W("first", -0.1), True)], 0.3),
 ("x", "See the number at the end? That's the process ID. It's the program's badge number.", [*G("t8a_z", W("see", -0.1))], 0.3),
 ("x", "And if nothing shows up at all, the door is free, and the problem is inside his app.", [], 0.3),
 ("x", "Second clue: ask {tasklist|task list} who's wearing that badge.", [*G("t8b_t", W("second", -0.1))], 0.3),
 ("x", "Python. An old test server that somebody forgot to close.", [*G("t8b_z", W("python", -0.2))], 0.35),
 ("x", "Now end it by its number with {taskkill.|task kill.} But only when you know what it is, because unsaved work goes with it.", [*G("t8c_t", W("now", -0.1)), *G("t8c_z", W("but", -0.1)), DONE(8, W("unsaved", 0.2))], 0.5),
], n=8, b1="1:45", name="Who's using port 8080?")
seg("f9", [
 ("t", "Two twenty. Sarah's back. Access denied.", TK(9), 0.35),
 ("x", "She can sign in now, but one file won't open. So, who's allowed to open it?", [], 0.3),
 ("x", "Type {icacls,|I cackles,} then the file. It prints the guest list.", [*G("t9a_t", W("type", -0.1), True), *G("t9a_z", W("guest", -0.2))], 0.3),
 ("x", "Only Administrators, with F, for full control. Sarah isn't on the list.", [], 0.3),
 ("x", "To add her, type slash grant, her name, colon, R. R means read only.", [*G("t9b_t", W("type", -0.1))], 0.3),
 ("x", "You'll also see M, for modify. That means they can change the file, and delete it too. So don't hand out M just because it's faster.", [], 0.3),
 ("x", "Run it again. There she is.", [*G("t9c_z", W("there", -0.2))], 0.35),
 ("x", "Why not give her full control? Because of a rule you'll hear in every IT job. Least privilege. Give people what they need, and nothing more.", [*TX("b9", W("why", -0.2)), C("b9", 1, W("full", 0.0)), C("b9", 2, W("least", 0.0))], 0.3),
 ("x", "And did you notice the file name? Payroll. So the right answer is: ask whoever owns that file before you grant anything.", [C("b9", 3, W("payroll", 0.0)), C("b9", 4, W("ask", 0.0)), DONE(9, W("anything", 0.0))], 0.5),
], n=9, b1="2:20", name="Access denied")
seg("f10", [
 ("t", "Five past three. The new intern.", TK(10), 0.3),
 ("x", "He installed Python, he typed Python, and Windows says: not recognized as an internal or external command.", [*G("t10a_z", W("windows", -0.1), True)], 0.35),
 ("x", "Every IT student meets this error. And most of them install it again, three more times. Don't.", [], 0.35),
 ("x", "Windows only looks in certain folders for programs. That list of folders is called the [PATH.|path.]", [*TX("b10", W("windows", -0.2)), C("b10", 1, W("certain", 0.0)), C("b10", 2, W("path", 0.0))], 0.3),
 ("x", "Type {where python.|where python.} If it can't find it, the program isn't on the list.", [*G("t10b_t", W("type", -0.1), True), *G("t10b_z", W("if", -0.1))], 0.3),
 ("x", "So add its folder. Now ask again, and Windows knows exactly where it is.", [*G("t10c_t", W("add", -0.1)), *G("t10d_z", W("ask", 0.0))], 0.3),
 ("x", "And Python answers.", [*G("t10e_z", W("python", -0.2))], 0.3),
 ("x", "One warning. This way only lasts until you close the window. To keep it, search Start for environment variables, and edit Path there.", [*TX("b10", W("one", -0.2)), C("b10", 3, W("close", 0.0)), C("b10", 4, W("environment", 0.0)), DONE(10, W("there", 0.2))], 0.5),
], n=10, b1="3:05", name="“Not recognized…”")
seg("f11", [
 ("t", "Ten to four. The backup failed, and nobody knows why.", TK(11), 0.35),
 ("x", "The answer is somewhere in this log. Four hundred lines. Want to read it?", [*G("t11a_r", W("somewhere", -0.2), True)], 0.4),
 ("x", "Me neither. Type {findstr,|find S T R,} slash N, slash I, the word error, and the file name.", [*G("t11b_t", W("type", -0.1))], 0.3),
 ("x", "Slash N gives you the line numbers. Slash I ignores capital letters, so you catch every version of the word.", [*TX("b11", W("slash", -0.2)), C("b11", 1, W("numbers", 0.0)), C("b11", 2, W("ignores", 0.0))], 0.3),
 ("x", "Four hundred lines become three. And now read them like a story.", [*G("t11b_r", W("four", -0.2), True)], 0.3),
 ("x", "The database dropped. Then drive D ran out of space. And then the backup didn't finish. Your problem is a full disk.", [*G("t11b_z", W("drive", -0.2)), DONE(11, W("full", 0.0))], 0.35),
 ("x", "Try it with other words too, like failed, denied, or timeout. This one command makes you look like you've read the whole thing.", [*TX("b11", W("try", -0.2)), C("b11", 3, W("failed", 0.0)), C("b11", 4, W("command", 0.0))], 0.5),
], n=11, b1="3:50", name="400 lines, 1 answer")
seg("f12", [
 ("t", "Four forty. The last ticket. And this is the dangerous one.", TK(12), 0.4),
 ("x", "Your boss has a new PC. Move everything over before five. Sounds easy, right?", [], 0.35),
 ("x", "Type {robocopy,|robo copy,} the old folder, the new folder, and slash E. That copies every folder inside, even the empty ones.", [*G("t12a_t", W("type", -0.1), True), *G("t12a_r", W("copies", 0.0))], 0.3),
 ("x", "Look at the summary. Nine files copied, zero failed. That's how you prove the job is done.", [*G("t12a_z", W("look", -0.1))], 0.35),
 ("x", "Now, the four characters I warned you about. Slash M I R. It means mirror.", [*TX("b12", W("now", -0.2)), C("b12", 1, W("mirror", 0.0))], 0.35),
 ("x", "Mirror makes the new folder identical to the old one. So any file that exists only in the new folder gets deleted. No recycle bin. Gone.", [C("b12", 2, W("identical", 0.0)), C("b12", 3, W("deleted", 0.0))], 0.4),
 ("x", "Your boss saved his resume on the new PC this morning. Guess what happens.", [S("quiz", "2", W("guess", 0.0), snd="pop"), S("quiz", "0", W("happens", 0.6))], 0.5),
 ("x", "So here's what professionals do. They add slash L. List only. Robocopy shows what it would do, and touches nothing.", [C("b12", 4, W("list", 0.0)), *G("t12b_t", W("shows", -0.2), True)], 0.3),
 ("x", "And there it is. Extra file: resume dot docx. That's the file mirror would have deleted.", [*G("t12b_z", W("extra", -0.4))], 0.35),
 ("x", "Rehearse first, then run it. That one habit can save your job.", [DONE(12, W("save", 0.0))], 0.4),
 ("x", "One more thing. If a file is open, robocopy keeps trying a million times, and waits thirty seconds each time. So add slash R colon two, and slash W colon five. Two tries, five seconds, then move on.", [*TX("b12b", W("one", -0.2)), C("b12b", 1, W("million", 0.0)), C("b12b", 2, W("two", 0.0)), C("b12b", 3, W("five", 0.0))], 0.45),
 ("x", "Five o'clock. Speed round. Say the command before I do.", [*TX("speed", W("speed", -0.2))], 0.4),
 ("x", "Printer jammed? Stop and start the spooler.", [C("speed", 1, W("printer", 0.0)), C("speed", 2, W("stop", 0.0))], 0.3),
 ("x", "Lost file? Dir, with the stars.", [C("speed", 3, W("lost", 0.0)), C("speed", 4, W("dir", 0.0))], 0.3),
 ("x", "Is the site down? Curl.", [C("speed", 5, W("site", 0.0)), C("speed", 6, W("curl", 0.0))], 0.3),
 ("x", "Port in use? Netstat.", [C("speed", 7, W("port", 0.0)), C("speed", 8, W("netstat", 0.0))], 0.3),
 ("x", "Giant log? [Findstr.|Find S T R.]", [C("speed", 9, W("giant", 0.0)), C("speed", 10, W("find", 0.0))], 0.3),
 ("x", "And did he really restart? Boot time.", [C("speed", 11, W("did", 0.0)), C("speed", 12, W("boot", 0.0))], 0.5),
], n=12, b1="4:40", name="The dangerous one")
seg("cta", [
 ("o", "Twelve tickets, one day, and you never left Command Prompt. And one bonus for tomorrow. Put pipe, clip, after any command, and the answer is copied, ready to paste into your ticket.", [*TX("recap", B(-0.3)), S("rc", "6", W("twelve", 0.2), snd="pop"), S("rc", "12", W("never", 0.0), snd="pop"), S("rcn", "1", W("bonus", 0.0), snd="ding")], 0.4),
 ("o", "Only use these on computers you're allowed to work on. In my next video, I'll show you how to get a remote job, step by step, without paying anyone.", [S("rcn", "2", W("next", -0.1), snd="pop")], 0.35),
 ("o", "Know someone who always says they already restarted it? Send them this video. We have proof now.", [], 0.35),
 ("o", "Save this, and follow {TM_diamond.|T M Diamond.}", []),
])
