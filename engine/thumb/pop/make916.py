# python3 make916.py spec.json out.jpg -> 1080x1920 "pop" thumbnail for Shorts (same pieces as make.py, stacked; screenshot with node playwright)
import json,sys,os,math,subprocess
P=os.path.dirname(os.path.abspath(__file__));s=json.load(open(sys.argv[1]));seed=[3]
def brush(x,y,w,h,col,rot,inner,z=2):
    seed[0]+=4
    return f'''<div style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{h}px;transform:rotate({rot}deg);z-index:{z}"><svg width="{w+80}" height="{h+40}" style="position:absolute;left:-40px;top:-20px;overflow:visible;filter:drop-shadow(0 7px 7px rgba(0,0,30,.5))"><defs><filter id="r{seed[0]}" x="-10%" y="-20%" width="120%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.22" numOctaves="3" seed="{seed[0]}"/><feDisplacementMap in="SourceGraphic" scale="46" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#r{seed[0]})"><rect x="34" y="16" width="{w+12}" height="{h+8}" fill="{col}"/></g></svg><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;white-space:nowrap">{inner}</div></div>'''
C={'yellow':('#FFF200','#050505'),'red':('#EE0A0A','#fff')}
h='';y=120
for t,c,fs in s['lines']:
    bg,fg=C[c];h+=brush(60,y,960,220,bg,-3,f'<span class="k" style="font-size:{fs}px;color:{fg};transform:scaleY(1.25);{"text-shadow:6px 7px 0 #5a0000" if c=="red" else ""}">{t}</span>');y+=226
h+=brush(130,y+16,820,120,'#fff',-2,f'<span class="k" style="font-size:{s.get("strip_fs",80)}px;transform:scaleY(1.2)">{s["strip"]}</span>')
h+=brush(700,1000,330,130,'#FFF200',5,f'<span class="k" style="font-size:{s.get("corner_fs",50)}px;color:#050505;text-align:center;line-height:1.02">{s["corner"]}</span>',6)
ck=''.join(f'<div style="position:absolute;left:36px;top:{1600+i*88}px;display:flex;align-items:center;z-index:5"><div style="width:80px;height:80px;border-radius:50%;background:#13c21b;border:6px solid #fff;box-shadow:0 0 0 4px #000;color:#fff;font:900 52px/66px Kb;text-align:center;z-index:2">✓</div><div class="k" style="background:#050505;margin-left:-18px;padding:4px 34px 4px 44px;font-size:54px;line-height:66px;transform:skewX(-6deg)">{c}</div></div>' for i,c in enumerate(s['checks']))
R=lambda a:(540+2200*math.cos(a),900+2200*math.sin(a))
rays=''.join('<path d="M540 900L%f %fL%f %fZ"/>'%(R(a*.5236)+R(a*.5236+.07)) for a in range(12))
html=f"""<!doctype html><meta charset="utf-8"><style>@font-face{{font-family:Kb;src:url(fonts/Kanit-BlackItalic.ttf)}}@font-face{{font-family:Ke;src:url(fonts/Kanit-ExtraBoldItalic.ttf)}}*{{margin:0;box-sizing:border-box}}.k{{font-family:Kb;color:#fff;letter-spacing:-1px;line-height:1;display:inline-block}}.G{{color:#0a7d12}}.R{{color:#EE0A0A}}
body{{width:1080px;height:1920px;overflow:hidden;position:relative;background:radial-gradient(circle at 45% 50%,#1d8bff 0%,#0b4fe0 38%,#04188c 78%,#020c55 100%)}}</style><svg width="1080" height="1920" style="position:absolute;opacity:.18"><g fill="#7cc4ff">{rays}</g></svg>
<img src="man.png" style="position:absolute;left:-70px;top:{s.get('man_top',930)}px;width:{s.get('man_w',780)}px;filter:drop-shadow(0 0 4px #fff) drop-shadow(0 0 4px #fff) drop-shadow(0 10px 18px rgba(0,0,0,.45));z-index:3">{ck}{h}
<div style="position:absolute;left:640px;top:1130px;width:390px;height:690px;border-radius:56px;background:#0b0b0f;padding:16px;transform:rotate(6deg);box-shadow:0 0 0 4px #aab,0 24px 44px rgba(0,0,20,.6);z-index:4"><div style="width:100%;height:100%;border-radius:42px;background:#fff;overflow:hidden">{s['screen']}</div></div>
<svg viewBox="0 0 220 170" style="position:absolute;left:470px;top:1400px;width:260px;height:200px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.5));z-index:5"><path d="M14 150C22 84 62 48 118 42L112 10L196 58L128 116L124 84C78 88 48 108 34 152Z" fill="#EE0A0A" stroke="#fff" stroke-width="8" stroke-linejoin="round"/></svg>"""
open(P+'/_t.html','w').write(html)
js="const{chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const g=await b.newPage({viewport:{width:1080,height:1920}});await g.goto('file://'+process.argv[1]);await g.evaluate(()=>document.fonts.ready);await g.waitForTimeout(500);await g.screenshot({path:process.argv[2],type:'jpeg',quality:92});await b.close()})()"
subprocess.run(['node','-e',js,P+'/_t.html',os.path.abspath(sys.argv[2])],check=True,env={**os.environ,'NODE_PATH':os.environ.get('NODE_PATH','/usr/local/lib/node_modules')})
os.remove(P+'/_t.html')
