# Daily long video (owner 2026-12-24: "Schedule it Monday to Sunday. Long video, 12 minutes... something they will watch from beginning to the end... that will teach them something")

**READ engine/VISUAL_SOUND_RULES.md FIRST (owner 2026-12-27): no static cards, every sentence gets a visual, only sounds from his library, never the "pew". It overrides older card and sound rules below.**

**READ engine/RETENTION.md FIRST (owner 2026-12-26). It overrides the lengths and endings below: no minimum length, no recap, no "Save this" outro, stop after the payoff.**

**Owner 2026-12-24 (newest): long videos are about MAKING MONEY ONLINE first. Do not cut them into clips. long/10 (help desk) is on hold - never upload it unless he says so.**

One long video a day, live 11:00 AM New York (16:00:00Z), about 12 minutes (11:00-13:00; never under 11). Reference: long/10 (project engine/tm_render/projects/desk).

## Story format (retention)
- Never a plain list. Put the viewer INSIDE a situation with a goal, a clock and a score (long/10: first day on the help desk, 12 tickets, "tickets closed" counter). Pick a new situation for each video.
- First 6 seconds: something visibly piling up or going wrong. First 20 s: two open loops that are only answered near the end ("one command can delete someone's files").
- Every chapter: problem in a person's own words -> viewer guesses (3-2-1 quiz on some) -> the answer on a real screen -> why it works in plain words -> a twist or warning. End each chapter on a reason to watch the next.
- A checkpoint near the middle (score + comment + subscribe), the most dangerous/valuable item last, a fast speed-round recap, then the ending.
- Only promises the video keeps. Teach the real thing, step by step, for a beginner. No filler.

## Making it
- 1,800-2,000 spoken words at SPEED=1.0 = about 11.5-12.5 min. Check render/timeline_fixed.json "duration" (660-780 s) before rendering.
- NEW 2026-12-27: build long videos with engine/xp (xp/README.md, reference remote_v2), not with desk cards. Old way: copy projects/desk (data.py, ui.js, ui.css, crops.py, mk_act.py). Preload every screen as its own <img> (see GPN in ui.js) so screens never lag the words. Command words in data.py must exist in the spoken sentence (check before TTS).
- Capture: capture/long10_02.ps1 is the pattern for Command Prompt (Consolas 28, dark mode, cls between commands; never name a function Cls - it is a PowerShell alias).
- Sandbox: fetch files from raw.githubusercontent by commit SHA (git pull hung there on 2026-12-24). bash prep.sh takes about 10 min on a standard sandbox: run it in the background. Render with size xl: bash long.sh part K 5, two parts per background command.
- Final file must be under 100 MB (Windsor upload limit).
- Look at 16+ preview frames before rendering, and 4 frames of the finished file.

## Upload limit (found 2026-12-24)
- Windsor's current plan allows ONE YouTube upload a day for the whole account, Shorts and long videos together; it resets at midnight Pacific. If it is used up, save the upload plan and let the next run (or a send_later just after midnight Pacific) upload it. Upload order: the item with the nearest publish date first.
- The channel's own back catalogue is bigger than content/topics.json: check the live titles and descriptions (Windsor get_data) before choosing commands or topics.
- Keep the final file at 95 MB or less (audio 128k).

- UPLOAD DAYS (owner approved 2026-12-27; one upload a day, each at about 08:04Z by a scheduled message; do NOT upload these yourself): Dec 28 = long/13 v2 (live Dec 28), Dec 29 = long/14 Upwork (live Dec 29), Dec 30 = long/15 Fiverr (live Dec 30), Dec 31 = long/16 Mercor (live Dec 31), Jan 1 = VMware Short (live Jan 1, 7 PM New York). Jan 2 = long/17 Lenovo laptop won't power on (owner dropped the topic 2026-12-27; live Jan 2, 11 AM New York).. Jan 3 = long/18 Blue Screen of Death (live Jan 3 11 AM NY). Jan 4 = long/19 IT skills without a laptop (live Jan 4 11 AM NY). Jan 5 = long/20 help desk questions (owner asked for it 2026-12-29; live Jan 5 11 AM NY). Jan 6 = its Short, yt_queue n=38 (live Jan 6 12 PM NY). Next free long slot: 2027-01-07T16:00Z, uploaded that morning.

## Thumbnail
- Always the owner's "pop" style: engine/thumb/pop/README.md (make.py). This replaces every older thumbnail template.


## ALWAYS TWO VIDEOS PER TOPIC (owner 2026-12-27)
Every topic = one LONG video for YouTube AND one SHORT 9:16 video for Instagram, TikTok and Facebook. The Short is its own complete video (not a cut of the long one), gives real help, and near the end asks people to go to his YouTube (TM Diamond) and watch the long video. Deliver both files with captions; say the Short should be posted after the long one is live.

> FIRST read the "MASTER INSTRUCTIONS" block at the end of engine/RETENTION.md and "Voice and real screens" at the end of engine/VISUAL_SOUND_RULES.md. They override older style notes.

## YouTube uploads (2027-01-02)
Zapier youtube_upload_video works (channel TM_Diamond checked; publish_at and thumbnail work; no Zapier tasks used) but throttles after about 5 uploads in a row. Windsor = 1 upload a week. Record posted.json at once; a plan marked UPLOADED must never be uploaded again.
Long 16-20 are uploaded and scheduled (Jan 2-6). Everything else waiting (long/15, long/21, Shorts 31-38) is claimed by the Zapier setup chat; the main chat will NOT upload them.
