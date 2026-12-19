"""Biblioteca de efeitos, todos gerados por código."""
import numpy as np
from scipy.signal import butter,sosfilt
sr=44100; r=np.random.default_rng(5)
def reinicia():
    global r; r=np.random.default_rng(5); return r
t_=lambda d:np.arange(int(d*sr))/sr
def filt(x,lo,hi): return sosfilt(butter(2,[lo,hi],'band',fs=sr,output='sos'),x)
def tom(a,b,d,k=5):
    t=t_(d); return np.sin(2*np.pi*np.cumsum(a*(b/a)**(t/d))/sr)*np.exp(-k*t/d)*np.minimum(1,t*500)
def nz(d,lo,hi,env='sino',p=1):
    x=filt(r.normal(0,1,int(d*sr)),lo,hi); x/=abs(x).max(); u=np.linspace(0,1,len(x)); return x*{'sino':np.sin(np.pi*u)**p,'cai':np.exp(-6*u),'sobe':u**2.2}[env]
pop=lambda f=600:tom(f,f*1.9,.08,4)
def whoosh(d=.35,hi=5000): return nz(d,400,hi,'sino',1.5)
def baque(): x=tom(150,42,.35,5); n=.35*nz(.06,800,5000,'cai'); x[:len(n)]+=n; return x
def carimbo(): x=baque(); x[:2600]+=.4*nz(2600/sr,1500,7000,'cai')[:2600]; return x
def chiado(d): x=nz(d,3000,11000,'sino',.35); return x*(.65+.35*np.repeat(r.random(len(x)//300+1),300)[:len(x)])
def bolha(): a=r.uniform(220,600); return tom(a,a*2.2,r.uniform(.05,.11),3)
def splash(): x=nz(.6,500,6000,'cai'); x[:int(.35*sr)]+=.8*tom(200,70,.35,4)[:int(.35*sr)]; return x
def gole(): t=t_(.42); f=260-150*np.sin(np.pi*t/.42)+90*(t>.22); return np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*t/.42)**.6*(1+.5*np.sin(2*np.pi*26*t))*.7
def gosma(): t=t_(.5); x=nz(.5,250,1800,'sino',.6); return x*(.5+.5*np.sin(2*np.pi*(9+14*t)*t))+.4*tom(130,320,.5,2)
def sino(f=1200,d=.7): t=t_(d); return sum(np.sin(2*np.pi*f*k*t)*np.exp(-(5+3*k)*t)/k for k in(1,2.01,3.02))*.6
def martelo(): return tom(900,600,.06,5)+.6*tom(2300,1900,.06,7)
def broca(d):
    t=t_(d); f=150+35*np.minimum(1,t*4)+6*np.sin(2*np.pi*7*t); ph=np.cumsum(f)/sr; x=2*(ph%1)-1+.6*(2*((ph*3.02)%1)-1); x=filt(x,200,3500)+.25*nz(d,2500,7000,'sino',.2); return x*np.minimum(1,t*15)*np.minimum(1,(d-t)*12)*.55
def alarme(d): t=t_(d); f=np.where((t*2.6)%1<.5,740,560); x=np.sin(2*np.pi*np.cumsum(f)/sr); return np.tanh(2*x)*np.minimum(1,t*20)*np.minimum(1,(d-t)*8)*.5
def rasga(): x=nz(.5,900,9000,'sino',.6); return x*(.4+.6*np.repeat(r.random(len(x)//180+1),180)[:len(x)])
def riser(d): t=t_(d); return (.5*np.sin(2*np.pi*np.cumsum(180*2**(t/d*2))/sr)+nz(d,1000,8000,'sobe'))*(t/d)**2
# --- entraram com o vídeo da febre ---
def fogo(d):
    x=.5*nz(d,150,900,'sino',.3); n=int(d*38)
    for _ in range(n):
        i=int(r.random()*(len(x)-900)); k=int(r.uniform(150,850)); x[i:i+k]+=r.uniform(.2,.8)*r.normal(0,1,k)*np.exp(-7*np.linspace(0,1,k))
    return filt(x,150,9000)
def dentes(d):
    x=np.zeros(int(d*sr)); t=0
    while t<d-.04: c=tom(2600+r.uniform(-300,300),1900,.022,6); i=int(t*sr); x[i:i+len(c)]+=c[:len(x)-i]; t+=.062+r.uniform(0,.012)
    return x
def vento(d): t=t_(d); return nz(d,350,1500,'sino',.5)*(.6+.4*np.sin(2*np.pi*1.7*t))
def alavanca(): x=np.zeros(int(.5*sr)); a=filt(np.sign(np.sin(2*np.pi*np.cumsum(np.linspace(38,90,int(.22*sr)))/sr)),200,3000); x[:len(a)]+=.4*a; b=baque(); i=int(.22*sr); x[i:i+len(b)]+=1.2*b[:len(x)-i]; s_=sino(430,.28); x[i:i+len(s_)]+=.5*s_[:len(x)-i]; return x
def mosquito(d): t=t_(d); f=560+45*np.sin(2*np.pi*1.3*t)+18*np.sin(2*np.pi*7*t); p=np.cumsum(f)/sr; return filt(2*(p%1)-1,400,5000)*np.minimum(1,t*5)*np.minimum(1,(d-t)*5)*(.7+.3*np.sin(2*np.pi*.9*t))
def tambor(): return tom(190,85,.16,5)+.25*nz(.16,300,2500,'cai')
def corneta(f,d=.2): t=t_(d); return np.tanh(1.5*sum(np.sin(2*np.pi*f*k*t)/k for k in(1,2,3,4,5)))*np.minimum(1,t*60)*np.minimum(1,(d-t)*14)*.5
def espada(): return .6*sino(2400,.4)+.5*nz(.4,4000,12000,'cai')
