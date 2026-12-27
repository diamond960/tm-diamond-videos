# bash setup.sh PROJECT WORKDIR CAPTURES_DIR  (run from anywhere in the sandbox): copies engine + project into WORKDIR/render
set -e; X=$(cd "$(dirname "$0")"; pwd); W=$2; mkdir -p $W/render; cd $W; cp $X/render.js $X/stage.js render/; cp $X/page.html render/index.html; cp $X/projects/$1/scenes.js render/; cp -r $X/lib $X/assets render/; cp $X/../tm_render/render/{char,act}.js render/; mkdir -p render/shots; cp $3/*.png render/shots/; cp -r /home/user/aw/render/fonts render/; cp $X/mix.py .; rm -rf sfx; cp -r $X/sfx sfx; cp $X/../tm_render/projects/remote13/mk_act.py . ; python3 mk_act.py
python3 - <<'P'
import json; R='render/'
a=json.load(open('act.json')); json.dump
open(R+'data.js','w').write('var TLD=%s,FEATD=%s,SCD=%s;window.ACT_OVERRIDE=%s;'%(open(R+'timeline_fixed.json').read(),open(R+'feat.json').read(),open('scene.json').read(),json.dumps(a)))
P
echo SETUP
cp $X/common.js render/
if [ -n "$VERT" ]; then python3 - <<'P'
p='render/index.html';s=open(p).read()
s=s.replace('width:1920px;height:1080px','width:1080px;height:1920px').replace('width="1920" height="1080"','width="1080" height="1920"').replace('</style>','#cap{bottom:auto;top:1034px;font-size:46px}#tag{left:0;right:0;justify-content:center;top:46px;font-size:28px}#prog{height:9px;bottom:auto;top:0}</style><script>window.VPORT=[1080,1920]</script>')
open(p,'w').write(s)
P
fi
echo READY
