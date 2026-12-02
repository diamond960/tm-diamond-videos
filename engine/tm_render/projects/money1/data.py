def W(w, o=0.0, k=0): return {"w": w, "k": k, "o": o}
def B(o=0.0): return {"s": o}
SEGS = []
def seg(id, s, **kw): SEGS.append(dict(seg=id, s=s, **kw))
def S(el, v, at, **kw):
    d = {"k": "set", "el": el, "v": v, "at": at}
    d.update(kw)
    return d
def HL(els, at, d, cam=True):
    h = {"k": "hl", "els": els, "at": at, "d": d}
    if not cam: h["nocam"] = 1
    return h
def OP(w, at): return {"k": "open", "win": w, "at": at}
def CL(w, at): return {"k": "close", "win": w, "at": at}
def CARD(lb, t, at, d): return {"k": "card", "lb": lb, "t": t, "at": at, "d": d}
P = "pop"
def GP(name, a_type, a_typed, a_ans):
    """real ChatGPT capture set: start typing, finish typing, answer streams in"""
    return [S("gpx", name + "_type", a_type), S("gpx", name + "_typed", a_typed), S("gpx", name + "_ans", a_ans)]
def TO_GP(name, at):
    return [CL("tx", at), OP("gp", at), S("gpx", name + "_empty", at)]
def TO_TX(page, at):
    return [CL("gp", at), OP("tx", at), S("tx", page, at)]
HK = [{"y": 110, "h": '<span class="anton wh" style="font-size:120px">MAKE MONEY</span>', "t": 0},
      {"y": 240, "h": '<span class="anton yel" style="font-size:230px">WITH AI</span>', "t": 0.25},
      {"y": 510, "h": '<span class="serif" style="font-size:66px">no money · no experience</span>', "w": "money", "si": 0, "k": 1, "o": -0.1},
      {"y": 630, "h": '<span class="anton wh" style="font-size:86px">STAY FOR </span><span class="anton yel" style="font-size:86px">WAY #5</span>', "w": "stay", "si": 1, "o": -0.05}]
seg("hook", [
 ("i", "Five real ways to make money with free AI, and you don't need money or experience to start.", [
   S("gpx", "desc_ans", B(0.0))]),
 ("i", "I'll break each one down step by step. And stay for way number five, because it can keep paying you after you make it once.", [], 0.5),
], hw="gp", hc={"x": 800, "y": 500, "z": 0.8175, "z2": 0.86}, hbg=0.62, hk=HK,
   chips=["Descriptions", "Short clips", "Flyers", "CVs", "Digital products", "Pick yours", "3 rules"])
seg("f1", [
 ("t", "Way one: write product descriptions for online sellers.", [
   *TO_TX("w1", B(-0.35))], 0.3),
 ("x", "Instagram vendors and online shops need words that make people buy, but many of them only post a photo and a price.", [
   S("w1", "1", W("instagram", -0.1), snd=P)], 0.3),
 ("x", "Ask free AI for a first draft, like this.", [
   *TO_GP("desc", W("ask", -0.2)), *GP("desc", W("ask", 0.1), W("like", -0.1), W("this", 0.1))], 0.3),
 ("x", "In seconds, it writes: a little sparkle, a lot of style. Handmade with love, one bead at a time.", [
   HL(["gp_frame"], W("seconds", 0.0), 2.0, cam=False)], 0.3),
 ("x", "It's a good start, but it doesn't say the size, the colors or the price.", [], 0.3),
 ("x", "So fix it. Add the real size, the real colors and the price, and cut anything that isn't true.", [
   *TO_TX("w1", W("so", -0.2)), S("w1", "2", W("fix", -0.1), snd=P)], 0.3),
 ("x", "Offer a pack of five descriptions. Sellers with lots of products need this every week.", [
   S("w1", "3", W("offer", -0.1), snd=P)], 0.3),
 ("x", "To find sellers, search Instagram for things like shoes, bags or cakes in your city, and message the ones with short captions.", [
   HL(["w1c1"], W("search", -0.1), 3.0, cam=False)], 0.4),
], n=1, b1="WAY 1", name="Product descriptions")
seg("f2", [
 ("t", "Way two: edit short clips for creators.", [
   *TO_TX("w2", B(-0.35))], 0.3),
 ("x", "Podcasters, pastors, coaches and YouTubers record long videos, and they need short clips for every app.", [
   S("w2", "1", W("podcasters", -0.1), snd=P)], 0.3),
 ("x", "Free AI helps you write the first line that makes people stop scrolling. Ask it for hooks, like this.", [
   *TO_GP("hooks", W("free", -0.2)), *GP("hooks", W("helps", 0.0), W("ask", 0.0), W("hooks", 0.0))], 0.3),
 ("x", "It gives you three hooks, like: want to save more money without giving up the things you love?", [], 0.3),
 ("x", "Then cut the clip in a free editing app like CapCut, add captions, and check every word.", [
   *TO_TX("w2", W("add", -0.2)), S("w2", "2", W("add", 0.0), snd=P)], 0.3),
 ("x", "Edit three clips for free for one creator, and ask if they want a weekly package.", [
   S("w2", "3", W("edit", -0.1), snd=P)], 0.3),
 ("x", "Ask the creator which parts they want, and always get their permission before you post anything.", [
   HL(["w2c3"], W("permission", -0.2), 2.4, cam=False)], 0.4),
], n=2, b1="WAY 2", name="Short clips")
seg("f3", [
 ("t", "Way three: flyers for local businesses.", [
   *TO_TX("w3", B(-0.35))], 0.3),
 ("x", "Salons, churches, schools and shops need a new flyer for every sale and every event.", [
   S("w3", "1", W("salons", -0.1), snd=P)], 0.3),
 ("x", "Ask AI to write the text for you.", [
   *TO_GP("flyer", W("ask", -0.2)), *GP("flyer", W("ask", 0.1), W("for", 0.0), W("you", 0.1))], 0.3),
 ("x", "It writes a headline for you: Glow Salon Christmas special. Spread the Christmas glow.", [], 0.3),
 ("x", "Then open the free version of Canva, pick a flyer template, and paste the text in.", [
   *TO_TX("w3", W("pick", -0.2)), S("w3", "2", W("pick", 0.0), snd=P)], 0.3),
 ("x", "Change the colors to match the business, add their logo and phone number, and send it as a picture they can post.", [
   S("w3", "3", W("send", -0.1), snd=P)], 0.3),
 ("x", "Start with places you already know, like your own salon or your church, and show them one free flyer.", [
   HL(["w3c1"], W("start", -0.1), 3.0, cam=False)], 0.4),
], n=3, b1="WAY 3", name="Flyers")
seg("f4", [
 ("t", "Way four: help job seekers with their CVs.", [
   *TO_TX("w4", B(-0.35))], 0.3),
 ("x", "Lots of graduates have the skills, but their CV doesn't show it.", [
   S("w4", "1", W("graduates", -0.1), snd=P)], 0.3),
 ("x", "If this is helping you, subscribe, because Part 3 shows you how to make money online in Nigeria for free.", [
   CARD("SUBSCRIBE", "Part 3: make money online in Nigeria, for free", W("subscribe", -0.2), 3.0)], 0.3),
 ("x", "Now, paste their summary into ChatGPT and ask it to sound more professional.", [
   *TO_GP("cv", W("now", -0.2)), *GP("cv", W("paste", 0.0), W("ask", 0.0), W("sound", 0.0))], 0.3),
 ("x", "It turns one plain line into this: a motivated and hardworking graduate with a strong desire to build a successful career in sales.", [], 0.3),
 ("x", "Then check every detail with them. Never add a job, a degree or a skill they don't really have.", [
   *TO_TX("w4", W("never", -0.2)), S("w4", "2", W("never", 0.0), snd=P)], 0.3),
 ("x", "Keep it simple: one page, clear headings, and the most important skills at the top.", [
   HL(["w4c2"], W("keep", -0.1), 3.0, cam=False)], 0.3),
 ("x", "Offer a CV and a cover letter together, and ask happy clients to tell their friends.", [
   S("w4", "3", W("offer", -0.1), snd=P)], 0.4),
], n=4, b1="WAY 4", name="CVs")
seg("f5", [
 ("t", "Way five can keep paying you after you make it once: digital products.", [
   *TO_TX("w5", B(-0.35))], 0.3),
 ("x", "A digital product is something people download, like a budget planner, a recipe book or a study guide.", [
   S("w5", "1", W("download", -0.1), snd=P)], 0.3),
 ("x", "Ask AI for an outline, like this.", [
   *TO_GP("planner", W("ask", -0.2)), *GP("planner", W("ask", 0.1), W("like", -0.1), W("this", 0.1))], 0.3),
 ("x", "It gives you a title, a short description and a style for your product.", [], 0.3),
 ("x", "Build it in Canva, and save it as a PDF.", [
   *TO_TX("w5", W("canva", 0.0)), S("w5", "2", W("canva", 0.1), snd=P)], 0.3),
 ("x", "Then put it on a store like Selar or Gumroad. Both are free to start, and they take a fee only when you make a sale.", [
   S("w5", "3", W("store", -0.1), snd=P)], 0.3),
 ("x", "Start with something you know well. If you're good at budgeting, cooking or a school subject, that's your first product.", [
   HL(["w5c1"], W("start", -0.1), 3.0, cam=False)], 0.3),
 ("x", "Share it on your status and your social media every week, so new people keep seeing it.", [], 0.4),
], n=5, b1="WAY 5", name="Digital products")
seg("f6", [
 ("t", "Not sure which one to pick? Here's a quick way to choose.", [
   S("tx", "pick", B(-0.35))], 0.3),
 ("x", "If you like writing, start with product descriptions or CVs.", [
   S("pk", "1", W("writing", -0.1), snd=P)], 0.3),
 ("x", "If you like videos, start with short clips.", [
   S("pk", "2", W("videos", -0.1), snd=P)], 0.3),
 ("x", "If you like design, start with flyers.", [
   S("pk", "3", W("design", -0.1), snd=P)], 0.3),
 ("x", "And if you know a subject really well, start with a digital product.", [
   S("pk", "4", W("subject", -0.1), snd=P)], 0.4),
], n=6, b1="PICK ONE", name="Pick your way")
seg("f7", [
 ("t", "Before you start, three rules.", [
   S("tx", "rules", B(-0.35))], 0.3),
 ("x", "One: always check what AI writes. It can make mistakes, so you are the editor.", [
   S("ru", "1", W("one", -0.1), snd=P)], 0.3),
 ("x", "Two: never promise results you can't deliver.", [
   S("ru", "2", W("two", -0.1), snd=P)], 0.3),
 ("x", "Three: if anyone asks you to pay money to get paid, or to pay to start a job, it's a scam.", [
   S("ru", "3", W("three", -0.1), snd=P), HL(["ru3"], W("scam", -0.3), 2.0, cam=False)], 0.4),
], n=7, b1="3 RULES", name="3 rules")
seg("cta", [
 ("o", "So that's five ways: descriptions, clips, flyers, CVs and digital products. Pick one, and start today.", [
   S("tx", "recap", B(-0.3)), S("rc", "1", W("descriptions", -0.1), snd=P), S("rc", "2", W("clips", -0.1), snd=P), S("rc", "3", W("flyers", -0.1), snd=P),
   S("rc", "4", W("cvs", -0.1), snd=P), S("rc", "5", W("digital", -0.1), snd=P)], 0.3),
 ("o", "In Part 3, I'll show you how to make money online in Nigeria for free, with just your smartphone, and which apps are scams. Watch that one next.", [
   S("rcn", "1", W("part", -0.1), snd="ding")], 0.3),
 ("o", "Know someone who keeps saying AI will take their job? Send them this video. Now AI can work for them.", [], 0.35),
 ("o", "Save this, and follow {TM_diamond.|T M Diamond.}", []),
])
