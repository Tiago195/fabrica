"""Acha os planos (cortes de câmera) do vídeo cortado e onde está o rosto em cada um, pro recorte do falante.
uso: python3 planos.py fonte.mov planos.json [haarcascade_frontalface_default.xml]
  (o xml vem dentro do wheel do opencv-python 4.x: pip download --no-deps opencv-python==4.10.0.84 e extrair cv2/data/...)
"""
import sys, json, cv2, numpy as np
src, out = sys.argv[1:3]; xml = sys.argv[3] if len(sys.argv) > 3 else str(__import__('pathlib').Path(__file__).with_name('face.xml'))
cap = cv2.VideoCapture(src); fc = cv2.CascadeClassifier(xml)
prev = None; cuts = [0]; faces = {}; i = 0
while True:
    ok, fr = cap.read()
    if not ok: break
    sm = cv2.resize(fr, (64, 36)).astype(int)
    if prev is not None and np.abs(sm - prev).mean() > 28: cuts.append(i)
    prev = sm
    if i % 6 == 0:
        d = fc.detectMultiScale(cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY), 1.15, 6, minSize=(70, 70))
        if len(d): x, y, w, h = max(d, key=lambda r: r[2]); faces[i] = (x + w / 2, y + h / 2, w)
    i += 1
cuts.append(i); planos = []
for a, b in zip(cuts, cuts[1:]):
    fs = [faces[k] for k in faces if a <= k < b]; ok = len(fs) >= max(1, (b - a) // 18)
    cx, cy, w = (np.median([f[0] for f in fs]), np.median([f[1] for f in fs]), np.median([f[2] for f in fs])) if ok else (cap.get(cv2.CAP_PROP_FRAME_WIDTH) / 2, cap.get(cv2.CAP_PROP_FRAME_HEIGHT) * .42, 0)
    planos.append(dict(a=a, b=b, cx=float(cx), cy=float(cy), w=float(w), rosto=bool(ok)))
    print(f"{a / 30:6.1f}-{b / 30:6.1f} rosto={ok} cx={cx:.0f}")
json.dump(dict(N=i, planos=planos), open(out, 'w'))
