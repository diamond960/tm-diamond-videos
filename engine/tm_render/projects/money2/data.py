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
def SHOT(name, at): return S("gpx", name, at)                      # one real screen (captured on the Windows capture PC)
def TO_GP(name, at): return [CL("tx", at), OP("gp", at), SHOT(name, at)]
def TO_TX(page, at): return [CL("gp", at), OP("tx", at), S("tx", page, at)]
def C(k, n, at): return S(k, str(n), at, snd=P)                  # reveal card n on app slide k
HK = [{"y": 110, "h": '<span class="anton wh" style="font-size:120px">9 SURVEY APPS</span>', "t": 0},
      {"y": 240, "h": '<span class="anton yel" style="font-size:230px">THAT PAY</span>', "t": 0.25},
      {"y": 510, "h": '<span class="serif" style="font-size:66px">real companies · real money</span>', "w": "nine", "si": 0, "k": 0, "o": 0.0},
      {"y": 630, "h": '<span class="anton wh" style="font-size:86px">STAY FOR </span><span class="anton yel" style="font-size:86px">APP #7</span>', "w": "stay", "si": 1, "o": -0.05}]
seg("hook", [
 ("i", "Most survey apps never pay you. These nine actually do, and some of them are run by big companies like Google and [YouGov.|You Gov.]", [
   SHOT("sj_100", B(0.0))]),
 ("i", "For each one, I'll show you where it works, how it pays, and how much you need before you can cash out. Stay for app number seven, because it pays you by the hour.", [], 0.5),
], hw="gp", hc={"x": 800, "y": 500, "z": 0.8175, "z2": 0.86}, hbg=0.55, hk=HK,
   chips=["Toluna", "AttaPoll", "Poll Pay", "Freecash", "ySense", "YouGov", "Prolific", "Google", "Junkie", "Pick", "Rules"])
seg("f1", [
 ("t", "App one: Toluna Influencers.", [*TO_TX("a1", B(-0.35))], 0.3),
 ("x", "Toluna is a big market research company. Brands pay it to learn what people think, and it pays you in points for answering.", [
   *TO_GP("toluna_100", W("toluna", -0.2)), SHOT("toluna_f1", W("points", -0.3))], 0.3),
 ("x", "It says it has more than eighty one million members in over seventy countries, including Nigeria, Kenya, Ghana, South Africa and the Philippines.", [
   SHOT("tolpdf_f1", W("it", -0.2)), SHOT("tolpdf_z", W("including", -0.2))], 0.3),
 ("x", "You swap your points for gift cards, products, or cash from its rewards catalog.", [
   *TO_TX("a1", W("swap", -0.3)), C("a1", 1, W("swap", 0.0)), C("a1", 2, W("gift", 0.0)), C("a1", 3, W("cash", 0.0))], 0.4),
], n=1, b1="APP 1", name="Toluna Influencers")
seg("f2", [
 ("t", "App two: [AttaPoll.|Atta Poll.]", [*TO_TX("a2", B(-0.35))], 0.3),
 ("x", "On the UK App Store, it has about thirty nine thousand ratings, with four and a half stars.", [
   *TO_GP("atta_100", W("on", -0.2)), SHOT("atta_pg1", W("thirty", -0.2))], 0.3),
 ("x", "In the UK, you can cash out from three pounds, to your bank, PayPal, Revolut, or a gift card.", [
   *TO_TX("a2", W("in", -0.3)), C("a2", 3, W("three", 0.0)), C("a2", 2, W("bank", 0.0))], 0.3),
 ("x", "In other countries the minimum is different, and the app shows you yours.", [
   C("a2", 1, W("other", 0.0))], 0.3),
 ("x", "And its rules allow only one account per person. Make two, and you can lose everything you earned.", [
   HL(["a2c1"], W("one", -0.1), 2.4, cam=False)], 0.4),
], n=2, b1="APP 2", name="AttaPoll")
seg("f3", [
 ("t", "App three: Poll Pay.", [*TO_TX("a3", B(-0.35))], 0.3),
 ("x", "Poll Pay says you can earn from anywhere in the world, and that one survey can pay up to ten dollars.", [
   *TO_GP("pollpay_100", W("poll", -0.2))], 0.3),
 ("x", "A survey like that takes about ten to fifteen minutes.", [], 0.3),
 ("x", "You cash out with PayPal, or gift cards like Amazon, Google Play and iTunes.", [
   *TO_TX("a3", W("cash", -0.3)), C("a3", 1, W("cash", 0.0)), C("a3", 2, W("paypal", 0.0)), C("a3", 3, W("amazon", 0.0))], 0.3),
 ("x", "It's rated four point seven stars, from about eighty eight thousand ratings on the App Store.", [], 0.4),
], n=3, b1="APP 3", name="Poll Pay")
seg("f4", [
 ("t", "App four: [Freecash.|Free Cash.]", [*TO_TX("a4", B(-0.35))], 0.3),
 ("x", "On [Freecash,|Free Cash,] you earn coins for surveys and other small tasks.", [
   *TO_GP("freecash_100", W("on", -0.2))], 0.3),
 ("x", "PayPal cash out starts from five dollars, and Nigeria is on its list of PayPal countries.", [
   SHOT("fclim_z", W("paypal", -0.2)), SHOT("fcpp_z", W("nigeria", -0.3))], 0.3),
 ("x", "But before your very first cash out, you need to reach twenty five dollars, and that can be different in your region.", [
   SHOT("fclim_z", W("but", -0.3)), *TO_TX("a4", W("twenty", 0.3)), C("a4", 1, W("twenty", 0.4)), C("a4", 3, W("dollars", 0.0))], 0.3),
 ("x", "You can also pick gift cards or crypto instead of PayPal.", [
   C("a4", 2, W("gift", 0.0))], 0.4),
], n=4, b1="APP 4", name="Freecash")
seg("f5", [
 ("t", "App five: [ySense.|Why Sense.]", [*TO_TX("a5", B(-0.35))], 0.3),
 ("x", "[ySense|Why Sense] puts paid surveys, cash offers and quick tasks in one place.", [
   *TO_GP("ysense_100", W("puts", -0.2)), SHOT("ysense_pg1", W("quick", -0.2))], 0.3),
 ("x", "It pays with PayPal, Payoneer, Skrill or gift cards, depending on your country.", [
   *TO_TX("a5", W("pays", -0.3)), C("a5", 3, W("pays", 0.0)), C("a5", 2, W("paypal", 0.0))], 0.3),
 ("x", "It works in most countries, but not all of them, so check that yours is on the list when you sign up.", [
   C("a5", 1, W("most", 0.0))], 0.4),
], n=5, b1="APP 5", name="ySense")
seg("f6", [
 ("t", "App six: [YouGov.|You Gov.]", [*TO_TX("a6", B(-0.35))], 0.3),
 ("x", "[YouGov|You Gov] is the polling company you see in the news, and it pays its panel members in points for every survey.", [
   *TO_GP("yougov_100", W("you", -0.2)), SHOT("yougov_z1", W("pays", -0.3))], 0.3),
 ("x", "Longer surveys pay more points. When your points reach a set balance, you swap them for a reward you choose.", [
   SHOT("yougov_z2", W("longer", -0.3)), *TO_TX("a6", W("when", -0.3)), C("a6", 3, W("when", 0.0)), C("a6", 2, W("swap", 0.0))], 0.3),
 ("x", "It runs in the UK, the Americas, Europe, the Middle East, India and Asia Pacific.", [
   C("a6", 1, W("runs", 0.0))], 0.4),
], n=6, b1="APP 6", name="YouGov")
seg("f7", [
 ("t", "App seven, the one I told you to stay for: Prolific.", [*TO_TX("a7", B(-0.35))], 0.3),
 ("x", "Prolific connects you to real research studies from universities and companies.", [
   *TO_GP("prolific_100", W("prolific", -0.2))], 0.3),
 ("x", "Researchers must pay you at least six pounds, or eight dollars, an hour. That's Prolific's own minimum.", [
   SHOT("prolpay_z1", W("researchers", -0.3))], 0.3),
 ("x", "And it recommends nine pounds, or twelve dollars, an hour or more.", [
   SHOT("prolpay_z2", W("recommends", -0.3))], 0.3),
 ("x", "It's open to adults in most [OECD|O E C D] countries, like the US, the UK, Canada, Germany and Japan.", [
   SHOT("prolfaq_z", W("open", -0.3))], 0.3),
 ("x", "Nigeria, Kenya and Ghana are not on its list right now, so if you live there, use the first five apps instead.", [
   *TO_TX("a7", W("nigeria", -0.3)), C("a7", 2, W("nigeria", 0.0)), C("a7", 3, W("ghana", 0.0)), C("a7", 1, W("list", 0.0))], 0.4),
], n=7, b1="APP 7", name="Prolific")
seg("f8", [
 ("t", "App eight is made by Google: Google Opinion Rewards.", [*TO_TX("a8", B(-0.35))], 0.3),
 ("x", "Google sends you short surveys. Some pay nothing, and longer ones pay more.", [
   *TO_GP("gorpay_100", W("google", -0.2))], 0.3),
 ("x", "Depending on your phone, Google pays you in Google Play credit, or with PayPal every time you reach two dollars.", [
   SHOT("gorpay_z", W("paypal", -0.3)), *TO_TX("a8", W("two", -0.1)), C("a8", 2, W("two", 0.0)), C("a8", 3, W("dollars", 0.1))], 0.3),
 ("x", "It works in thirty nine countries, like the US, the UK, India and South Africa, and you must be over eighteen.", [
   *TO_GP("gor_z1", W("thirty", -0.3))], 0.3),
 ("x", "Nigeria, Kenya and Ghana are not on that list yet.", [
   *TO_TX("a8", W("nigeria", -0.3)), C("a8", 1, W("nigeria", 0.0)), HL(["a8c1"], W("list", -0.1), 2.0, cam=False)], 0.4),
], n=8, b1="APP 8", name="Google Opinion Rewards")
seg("f9", [
 ("t", "App nine: Survey Junkie.", [*TO_TX("a9", B(-0.35))], 0.3),
 ("x", "Survey Junkie says it has more than twenty million members.", [
   *TO_GP("sj_100", W("survey", -0.2))], 0.3),
 ("x", "You can cash out from five dollars, which is five hundred points, to PayPal, your bank, or gift cards like Amazon.", [
   SHOT("sj_z2", W("cash", -0.3)), *TO_TX("a9", W("paypal", -0.3)), C("a9", 3, W("paypal", 0.0)), C("a9", 2, W("bank", 0.0))], 0.3),
 ("x", "But it's only for adults in the US, Canada, Australia and the UK.", [
   *TO_GP("sj_z1", W("only", -0.3))], 0.4),
 ("x", "If you live in one of those four countries, it's an easy one to start with.", [
   *TO_TX("a9", W("if", -0.3)), C("a9", 1, W("four", 0.0))], 0.4),
], n=9, b1="APP 9", name="Survey Junkie")
seg("f10", [
 ("t", "So which ones should you start with?", [S("tx", "pick", B(-0.35))], 0.3),
 ("x", "If you're in Nigeria, Kenya or Ghana, start with Toluna, Poll Pay and [Freecash.|Free Cash.]", [
   S("pk", "1", W("nigeria", -0.1), snd=P)], 0.3),
 ("x", "If you're in the US, the UK or Canada, you can use all nine, and Prolific pays by the hour.", [
   S("pk", "2", W("us", -0.1), snd=P)], 0.3),
 ("x", "And wherever you are, use two or three apps at the same time, so you always have a survey to answer.", [
   S("pk", "3", W("wherever", -0.1), snd=P)], 0.4),
], n=10, b1="PICK", name="Where to start")
seg("f11", [
 ("t", "Before you start, three rules.", [S("tx", "rules", B(-0.35))], 0.3),
 ("x", "One: real survey apps are free to join. If an app asks you to pay first, it's a scam.", [
   S("ru", "1", W("one", -0.1), snd=P), HL(["ru1"], W("scam", -0.3), 1.6, cam=False)], 0.3),
 ("x", "Two: use one account, your real details, and no VPN to fake your country. [AttaPoll's|Atta Poll's] rules say that can get your account closed and your balance taken away.", [
   S("ru", "2", W("two", -0.1), snd=P)], 0.3),
 ("x", "Three: this is pocket money, not a salary. Answer surveys in the time you'd spend scrolling anyway.", [
   S("ru", "3", W("three", -0.1), snd=P)], 0.4),
], n=11, b1="3 RULES", name="3 rules")
seg("cta", [
 ("o", "So that's nine apps: Toluna, [AttaPoll,|Atta Poll,] Poll Pay, [Freecash,|Free Cash,] [ySense,|Why Sense,] [YouGov,|You Gov,] Prolific, Google Opinion Rewards and Survey Junkie.", [
   S("tx", "recap", B(-0.3)), S("rc", "1", W("toluna", -0.1), snd=P), S("rc", "2", W("atta", -0.1), snd=P), S("rc", "3", W("poll", -0.1), snd=P),
   S("rc", "4", W("free", -0.1), snd=P), S("rc", "5", W("why", -0.1), snd=P), S("rc", "6", W("you", -0.1), snd=P),
   S("rc", "7", W("prolific", -0.1), snd=P), S("rc", "8", W("google", -0.1), snd=P), S("rc", "9", W("survey", -0.1), snd=P)], 0.3),
 ("o", "In Part 4, I'll show you how to make money as a student, step by step. Watch that one next.", [
   S("rcn", "1", W("part", -0.1), snd="ding")], 0.3),
 ("o", "Know someone who's on their phone all day? Send them this video. Now their phone can pay them back.", [], 0.35),
 ("o", "Save this, and follow {TM_diamond.|T M Diamond.}", []),
])
