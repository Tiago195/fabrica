"""Compositor no estilo estudado: folha de papel rasgada (animação) por cima do vídeo do falante,
três modos (S dividido, A animação cheia, V vídeo cheio), legenda-pílula fixa no centro com karaokê.
uso: python3 compoe.py ANIM.mp4 FONTE.mov planos.json tempos.json modos.json SAIDA.mp4 [--quadros 10,20,...]"""
import sys, json, subprocess, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
anim_p, fonte_p, planos_p, tempos_p, modos_p, saida = sys.argv[1:7]
so = [int(x) for x in sys.argv[sys.argv.index('--quadros') + 1].split(',')] if '--quadros' in sys.argv else None
W, H, FPS, ES = 1080, 1920, 30, 1000          # ES: altura do rasgo na tela dividida
P = json.load(open(planos_p)); T = json.load(open(tempos_p)); MODOS = json.load(open(modos_p))
NF = int(subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', anim_p], capture_output=True, text=True).stdout)
rng = np.random.default_rng(7)
# borda rasgada: perfil irregular + faixa de fibras brancas
xs = np.arange(W); rasgo = (np.convolve(rng.normal(0, 9, W + 40), np.ones(9) / 9, 'same')[20:W + 20] + 6 * np.sin(xs / 37) + rng.integers(-3, 4, W)).astype(np.float32)
fibra = (5 + np.abs(np.convolve(rng.normal(0, 5, W + 20), np.ones(3) / 3, 'same')[10:W + 10])).astype(np.float32)
Y = np.arange(H, dtype=np.float32)[:, None]
def ease(k): return k * k * (3 - 2 * k)
def back(k, s=1.4): k -= 1; return 1 + k * k * ((s + 1) * k + s)
# estado da folha por quadro: (E = altura do rasgo sem deslocamento, off = deslocamento vertical da folha)
EST = {'S': (ES, 0), 'A': (H + 60, 0), 'V': (H + 60, H + 140)}
troca = [(round(t * FPS), m) for t, m in MODOS]
def estado(f):
    i = max(k for k, (q, _) in enumerate(troca) if q <= f + 5) if any(q <= f + 5 for q, _ in troca) else 0
    q, m = troca[i]; ant = troca[i - 1][1] if i else m
    k = np.clip((f - (q - 5)) / 10, 0, 1) if i else 1
    a, b = EST[ant], EST[m]
    if ant == 'V': a = (b[0], -b[0] - 80)                      # vindo do vídeo: a folha desce de cima
    if m == 'V': a = (a[0], 0); b = (a[0], H + 140)           # indo pro vídeo: a folha inteira cai
    kk = back(k, 1.2) if ant == 'V' else ease(k)
    return a[0] + (b[0] - a[0]) * kk, a[1] + (b[1] - a[1]) * kk, m, ant, k
# vídeo do falante
cap_f = cv2.VideoCapture(fonte_p); FW = int(cap_f.get(cv2.CAP_PROP_FRAME_WIDTH)); FH = int(cap_f.get(cv2.CAP_PROP_FRAME_HEIGHT))  # 720p ou 1080p
def plano(f):
    for p in P['planos']:
        if p['a'] <= f < p['b']: return p
    return P['planos'][-1]
def video(fr, f, modo):
    p = plano(f); cx = p['cx']; out = np.zeros((H, W, 3), np.uint8)
    if modo == 'V':
        w = FH * W / H; x0 = int(np.clip(cx - w / 2, 0, FW - w))
        out[:] = cv2.resize(fr[:, x0:x0 + int(w)], (W, H), interpolation=cv2.INTER_LANCZOS4)
        out[:] = cv2.addWeighted(out, 1.35, cv2.GaussianBlur(out, (0, 0), 2.2), -.35, 0)   # nitidez leve
    else:
        h = H - (ES - 20); w = FH * W / h; x0 = int(np.clip(cx - w / 2, 0, FW - w))
        out[ES - 20:] = cv2.resize(fr[:, x0:x0 + int(w)], (W, h), interpolation=cv2.INTER_AREA)
    return out
# legenda-pílula
FT = ImageFont.truetype(__import__('os').environ.get('FONTE_TTF', str(__import__('pathlib').Path(__file__).with_name('archivo.ttf'))), 60)
grupos = []
for fala in T['L']:
    for g in fala['g']: grupos.append([(w['t'].upper(), w['em'], w['cor']) for w in g['p']])
grupos.sort(key=lambda g: g[0][1])
inis = [g[0][1] for g in grupos]
cache = {}
def pilula(gi, n):
    if (gi, n) in cache: return cache[(gi, n)]
    g = grupos[gi]; esp = 18; ws = [FT.getlength(t) for t, _, _ in g]; tw = sum(ws) + esp * (len(g) - 1); ph = 98; pw = int(tw + 64)
    im = Image.new('RGBA', (pw + 14, ph + 14), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([9, 11, pw + 9, ph + 11], 16, fill=(29, 26, 43, 255))
    d.rounded_rectangle([0, 0, pw, ph], 16, fill=(255, 252, 246, 255), outline=(29, 26, 43, 255), width=6)
    x = 32
    for k, ((t, _, cor), w) in enumerate(zip(g, ws)):
        falada = k < n; chave = cor is not None
        if falada and chave: d.rectangle([x - 4, 50, x + w + 4, 78], fill=(242, 194, 48, 255))
        c = (226, 69, 47) if chave else (29, 26, 43)
        if cor == 'acido': c = (47, 140, 80)
        if cor == 'gel': c = (40, 120, 170)
        d.text((x, 14), t, font=FT, fill=(*c, 255) if falada else (205, 200, 192, 255))
        x += w + esp
    a = np.array(im); cache[(gi, n)] = a; return a
def poe_legenda(img, f):
    i = np.searchsorted(inis, f, 'right') - 1
    if i < 0: return
    g = grupos[i]; fim = inis[i + 1] if i + 1 < len(grupos) else g[-1][1] + 45
    if f >= fim or f > g[-1][1] + 45: return
    n = sum(1 for _, em, _ in g if em <= f); a = pilula(i, n)
    k = min(1, .82 + .06 * (f - g[0][1]))                       # pulinho ao aparecer
    if k < 1: a = cv2.resize(a, None, fx=k, fy=k, interpolation=cv2.INTER_AREA)
    h, w = a.shape[:2]; x0 = W // 2 - w // 2; y0 = 960 - h // 2
    x1, x2 = max(0, x0), min(W, x0 + w); al = a[:, x1 - x0:x2 - x0, 3:4].astype(np.float32) / 255
    reg = img[y0:y0 + h, x1:x2]; reg[:] = (reg * (1 - al) + a[:, x1 - x0:x2 - x0, 2::-1] * al).astype(np.uint8)
# laço principal
cap_a = cv2.VideoCapture(anim_p)
enc = None if so else subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', anim_p, '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', saida], stdin=subprocess.PIPE)
NFV = int(cap_f.get(cv2.CAP_PROP_FRAME_COUNT)); fr_v = None; ult = np.zeros((FH, FW, 3), np.uint8)
for f in range(NF):
    ok, an = cap_a.read()
    if not ok: break
    if f < NFV: ok2, fr_v = cap_f.read(); ult = fr_v if ok2 else ult
    if so and f not in so: continue
    E, off, m, ant, k = estado(f)
    vmodo = 'V' if (m == 'V' or (ant == 'V' and k < 1)) else 'S'
    if m == 'V' and k < .5 and ant != 'V': vmodo = 'V'
    img = video(ult, min(f, NFV - 1), vmodo)
    if -H < off < H:                                           # a folha ainda está na tela
        o = int(round(off)); sh = np.zeros_like(an)
        if o >= 0: sh[o:] = an[:H - o]
        else: sh[:H + o] = an[-o:]
        borda = E + o + rasgo[None, :]
        dentro = (Y < borda) & (Y >= max(o, 0))
        if E + o - 30 < H:                                     # rasgo visível: fibras brancas + sombra no vídeo
            bf = borda + fibra[None, :]
            fib = (Y >= borda) & (Y < bf); som = (Y >= bf) & (Y < bf + 34)
            esc = np.where(som, .55 + .45 * np.clip((Y - bf) / 34, 0, 1), 1).astype(np.float32)
            img = (img * esc[..., None]).astype(np.uint8); img[fib] = (232, 240, 244)
        img[dentro] = sh[dentro]
    poe_legenda(img, f)
    if so: cv2.imwrite(f'q_{f}.jpg', img, [cv2.IMWRITE_JPEG_QUALITY, 88])
    else: enc.stdin.write(img.tobytes())
if enc: enc.stdin.close(); enc.wait()
print('ok', f)
