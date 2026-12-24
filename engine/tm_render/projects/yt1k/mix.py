import json,subprocess,numpy as np,os
SR=48000
def rd(p,ch=2):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,ch).copy()
d=json.load(open('render/timeline_fixed.json'));C=json.load(open('cues.json'))['cues'];EV=json.load(open('sfx_events.json'))
def T(c):
    i,j=C[c];return d['sentences'][i]['caps'][j]['start']
END=d['duration']+8.5;N=int(END*SR)
subprocess.run(['ffmpeg','-v','error','-y','-i','voice.wav','-af','aresample=48000,highpass=f=70,equalizer=f=220:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=3:attack=5:release=90,loudnorm=I=-15:TP=-2:LRA=8','v.wav'],check=True)
v=np.zeros((N,2),np.float32);x=rd('v.wav');v[:min(N,len(x))]=x[:N]
rng=np.random.RandomState(4)
def whoosh():
    n=int(.45*SR);t=np.arange(n)/SR;y=rng.randn(n);Y=np.fft.rfft(y);f=np.fft.rfftfreq(n,1/SR);y=np.fft.irfft(Y/(1+(f/2300)**4),n)*np.sin(np.pi*t/.45)**2;return np.repeat(y[:,None],2,1).astype(np.float32)
AL={'chest':'menu-open','trap':'lever-pull','slide':'cancel','charge-tail':'confirm'}
G={}
def snd(k):
    if k in G:return G[k]
    if k in('whoosh','dash'):y=whoosh()
    else:
        q=AL.get(k,k)
        if k in('key','keys'):
            m=rd('s/mouse.wav');y=None
            n=int(.035*SR);t=np.arange(n)/SR;z=rng.randn(n)*np.exp(-t*170)*.6;y=np.repeat(z[:,None],2,1).astype(np.float32)
            if k=='keys':
                o=np.zeros((int(.75*SR),2),np.float32)
                for i in range(7):
                    p=int((i*.095+rng.rand()*.03)*SR);o[p:p+n]+=y*(.7+.3*rng.rand())
                y=o
        else:
            p=next((f's/{q}.{e}' for e in('wav','mp3') if os.path.exists(f's/{q}.{e}')),None)
            if not p:print('NOSND',k);return None
            y=rd(p);
            if k=='boil':y=y[:int(3.2*SR)];y[-SR//2:]*=np.linspace(1,0,SR//2)[:,None]
    pk=np.abs(y).max();y=y/max(pk,1e-6)*.8;G[k]=y;return y
fx=np.zeros((N,2),np.float32)
for e in EV:
    y=snd(e['k'])
    if y is None:continue
    i=int(e['t']*SR);j=min(N,i+len(y))
    if j>i:fx[i:j]+=y[:j-i]*e['g']*.33
np.clip(fx,-.8,.8,fx)
# music from his library, very low, ducked under the voice
mu=np.zeros((N,2),np.float32)
def seg(f,a,b,g,off=0):
    m=rd(f's/{f}.mp3');m=m/np.sqrt((m**2).mean())*.1;m=m[int(off*SR):];L=int((b-a)*SR);rep=[];n=0;X=int(1.5*SR)
    out=np.zeros((L,2),np.float32);p=0
    while p<L:
        q=m.copy();q[:X]*=np.linspace(0,1,X)[:,None];q[-X:]*=np.linspace(1,0,X)[:,None];e=min(L,p+len(q));out[p:e]+=q[:e-p];p+=len(q)-X
    F=int(1.2*SR);out[:F]*=np.linspace(0,1,F)[:,None];out[-F:]*=np.linspace(1,0,F)[:,None];i=int(a*SR);mu[i:i+L]+=out[:max(0,N-i)]*g
seg('m013',0,T('d1'),.9);seg('m007',T('d1'),T('d4'),.75);seg('m003',T('d4'),T('d6'),.7);seg('m013',T('d6'),T('d7'),.8);seg('m007',T('d7'),T('z1'),.75);seg('m008',T('z1')-.5,END,1.0,0)
w=int(.05*SR);r=np.sqrt(np.convolve((v**2).mean(1)[::w],np.ones(6)/6,'same'));du=np.interp(np.arange(N),np.arange(len(r))*w,np.clip(1-r*9,.42,1))[:,None]
mix=v+fx+mu*du*.62
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','loudnorm=I=-14.5:TP=-1.5:LRA=9','-ar','48000','mix.wav'],input=mix.astype(np.float32).tobytes(),check=True)
db=lambda z:20*np.log10(np.sqrt((z**2).mean())+1e-9);print('MIX',round(END,1),'voice',db(v).round(1),'music',db(mu*du*.62).round(1),'fx',db(fx).round(1),len(EV))
