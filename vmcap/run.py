import sys, subprocess, socket, json, time, os, shutil
os.makedirs('out', exist_ok=True); T0 = time.time()
subprocess.run('qemu-img create -f qcow2 d.qcow2 40G; cp /usr/share/OVMF/OVMF_VARS_4M.fd vars.fd', shell=True)
q = subprocess.Popen('qemu-system-x86_64 -machine q35 -accel kvm -cpu host -smp 4 -m 8G -drive if=pflash,format=raw,readonly=on,file=/usr/share/OVMF/OVMF_CODE_4M.fd -drive if=pflash,format=raw,file=vars.fd -device VGA,edid=on,xres=1280,yres=720,vgamem_mb=64 -device qemu-xhci -device usb-tablet -device usb-kbd -device ahci,id=a -drive id=cd,if=none,media=cdrom,file=win.iso -device ide-cd,drive=cd,bus=a.0,bootindex=0 -drive id=hd,if=none,file=d.qcow2 -device ide-hd,drive=hd,bus=a.1,bootindex=1 -nic none -display none -qmp unix:q.sock,server=on,wait=off'.split())
for _ in range(50):
    try: s = socket.socket(socket.AF_UNIX); s.connect('q.sock'); break
    except OSError: time.sleep(.2)
f = s.makefile('rw')
def cmd(c, **a):
    f.write(json.dumps({'execute': c, 'arguments': a}) + '\n'); f.flush()
    while True:
        r = json.loads(f.readline())
        if 'return' in r or 'error' in r:
            if 'error' in r: print(c, a, r['error'])
            return r
f.readline(); cmd('qmp_capabilities'); n = 0
def shot(l):
    global n; n += 1; p = f'out/{n:03d}_{l}.png'; cmd('screendump', filename=os.path.abspath(p), format='png'); print(round(time.time() - T0), p, flush=True)
def key(*k, w=.35): cmd('send-key', keys=[{'type': 'qcode', 'data': x} for x in k], **{'hold-time': 60}); time.sleep(w)
M = {' ': 'spc', '\\': 'backslash', '.': 'dot', '/': 'slash', '-': 'minus', ';': 'semicolon', '=': 'equal', ',': 'comma'}
def typ(t):
    for c in t:
        if c == ':': key('shift', 'semicolon', w=.09)
        elif c in '{}': key('shift', 'bracket_left' if c == '{' else 'bracket_right', w=.09)
        elif c == '*': key('shift', '8', w=.09)
        elif c.isupper(): key('shift', c.lower(), w=.09)
        else: key(M.get(c, c), w=.09)
def click(x, y, w=1.0):
    ev = lambda *e: cmd('input-send-event', events=list(e))
    ev({'type': 'abs', 'data': {'axis': 'x', 'value': int(x / 1280 * 32767)}}, {'type': 'abs', 'data': {'axis': 'y', 'value': int(y / 720 * 32767)}}); time.sleep(.15)
    for d in (True, False): ev({'type': 'btn', 'data': {'down': d, 'button': 'left'}}); time.sleep(.1)
    time.sleep(w)
exec(open('vmcap/steps_%s.txt' % sys.argv[1]).read())
q.kill()
