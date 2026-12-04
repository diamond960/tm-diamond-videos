from PIL import Image, ImageDraw
# real screens from the Windows capture PC (1280x720): captures/part02
A = '/home/user/rp/captures/part02/'; G = 'render/gp/'
SCR = (0, 0, 1280, 720)
WIZ = (0, 96, 683, 480)
ZR = (600, 290, 1280, 672)
J = [  # name, source, crop box (16:9), rings [(x, y, w, h)] in screen pixels
 ('desk', A + '001_desk.png', SCR, []),
 ('winx', A + '002_winx.png', (60, 96, 1060, 659), []),
 ('winx_dm', A + '003_winx_hover.png', (60, 96, 1060, 659), [(360, 302, 204, 26)]),
 ('dm_open', A + '004_dm_open.png', SCR, []),
 ('dm_parts', A + '004_dm_open.png', (0, 290, 683, 674), []),
 ('dm_c', A + '005_dm_c.png', SCR, [(0, 127, 104, 23), (420, 344, 826, 88)]),
 ('ctx_shrink', A + '007_ctx_c_hover.png', (0, 100, 640, 460), [(6, 297, 262, 28)]),
 ('querying', A + '008_querying.png', (240, 150, 1040, 600), []),
 ('shrink_avail', A + '010_shrink_typed.png', (330, 150, 950, 499), [(420, 246, 442, 30)]),
 ('shrink_amt', A + '010_shrink_typed.png', (330, 150, 950, 499), [(420, 275, 442, 34)]),
 ('shrink_all', A + '010_shrink_typed.png', (330, 150, 950, 499), [(420, 275, 442, 34)]),
 ('shrink_btn', A + '010_shrink_typed.png', (330, 150, 950, 499), [(680, 448, 98, 31)]),
 ('unalloc', A + '011_dm_unalloc.png', ZR, [(846, 334, 396, 96)]),
 ('ctx_nsv', A + '014_ctx_un_hover.png', ZR, [(1043, 369, 225, 30)]),
 ('wiz1', A + '015_wiz1.png', WIZ, [(348, 450, 84, 28)]),
 ('wiz2', A + '016_wiz2.png', WIZ, [(348, 450, 84, 28)]),
 ('wiz3', A + '017_wiz3.png', WIZ, [(66, 236, 330, 26)]),
 ('wiz4', A + '019_wiz4_named.png', WIZ, [(236, 280, 160, 26), (236, 328, 160, 30)]),
 ('wiz5', A + '020_wiz5.png', WIZ, [(348, 450, 84, 28)]),
 ('dm_done', A + '022_dm_done2.png', SCR, [(0, 110, 96, 23), (846, 342, 398, 88)]),
 ('thispc', A + '023_thispc.png', (0, 60, 960, 600), [(678, 156, 258, 62)]),
]
for name, src, box, rings in J:
    im = Image.open(src).convert('RGB')
    d = ImageDraw.Draw(im)
    for (x, y, w, h) in rings:
        for k in range(4): d.rounded_rectangle((x - k, y - k, x + w + k, y + h + k), radius=10, outline=(255, 45, 45))
    bw, bh = box[2] - box[0], box[3] - box[1]
    assert abs(bw / bh - 16 / 9) < 0.03, (name, bw, bh)
    im.crop(box).resize((1350, 760), Image.LANCZOS).save(G + name + '.jpg', quality=90)
print('crops', len(J))
