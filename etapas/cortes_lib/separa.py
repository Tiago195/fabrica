"""Separa a voz da trilha de fundo (Spleeter 2 stems, sherpa-onnx). Uso: python3 separa.py entrada saida_voz.wav"""
import sherpa_onnx as so, soundfile as sf, numpy as np, sys, subprocess, tempfile
from pathlib import Path
M = Path(__file__).resolve().parents[2] / 'modelos' / 'sherpa-onnx-spleeter-2stems-fp16'
src, out = sys.argv[1], sys.argv[2]
S = so.OfflineSourceSeparation(so.OfflineSourceSeparationConfig(model=so.OfflineSourceSeparationModelConfig(spleeter=so.OfflineSourceSeparationSpleeterModelConfig(vocals=str(M / 'vocals.fp16.onnx'), accompaniment=str(M / 'accompaniment.fp16.onnx')), num_threads=2)))
with tempfile.TemporaryDirectory() as d:
    t = f'{d}/a44.wav'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-ac', '2', '-ar', '44100', t], check=True)
    a, sr = sf.read(t, dtype='float32'); voz = []
    for s in range(0, len(a), 30 * sr):
        r = S.process(sample_rate=sr, samples=a[s:s + 30 * sr].T.copy()); voz.append(np.array(r.stems[0].data).mean(0))
sf.write(out, np.concatenate(voz), r.sample_rate); print('voz separada:', out)
