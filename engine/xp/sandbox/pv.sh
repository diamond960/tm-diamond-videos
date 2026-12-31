# pv.sh DIR NAME COLS WIDTH QUALITY t...  -> /home/user/NAME.jpg contact sheet (VERT=1 for Shorts)
cd /home/user/$1/render; export NODE_PATH=/usr/local/lib/node_modules; N=$2 C=$3 WW=$4 QQ=$5; shift 5; rm -f snap_*.jpg; node render.js snap "$@" 2>&1 | sort | uniq -c | head -20
python3 - $N $C $WW $QQ "$@" <<'P'
import sys; from PIL import Image, ImageDraw
n,c,w,q=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]); T=sys.argv[5:]
I=[Image.open(f'snap_{float(t):g}.jpg') for t in T]; h=int(w*I[0].height/I[0].width); r=-(-len(T)//c); S=Image.new('RGB',(c*(w+4),r*(h+4)))
for i,(t,m) in enumerate(zip(T,I)):
    x,y=(i%c)*(w+4),(i//c)*(h+4); S.paste(m.resize((w,h),Image.LANCZOS),(x,y)); d=ImageDraw.Draw(S); d.rectangle((x,y+h-14,x+44,y+h),fill='black'); d.text((x+2,y+h-13),t,fill='yellow')
S.save(f'/home/user/{n}.jpg',quality=q)
P
ls -la /home/user/$N.jpg
