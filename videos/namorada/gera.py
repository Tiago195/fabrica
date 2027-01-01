# gera cenas.tsx, filme.tsx e sons.py: cada fala tem uma lista de planos (cortados a cada ~2 s)
import json
V = json.load(open('video.json')); QUEM = json.load(open('quem.json'))
def A(q, x=540, h='neutro', p='fala', **k): return dict(q=q, x=x, h=h, p=p, **k)
def P(env, atores=(), cam='busto', o=None, selo=None, alvo=0): 
    d = dict(env=env, a=list(atores), cam=cam, alvo=alvo)
    if o: d['o'] = o
    if selo: d['selo'] = selo
    return d
def M(m, cam='geral'): return dict(m=m, cam=cam)
def T(q, cam='zoomout'): return dict(tela=q, cam=cam)
ele = lambda h='serio', p='fala', x=540, **k: A('ele', x, h, p, **k)
ela = lambda h='neutro', p='fala', x=540, **k: A('ela', x, h, p, **k)
cama = lambda h='neutro', **k: A('ela', 540, h, 'cama', **k)

PL = {
 'h0': [dict(P('hosp', [cama('choque', chora=True)], 'olhos'), w=0), dict(P('festa', [ela('feliz', 'danca'), A('amiga', 250, 'feliz', 'danca'), A('menino', 850, 'feliz', 'danca')], 'zoomout'), w=3),
        dict(P('hosp', [cama('serio')], 'busto', ['cruz', 540, 520]), w=5), dict(P('verm', [ele('frio', 'nao')], 'rosto', ['racha', 540, 520]), w=9)],
 'n1b': [P('lilas', [ele('neutro', 'abre', 320, lx=1), ela('neutro', 'abre', 760, lx=-1)], 'zoomout', selo=['28 ANOS', 540, 640, 80, '#2f6da8'])],
 'n2': [P('festa', [ela('feliz', 'fala', -100, ate=640, dur=40), A('amiga', -360, 'feliz', 'fala', ate=340, dur=40)], 'zoomout'), P('quarto', [ele('neutro', 'fone')], 'busto', selo=['“TÁ BOM”', 790, 760, 60, '#2f6da8'])],
 'n3': [P('festa', [ela('feliz', 'danca')], 'baixo', ['relogio', 850, 640]), P('quarto', [ele('choque', 'nao', 250, ate=760)], 'pan', selo=['22h... NADA', 540, 600])],
 'n4': [M('uber', 'zoomout'), P('quarto', [ele('serio', 'fone')], 'rosto'), P('festa', [ela('feliz', 'danca'), A('amiga', 260, 'feliz', 'danca'), A('menino', 840, 'feliz', 'danca')], 'pan'), T('ele')],
 'n5': [P('festa', [ela('neutro', 'nao')], 'busto', ['relogio', 830, 640], selo=['11h!', 280, 680]), P('verm', [ele('frio', 'alto')], 'baixo', ['raios', 540, 700]), P('quarto', [ele('frio', 'aponta', 420)], 'rosto'), P('festa', [ela('feliz', 'danca'), A('amiga', 260, 'feliz', 'danca')], 'zoomout', selo=['NÃO FOI', 540, 620, 80])],
 'n6': [P('manha', [ele('choque', 'fone', 420)], 'corpo', ['notif', 540, 900]), T('ele'), P('hosp', [cama('serio')], 'zoomout', ['cruz', 540, 520], selo=['INTERNOU', 540, 760, 70, '#2f9e8f']), P('azul', [ele('choque', 'alto')], 'olhos')],
 'a1': [P('hosp', [cama('serio', chora=True)], 'busto'), P('preto', [ela('choque', 'abre')], 'baixo', ['tonto', 540, 950])],
 'a2': [P('hosp', [cama('choque')], 'rosto'), P('roxo', [A('mae', 270, 'serio', 'aponta'), ela('choque', 'baixo', 740)], 'zoomout', ['raios', 540, 650]), P('quarto', [ele('frio', 'nao')], 'rosto'), P('hosp', [cama('choque', chora=True)], 'corpo', ['duvida', 540, 620])],
 'a3': [P('preto', [ela('serio', 'baixo')], 'sobe', ['chuva', 540, 560])],
 'a4': [P('quarto', [ele('choque', 'fone')], 'rosto', ['duvida', 540, 620]), T('ele', 'busto')],
 'a5': [P('festa', [ela('neutro', 'fala', 360), A('menino', 1150, 'feliz', 'fala', ate=720)], 'busto'), P('preto', [ela('choque', 'abre')], 'corpo', ['fotos', 540, 760])],
 'a6': [P('festa', [ela('feliz', 'danca', 420), A('amiga', 170, 'feliz', 'danca'), A('amigo', 760, 'feliz', 'danca')], 'pan'), P('lilas', [ela('feliz', 'abre')], 'busto')],
 'a7': [P('hosp', [cama('choque', chora=True)], 'olhos', ['racha', 540, 600])],
 'a8': [P('verm', [ele('frio', 'aponta', 420)], 'baixo'), M('muro')],
 'a9': [P('preto', [ela('choque', 'alto')], 'zoomout', ['tonto', 540, 900]), P('festa', [ela('neutro', 'nao', 200, ate=700)], 'pan', ['tonto', 540, 850])],
 'b1': [P('verm', [ele('frio', 'alto')], 'rosto', ['racha', 540, 620]), P('quarto', [ele('serio', 'abre')], 'corpo'), M('muro'), P('azul', [ele('serio', 'nao')], 'busto', selo=['DEPOIS', 540, 640, 74, '#2f6da8'])],
 'b2': [P('hosp', [cama('neutro')], 'zoomout', ['cruz', 540, 520]), P('hosp', [cama('serio')], 'rosto', ['exclama', 830, 760])],
 'b3': [P('preto', [ela('serio', 'baixo', chora=True)], 'busto', ['chuva', 540, 520]), P('hosp', [cama('choque', chora=True)], 'olhos'), P('preto', [ela('choque', 'abre')], 'zoomout', ['fotos', 540, 800]), P('hosp', [cama('serio')], 'rosto', ['nao', 830, 760])],
 'b4': [P('verm', [ele('frio', 'aponta', 420)], 'busto', ['exclama', 830, 640]), P('quarto', [ele('serio', 'nao')], 'rosto')],
 'b5': [P('preto', [ela('choque', 'abre', chora=True)], 'zoomout', ['duvida', 540, 650]), P('hosp', [cama('serio', chora=True)], 'rosto')],
 'b6': [P('verm', [ele('frio', 'aponta', 420)], 'olhos'), M('muro')],
 'b7': [P('preto', [ela('serio', 'baixo', chora=True)], 'sobe', ['chuva', 540, 560]), P('azul', [ela('serio', 'nao', chora=True)], 'rosto')],
 'b8': [P('roxo', [ele('frio', 'nao')], 'baixo', ['raios', 540, 650]), M('corda')],
 'b9': [P('lilas', [ela('serio', 'baixo', chora=True)], 'busto'), P('hosp', [cama('serio', chora=True)], 'olhos')],
 'c1': [P('verm', [ele('frio', 'abre')], 'rosto', ['racha', 540, 600]), P('azul', [ele('serio', 'aponta', 420)], 'baixo')],
 'c2': [P('preto', [ela('choque', 'abre')], 'baixo', ['duvida', 540, 700]), P('hosp', [cama('choque')], 'olhos')],
 'c3': [P('hosp', [cama('serio'), A('medico', 920, 'neutro', 'fala')], 'zoomout', selo=['INTERNADA', 400, 640, 64, '#2f9e8f']), P('hosp', [cama('neutro')], 'rosto'), P('hosp', [A('medico', 300, 'serio', 'aponta'), ela('serio', 'baixo', 760)], 'pan', ['cruz', 540, 620]),
        P('preto', [ela('choque', 'abre', chora=True)], 'busto'), P('hosp', [cama('serio', chora=True)], 'olhos'), P('azul', [ela('serio', 'nao')], 'baixo', ['racha', 540, 600])],
 'd1': [T('ele'), P('verm', [ele('serio', 'fala')], 'busto', selo=['O TEXTÃO', 540, 620, 76]), M('ponte', 'geral'), P('quarto', [ele('frio', 'abre')], 'rosto'), P('roxo', [ele('serio', 'aponta', 420)], 'baixo', ['racha', 820, 640])],
 'd5': [P('roxo', [ele('serio', 'nao')], 'olhos'), M('corda')],
 'd6': [P('festa', [ela('feliz', 'danca'), A('menino', 830, 'feliz', 'danca')], 'zoomout', selo=['OMISSÃO', 540, 640, 70]), P('quarto', [ele('serio', 'fone')], 'rosto', selo=['PALAVRA', 790, 720, 56]), M('uber'), P('verm', [ele('frio', 'alto')], 'baixo', ['raios', 540, 650]), P('preto', [ele('serio', 'baixo')], 'sobe', ['chuva', 540, 560])],
 'd7': [P('azul', [ele('serio', 'abre')], 'busto', ['coracao', 540, 560]), M('balanca'), P('quarto', [ele('frio', 'nao')], 'rosto'), M('ponte'), P('preto', [ele('serio', 'baixo')], 'zoomout', ['racha', 540, 620])],
 'e1': [P('hosp', [cama('neutro')], 'busto'), M('ponte'), P('hosp', [cama('serio', chora=True)], 'rosto', ['coracao', 820, 720]), P('preto', [ela('choque', 'alto', chora=True)], 'zoomout', ['chuva', 540, 520])],
 'e2': [P('hosp', [cama('serio')], 'rosto'), P('preto', [ela('serio', 'baixo', 360), A('menino', 760, 'frio', 'nao')], 'zoomout', selo=['O EX', 760, 720, 64]), P('hosp', [cama('neutro', chora=True)], 'olhos')],
 'e3': [P('verm', [ele('frio', 'aponta', 420)], 'baixo', ['raios', 540, 620]), M('muro'), P('quarto', [ele('frio', 'alto')], 'rosto'), P('roxo', [ele('serio', 'nao')], 'corpo', ['exclama', 830, 640]), M('corda')],
 'e4': [P('hosp', [cama('choque', chora=True)], 'rosto', ['nao', 830, 760]), P('verde', [ela('choque', 'nao')], 'busto')],
 'e5': [P('verm', [ele('frio', 'alto')], 'zoomout', ['duvida', 540, 640]), P('azul', [ele('choque', 'abre')], 'rosto', selo=['IGUAL O EX?', 540, 600, 60]), M('corda')],
 'e6': [P('hosp', [cama('choque', chora=True)], 'olhos'), P('preto', [ela('serio', 'baixo', chora=True)], 'sobe', ['chuva', 540, 560])],
 'e7': [P('preto', [ela('serio', 'baixo', chora=True)], 'busto', ['chuva', 540, 520])],
 'f1': [P('deleg', [A('invest', 780, 'serio', 'fala'), ele('serio', 'aponta', 300)], 'zoomout'), P('deleg', [ele('serio', 'abre')], 'rosto'), P('deleg', [ela('serio', 'baixo', 420), A('invest', 830, 'serio', 'fala')], 'pan'), P('azul', [ele('serio', 'aponta', 420)], 'baixo', selo=['DENÚNCIA', 540, 620, 80])],
 'f2': [P('hosp', [cama('choque')], 'rosto', ['nao', 830, 760]), P('preto', [ela('choque', 'abre')], 'zoomout', ['duvida', 540, 700])],
 'f3': [P('verm', [ele('frio', 'alto')], 'olhos'), P('roxo', [ele('frio', 'aponta', 420)], 'zoomout', ['raios', 540, 650])],
 'f4': [P('hosp', [cama('serio')], 'busto', ['nao', 820, 640]), M('muro')],
 'f5': [P('quarto', [ele('serio', 'abre')], 'busto', ['duvida', 540, 620]), T('ele')],
 'f6': [P('preto', [ela('choque', 'alto')], 'corpo', ['fotos', 540, 800]), P('preto', [ela('serio', 'nao')], 'rosto', ['fotos', 540, 700]), P('hosp', [cama('neutro'), A('medico', 920, 'serio', 'fala')], 'zoomout'), P('hosp', [cama('serio', chora=True)], 'olhos')],
 'f7': [P('hosp', [A('medico', 320, 'neutro', 'fala'), ela('serio', 'baixo', 760)], 'pan', ['lista', 540, 760], selo=['EXAME', 540, 500, 70, '#2f9e8f']), M('ambul', 'zoomout'), P('hosp', [cama('serio')], 'rosto')],
 'f8': [P('deleg', [A('invest', 780, 'serio', 'fala'), ele('serio', 'aponta', 300)], 'zoomout'), P('deleg', [A('invest', 540, 'serio', 'fala')], 'busto', ['lista', 850, 720]), P('festa', [A('menino', 300, 'neutro', 'nao'), A('amigo', 560, 'neutro', 'nao'), A('amiga', 820, 'neutro', 'nao')], 'pan', selo=['QUEM?', 540, 620, 76])],
 'f9': [P('preto', [ela('choque', 'baixo', chora=True)], 'olhos')],
 'g1': [P('verm', [ele('frio', 'alto')], 'rosto', ['raios', 540, 650])],
 'g2': [P('hosp', [ela('serio', 'fala', 380, ate=600, dur=50), A('medico', 900, 'neutro', 'fala')], 'corpo'), P('quarto', [ele('serio', 'fone')], 'zoomout')],
 'n7': [P('quarto', [ele('serio', 'nao', 250, ate=800, dur=50)], 'pan', ['duvida', 540, 700]), M('balanca', 'geral')],
 'n8': [P('preto', [ele('frio', 'alto')], 'baixo', ['raios', 540, 650]), P('preto', [ele('serio', 'baixo')], 'sobe', ['chuva', 540, 560]), M('amigos')],
 'n9': [dict(M('enquete', 'geral'), w=0), dict(M('enquete', 'zoomout'), w=8), dict(P('lilas', [ele('neutro', 'abre', 300), ela('neutro', 'abre', 780)], 'zoomout', selo=['PRECISA DE AJUDA? 188', 540, 640, 46, '#2f9e8f']), w=12)],
}
for v in PL.values():
    for p in v:
        for a in p.get('a', []): a.pop('roupa', None)
ids = V['falas']; linhas = []; chaves = []
for n, i in enumerate(ids):
    k = n + 1
    linhas.append(f'const C{k} = ({{f}}: F) => <Filme1 f={{f}} id="c{k}a" fala="{i}" q="{QUEM[i]}" planos={{{json.dumps(PL[i], ensure_ascii=False)}}} />;')
    chaves.append(f'c{k}a: C{k}')
open('cenas.tsx', 'w').write(open('modelo.tsx').read() + '\n' + '\n'.join(linhas) + '\n\nexport const CENAS: Record<string, React.FC<F>> = {' + ', '.join(chaves) + '};\n')
ix = {i: n + 1 for n, i in enumerate(ids)}
c = lambda i: f'c{ix[i]}a'
open('filme.tsx', 'w').write(f"""import {{montaFilme}} from '@estilo/Montagem';
import {{CENAS}} from './cenas';
export const Filme = montaFilme({{cenas: CENAS, rasgos: {json.dumps([c(i) for i in ('n2','a1','d1','e1','f1','n7')])}, claroes: {json.dumps([c(i) for i in ('n1b','b3','c3','f7','n9')])}, semLegenda: {json.dumps(ids)}}});
""")
open('sons.py', 'w').write(f'''"""Quando cada efeito toca."""
for i in range(2,{len(ids)+1}): E_(S[f'c{{i}}a'],whoosh(.25) if i%3==0 else pop(420) if i%2 else pop(520),.22,f'troca{{i}}')
for c in {[c(i) for i in ('h0','a7','b3','c3','e7','f7','n9')]}: E_(S[c]+2,baque(),.35,'baque'+c)
E_(S['{c('n6')}']+6,sino(1175,.7),.25,'msg')
''')
print(len(ids), 'cenas')
