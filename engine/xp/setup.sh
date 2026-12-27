# bash setup.sh PROJECT WORKDIR CAPTURES_DIR  (run from anywhere in the sandbox): copies engine + project into WORKDIR/render
set -e; X=$(cd "$(dirname "$0")"; pwd); W=$2; mkdir -p $W/render; cd $W; cp $X/render.js $X/stage.js render/; cp $X/page.html render/index.html; cp $X/projects/$1/scenes.js render/; cp -r $X/lib $X/assets render/; cp $X/../tm_render/render/{char,act}.js render/; mkdir -p render/shots; cp $3/*.png render/shots/; cp -r /home/user/aw/render/fonts render/; cp $X/mix.py .; rm -rf sfx; cp -r $X/sfx sfx; cp $X/../tm_render/projects/remote13/mk_act.py . ; python3 mk_act.py
python3 - <<'P'
import json; R='render/'
a=json.load(open('act.json')); json.dump
open(R+'data.js','w').write('var TLD=%s,FEATD=%s,SCD=%s;window.ACT_OVERRIDE=%s;'%(open(R+'timeline_fixed.json').read(),open(R+'feat.json').read(),open('scene.json').read(),json.dumps(a)))
P
echo SETUP
