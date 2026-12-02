import json, sys, os
P = os.path.dirname(os.path.abspath(__file__)); R = P + '/render/'
UI = sys.argv[1] if len(sys.argv) > 1 else 'ui.js'
tl = json.load(open(R + 'timeline_fixed.json')); feat = json.load(open(R + 'feat.json')); sc = json.load(open(P + '/scene.json'))
A = json.load(open(P + '/act.json'))
html = open(R + 'head.html').read().replace('/*UICSS*/', open(R + 'ui.css').read() if os.path.exists(R + 'ui.css') else '')
html += ('<script>\nvar TLD = %s, FEATD = %s, SCD = %s;\nwindow.ACT_OVERRIDE = %s;\n</script>\n' % (json.dumps(tl), json.dumps(feat), json.dumps(sc), json.dumps(A)))
html += '<script src="char.js"></script><script src="act.js"></script><script src="%s"></script><script src="eng.js"></script>\n</body></html>' % UI
open(R + 'index.html', 'w').write(html); print('ok', len(html))
