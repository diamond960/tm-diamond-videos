import json,os
R='render/';c=json.load(open('cues.json'));B='../br/f/'
d='var TLD=%s,FEATD=%s,CUED=%s,YD=%s,BRN=%s;'%(open(R+'timeline_fixed.json').read(),open(R+'feat.json').read(),json.dumps(c['cues']),json.dumps(c['y']),json.dumps({k:len(os.listdir(B+k)) for k in os.listdir(B)}))
open(R+'index.html','w').write(open(R+'index.tpl.html').read().replace('/*DATA*/',d));print('built')
