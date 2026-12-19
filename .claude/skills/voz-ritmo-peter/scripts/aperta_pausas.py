"""Corte seco: encurta os silêncios da narração para o ritmo do Peter (quase sem respiro).
Uso: python3 aperta_pausas.py entrada.wav saida.wav [--teto 0.16] [--manter 12.3,40.1] [--ritmo 1.0]
- Silêncio até 0.10 s fica como está; acima disso vira 0.10 + 10% do excesso, com teto (padrão 0.16 s).
- --manter: instantes (s, no áudio de entrada) cujas pausas não são mexidas (respiro dramático antes de uma revelação).
- --ritmo: acelera sem mudar o tom (atempo do ffmpeg), use só se o medidor apontar fala lenta mesmo depois do corte.
"""
import sys, subprocess, numpy as np, soundfile as sf, argparse
ap=argparse.ArgumentParser(); ap.add_argument('ent'); ap.add_argument('sai'); ap.add_argument('--teto',type=float,default=.16)
ap.add_argument('--manter',default=''); ap.add_argument('--ritmo',type=float,default=1.0); ap.add_argument('--limiar',type=float,default=22)
a=ap.parse_args()
x,sr=sf.read(a.ent,dtype='float32'); mono=x if x.ndim==1 else x.mean(1)
h=int(sr*.01); n=len(mono)//h; e=np.sqrt(np.mean(mono[:n*h].reshape(n,h)**2,1))+1e-9; db=20*np.log10(e)
mudo=db<np.percentile(db,95)-a.limiar
man=[float(t) for t in a.manter.split(',') if t]
seg=[];i=0;cur=0
while i<n:
    if mudo[i]:
        j=i
        while j<n and mudo[j]: j+=1
        g=(j-i)*h/sr; t0=i*h/sr
        if 0<i and j<n and g>.10 and not any(t0-.05<=m<=t0+g+.05 for m in man):
            novo=min(a.teto,.10+.1*(g-.10)); keep=int(novo*sr)
            a0=i*h; b0=j*h; meio=keep//2
            seg.append((cur,a0+meio)); cur=b0-(keep-meio)
        i=j
    else: i+=1
seg.append((cur,len(mono)))
f=int(.004*sr); out=[]
for s,b in seg:
    p=x[s:b].copy()
    if len(p)>2*f:
        r=np.linspace(0,1,f); p[:f]*=r[:,None] if p.ndim>1 else r; p[-f:]*=r[::-1][:,None] if p.ndim>1 else r[::-1]
    out.append(p)
y=np.concatenate(out); sf.write(a.sai,y,sr)
if abs(a.ritmo-1)>1e-3:
    tmp=a.sai+'.tmp.wav'; sf.write(tmp,y,sr); subprocess.run(['ffmpeg','-v','error','-y','-i',tmp,'-filter:a',f'atempo={a.ritmo}',a.sai],check=True); subprocess.run(['rm',tmp])
print(f'{len(mono)/sr:.1f}s -> {sf.info(a.sai).duration:.1f}s ({len(seg)-1} pausas encurtadas)')
