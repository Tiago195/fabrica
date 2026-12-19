"""Corta trechos de um vídeo longo (com os tempos de palavra da transcrição) e prepara tudo pro short.
uso: python3 corta.py VIDEO.mp4 w.json cortes_brutos.json PASTA
  cortes_brutos.json: [[inicio, fim], ...] em segundos do original (início = 1ª palavra, fim = início da palavra seguinte)
saída em PASTA: cortes.json (ajustados ao silêncio e ao quadro), fonte.mov (na resolução do original, até 1080p, 30 fps), peter.wav, palavras.json (tempos no vídeo cortado)
"""
import sys, json, subprocess, numpy as np, soundfile as sf
from pathlib import Path
V, wj, cj, P = sys.argv[1:5]; P = Path(P); (P / 'seg').mkdir(parents=True, exist_ok=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-ac', '1', '-ar', '16000', str(P / 'a.wav')], check=True)
a, sr = sf.read(P / 'a.wav', dtype='float32'); h = int(.01 * sr)
def e(t): i = int(t * sr); return float(np.sqrt((a[max(0, i - h // 2):i + h // 2] ** 2).mean()))
def q(t, a0, b0): c = np.arange(t + a0, t + b0, .005); return float(c[np.argmin([e(x) for x in c])])
# início: até 120 ms antes; fim: até 100 ms antes (nunca depois, pra não vazar a próxima palavra); tudo no quadro (30 fps)
J = [((0 if s == 0 else round(q(s, -.12, .005) * 30) / 30), round(q(f, -.10, .0) * 30) / 30) for s, f in json.load(open(cj))]
K = []
for s, f in J:                       # trechos colados viram um só
    if K and abs(s - K[-1][1]) < .1: K[-1] = (K[-1][0], f)
    else: K.append((s, f))
json.dump(K, open(P / 'cortes.json', 'w')); L = open(P / 'seg/lista.txt', 'w')
for i, (s, f) in enumerate(K):
    d = f - s   # -ss ANTES do -i: os filtros veem o tempo do trecho (fade no lugar certo)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{s:.4f}', '-i', V, '-t', f'{d:.4f}', '-vf', 'fps=30', '-af', f'aresample=48000,asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={d - .025:.4f}:d=0.025', '-frames:v', str(round(d * 30)), '-c:v', 'libx264', '-crf', '16', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'pcm_s16le', '-ar', '48000', '-ac', '1', str(P / f'seg/{i:02d}.mov')], check=True)
    L.write(f"file '{i:02d}.mov'\n")
L.close()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-i', str(P / 'seg/lista.txt'), '-c', 'copy', str(P / 'fonte.mov')], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / 'fonte.mov'), '-vn', str(P / 'peter.wav')], check=True)
W = json.load(open(wj)); o = 0; PW = []
for s, f in K:
    ws = [(w, t) for w, t in W if s - .02 <= t < f - .03]
    print(f'{o:7.2f}', ' '.join(w for w, _ in ws))
    for k, (w, t) in enumerate(ws): PW.append([w, max(0, t - s) + o, min(ws[k + 1][1] if k + 1 < len(ws) else f, f) - s + o])
    o += f - s
json.dump(PW, open(P / 'palavras.json', 'w'), ensure_ascii=False); print('total', round(o, 2), 's')
