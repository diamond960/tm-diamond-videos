def W(w, o=0.0, k=0): return {"w": w, "k": k, "o": o}
def B(o=0.0): return {"s": o}
SEGS = []
def seg(id, s, **kw): SEGS.append(dict(seg=id, s=s, **kw))
def S(el, v, at, **kw):
    d = {"k": "set", "el": el, "v": v, "at": at}
    d.update(kw)
    return d
def OP(w, at): return {"k": "open", "win": w, "at": at}
def CL(w, at): return {"k": "close", "win": w, "at": at}
P = "pop"
def SHOT(name, at): return S("gpx", name, at)                      # real page from the Windows capture PC (long08_01/02)
def TO_GP(name, at): return [CL("tx", at), OP("gp", at), SHOT(name, at)]
def TO_TX(page, at): return [CL("gp", at), OP("tx", at), S("tx", page, at)]
def R(k, n, at): return S(k, str(n), at, snd=P)
HK = [{"y": 34, "h": '<span class="anton wh" style="font-size:104px">5 SURVEY APPS</span>', "t": 0},
      {"y": 150, "h": '<span class="anton yel" style="font-size:150px">THAT PAY</span>', "t": 0.25},
      {"y": 318, "h": '<span class="serif" style="font-size:58px">and where each one works</span>', "w": "where", "si": 1, "o": -0.1}]
seg("hook", [
 ("i", "These apps pay you real money, just for answering questions.", [SHOT("sj_100", B(0.0))]),
 ("i", "Here are five that actually pay, and where each one works.", [], 0.4),
], hw="gp", hc={"x": 800, "y": 742, "z": 0.6425, "z2": 0.68}, hbg=0.45, hk=HK,
   chips=["Toluna", "Freecash", "Google", "Prolific", "Junkie"])
seg("f1", [
 ("t", "One: Toluna.", [*TO_TX("s1", B(-0.3))], 0.2),
 ("x", "It has panels in over seventy countries, including Nigeria, Kenya and Ghana.", [
   *TO_GP("toluna_100", W("it", -0.2)), SHOT("tolpdf_z", W("including", -0.2))], 0.2),
 ("x", "You collect points, and swap them for gift cards or cash.", [
   *TO_TX("s1", W("you", -0.2)), R("s1", 1, W("you", 0.0)), R("s1", 2, W("gift", 0.0)), R("s1", 3, W("cash", 0.0))], 0.3),
], n=1, b1="APP 1", name="Toluna")
seg("f2", [
 ("t", "Two: [Freecash.|Free Cash.]", [*TO_TX("s2", B(-0.3))], 0.2),
 ("x", "PayPal cash out starts from five dollars, and Nigeria is on its PayPal list.", [
   *TO_GP("fclim_z", W("paypal", -0.2)), SHOT("fcpp_z", W("nigeria", -0.3))], 0.2),
 ("x", "But your very first cash out needs twenty five dollars.", [
   *TO_TX("s2", W("but", -0.2)), R("s2", 1, W("but", 0.0)), R("s2", 2, W("twenty", 0.0)), R("s2", 3, W("dollars", 0.2))], 0.3),
], n=2, b1="APP 2", name="Freecash")
seg("f3", [
 ("t", "Three: Google Opinion Rewards.", [*TO_TX("s3", B(-0.3))], 0.2),
 ("x", "Google pays you in Play credit, or with PayPal every two dollars.", [
   *TO_GP("gorpay_z", W("google", -0.2))], 0.2),
 ("x", "It works in thirty nine countries, but Nigeria isn't one of them yet.", [
   SHOT("gor_z1", W("thirty", -0.3)), *TO_TX("s3", W("nigeria", -0.3)), R("s3", 1, W("nigeria", -0.2)), R("s3", 2, W("nigeria", 0.1)), R("s3", 3, W("one", 0.0))], 0.3),
], n=3, b1="APP 3", name="Google Opinion Rewards")
seg("f4", [
 ("t", "Four: Prolific.", [*TO_TX("s4", B(-0.3))], 0.2),
 ("x", "Researchers must pay you at least eight dollars an hour.", [
   *TO_GP("prolpay_z1", W("researchers", -0.2))], 0.2),
 ("x", "It's for adults in most [OECD|O E C D] countries.", [
   *TO_TX("s4", W("its", -0.2)), R("s4", 1, W("its", 0.0)), R("s4", 2, W("adults", 0.0)), R("s4", 3, W("most", 0.0))], 0.3),
], n=4, b1="APP 4", name="Prolific")
seg("f5", [
 ("t", "Five: Survey Junkie.", [*TO_TX("s5", B(-0.3))], 0.2),
 ("x", "Cash out from five dollars, to PayPal or your bank.", [
   *TO_GP("sj_z2", W("cash", -0.2))], 0.2),
 ("x", "It's for adults in the US, Canada, Australia and the UK.", [
   SHOT("sj_z1", W("its", -0.2)), *TO_TX("s5", W("australia", -0.2)), R("s5", 1, W("australia", -0.1)), R("s5", 2, W("australia", 0.2)), R("s5", 3, W("uk", -0.1))], 0.3),
], n=5, b1="APP 5", name="Survey Junkie")
seg("f6", [
 ("x", "And one rule: real survey apps are free. If an app asks you to pay first, it's a scam.", [
   S("tx", "rule", B(-0.3)), R("ru", 1, W("real", 0.0)), R("ru", 2, W("pay", -0.1))], 0.3),
], n=6, b1="1 RULE", name="1 rule")
seg("cta", [
 ("o", "The full list of all nine apps, with where each one works, is on my channel.", [
   S("tx", "end", B(-0.3)), R("en", 1, W("channel", -0.2))], 0.3),
 ("o", "Know someone who's on their phone all day? Send them this. Now their phone can pay them back.", [], 0.35),
 ("o", "Save this, and follow {TM_diamond.|T M Diamond.}", []),
])
