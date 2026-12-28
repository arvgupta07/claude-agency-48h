"""Original soundtrack for the explainer, synthesised from scratch (no samples).
python make_music.py -> music.wav    Needs numpy + scipy. 96 BPM, 12 bars = 30 s."""
import os, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
SR=48000; BEAT=.625; N=SR*30
dry=np.zeros((N+SR*3,2)); wet=np.zeros_like(dry); rng=np.random.default_rng(7)
f=lambda m:440*2**((m-69)/12)
def add(x,t,g=1,pan=0,send=.2):
    i=int(max(0,t)*SR); st=np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1)*g*1.41
    st=st[:len(dry)-i]; dry[i:i+len(st)]+=st; wet[i:i+len(st)]+=st*send
def T(d): return np.arange(int(d*SR))/SR
def edge(x,a=.004,r=.02):
    n=int(a*SR);m=int(r*SR);x=x.copy();x[:n]*=np.linspace(0,1,n);x[-m:]*=np.linspace(1,0,m);return x
def filt(x,fc,kind='low'): return sosfilt(butter(2,fc,kind,fs=SR,output='sos'),x)
def marimba(m,d=.7):
    t=T(d);w=2*np.pi*f(m)*t
    return edge(np.sin(w)*np.exp(-t*6)+.28*np.sin(3.93*w)*np.exp(-t*20)+.08*np.sin(9.2*w)*np.exp(-t*45),.002)
def bell(m,d=1.6):
    t=T(d);w=2*np.pi*f(m)*t
    return edge(np.sin(w)*np.exp(-t*3.2)+.4*np.sin(2.01*w)*np.exp(-t*5)+.2*np.sin(4.1*w)*np.exp(-t*9),.002)
def bass(m,d):
    t=T(d);w=2*np.pi*f(m)*t
    return edge((np.sin(w)+.35*np.sin(2*w)+.1*np.sin(3*w))*np.exp(-t*2.2),.008,.05)
def pad(ms,d):
    t=T(d);x=sum(np.sin(2*np.pi*f(m)*t*(1+dt)+k)+.25*np.sin(4*np.pi*f(m)*t*(1+dt)) for k,m in enumerate(ms) for dt in(-.0018,.0018))
    return edge(x/len(ms),.25,.5)
def kick(): t=T(.28);return edge(np.sin(2*np.pi*(48*t+5.2*(1-np.exp(-t*28))))*np.exp(-t*13),.002)
def shaker(): t=T(.07);return edge(filt(rng.normal(size=len(t)),6500,'high')*np.exp(-t*55),.004)
def clap(): t=T(.16);return edge(filt(filt(rng.normal(size=len(t)),1100,'high'),5500)*np.exp(-t*28),.002)
def whoosh(d): 
    t=T(d);return filt(filt(rng.normal(size=len(t)),350,'high'),1600)*np.sin(np.pi*t/d)**2
# harmony, one chord per 2.5 s bar: gentle worry -> lift -> home
ch=[(57,60,64),(53,57,60),(55,59,62),(60,64,67),(57,60,64),(53,57,60),(55,59,62),(60,64,67),(53,57,60),(55,59,62),(53,57,60),(60,64,67)]
for b,c in enumerate(ch):
    t0=b*4*BEAT; full=7<=b<=9; quiet=b<3
    add(pad(c,4*BEAT+.4),t0,.05 if quiet else .06,0,.5)
    root=c[0]-24 if c[0]>=55 else c[0]-12
    for q,l in ((0,1.4),(2.5,.5),(3,.9)) if not quiet else ((0,2.2),): add(bass(root,l*BEAT),t0+q*BEAT,.24,0,0)
    arp=[c[0],c[2],c[1]+12,c[2],c[0]+12,c[2],c[1]+12,c[2]]
    for k,m in enumerate(arp):
        if quiet and k%2: continue
        if 10.9<t0+k*BEAT/2<13.3: continue              # leave room for the coin count
        if b==11 and k>3: continue
        add(marimba(m+12),t0+k*BEAT/2,.13 if not quiet else .11,(-.35 if k%2 else .35),.3)
    if b>=3 and b<11:
        for q in(0,2): add(kick(),t0+q*BEAT,.42,0,0)
        for k in range(8): add(shaker(),t0+k*BEAT/2,.05 if k%2 else .03,.3,.1)
        if b>=4:
            for q in(1,3): add(clap(),t0+q*BEAT,.11,-.1,.25)
    if full:
        for q,m in((0,c[2]+12),(1.5,c[1]+24),(2,c[2]+12),(3,c[0]+24)): add(bell(m,.9),t0+q*BEAT,.055,0,.5)
# sounds on picture (times match animation.js)
for i,t in enumerate((.625,1.25,1.875,2.5,3.125)): add(marimba(76-[0,2,4,7,9][i],.5),t,.22,.3,.3)   # payments go out
add(whoosh(.8),7.0,.16,0,.2); add(bell(79,.7),8.5,.12,0,.4)
for j,m in enumerate((72,74,76,79,81,84,86,88)): add(marimba(m,.6),10.9375+j*.3125,.27,-.4+j*.11,.35)   # 72 -> 80
for m in(84,88,91): add(bell(m,1.2),13.4375+(m-84)*.012,.08,0,.5)
add(whoosh(.5),13.75,.10); add(whoosh(1.2),16.3,.18); add(bell(84),17.71,.16,.3,.4)
for i in range(4): add(bell((79,81,84,88)[i],.8),18.555+i*.3125,.11,.3,.4)
for i,t in enumerate(np.linspace(20.5625,23.125,41)): add(marimba((72,74,76,79,81)[i%5]+12*(i//21),.25),t,.045+.0012*i,.4*rng.uniform(-1,1),.2)
for k,m in enumerate((72,76,79,84,88)): add(bell(m,2.2),23.125+k*.03,.12,0,.6)                        # goal reached
add(whoosh(.9),24.5,.16)
for t,m in((25.0,72),(25.3125,76),(25.625,79),(26.25,84)): add(bell(m,1.4),t,.11,0,.5)
add(marimba(84,.4),27.55,.2)
for k,m in enumerate((60,67,72,76,79)): add(bell(m,2.4),27.5+k*.04,.08,0,.6)
t=T(1.5); ir=np.stack([rng.normal(size=len(t))*np.exp(-t*4.5) for _ in(0,1)],1); ir=np.stack([filt(filt(ir[:,k],4500),250,'high') for k in(0,1)],1); ir/=np.sqrt((ir**2).sum(0))
mix=dry+.55*np.stack([fftconvolve(wet[:,k],ir[:,k])[:len(wet)] for k in(0,1)],1)
mix=np.stack([filt(mix[:,k],35,'high') for k in(0,1)],1)[:N]
n=int(.9*SR); mix[-n:]*=(np.cos(np.linspace(0,np.pi,n))[:,None]+1)/2
mix/=np.abs(mix).max(); mix=np.tanh(mix*1.5)/np.tanh(1.5)
pk=np.abs(resample_poly(mix,4,1,axis=0)).max(); mix*=10**(-1.5/20)/pk
wavfile.write(os.path.join(os.path.dirname(os.path.abspath(__file__)),'music.wav'),SR,(mix*32767).astype(np.int16))
