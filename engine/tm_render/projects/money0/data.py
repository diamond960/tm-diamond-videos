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
HK = [{"y": 120, "h": '<span class="anton wh" style="font-size:120px">MAKE MONEY</span>', "t": 0},
      {"y": 250, "h": '<span class="anton yel" style="font-size:230px">WITH $0</span>', "t": 0.25},
      {"y": 520, "h": '<span class="serif" style="font-size:66px">just your phone + free AI</span>', "w": "phone", "si": 0, "o": -0.05},
      {"y": 640, "h": '<span class="anton wh" style="font-size:86px">STAY FOR </span><span class="anton yel" style="font-size:86px">STEP 6</span>', "w": "stay", "si": 1, "o": -0.05}]
seg("hook", [
 ("i", "No money, no skills, no laptop? You can still start making money online this week, with just your phone.", [
   S("cb", "1", W("money", 0.0, k=0)), S("cb", "2", W("skills", 0.0)), S("cb", "3", W("laptop", 0.0)),
   S("cb", "4", W("making", 0.0)), S("cb", "5", W("week", 0.0))]),
 ("i", "I'll show you one real method, step by step, using free AI. And stay for step six, because one short message decides if anyone pays you.", [], 0.5),
], hw="ph", hc={"x": 800, "y": 500, "z": 0.8175, "z2": 0.86}, hbg=0.5, hk=HK,
   chips=["What you need", "One service", "3 samples", "Show it", "Find 10", "The message", "Get paid", "7-day plan", "Bonus"])
seg("f1", [
 ("t", "Step one: what you need. And it costs zero naira and zero dollars.", [
   CL("ph", B(-0.4)), OP("tx", B(-0.35)), S("tx", "need", B(-0.35))], 0.3),
 ("x", "You need a phone, some internet data, and free apps.", [
   S("nd", "1", W("phone", -0.1), snd=P), S("nd", "2", W("internet", -0.1), snd=P), S("nd", "3", W("free", -0.1), snd=P)], 0.3),
 ("x", "ChatGPT is free to use, and apps like Canva and CapCut have free versions for making posts and short videos.", [
   HL(["nd3"], W("chatgpt", -0.1), 3.2, cam=False)], 0.3),
 ("x", "That's all. No course to buy, no starter fee, and no fancy laptop.", [
   S("ndc", "1", W("thats", 0.0), snd="ding")], 0.3),
 ("x", "If anyone tells you to pay before you can start, keep your money in your pocket.", [
   CARD("WARNING", "Never pay a fee just to start", W("pay", -0.2), 2.6)], 0.4),
], n=1, b1="STEP 1", name="What you need")
seg("f2", [
 ("t", "Step two: pick one service that businesses already pay for.", [
   S("tx", "service", B(-0.35))], 0.3),
 ("x", "Not ten things. Just one.", [], 0.3),
 ("x", "The easiest one with a phone is social media posts for small businesses: a good photo, a short caption, and a few hashtags.", [
   S("sv", "1", W("photo", -0.1), snd=P), S("sv", "2", W("caption", -0.1), snd=P), S("sv", "3", W("hashtags", -0.1), snd=P)], 0.3),
 ("x", "Think about the shops, salons, food sellers and fashion designers near you.", [
   S("svb", "1", W("shops", -0.1), snd=P), S("svb", "2", W("salons", -0.1), snd=P), S("svb", "3", W("food", -0.1), snd=P), S("svb", "4", W("fashion", -0.1), snd=P)], 0.3),
 ("x", "They need fresh posts every week to get customers, but most of them are too busy running the business.", [
   S("svg", "1", W("busy", -0.15))], 0.3),
 ("x", "That's the gap you fill. AI writes the first draft fast, and your job is to make it good.", [
   HL(["sv_gap"], W("gap", -0.1), 2.6, cam=False)], 0.4),
], n=2, b1="STEP 2", name="Pick one service")
seg("f3", [
 ("t", "Step three: make three samples, before anyone pays you.", [
   CL("tx", B(-0.4)), OP("gp", B(-0.35)), S("gpx", "load", B(-0.35))], 0.3),
 ("x", "Open ChatGPT and type a simple request, like this one.", [
   S("gpx", "type", W("type", 0.0))], 0.2),
 ("x", "Write three short Instagram captions for a small bakery selling fresh bread.", [
   S("gpx", "typed", W("bread", 0.3))], 0.3),
 ("x", "In a few seconds, you get three captions.", [
   S("gpx", "ans", W("few", -0.2)), HL(["gp_frame"], W("three", 0.2), 2.0, cam=False)], 0.3),
 ("x", "Now make it yours. Pick the best one, change the words so it sounds like a real person, and fix anything that's wrong.", [
   CL("gp", W("pick", -0.2)), OP("ph", W("pick", -0.15)), S("ph", "post", W("pick", -0.15)), S("po", "2", W("change", -0.1), snd=P)], 0.3),
 ("x", "Then take a clear photo with your phone, in good light, and put the caption under it.", [
   S("po", "1", W("photo", -0.1), snd=P)], 0.3),
 ("x", "Here's a quick photo tip: stand near a window, wipe your camera lens, and keep the background clean.", [
   CARD("PHOTO TIP", "Window light · clean lens · clean background", W("window", -0.2), 3.0)], 0.3),
 ("x", "Add a few hashtags, and that's sample number one.", [
   S("po", "3", W("hashtags", -0.1), snd=P), HL(["pst"], W("sample", -0.1), 1.6, cam=False)], 0.3),
 ("x", "Do the same for a salon and a food seller, and now you have three samples to show.", [], 0.4),
], n=3, b1="STEP 3", name="Make 3 samples")
seg("f4", [
 ("t", "Step four: show your samples where people can see them, for free.", [
   S("ph", "status", B(-0.35))], 0.3),
 ("x", "Post them on your WhatsApp status, your Facebook, and your Instagram.", [
   S("st", "1", W("whatsapp", -0.1), snd=P), S("st", "2", W("facebook", -0.1), snd=P), S("st", "3", W("instagram", -0.1), snd=P)], 0.3),
 ("x", "Add one clear line, like this: I create social media posts for small businesses. Send me a message.", [
   S("stl", "1", W("create", -0.2), snd=P), HL(["st_line"], W("create", 0.0), 3.4, cam=False)], 0.3),
 ("x", "Use the same name and the same photo on every app, so people know it's really you.", [
   CL("ph", W("same", -0.3)), OP("tx", W("same", -0.25)), S("tx", "show", W("same", -0.25)), S("sh", "3", W("same", -0.25)), S("shl", "2", W("same", 0.1))], 0.3),
 ("x", "This is your free shop window, and it costs you nothing.", [
   S("shl", "1", W("shop", -0.2))], 0.4),
 ("x", "If this is helping you, subscribe, because Part 2 shows you more ways to make money with free ChatGPT.", [
   CARD("SUBSCRIBE", "Part 2: make money with free ChatGPT", W("subscribe", -0.2), 3.0)], 0.3),
 ("x", "Now, step five. This is where most people give up.", [], 0.4),
], n=4, b1="STEP 4", name="Show your work")
seg("f5", [
 ("t", "Step five: find your first ten businesses.", [
   S("tx", "find", B(-0.35))], 0.3),
 ("x", "Walk around your area, or search Instagram and Facebook for small businesses near you.", [
   S("fd", "1", W("walk", -0.1), snd=P), S("fd", "2", W("search", -0.1), snd=P)], 0.3),
 ("x", "Look for pages that rarely post, or use blurry photos with no captions.", [
   S("fd", "3", W("look", -0.1), snd=P)], 0.3),
 ("x", "Those are your best customers, because they need you the most.", [
   HL(["fd3"], W("best", -0.1), 2.2, cam=False)], 0.3),
 ("x", "Write their names in a simple list on your phone, so you can follow up.", [
   CL("tx", W("write", -0.3)), OP("ph", W("write", -0.25)), S("ph", "list", W("write", -0.25)), S("ls", "1", W("names", -0.1)),
   S("nt", "3", W("names", 0.0)), S("nt", "6", W("simple", 0.0)), S("nt", "10", W("phone", 0.0)), S("ls", "2", W("follow", -0.1), snd=P)], 0.4),
], n=5, b1="STEP 5", name="Find 10 businesses")
seg("f6", [
 ("t", "Step six: the message. This is the one I promised.", [
   S("ph", "chat", B(-0.35)), S("cb", "0", B(-0.35))], 0.3),
 ("x", "Don't beg, and don't send a long story. Send something short and helpful, like this.", [
   S("mt", "3", W("dont", -0.1), snd=P), S("mt", "1", W("short", -0.1)), S("mt", "2", W("helpful", 0.0))], 0.2),
 ("x", "Hi, I love your shop. I made a free sample post for your business. Can I send it to you?", [
   S("cb", "1", W("hi", -0.1), snd=P), HL(["cb1"], W("hi", 0.0), 4.0)], 0.3),
 ("x", "When they say yes, send the sample.", [
   S("cb", "2", W("yes", -0.1), snd=P), S("cb", "3", W("sample", -0.1), snd=P)], 0.3),
 ("x", "If they like it, offer to handle one week of posts for a small price.", [
   S("cb", "4", W("like", -0.1), snd=P), S("cb", "5", W("week", -0.1), snd=P)], 0.3),
 ("x", "Some people will ignore you. That's normal.", [
   S("ph", "follow", W("some", -0.2)), S("fb", "1", W("some", -0.15)), S("fseen", "1", W("ignore", -0.1)), S("fu", "2", W("normal", -0.1), snd=P)], 0.2),
 ("x", "Follow up after two days with one friendly line, like this.", [
   S("fb", "2", W("friendly", -0.2), snd=P), HL(["fb2"], W("like", -0.1), 2.0)], 0.3),
 ("x", "And message ten new businesses every day. The more you send, the more yeses you get.", [
   S("fb", "3", W("ten", -0.1), snd=P), S("fu", "1", W("ten", 0.0))], 0.4),
], n=6, b1="STEP 6", name="The message")
seg("f7", [
 ("t", "Step seven: get paid safely.", [
   CL("ph", B(-0.4)), OP("tx", B(-0.35)), S("tx", "paid", B(-0.35))], 0.3),
 ("x", "Agree on the price in writing before you start, even in a simple chat message.", [
   S("pd", "1", W("agree", -0.1), snd=P)], 0.3),
 ("x", "Ask for half the money before you start, and the other half when you deliver.", [
   S("pd", "2", W("half", -0.1), snd=P), S("pd", "3", W("half", -0.1, k=1), snd=P)], 0.3),
 ("x", "Get paid by bank transfer, or a payment app you already use.", [
   S("pd", "4", W("bank", -0.1), snd=P)], 0.3),
 ("x", "For your first clients, pick a price that's easy to say yes to. You can raise it after you have reviews.", [
   S("pd", "5", W("first", -0.1), snd=P)], 0.3),
 ("x", "And remember this rule from the US Federal Trade Commission.", [
   S("tx", "scam", W("remember", -0.2))], 0.2),
 ("x", "Honest employers will never ask you to pay to get a job.", [
   S("sc", "1", W("honest", -0.1), snd=P), HL(["sc1"], W("never", -0.1), 2.8, cam=False)], 0.3),
 ("x", "And if someone sends you money and asks you to send part of it back, that's a scam.", [
   S("sc", "2", W("sends", -0.1), snd=P), S("sc", "3", W("scam", 0.1), snd=P)], 0.4),
], n=7, b1="STEP 7", name="Get paid safely")
seg("f8", [
 ("t", "Here's your seven day plan, so you know exactly what to do.", [
   S("tx", "plan", B(-0.35))], 0.3),
 ("x", "Day one: make your three samples.", [
   S("dp", "1", W("day", -0.1), snd=P)], 0.3),
 ("x", "Day two: post them, and add your one line about what you do.", [
   S("dp", "2", W("day", -0.1), snd=P)], 0.3),
 ("x", "Day three to day seven: message ten new businesses every day, and follow up after two days.", [
   S("dp", "3", W("day", -0.1), snd=P)], 0.3),
 ("x", "That's about fifty businesses in one week. If even a few say yes, you've started.", [
   S("dpc", "1", W("fifty", -0.2), snd="ding")], 0.4),
], n=8, b1="7-DAY PLAN", name="Your 7-day plan")
seg("f9", [
 ("t", "Bonus: three ways to get more clients.", [
   S("tx", "bonus", B(-0.35))], 0.3),
 ("x", "One: when a client is happy, ask for a short review, and post it.", [
   S("bn", "1", W("one", -0.1), snd=P)], 0.3),
 ("x", "Two: ask them, do you know another business that needs this?", [
   S("bn", "2", W("two", -0.1), snd=P)], 0.3),
 ("x", "Three: show before and after. Put their old post next to your new one.", [
   S("bn", "3", W("three", -0.1), snd=P)], 0.4),
], n=9, b1="BONUS", name="More clients")
seg("cta", [
 ("o", "So that's Part 1: your phone, free AI, one service, three samples, and ten messages a day.", [
   S("tx", "recap", B(-0.3)), S("rc", "1", W("phone", -0.1), snd=P), S("rc", "2", W("free", -0.1), snd=P), S("rc", "3", W("one", -0.1), snd=P),
   S("rc", "4", W("three", -0.1), snd=P), S("rc", "5", W("ten", -0.1), snd=P)], 0.3),
 ("o", "In Part 2, I'll show you how to make money with free ChatGPT, step by step, so watch that one next.", [
   S("rcn", "1", W("part", -0.1), snd="ding")], 0.3),
 ("o", "Know someone who says they have no money to start? Send them this video. Now they have no excuse.", [], 0.35),
 ("o", "Save this, and follow {TM_diamond.|T M Diamond.}", []),
])
