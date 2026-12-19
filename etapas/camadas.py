"""Base sem texto (uma vez por vídeo, por cena), camada de texto (por idioma) e montagem."""
import hashlib, json, os, re, shutil, subprocess, time
from pathlib import Path
import numpy as np
from PIL import Image
from sincroniza import RAIZ, Parou
H=lambda *x:hashlib.sha1('\0'.join(map(str,x)).encode()).hexdigest()[:16]
def roda(cmd,env=None):
    if subprocess.run(list(map(str,cmd)),cwd=RAIZ,env=env).returncode: raise Parou('O render falhou. Veja a mensagem acima.')
def site(video,tempos,dest):
    roda(['npx.cmd' if os.name=='nt' else 'npx','remotion','bundle','motor/index.tsx','--out-dir',dest,'--log=error'],{**os.environ,'FABRICA_VIDEO':video,'FABRICA_ESTILO':json.loads((RAIZ/'videos'/video/'video.json').read_text('utf8'))['estilo'],'FABRICA_TEMPOS':str(tempos)})
def render(pasta,site_,escala,trabalhos,crf=16):
    """vários navegadores ao mesmo tempo: cada um usa um núcleo"""
    n=int(os.environ.get('FABRICA_PROCESSOS',0)) or max(1,min(os.cpu_count() or 2,6)); tam=lambda t:t['quadros'][1]-t['quadros'][0]+1
    fila=[[] for _ in range(min(n,len(trabalhos)))]
    for t in sorted(trabalhos,key=tam,reverse=True): min(fila,key=lambda f:sum(map(tam,f))).append(t)
    ps=[]
    for i,f in enumerate(fila):
        j=pasta/f'trabalhos-{i}.json'; j.write_text(json.dumps(dict(site=str(site_),escala=escala,crf=crf,trabalhos=f)),'utf8'); ps.append(subprocess.Popen(['node','etapas/render.mjs',str(j)],cwd=RAIZ))
    if any([p.wait() for p in ps]): raise Parou('O render falhou. Veja a mensagem acima.')
def blocos(video):
    """código de cada cena, e tudo que é compartilhado"""
    D=RAIZ/'videos'/video; s=(D/'cenas.tsx').read_text('utf8'); m=list(re.finditer(r'^const ([csCS]\d+[a-z]) = \(',s,re.M)); B={}; resto=s
    for x in m:
        f=re.compile(r'^(?:/\*|const |export )',re.M).search(s,x.end()); t=s[x.start():f.start() if f else len(s)]; B[x[1].lower()]=t; resto=resto.replace(t,'')
    comp=H(resto,*[p.read_text('utf8') for p in sorted((RAIZ/'estilos').rglob('*.tsx')) if p.name!='Legenda.tsx'])
    r=re.search(r'rasgos: \[(.*?)\]',(D/'filme.tsx').read_text('utf8')); return B,comp,re.findall(r"'(\w+)'",r[1]) if r else []
def faz_base(video,T,escala,refaz):
    """renderiza só as cenas que faltam ou mudaram"""
    P=RAIZ/'saida'/video/('base' if escala==1 else f'base-{round(escala*1080)}p'); P.mkdir(parents=True,exist_ok=True); reg=P/'registro.json'; R=json.loads(reg.read_text()) if reg.exists() else {}
    S,M=T['S'],T['M']; c=list(S.items()); B,comp,rasgos=blocos(video); falta=[]; novo={}
    for i,((n,a),(_,b)) in enumerate(zip(c,c[1:])):
        fim=b-1 if i<len(c)-2 else b+T.get('cauda',90)-1; k=H(B.get(n,''),B.get(c[i-1][0],'') if n in rasgos else '',a,fim,sorted((x,y) for x,y in M.items() if a-40<=y<=b+40)); novo[n]=k
        if 'tudo' in refaz or n in refaz or R.get(n)!=k or not (P/f'{n}.mp4').exists(): falta.append(dict(tipo='video',nome=n,quadros=[a,fim],saida=str(P/f'{n}.mp4')))
    velho=R.get('_comp')
    if velho and velho!=comp and len(falta)<len(c)-1: print('  aviso: uma peça compartilhada mudou (estilo ou função de apoio). As cenas prontas não foram refeitas.\n         Se a mudança aparece nelas, rode com --refaz tudo, ou liste as cenas: --refaz s1a,s3b')
    print(f'  {len(c)-1-len(falta)} cenas prontas, {len(falta)} para renderizar')
    if falta:
        t=P/'tempos.json'; t.write_text(json.dumps({**T,'camada':'base'},ensure_ascii=False),'utf8'); site(video,t,P/'build')
        for j in falta: R.pop(j['nome'],None)
        reg.write_text(json.dumps(R)); render(P,P/'build',escala,falta)
    R.update(novo); R['_comp']=velho if (velho and velho!=comp and 'tudo' not in refaz and len(falta)<len(c)-1) else comp; reg.write_text(json.dumps(R)); return P,[(n,a) for n,a in c[:-1]]
def faz_quadros(video,T,out,so=(),escala=.5):
    """uma imagem por cena, numerada, com texto e tudo"""
    from PIL import ImageDraw, ImageFont
    q=out/'quadros'; q.mkdir(exist_ok=True); site(video,out/'tempos.json',out/'build'); c=list(T['S'].items()); J=[]
    for (n,i),(_,f) in zip(c,c[1:]):
        if so and n not in so and (q/f'{n}.png').exists(): continue
        x=int(i+(f-i)*.82); J.append(dict(tipo='quadros',nome=n,quadros=[x,x],saida=str(q/f'_{n}')))
    render(out,out/'build',escala,J)
    for j in J: p=Path(j['saida']); shutil.move(str(next(p.glob('*.png'))),q/f'{j["nome"]}.png'); shutil.rmtree(p)
    I=[Image.open(q/f'{n}.png').convert('RGB') for n,_ in c[:-1]]; w,h=I[0].size; k=2 if w>h else 4; m=12; F=Image.new('RGB',(k*(w+m)+m,-(-len(I)//k)*(h+m)+m),'white'); d=ImageDraw.Draw(F); ft=ImageFont.load_default(size=h//13 if w>h else w//11)
    for i,im in enumerate(I):
        x,y=m+(i%k)*(w+m),m+(i//k)*(h+m); F.paste(im,(x,y)); r=(h if w>h else w)//14; d.ellipse([x+14,y+14,x+14+2*r,y+14+2*r],fill='#1d1a2b'); d.text((x+14+r,y+14+r),str(i+1),fill='white',font=ft,anchor='mm')
    F.save(q/'todas.png'); return q/'todas.png'
def mapa(Tm,Tl):
    """para cada quadro do idioma, qual quadro da base mostrar: marcos e cenas batem exatamente"""
    cen=[(Tm['S'][c],Tl['S'][c],True) for c in Tm['S'] if c!='fim']; pts=list(cen)
    for m in Tm['M']:
        a,b=Tm['M'][m],Tl['M'][m]; ant=max((p for p in pts if p[0]<=a),key=lambda p:p[0]); dep=[p for p in pts if p[0]>a]
        if a>ant[0] and b>ant[1] and (not dep or (a<min(dep)[0] and b<min(dep,key=lambda p:p[0])[1])): pts.append((a,b,False))
    pts.sort(); o=[]; vel=[]
    for i,(a,b,_) in enumerate(pts):
        if i+1<len(pts):
            a2,b2,cena=pts[i+1]; vel.append((a2-a)/(b2-b))
            for t in range(b,b2): o.append(min(a+int((t-b)*(a2-a)/(b2-b)+.5),a2-1))
        else: o+=[a+t-b for t in range(b,Tl['S']['fim'])]
    lim=Tm['S']['fim']+Tm.get('cauda',90)-1; return [min(x,lim) for x in o],min(vel),max(vel)
def faz_texto(video,Tm,Tl,out,escala,mp):
    t=out/'camada.json'; J=json.dumps({**Tl,'S':Tm['S'],'M':Tm['M'],'camada':'texto','mapa':mp},ensure_ascii=False); P=out/'texto'
    _,comp,_=blocos(video); k=H(J,comp,escala,*[p.read_text('utf8') for p in (RAIZ/'videos'/video).glob('*.tsx')],(RAIZ/'estilos/papel/Legenda.tsx').read_text('utf8')); ok=out/'texto.ok'
    if ok.exists() and ok.read_text()==k and P.exists(): print('  texto já pronto'); return P
    ok.unlink(missing_ok=True); t.write_text(J,'utf8'); site(video,t,out/'build'); shutil.rmtree(P,ignore_errors=True); P.mkdir(); k_=200
    render(out,out/'build',escala,[dict(tipo='quadros',nome=f'texto {i//30}s',quadros=[i,min(i+k_,len(mp))-1],saida=str(P/f'{i:05d}')) for i in range(0,len(mp),k_)]); ok.write_text(k); return P
def monta(base,cenas,texto,mp,som,fim,escala,tela,crf=23):
    W,Hh=round(tela[0]*escala),round(tela[1]*escala); n=W*Hh*3; pngs=[p for d in sorted(texto.iterdir()) for p in sorted(d.glob('*.png'),key=lambda p:int(re.findall(r'\d+',p.stem)[-1]))]
    if len(pngs)!=len(mp): raise Parou(f'Camada de texto incompleta: {len(pngs)} de {len(mp)} quadros.')
    tmp=fim.with_suffix('.tmp.mp4'); enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{Hh}','-r','30','-i','-','-i',str(som),'-map','0:v','-map','1:a','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:v','libx264','-crf',str(crf),'-preset','veryfast','-video_track_timescale','30000','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',str(tmp)],stdin=subprocess.PIPE)
    ini=[a for _,a in cenas]; dec=None; atual=-1; pos=-1; img=None
    for q,(s,png) in enumerate(zip(mp,pngs)):
        c=max(i for i,a in enumerate(ini) if a<=s)
        if c!=atual:
            if dec: dec.stdout.close(); dec.wait()
            dec=subprocess.Popen(['ffmpeg','-v','error','-i',str(base/f'{cenas[c][0]}.mp4'),'-vf','scale=in_color_matrix=bt709','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE,stderr=subprocess.DEVNULL); atual=c; pos=ini[c]-1
        while pos<s:
            b=dec.stdout.read(n)
            if len(b)<n: break
            img=np.frombuffer(b,np.uint8).reshape(Hh,W,3); pos+=1
        t=Image.open(png).convert('RGBA'); cx=t.getchannel('A').getbbox()
        if cx:
            x0,y0,x1,y1=cx; p=np.asarray(t.crop(cx)).astype(np.uint16); al=p[...,3:]; f=img.copy(); f[y0:y1,x0:x1]=((p[...,:3]*al+f[y0:y1,x0:x1].astype(np.uint16)*(255-al)+127)//255).astype(np.uint8)
        else: f=img
        enc.stdin.write(f.tobytes())
    enc.stdin.close(); dec.stdout.close(); dec.wait()
    if enc.wait(): raise Parou('A montagem falhou.')
    os.replace(tmp,fim)
