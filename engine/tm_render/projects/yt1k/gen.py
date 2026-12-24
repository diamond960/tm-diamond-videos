import json,re
S=[];cues={}
for ln in open('script.txt',encoding='utf8'):
    ln=ln.rstrip('\n')
    if not ln or ln[0]=='#':continue
    sp,gap,tx=ln.split('|',2);caps=[];say=[]
    i=len(S)
    for m in re.finditer(r'<(\w+)>|(\*?)\[([^|\]]*)\|([^\]]*)\]([^\s*]*)(\*?)|(\S+)',tx):
        if m.group(1):cues[m.group(1)]=[i,len(caps)];continue
        if m.group(3) is not None:d=m.group(3)+m.group(5);w=(m.group(4)+m.group(5)).split();y=bool(m.group(2))
        else:
            d=m.group(7);y='*' in d;d=d.replace('*','');w=[d]
            if not d:continue
        say+=w;caps.append([d,len(w),int(y)])
    S.append(dict(say=' '.join(say),speed=float(sp),gap=float(gap),seg=str(i),cap=[c[:2] for c in caps],y=[c[2] for c in caps]))
json.dump(S,open('script.json','w'));json.dump(dict(cues=cues,y=[s['y'] for s in S]),open('cues.json','w'))
print(len(S),'lines',sum(len(s['say'].split()) for s in S),'words',len(cues),'cues')
