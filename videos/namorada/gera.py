# gera cenas.tsx a partir de video.json (uma cena por fala)
import json
V=json.load(open('video.json'))
# fala: (humor dele, humor dela, objeto, selo)
C={'a1':('serio','neutro','copo',''),'a2':('serio','choque','raios',''),'a3':('serio','neutro','',''),'a4':('serio','neutro','duvida',''),
'a5':('frio','neutro','flash',''),'a6':('serio','neutro','piscina',''),'a7':('neutro','choque','coracao',''),'a8':('serio','choque','porta',''),
'a9':('serio','neutro','tontura',''),'b1':('frio','choque','racha',''),'b2':('neutro','neutro','hospital',''),'b3':('choque','neutro','chuva','ALERTA'),
'b4':('serio','choque','',''),'b5':('serio','serio','chuva',''),'b6':('serio','choque','',''),'b7':('neutro','neutro','chuva',''),
'b8':('serio','neutro','',''),'b9':('serio','neutro','chuva',''),'c1':('frio','choque','racha',''),'c2':('serio','choque','duvida',''),
'c3':('neutro','neutro','hospital','INTERNADA'),'d1':('serio','neutro','racha','O TEXTÃO'),'d5':('serio','neutro','racha',''),'d6':('serio','neutro','racha',''),
'd7':('serio','neutro','racha',''),'e1':('neutro','choque','coracao',''),'e2':('serio','neutro','relogio',''),'e3':('frio','choque','',''),
'e4':('serio','neutro','duvida',''),'e5':('frio','neutro','raios',''),'e6':('serio','choque','lagrimas',''),'e7':('neutro','neutro','chuva',''),
'f1':('serio','choque','escudo','DENÚNCIA'),'f2':('serio','choque','duvida',''),'f3':('frio','choque','raios',''),'f4':('neutro','neutro','porta',''),
'f5':('neutro','neutro','duvida',''),'f6':('choque','neutro','flash',''),'f7':('neutro','choque','ambulancia','EXAME'),'f8':('serio','choque','lista',''),
'f9':('frio','choque','nuvem',''),'g1':('frio','neutro','raios',''),'g2':('neutro','neutro','cruz','')}
EU={'a4','a8','b1','b4','b6','b8','c1','d1','d5','d6','d7','e3','e5','f1','f3','f5','f8','g1'}
F={'a3':'hosp','a4':'quarto','a8':'quarto','a10':'hosp','b1':'quarto','b3':'hosp','b7':'hosp','b9':'quarto','c2':'hosp','c3':'hosp','d5':'textao','d6':'textao','d7':'textao','e3':'quarto','e6':'hosp','f1':'denuncia','f3':'denuncia','f4':'hosp','f6':'hosp','f7':'noite','g1':'quarto'}
corpo=open('modelo.tsx').read()
linhas=[];chaves=[]
ids=V['falas']
for n,i in enumerate(ids):
    k=n+1
    if i.startswith('n'): linhas.append(f'const C{k} = ({{f}}: F) => <N{i[1:]} f={{f}} id="c{k}a" />;')
    else:
        h,m_,o,s=C[i]; o='' if i in F and o in ('porta','hospital') else o; ant=ids[n-1] if not ids[n-1].startswith('n') else ''
        linhas.append(f'const C{k} = ({{f}}: F) => <Chat f={{f}} id="c{k}a" fala="{i}" eu={{{str(i in EU).lower()}}} dele="{h}" dela="{m_}" obj="{o}" selo="{s}" fundo="{F.get(i,"")}" />;')
    chaves.append(f'c{k}a: C{k}')
open('cenas.tsx','w').write(corpo+'\n'+'\n'.join(linhas)+'\n\nexport const CENAS: Record<string, React.FC<F>> = {'+', '.join(chaves)+'};\n')
ix={i:n+1 for n,i in enumerate(ids)}
open('filme.tsx','w').write(f"""import {{montaFilme}} from '@estilo/Montagem';
import {{CENAS}} from './cenas';
export const Filme = montaFilme({{cenas: CENAS, rasgos: ['c{ix['a1']}a', 'c{ix['d1']}a', 'c{ix['e1']}a'], claroes: ['c{ix['b3']}a', 'c{ix['c3']}a'], semLegenda: {json.dumps([i for i in ids if not i.startswith('n')])}}});
""")
alertas=[f"c{ix[i]}a" for i in ('b3','c3','e7','f7')]
open('sons.py','w').write(f'''"""Quando cada efeito toca."""
for i in range(2,{len(ids)+1}): E_(S[f'c{{i}}a'],pop(420) if i%2 else pop(520),.22,f'balao{{i}}')
for c in {[f"c{ix[i]}a" for i in ('a1','d1','e1','n7')]}: E_(S[c],whoosh(.4),.3,'vira'+c)
for c in {alertas}: E_(S[c],baque(),.35,'baque'+c)
E_(S['c{ix['n6']}a']+20,sino(1175,.7),.25,'msg')
''')
