# long/13 v2 "How to get a remote job" - visual explainer (owner notes 2026-12-27). Sentence order = si in scenes.js
SEGS = []
def seg(id, L, **kw): SEGS.append(dict(seg=id, s=[(k, t, [], g) for k, t, g in L], **kw))
seg("hook", [
 ("i", "Three remote job offers just landed in your inbox. One of them is a scam.", 0.25),
 ("i", "Offer A. Customer support, from anywhere in the world.", 0.25),
 ("i", "Offer B. Virtual assistant. Hired after one chat, and they'll send you a cheque for your laptop.", 0.25),
 ("i", "Offer C. Social media assistant. Good pay. United States only.", 0.3),
 ("i", "So which one is the scam? And which one can you really apply for from Nigeria? Pick your answer now.", 0.4),
 ("i", "Quick note. This is for education only. I'm not paid by any website you'll see, and nobody can promise you a job.", 0.35),
])
seg("f1", [
 ("x", "Every remote job has one line that decides everything. The location.", 0.3),
 ("x", "Remote, United States. The company hires people who live here.", 0.25),
 ("x", "Remote, Europe. Now you need to be somewhere in this region.", 0.25),
 ("x", "Or remote, anywhere. Lagos, London, Manila, São Paulo. This is the one you want.", 0.35),
 ("x", "Remote only means there's no office to go to. It does not mean they can hire you from any country.", 0.3),
 ("x", "It's usually about tax, the law, or how they pay people. So if the job says US only, and you live in Lagos, your application stops at the border.", 0.35),
 ("x", "So look for three words. Anywhere. Worldwide. Or E M E A. That's Europe, the Middle East, and Africa, so Nigeria is inside.", 0.35),
 ("x", "And you have an advantage. Lagos is on the same winter time as Berlin, and one hour from London. When they start work, you're awake.", 0.4),
], n=1, b1="", name="")
seg("f2", [
 ("x", "So where do you search? Start with We Work Remotely, where companies post remote jobs.", 0.25),
 ("x", "Look at the small tag on each job. Anywhere in the World? You can apply. USA only? Skip it.", 0.3),
 ("x", "And when you click Apply, it sends you to the company itself. A real company has a real way to apply.", 0.35),
 ("x", "Next, Himalayas. Here you can browse jobs by country. So choose Nigeria. Searching and applying are free.", 0.35),
 ("x", "Third, Remotive. And their help page teaches you something that can save your money.", 0.3),
 ("x", "Somebody texts you. Hi, I'm a recruiter from Remotive. I have a job for you.", 0.35),
 ("x", "Remotive's own answer? No, that's a scam. They never contact people by phone, text, or email.", 0.45),
], n=2, b1="", name="")
seg("f3", [
 ("x", "Now, make them say yes. One page. Your name, your city, and your time zone at the top.", 0.3),
 ("x", "Don't list duties. Show results. Not, I answered messages. But, I answered forty chats a day, and solved most of them the first time.", 0.35),
 ("x", "Then take the key words from the job post, and put them in your CV. But only the ones that are true.", 0.3),
 ("x", "No experience? Make one small sample. Answer three practice emails, and put the link on your CV.", 0.4),
 ("x", "Your message needs only three lines. What they need. Your proof. And when you can work, in their time.", 0.35),
 ("x", "Ten careful applications beat a hundred copied ones.", 0.4),
], n=3, b1="", name="")
seg("f4", [
 ("x", "A real company will usually meet you on a video call. And you should ask questions too.", 0.3),
 ("x", "Who will I report to? How will I be paid, and in what currency? Is this a contract, or employment? Then get it in writing.", 0.45),
], n=4, b1="", name="")
seg("f5", [
 ("x", "Now, your answer. Was the scam A, B, or C?", 0.9),
 ("x", "It's B.", 0.7),
 ("x", "Here's how it works. They send you a cheque, and the money appears in your account.", 0.25),
 ("x", "Then they say, buy the laptop from our supplier, and send back the rest.", 0.3),
 ("x", "Days later, the cheque bounces. The bank takes the money back from you. And what you sent is gone.", 0.5),
 ("x", "The US Federal Trade Commission says it clearly. Honest employers will never ask you to pay to get a job.", 0.4),
 ("x", "And offer C? It's not a scam. It's just not for you. Don't fake an address. Offer A is the one to try.", 0.35),
 ("x", "And if you already sent money to someone like this, call your bank today, and ask them to reverse it.", 0.4),
], n=5, b1="", name="")
seg("cta", [
 ("o", "Send this to the friend who applies every day, and never gets a reply.", 0.3),
])
