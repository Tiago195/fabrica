import sys,json,shutil
from pathlib import Path
RAIZ=Path(__file__).resolve().parents[2]; sys.path.insert(0,str(RAIZ/'etapas'))
from camadas import site, render
from PIL import Image, ImageDraw, ImageFont
v=sys.argv[1]; out=RAIZ/'saida'/v/'pt-BR'; T=json.load(open(out/'tempos.json')); c=list(T['S'].items())
so=sys.argv[2].split(','); n=int(sys.argv[3]) if len(sys.argv)>3 else 4
F=[]
for (nm,i),(_,f) in zip(c,c[1:]):
    if nm in so: F+=[(nm,int(i+4+(f-i-9)*k/(n-1))) for k in range(n)]
q=out/'valida'; shutil.rmtree(q,ignore_errors=True); q.mkdir()
site(v,out/'tempos.json',out/'build'); J=[dict(tipo='quadros',nome=f'{a}_{x}',quadros=[x,x],saida=str(q/f'_{a}_{x}')) for a,x in F]
render(out,out/'build',.5,J)
ims=[]
for j in J:
    im=Image.open(next(Path(j['saida']).glob('*.png'))).convert('RGB'); d=ImageDraw.Draw(im,'RGBA')
    d.rectangle([60,455,480,505],fill=(255,0,255,70),outline=(255,0,255,200),width=2)   # faixa da legenda (y 911-1009)
    d.rectangle([0,0,170,34],fill='black'); d.text((6,5),j['nome'],fill='yellow',font=ImageFont.load_default(size=24)); ims.append(im)
w,h=ims[0].size
for s in range(0,len(ims),8):
    part=ims[s:s+8]; S=Image.new('RGB',(4*w,-(-len(part)//4)*h),'white')
    for i,im in enumerate(part): S.paste(im,((i%4)*w,(i//4)*h))
    S.save(f'val_{s//8}.jpg',quality=85); print(f'val_{s//8}.jpg')
