"""Linha de produção de CORTES: vídeo do YouTube (link ou arquivo) -> shorts com animação em papel.

  python3 etapas/cortes.py prepara LINK_OU_ARQUIVO NOME
      baixa (yt-dlp, até 1080p), extrai o áudio, transcreve com o tempo de cada palavra
      e escreve cortes/NOME/roteiro.txt (uma frase por linha, com o segundo em que começa)
      -> é aqui que Claude aplica a skill roteiro-cortes-shorts e propõe o plano ao Tiago

  python3 etapas/cortes.py monta NOME N cortes.json
      cortes.json = [[ini, fim], ...] em segundos do original (fim = começo da palavra seguinte)
      corta, acha os rostos, cria videos/NOME-N (vertical, voz original, legenda karaokê),
      escreve o texto.json-esqueleto (uma fala por frase), aponta o tsconfig e roda a sincronia
      -> depois Claude desenha as cenas (skill animacao-papel) e valida

  python3 etapas/cortes.py compoe NOME N modos.json [--quadros f1,f2,...]
      junta animação + vídeo original + legenda (skill edicao-folha-de-papel)
      sem --quadros: gera cortes/NOME/NOME-N.mp4 e confere duração e volume
"""
import json, re, subprocess, sys, os, shutil, unicodedata
from pathlib import Path
RAIZ = Path(__file__).resolve().parent.parent; LIB = RAIZ / 'etapas' / 'cortes_lib'; CORTES = RAIZ / 'cortes'
MODELO = os.environ.get('FABRICA_MODELO', str(RAIZ / 'modelos' / 'sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8'))
roda = lambda *c, **k: subprocess.run([str(x) for x in c], check=True, **k)

def transcreve(wav, pasta):
    import sherpa_onnx, soundfile as sf, numpy as np
    M = MODELO.rstrip('/') + '/'
    R = sherpa_onnx.OfflineRecognizer.from_transducer(M + 'encoder.int8.onnx', M + 'decoder.int8.onnx', M + 'joiner.int8.onnx', M + 'tokens.txt', num_threads=2, model_type='nemo_transducer')
    a, sr = sf.read(str(wav), dtype='float32'); W = []
    for s in range(0, len(a), 20 * sr):  # blocos fixos de 20 s (divisão por silêncio falha em fala corrida)
        st = R.create_stream(); st.accept_waveform(sr, np.pad(a[s:s + 20 * sr], 4000)); R.decode_stream(st); ws = []
        for k, t in zip(st.result.tokens, st.result.timestamps):
            if k.startswith(' ') or not ws: ws.append([k.strip(), s / sr + max(0, t - .25)])
            else: ws[-1][0] += k
        W += ws; print(f'\r  transcrevendo {s // sr // 60}:{s // sr % 60:02d}', end='', flush=True)
    print(); W = [w for w in W if w[0]]
    json.dump(W, open(pasta / 'w.json', 'w'), ensure_ascii=False)
    return W

def frases(W):
    out, cur = [], []
    for w, t in W:
        cur.append((w, t))
        if re.search(r'[.?!]$', w) or len(cur) >= 30: out.append(cur); cur = []
    if cur: out.append(cur)
    return out

def prepara(fonte, nome):
    P = CORTES / nome; P.mkdir(parents=True, exist_ok=True); v = P / 'fonte.mp4'
    if not v.exists():
        if re.match(r'https?://', fonte):
            print('1. Baixando'); roda('yt-dlp', '-f', 'bv*[height<=1080][ext=mp4]+ba[ext=m4a]/b[height<=1080]/b', '--merge-output-format', 'mp4', '-o', v, '--print-to-file', '%(title)s | %(channel)s | %(duration)s s', P / 'info.txt', '--no-simulate', fonte)
        else: print('1. Copiando o arquivo'); shutil.copy(fonte, v)
    else: print('1. Vídeo já está na pasta')
    a = P / 'a.wav'
    if not a.exists(): roda('ffmpeg', '-v', 'error', '-y', '-i', v, '-ac', '1', '-ar', '16000', a)
    print('2. Transcrição'); W = json.load(open(P / 'w.json')) if (P / 'w.json').exists() else transcreve(a, P)
    L = [f'[{int(f[0][1] // 60)}:{f[0][1] % 60:05.2f} | {f[0][1]:.2f}] ' + ' '.join(w for w, _ in f) for f in frases(W)]
    (P / 'roteiro.txt').write_text('\n'.join(L) + '\n', 'utf8')
    print(f'  {len(W)} palavras, {len(L)} frases -> {P / "roteiro.txt"}')
    print('  próximo: mapear o roteiro, propor os shorts e escrever cortes/NOME/parteN.json')

def slug(s):
    s = unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode(); return re.sub(r'[^a-z0-9]', '', s)

def esqueleto(palavras):
    """uma fala por frase; legenda em grupos de até 3 palavras, quebrando na pontuação"""
    falas, ids, cur = {}, [], []
    def fecha():
        if not cur: return
        base = next((slug(w) for w, *_ in cur if len(slug(w)) > 3), slug(cur[0][0]) or 'f')[:14]; i = base; k = 2
        while i in falas: i = f'{base}{k}'; k += 1
        g, gs = [], []
        for w, *_ in cur:
            g.append(w)
            if len(g) == 3 or re.search(r'[.,?!:;]$', w): gs.append(' '.join(g)); g = []
        if g: gs.append(' '.join(g))
        falas[i] = ' / '.join(gs); ids.append(i); cur.clear()
    for p in palavras:
        cur.append(p)
        if re.search(r'[.?!]$', p[0]) or len(cur) >= 25: fecha()
    fecha(); return ids, falas

def aponta_tsconfig(video):
    t = RAIZ / 'tsconfig.json'; s = t.read_text()
    s = re.sub(r'\./videos/[^/"]+/\*', f'./videos/{video}/*', s); s = re.sub(r'\./saida/[^/"]+/pt-BR/tempos\.json', f'./saida/{video}/pt-BR/tempos.json', s)
    t.write_text(s)

def monta(nome, n, cj):
    P = CORTES / nome; Q = P / f'parte{n}'; Q.mkdir(parents=True, exist_ok=True); video = f'{nome}-{n}'
    print('1. Cortando'); roda('python3', LIB / 'corta.py', P / 'fonte.mp4', P / 'w.json', cj, Q)
    print('2. Rostos'); roda('python3', LIB / 'planos.py', Q / 'fonte.mov', Q / 'planos.json', LIB / 'face.xml')
    D = RAIZ / 'videos' / video; I = D / 'idiomas' / 'pt-BR'; I.mkdir(parents=True, exist_ok=True)
    shutil.copy(Q / 'peter.wav', I / 'voz.wav'); shutil.copy(Q / 'palavras.json', I / 'palavras.json')
    tx = I / 'texto.json'
    if not tx.exists():  # não sobrescreve o texto revisado (nomes corrigidos, marcos, cores)
        ids, F = esqueleto(json.load(open(Q / 'palavras.json')))
        json.dump(dict(idioma='pt-BR', direcao='Voz original.', falas=F, textos={'x': 'x'}), open(tx, 'w'), ensure_ascii=False, indent=1)
        V = dict(titulo=f'{nome} — parte {n}', estilo='papel', mestre='pt-BR', fps=30, formato='vertical', original=True, folga_final=80,
                 falas=ids, marcos={i: [] for i in ids}, cenas=[[f'c{k + 1}', i, None if k == 0 else 0] for k, i in enumerate(ids)], carimbos=[])
        json.dump(V, open(D / 'video.json', 'w'), ensure_ascii=False, indent=1)
        (D / 'filme.tsx').write_text('import {montaFilme} from "@estilo/Montagem";\nimport {CENAS} from "./cenas";\nexport const Filme = montaFilme({cenas: CENAS, semLegenda: %s});\n' % json.dumps(ids))
        mod = RAIZ / 'videos' / 'et-3'
        shutil.copy(mod / 'pecas.tsx', D / 'pecas.tsx'); (D / 'sons.py').write_text('\n')
        cab = (mod / 'cenas.tsx').read_text().split('// ---------- peças do short 3 ----------')[0]
        (D / 'cenas.tsx').write_text(cab + '// ---------- cenas (a desenhar) ----------\nexport const CENAS: Record<string, React.FC<F>> = {};\n')
        print(f'  esqueleto: {len(ids)} falas em {tx} (revise nomes, marque [marcos] e <cores>)')
    aponta_tsconfig(video)
    print('3. Sincronia'); roda('python3', RAIZ / 'etapas' / 'fabrica.py', video, 'pt-BR', '--ate', 'sincronia', cwd=RAIZ)
    T = json.load(open(RAIZ / 'saida' / video / 'pt-BR' / 'tempos.json'))
    print('  cenas:', ', '.join(f'{k}={v / 30:.1f}s' for k, v in T['S'].items()))

def compoe(nome, n, modos, extra):
    P = CORTES / nome; Q = P / f'parte{n}'; video = f'{nome}-{n}'; O = RAIZ / 'saida' / video / 'pt-BR'
    anim = O / f'{video}-pt-BR.mp4'; saida = P / f'{video}.mp4'
    env = dict(os.environ, FONTE_TTF=str(LIB / 'archivo.ttf'))
    roda('python3', LIB / 'compoe.py', anim, Q / 'fonte.mov', Q / 'planos.json', O / 'tempos.json', modos, saida, *extra, env=env, cwd=Q)
    if extra: print(f'  quadros em {Q}/q_*.jpg'); return
    d = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(saida)], capture_output=True, text=True).stdout.strip()
    l = subprocess.run(['ffmpeg', '-nostats', '-i', str(saida), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    lufs = re.findall(r'I:\s+(-?[\d.]+) LUFS', l)
    print(f'  pronto: {saida} | {float(d):.1f}s | {lufs[-1] if lufs else "?"} LUFS (alvo ≈ -14)')

if __name__ == '__main__':
    a = sys.argv[1:]
    if not a or a[0] not in ('prepara', 'monta', 'compoe'): sys.exit(__doc__)
    if a[0] == 'prepara': prepara(a[1], a[2])
    elif a[0] == 'monta': monta(a[1], a[2], Path(a[3]).resolve())
    else: compoe(a[1], a[2], Path(a[3]).resolve(), a[4:])
