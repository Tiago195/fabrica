"""Etapa 7: ouve a voz, acha o tempo de cada palavra e grava tempos.json."""
import json, os, re, difflib, subprocess, sys
from math import gcd
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
RAIZ=Path(__file__).resolve().parent.parent
MODELO=Path(os.environ.get('FABRICA_MODELO',RAIZ/'modelos/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8'))
TELAS=dict(vertical=(1080,1920),horizontal=(1920,1080),metade=(1080,960))
class Parou(Exception): pass
limpa=lambda s:re.sub(r"[^\w']",'',s.lower().replace('’',"'"))
def le_fala(txt):
    """'de [muco]muco,<gel> / na parede' -> grupos de palavras com marco e cor"""
    G=[dict(quebra=False,p=[])]
    for tk in txt.split():
        if tk in('/','//'): G.append(dict(quebra=tk=='//',p=[])); continue
        m=re.fullmatch(r'(?:\[(\w+)\])?([^\[\]<>]+)(?:<(\w+)>)?',tk)
        if not m: raise Parou(f'Não entendi "{tk}" em: {txt}')
        G[-1]['p'].append(dict(t=m[2],marco=m[1],cor=m[3]))
    return G
def confere_texto(V,T):
    for f in V['falas']:
        if f not in T['falas']: raise Parou(f'Falta a fala "{f}" no texto.json')
        tem=[p['marco'] for g in le_fala(T['falas'][f]) for p in g['p'] if p['marco']]; quer=V['marcos'].get(f,[])
        if tem!=quer: raise Parou(f'Marcos da fala "{f}": esperava {quer}, nesta ordem, e achei {tem}')
def texto_puro(V,T): return [' '.join(p['t'] for g in le_fala(T['falas'][f]) for p in g['p']) for f in V['falas']]
def ouve(a,sr):
    import sherpa_onnx
    if not MODELO.exists(): raise Parou('Modelo de escuta não encontrado. Rode: python etapas/baixa_modelo.py')
    R=sherpa_onnx.OfflineRecognizer.from_transducer(*[str(MODELO/x) for x in('encoder.int8.onnx','decoder.int8.onnx','joiner.int8.onnx','tokens.txt')],num_threads=os.cpu_count() or 2,model_type='nemo_transducer')
    q=20*np.log10(np.sqrt(np.convolve(a**2,np.ones(480)/480,'same'))+1e-9); L=q>-48
    idx=np.flatnonzero(np.diff(np.r_[0,L.astype(int),0])); p=[list(x) for x in zip(idx[::2],idx[1::2])]
    if not p: raise Parou('O áudio está em silêncio.')
    m=[p[0]]
    for x in p[1:]:
        if x[0]-m[-1][1]<.24*sr: m[-1][1]=x[1]
        else: m.append(x)
    W=[]
    for s,f in (x for x in m if x[1]-x[0]>.2*sr):
        s0=max(0,s-1200); b=resample_poly(a[s0:f+1200],16000//gcd(sr,16000),sr//gcd(sr,16000)).astype('float32')
        st=R.create_stream(); st.accept_waveform(16000,np.pad(b,4000)); R.decode_stream(st); ws=[]
        for k,t in zip(st.result.tokens,st.result.timestamps):
            if k.startswith(' ') or not ws: ws.append([k.strip(),max(0,t-.25)])
            else: ws[-1][0]+=k
        ws=[[w,s0/sr+t,f/sr] for w,t in ws if limpa(w)]
        if ws: ws[0][1]=max(ws[0][1],s/sr)
        W+=ws
    return W
def casa(alvo,W):
    A=[limpa(x) for x in alvo]; B=[limpa(x[0]) for x in W]; t=[None]*len(A); e=[None]*len(A); difs=[]
    for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes():
        if op=='equal' or (op=='replace' and i2-i1==j2-j1):
            for k in range(i2-i1):
                if op=='replace' and difflib.SequenceMatcher(None,A[i1+k],B[j1+k]).ratio()<.5: difs.append((i1+k,A[i1+k],B[j1+k])); continue
                t[i1+k],e[i1+k]=W[j1+k][1:]
        elif i2>i1 and j2>j1 and difflib.SequenceMatcher(None,''.join(A[i1:i2]),''.join(B[j1:j2])).ratio()>.8:   # "wide screen" x "widescreen"
            t0,t1=W[j1][1],min(W[j2][1] if j2<len(W) else W[j2-1][2],W[j2-1][2]); tam=[len(x) for x in A[i1:i2]]; ac=0
            for k in range(i1,i2): t[k]=t0+(t1-t0)*ac/sum(tam); e[k]=W[j2-1][2]; ac+=tam[k-i1]
        else: difs.append((i1,' '.join(A[i1:i2]) or '(nada)',' '.join(B[j1:j2]) or '(nada)'))
    return t,e,difs
def sincroniza(video,idioma,saida):
    D=RAIZ/'videos'/video; V=json.loads((D/'video.json').read_text('utf8')); I=D/'idiomas'/idioma; T=json.loads((I/'texto.json').read_text('utf8'))
    confere_texto(V,T)
    if not (I/'voz.wav').exists(): raise Parou(f'Falta o áudio: {I/"voz.wav"}')
    subprocess.run(['ffmpeg','-v','error','-y','-i',str(I/'voz.wav'),'-ac','1','-ar','24000',str(saida/'bruta.wav')],check=True)
    a,sr=sf.read(saida/'bruta.wav',dtype='float32')
    q=20*np.log10(np.sqrt(np.convolve(a**2,np.ones(480)/480,'same'))+1e-9); on=np.flatnonzero(q>-48)
    if not len(on): raise Parou('O áudio está em silêncio.')
    a=a[:on[-1]+int(.1*sr)]
    if V.get('original'): pass   # voz de um vídeo de verdade: não mexe no começo, para casar com a imagem
    elif on[0]<.05*sr: a=np.concatenate([np.zeros(int(.12*sr)-on[0],'float32'),a])   # começa colado: dá um respiro
    elif on[0]>.2*sr: a=a[on[0]-int(.12*sr):]                                      # demora a começar: corta a sobra
    sf.write(saida/'limpa.wav',a,sr)
    if V.get('original'): subprocess.run(['ffmpeg','-v','error','-y','-i',str(saida/'limpa.wav'),'-ar','24000',str(saida/'voz.wav')],check=True)
    else: subprocess.run(['ffmpeg','-v','error','-y','-i',str(saida/'limpa.wav'),'-af','highpass=f=70,acompressor=threshold=-24dB:ratio=3:attack=8:release=180:makeup=2,equalizer=f=3200:t=q:w=1:g=1.5','-ar','24000',str(saida/'voz.wav')],check=True)
    W=json.loads((I/'palavras.json').read_text('utf8')) if (I/'palavras.json').exists() else ouve(a,sr); F=V['fps']; G={f:le_fala(T['falas'][f]) for f in V['falas']}   # palavras.json: tempos já conhecidos (vídeo original)
    P=[(f,p) for f in V['falas'] for g in G[f] for p in g['p']]; t,e,difs=casa([p['t'] for _,p in P],W)
    ruins=sum(x is None for x in t)
    for i,x,y in difs: print(f'  aviso, fala "{P[min(i,len(P)-1)][0]}": roteiro diz "{x}", ouvi "{y}"')
    if ruins/len(P)>.12:
        piores=sorted({P[i][0] for i in range(len(P)) if t[i] is None},key=V['falas'].index)
        raise Parou(f'A voz não bate com o roteiro: {ruins} de {len(P)} palavras não encontradas. Falas com problema: {", ".join(piores)}')
    dur=len(a)/sr
    for i in range(len(t)):
        if t[i] is None:
            n=next((k for k in range(i,len(t)) if t[k] is not None),None); ant=t[i-1] if i else 0; e[i]=e[i-1] if i else dur
            t[i]=ant+((t[n] if n is not None else dur)-ant)/((n if n is not None else len(t))-i+1)
            if P[i][1]['marco']: print(f'  aviso: o marco "{P[i][1]["marco"]}" ficou com tempo estimado')
    M={}; L=[]; i=0
    for f in V['falas']:
        n=sum(len(g['p']) for g in G[f]); j=i+n; nx=t[j] if j<len(t) else 99
        ini,fim=round(t[i]*F),round(min(e[j-1],nx)*F); ini0=i
        for g in G[f]:
            for p in g['p']:
                p['em']=max(0,round(t[i]*F)-1); i+=1
                if p['marco']: M[p['marco']]=p['em']
        L.append(dict(id=f,ini=ini,fim=fim,g=G[f]))
    for f,ms in V['marcos'].items():
        for x,y in zip(ms,ms[1:]):
            if M[y]<=M[x]: M[y]=M[x]+1
    S={c:(0 if d is None else next(l['ini'] for l in L if l['id']==f)+d) for c,f,d in V['cenas']}; S['fim']=round(dur*F)+V['folga_final']
    v=list(S.items())
    for (x,p),(y,q_) in zip(v,v[1:]):
        if q_-p<24: print(f'  aviso: a cena {x} ficou curta demais ({(q_-p)/F:.1f}s)')
    for m,c in V.get('carimbos',[]):
        if (S[c]-M[m])/F<.8: print(f'  aviso: o texto do marco "{m}" fica só {(S[c]-M[m])/F:.1f}s na tela. Passe o marco para uma palavra antes.')
    W_,H_=TELAS[V.get('formato','vertical')]; json.dump(dict(cauda=min(90,V['folga_final']+30),W=W_,H=H_,idioma=idioma,S=S,M=M,L=L,X=T['textos']),open(saida/'tempos.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
    print(f'  {len(P)-ruins} de {len(P)} palavras localizadas, {len(M)} marcos, vídeo de {S["fim"]/F:.1f}s'); return S,M
