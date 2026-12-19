"""python etapas/fabrica.py VIDEO IDIOMA [--ate estado|confere|sincronia|quadros|som|video] [--escala 0.35] [--refaz c6c,c7a]
VIDEO pode ser um curto (videos/febre), um longo (videos/estomago-longo) ou um bloco dele (estomago-longo/1-copo)."""
import argparse, hashlib, json, subprocess, sys, time
from pathlib import Path
import numpy as np, soundfile as sf
from sincroniza import RAIZ, TELAS, Parou, sincroniza, confere_texto, texto_puro
from som import mixa
from camadas import faz_base, faz_quadros, faz_texto, mapa, monta
for s in(sys.stdout,sys.stderr):
    if hasattr(s,'reconfigure'): s.reconfigure(encoding='utf-8',line_buffering=True)
ORDEM=['confere','sincronia','quadros','som','video']
le=lambda p:json.loads(Path(p).read_text('utf8'))
digital=lambda ps:hashlib.sha1(b''.join(Path(p).read_bytes() for p in ps)).hexdigest()[:16]
nome=lambda v:v.replace('/','-')
def ritmo(video,idioma,com_som=True):
    """sincronia e som; só refaz se a voz, o texto ou os efeitos mudaram"""
    D=RAIZ/'videos'/video; I=D/'idiomas'/idioma; out=RAIZ/'saida'/video/idioma; out.mkdir(parents=True,exist_ok=True); E=RAIZ/'etapas'
    if not (I/'voz.wav').exists(): raise Parou(f'Falta o áudio: {I/"voz.wav"}')
    k1=digital([I/'voz.wav',I/'texto.json',D/'video.json',E/'sincroniza.py']); m1,m2=out/'sincronia.ok',out/'som.ok'
    if m1.exists() and m1.read_text()==k1 and (out/'tempos.json').exists(): print('  sincronia já pronta')
    else: m1.unlink(missing_ok=True); sincroniza(video,idioma,out); m1.write_text(k1)
    if com_som:
        k2=k1+digital([D/'sons.py',RAIZ/'sons/sons.py',E/'som.py'])
        if m2.exists() and m2.read_text()==k2 and (out/'final.wav').exists(): print('  som já pronto')
        else: m2.unlink(missing_ok=True); mixa(RAIZ,video,out); m2.write_text(k2)
    return le(out/'tempos.json')
def produz(video,idioma,a):
    D=RAIZ/'videos'/video; out=RAIZ/'saida'/video/idioma; out.mkdir(parents=True,exist_ok=True); t0=time.time(); vai=lambda e:ORDEM.index(a.ate)>=ORDEM.index(e)
    V=le(D/'video.json'); T=le(D/'idiomas'/idioma/'texto.json')
    print('1. Texto'); confere_texto(V,T); (out/'para-gravar.txt').write_text('ESTILO:\n'+T['direcao']+'\n\nTEXTO:\n'+'\n'.join(texto_puro(V,T))+'\n','utf8'); print('  marcos no lugar; texto para o AI Studio em para-gravar.txt')
    if not vai('sincronia'): return
    print('2. Sincronia e som' if vai('som') else '2. Sincronia'); Tl=ritmo(video,idioma,vai('som'))
    if a.ate=='quadros': print('3. Uma imagem por cena, para aprovar'); return print(f'  {faz_quadros(video,Tl,out,[x for x in a.refaz.split(",") if x])}')
    if not vai('video'): return
    mestre=V['mestre']; Tm=Tl
    if idioma!=mestre: print(f'  (tempos do idioma mestre, {mestre})'); Tm=ritmo(video,mestre,False)
    e=max(1,round(a.escala*60))/60; mp,v0,v1=mapa(Tm,Tl); tela=TELAS[V.get('formato','vertical')]
    print('3. Base, sem texto (serve para todos os idiomas)'); t=time.time(); B,C=faz_base(video,Tm,e,[x for x in a.refaz.split(',') if x]); tb=time.time()-t
    print('4. Texto do idioma'); t=time.time(); X=faz_texto(video,Tm,Tl,out,e,mp); tx=time.time()-t
    fim=out/f'{nome(video)}-{idioma}{"" if e==1 else "-previa"}.mp4'; ok=fim.with_suffix('.ok'); k=hashlib.sha1(json.dumps(mp).encode()).hexdigest()+digital([B/'registro.json',out/'texto.ok',out/'final.wav',RAIZ/'etapas/camadas.py'])+str(max((B/f'{n}.mp4').stat().st_mtime for n,_ in C))
    print('5. Montagem'+('' if idioma==mestre else f': a base anda entre {v0:.2f}x e {v1:.2f}x para seguir a voz')); t=time.time()
    if ok.exists() and ok.read_text()==k and fim.exists(): print('  já pronta')
    else: ok.unlink(missing_ok=True); monta(B,C,X,mp,out/'final.wav',fim,e,tela); ok.write_text(k)
    print(f'Pronto em {(time.time()-t0)/60:.1f} min (base {tb/60:.1f}, texto {tx/60:.1f}, montagem {(time.time()-t)/60:.1f}): {fim}')
    return dict(arquivo=fim,quadros=len(mp),som=out/'final.wav',capitulo=T.get('capitulo'))
def estado(video,blocos,idioma):
    print(f'{"bloco":28}{"texto":8}{"voz":8}{"base":12}{"vídeo"}')
    for b in blocos:
        v=f'{video}/{b}'; D=RAIZ/'videos'/v; V=le(D/'video.json') if (D/'video.json').exists() else {'cenas':[]}; B=RAIZ/'saida'/v/'base'; n=len(V['cenas']); p=len([c for c in V['cenas'] if (B/f'{c[0]}.mp4').exists()]); s=lambda x:'ok' if x else '-'
        print(f'{b:28}{s((D/"idiomas"/idioma/"texto.json").exists()):8}{s((D/"idiomas"/idioma/"voz.wav").exists()):8}{f"{p}/{n}":12}{s((RAIZ/"saida"/v/idioma/f"{nome(v)}-{idioma}.mp4").exists())}')
def hora(q): s=int(q/30); return f'{s//60}:{s%60:02d}'
def longo(video,idioma,a):
    """cada bloco é um vídeo completo; no fim tudo é colado, sem renderizar de novo"""
    G=le(RAIZ/'videos'/video/'longo.json'); out=RAIZ/'saida'/video/idioma; out.mkdir(parents=True,exist_ok=True); t0=time.time()
    if a.ate=='estado': return estado(video,G['blocos'],idioma)
    P=[]; falhou=[]
    for b in G['blocos']:
        print(f'\n=== {b} ===')
        try: P.append(produz(f'{video}/{b}',idioma,a))
        except Parou as e: print('  PAROU:',e); falhou.append(b)
    if falhou: raise Parou(f'{len(falhou)} de {len(G["blocos"])} blocos com problema: {", ".join(falhou)}. Os outros ficaram prontos e não serão refeitos.')
    if a.ate!='video': return
    print('\n=== Junção ==='); lista=out/'blocos.txt'; lista.write_text('\n'.join(f"file '{p['arquivo'].as_posix()}'" for p in P),'utf8'); som=[]
    for p in P:
        x,sr=sf.read(p['som'],always_2d=True); n=round(p['quadros']/30*sr); som.append(np.pad(x,((0,max(0,n-len(x))),(0,0)))[:n])
    sf.write(out/'som.wav',np.concatenate(som),sr); previa='' if a.escala==1 else '-previa'; fim=out/f'{nome(video)}-{idioma}{previa}.mp4'
    if subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',str(lista),'-i',str(out/'som.wav'),'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',str(fim)]).returncode: raise Parou('A junção falhou.')
    q=0; cap=[]
    for p in P:
        if p['capitulo']: cap.append((q,p['capitulo']))
        q+=p['quadros']
    (out/'capitulos.txt').write_text('\n'.join(f'{hora(x)} {n}' for x,n in cap)+'\n','utf8')
    fins=[x for x,_ in cap[1:]]+[q]
    if cap and (cap[0][0]!=0 or len(cap)<3 or any(b-x<300 for (x,_),b in zip(cap,fins))): print('  aviso: o YouTube só mostra capítulos se houver 3 ou mais, o primeiro em 0:00 e cada um com 10s ou mais')
    print(f'  {len(P)} blocos, {hora(q)} de vídeo, {len(cap)} capítulos em capitulos.txt\nLongo pronto em {(time.time()-t0)/60:.1f} min: {fim}')
def main():
    A=argparse.ArgumentParser(); A.add_argument('video'); A.add_argument('idioma'); A.add_argument('--ate',default='video',choices=['estado']+ORDEM); A.add_argument('--escala',type=float,default=1); A.add_argument('--refaz',default='',help='cenas da base para refazer, ou tudo'); a=A.parse_args(); v=a.video.strip('/').replace('\\','/')
    if not (RAIZ/'videos'/v).is_dir(): raise Parou(f'Não achei videos/{v}')
    if (RAIZ/'videos'/v/'longo.json').exists(): longo(v,a.idioma,a)
    elif a.ate=='estado': pai,_,b=v.rpartition('/'); estado(pai or '.',[b],a.idioma)
    else: produz(v,a.idioma,a)
try: main()
except Parou as e: print('\nPAROU:',e); sys.exit(1)
