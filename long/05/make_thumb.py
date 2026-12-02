"""long05 YouTube thumbnail: the owner on his red grid (frame of templates/tmd/bottom.mp4), a real screenshot
from the video, 2-4 huge words. Run: python3 long/05/make_thumb.py SCREENSHOT.png [crop x0,y0,x1,y1] [underline x0,y0,x1,y1]"""
import os
import subprocess
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageFont

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
W, H = 1280, 720
BLACK = "/usr/share/fonts/opentype/inter/InterDisplay-Black.otf"
f = lambda s: ImageFont.truetype(BLACK, s)
YEL, RED, WHITE = (255, 214, 10), (255, 52, 52), (255, 255, 255)

pres = "/tmp/l5_pres.png"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "2", "-i", os.path.join(R, "templates/tmd/bottom.mp4"),
                "-frames:v", "1", pres], check=True)
bg = Image.open(pres).convert("RGB")                       # 1080x628: red grid, owner on the right
bg = bg.resize((int(bg.width * H / bg.height), H), Image.LANCZOS)
img = Image.new("RGB", (W, H))
img.paste(bg, (W - bg.width, 0))
img.paste(bg.crop((0, 0, 200, H)).resize((W - bg.width + 10, H)), (0, 0)) if bg.width < W else None

# real screenshot panel, tilted a little, with a white frame and shadow
shot = Image.open(sys.argv[1]).convert("RGB")
if len(sys.argv) > 2:
    shot = shot.crop(tuple(int(v) for v in sys.argv[2].split(",")))
if len(sys.argv) > 3:   # red marker underline, in crop pixels
    x0, y0, x1, y1 = (int(v) for v in sys.argv[3].split(","))
    ImageDraw.Draw(shot).line([(x0, y0), (x1, y1)], fill=RED, width=7)
pw = 720
ph = int(pw * shot.height / shot.width)
shot = shot.resize((pw, ph), Image.LANCZOS)
fr = Image.new("RGB", (pw + 16, ph + 16), WHITE)
fr.paste(shot, (8, 8))
fr = fr.rotate(-3, expand=True, resample=Image.BICUBIC, fillcolor=(0, 0, 0, 0))
mask = Image.new("L", (pw + 16, ph + 16), 255).rotate(-3, expand=True, resample=Image.BICUBIC)
sh = Image.new("L", img.size, 0)
px, py = 34, H - fr.height - 26
sh.paste(mask, (px + 14, py + 18))
img.paste(Image.new("RGB", img.size, (0, 0, 0)), (0, 0), sh.filter(ImageFilter.GaussianBlur(14)).point(lambda v: v * 0.7))
img.paste(fr, (px, py), mask)

d = ImageDraw.Draw(img)
d.text((40, 22), "REAL AI", font=f(150), fill=WHITE, stroke_width=7, stroke_fill=(0, 0, 0))
d.text((40, 170), "MONEY", font=f(150), fill=YEL, stroke_width=7, stroke_fill=(0, 0, 0))
tw = d.textlength("NO HYPE", font=f(60))
d.rounded_rectangle((W - tw - 90, 36, W - 30, 120), radius=16, fill=(0, 0, 0))
d.text((W - tw - 60, 44), "NO HYPE", font=f(60), fill=YEL)
img.save(os.path.join(R, "long/05/thumbnail.jpg"), quality=92)
print("ok")
