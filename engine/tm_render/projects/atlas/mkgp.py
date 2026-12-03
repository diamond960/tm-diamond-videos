# builds render/gp/*.jpg (1350x760) from the capture PC screens (cap/ = captures/long09_01 + long09_02) and the App Store screenshots (shots/as*.jpg)
from PIL import Image, ImageFilter
import os
W, H = 1350, 760; BG = (13, 15, 24)
os.makedirs('render/gp', exist_ok=True)
def fit(im, name, pad=0):
    c = Image.new('RGB', (W, H), BG)
    s = min((W - 2*pad) / im.width, (H - 2*pad) / im.height)
    r = im.resize((round(im.width*s), round(im.height*s)), Image.LANCZOS)
    c.paste(r, ((W - r.width)//2, (H - r.height)//2)); c.save(f'render/gp/{name}.jpg', quality=90)
def cap(f, name, box=None, pad=0):
    im = Image.open(f'cap/{f}.png').convert('RGB')
    im = im.crop(box if box else (0, 0, 1280, 672)); fit(im, name, pad)
J = [('001_atlas_100','atlas_100',None),('007_atlas_pg6','atlas_tasks',None),('005_atlas_pg4','atlas_how',None),
 ('005_atlas_pg4','atlas_how_z',(512,218,973,448)),('003_atlas_pg2','atlas_fold',(38,410,1229,666)),('017_atlas_f5_clean','atlas_first',(0,256,602,640)),
 ('027_vision_100','vision_100',None),('027_vision_100','vision_not',(717,256,1165,538)),('045_appstore_100','as_page',None),
 ('055_appstore_f2_clean','as_seller',(294,243,1024,448)),('057_appstore_f3_clean','as_rating',(294,410,1229,666)),
 ('074_origin_f2_clean','origin_pay',(339,271,1088,668)),('085_trust_100','trust_100',None),('093_privacy_f1','privacy_bio',(365,163,1082,463)),
 ('003_support_pg2','support_100',None),('016_safety_f2_clean','safety_100',None),('019_faqh_q1_open','faq_where',(563,358,1235,538)),
 ('021_faqh_q2_open','faq_paid',(570,378,1235,544)),('023_faqh_q3_open','faq_earn',(560,250,1240,560)),('026_terms_f1','terms_vpn',(365,335,1088,515)),
 ('031_terms_f3_clean','terms_one',(365,406,1082,521))]
for f, n, b in J:
    if os.path.exists(f'cap/{f}.png'): cap(f, n, b, 30 if b else 0)
def phone(src, name, box=None):
    im = Image.open(src).convert('RGB')
    if box: im = im.crop(box)
    bg = im.resize((W, round(im.height*W/im.width))).crop((0, 0, W, H)).filter(ImageFilter.GaussianBlur(40))
    bg = Image.blend(bg, Image.new('RGB', (W, H), BG), 0.55)
    s = (H - 40) / im.height; r = im.resize((round(im.width*s), H - 40), Image.LANCZOS)
    if r.width > W - 80: s = (W - 80) / im.width; r = im.resize((W - 80, round(im.height*s)), Image.LANCZOS)
    bg.paste(r, ((W - r.width)//2, (H - r.height)//2)); bg.save(f'render/gp/{name}.jpg', quality=90)
phone('shots/as3.jpg', 'as_record')
phone('shots/as2.jpg', 'as_tasks', (150, 1420, 1134, 2700))
phone('shots/as4.jpg', 'as_cashout', (170, 1530, 1120, 1915))
