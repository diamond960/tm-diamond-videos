# python3 make.py spec.json out.jpg   -> 1280x720 thumbnail in the owner's "pop" style (his reference: ref.jpg)
import json,sys,os
from playwright.sync_api import sync_playwright
P=os.path.dirname(os.path.abspath(__file__));s=json.load(open(sys.argv[1]));seed=[3]
def brush(x,y,w,h,col,rot,inner):
    seed[0]+=4
    return f'''<div style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{h}px;transform:rotate({rot}deg)"><svg width="{w+80}" height="{h+40}" style="position:absolute;left:-40px;top:-20px;overflow:visible;filter:drop-shadow(0 7px 7px rgba(0,0,30,.5))"><defs><filter id="r{seed[0]}" x="-10%" y="-20%" width="120%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.22" numOctaves="3" seed="{seed[0]}"/><feDisplacementMap in="SourceGraphic" scale="46" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#r{seed[0]})"><rect x="34" y="16" width="{w+12}" height="{h+8}" fill="{col}"/></g></svg><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;white-space:nowrap">{inner}</div></div>'''
C={'yellow':('#FFF200','#050505'),'red':('#EE0A0A','#fff'),'white':('#fff','#111')}
h='';y=16
for t,c,fs in s['lines']:
    bg,fg=C[c];H=s.get('lh',146);h+=brush(400,y,s.get('w',590),H,bg,-3,f'<span class="k" style="font-size:{fs}px;color:{fg};transform:scaleY({s.get("sy",1.32)});{"text-shadow:5px 6px 0 #5a0000" if c=="red" else ""}">{t}</span>');y+=H+4
if s.get('strip'):h+=brush(424,y+10,s.get('strip_w',420),s.get('strip_h',92),'#fff',-2.5,f'<span class="k" style="font-size:{s.get("strip_fs",60)}px;transform:scaleY(1.25)">{s["strip"]}</span>')
if s.get('corner'):h+=brush(1068,24,176,112,'#FFF200',-5,f'<span class="k" style="font-size:{s.get("corner_fs",38)}px;color:#050505;text-align:center;line-height:1.02">{s["corner"]}</span>')
if s.get('badge'):h+=brush(650,600,s.get('badge_w',270),104,'#EE0A0A',-4,f'<span class="k" style="font-size:{s.get("badge_fs",42)}px;color:#fff;text-align:center;line-height:1.05">{s["badge"]}</span>')
ck=''.join(f'<div style="position:absolute;left:18px;top:{558+i*51}px;display:flex;align-items:center;z-index:4"><div style="width:50px;height:50px;border-radius:50%;background:#13c21b;border:4px solid #fff;box-shadow:0 0 0 3px #000;color:#fff;font:900 32px/42px Kb;text-align:center;z-index:2;font-style:normal">\u2713</div><div class="k" style="background:#050505;margin-left:-12px;padding:2px 22px 2px 30px;font-size:33px;line-height:42px;transform:skewX(-6deg)">{c}</div></div>' for i,c in enumerate(s.get('checks',[])))
html=f'''<!doctype html><meta charset="utf-8"><style>@font-face{{font-family:Kb;src:url(fonts/Kanit-BlackItalic.ttf)}}@font-face{{font-family:Ke;src:url(fonts/Kanit-ExtraBoldItalic.ttf)}}*{{margin:0;box-sizing:border-box}}.k{{font-family:Kb;color:#fff;letter-spacing:-1px;line-height:1;display:inline-block}}.Y{{color:#FFF200}}.G{{color:#0a7d12}}.R{{color:#EE0A0A}}
body{{width:1280px;height:720px;overflow:hidden;position:relative;background:radial-gradient(circle at 42% 38%,#1d8bff 0%,#0b4fe0 38%,#04188c 78%,#020c55 100%)}}</style>
<svg width="1280" height="720" style="position:absolute;opacity:.18"><g fill="#7cc4ff">{''.join(f'<path d="M540 290L{540+1400*__import__("math").cos(a*.5236)} {290+1400*__import__("math").sin(a*.5236)}L{540+1400*__import__("math").cos(a*.5236+.07)} {290+1400*__import__("math").sin(a*.5236+.07)}Z"/>' for a in range(12))}</g></svg>
<svg width="110" height="130" style="position:absolute;left:8px;top:10px"><g fill="#FFF200" stroke="#0a1a60" stroke-width="2"><path d="M32 12l18-6 18 48-14 6z"/><path d="M8 48l14-12 34 34-10 9z"/><path d="M4 88l4-16 40 10-3 13z"/></g></svg>
<img src="man.png" style="position:absolute;left:-6px;top:{s.get('man_top',6)}px;width:{s.get('man_w',498)}px;filter:drop-shadow(0 0 3px #fff) drop-shadow(0 0 3px #fff) drop-shadow(0 10px 18px rgba(0,0,0,.45));z-index:3"><div style="position:absolute;left:0;top:560px;width:400px;height:160px;background:linear-gradient(90deg,#d00b10,#c1090e 85%,transparent);z-index:-1"></div>
{ck}{h}
<div style="position:absolute;left:986px;top:172px;width:252px;height:520px;border-radius:40px;background:#0b0b0f;padding:11px;transform:rotate(6deg);box-shadow:0 0 0 3px #aab,0 24px 44px rgba(0,0,20,.6)"><div style="width:100%;height:100%;border-radius:30px;background:#fff;overflow:hidden;position:relative">{s['screen']}</div></div>
<svg width="220" height="170" style="position:absolute;left:{s.get('arrow',[846,404])[0]}px;top:{s.get('arrow',[846,404])[1]}px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.5))"><path d="M14 150C22 84 62 48 118 42L112 10L196 58L128 116L124 84C78 88 48 108 34 152Z" fill="#EE0A0A" stroke="#fff" stroke-width="8" stroke-linejoin="round"/></svg>'''
open(P+'/_t.html','w').write(html)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files']);g=b.new_page(viewport={'width':1280,'height':720});g.goto('file://'+P+'/_t.html');g.evaluate('document.fonts.ready');g.wait_for_timeout(500);g.screenshot(path=sys.argv[2],type='jpeg',quality=93);b.close()
os.remove(P+'/_t.html')
