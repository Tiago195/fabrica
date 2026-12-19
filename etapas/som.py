"""Etapa 8a: junta voz e efeitos."""
import json, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
def mixa(RAIZ,video,saida):
    sys.path.insert(0,str(RAIZ/'sons')); import sons
    T=json.loads((saida/'tempos.json').read_text('utf8')); S,M=T['S'],T['M']; sr=sons.sr; N=int(S['fim']/30*sr); r=sons.reinicia(); fx=np.zeros((N,2)); LOG=[]
    def E_(f,x,g,n,pan=0):
        i=int(f/30*sr)
        if i<0: x=x[-i:]; i=0
        x=x[:max(0,N-i)]*g; fx[i:i+len(x),0]+=x*np.cos((pan+1)*np.pi/4)*1.2; fx[i:i+len(x),1]+=x*np.sin((pan+1)*np.pi/4)*1.2; LOG.append(n)
    amb={**{k:v for k,v in vars(sons).items() if not k.startswith('__')},'r':r,'E_':E_,'S':S,'marco':lambda n:M[n],'GR':lambda id:[g['p'][0]['em'] for l in T['L'] if l['id']==id for g in l['g']]}
    exec(compile((RAIZ/'videos'/video/'sons.py').read_text('utf8'),f'{video}/sons.py','exec'),amb)
    v,vs=sf.read(saida/'voz.wav'); v=resample_poly(v,147,80); v=np.pad(v,(0,max(0,N-len(v))))[:N]; v=sosfilt(butter(2,75,'high',fs=sr,output='sos'),v)
    v=v*.1/np.sqrt((v[abs(v)>.01]**2).mean()); e=np.sqrt(np.convolve(v**2,np.ones(4410)/4410,'same')); e=np.minimum(1,e/.05); e=np.convolve(e,np.ones(5000)/5000,'same')
    mudo=json.loads((RAIZ/'videos'/video/'video.json').read_text('utf8')).get('sem_voz') # só efeitos: a voz fica de guia para o tempo
    if mudo: v,e=v*0,e*0
    m=np.stack([v,v],1)+fx*.58*(1-.42*e)[:,None]; k=int(.25*sr); m[-k:]*=np.linspace(1,0,k)[:,None]
    sf.write(saida/'mix.wav',np.tanh(m*1.1)/1.1,sr)
    subprocess.run(['ffmpeg','-v','error','-y','-i',str(saida/'mix.wav'),'-af',f'loudnorm=I={-17 if mudo else -14}:TP=-1.2:LRA={14 if mudo else 9}','-ar','48000',str(saida/'final.wav')],check=True); print(f'  {len(LOG)} efeitos sincronizados')
