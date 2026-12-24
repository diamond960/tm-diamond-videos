# sheet.sh OUT cue-or-time...
export NODE_PATH=/usr/local/lib/node_modules; O=$1; shift; rm -rf snap; mkdir snap
TS=$(python3 -c "
import json,re,sys
C=json.load(open('cues.json'))['cues'];d=json.load(open('render/timeline_fixed.json'))
for a in sys.argv[1:]:
    m=re.match(r'^([a-z]\w*?)([+-][\d.]+)?$',a)
    t=(d['sentences'][C[m[1]][0]]['caps'][C[m[1]][1]]['start']+float(m[2] or 0)) if m else (float(a) if float(a)>=0 else d['duration']-float(a))
    print(round(t,2))" "$@")
timeout 110 node dbg.js $TS | grep -v '^c1:' | head -20; L="";for t in $TS; do L="$L snap/$t.jpg"; done; montage $L -resize 640x360 -tile 3x -geometry +4+4 -quality 72 $O.jpg
