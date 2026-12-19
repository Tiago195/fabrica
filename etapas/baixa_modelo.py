"""Baixa uma vez os modelos (algumas centenas de MB): o que escuta a narração (Parakeet) e o que separa a voz da trilha (Spleeter)."""
import tarfile, urllib.request
from pathlib import Path
D = Path(__file__).resolve().parent.parent / 'modelos'; D.mkdir(exist_ok=True)
for N, pasta, teste in [('sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8', 'asr-models', 'tokens.txt'),
                        ('sherpa-onnx-spleeter-2stems-fp16', 'source-separation-models', 'vocals.fp16.onnx')]:
    if (D / N / teste).exists(): print(f'{N}: já está aqui.'); continue
    z = D / (N + '.tar.bz2'); print(f'{N}: baixando...')
    urllib.request.urlretrieve(f'https://github.com/k2-fsa/sherpa-onnx/releases/download/{pasta}/{N}.tar.bz2', z)
    with tarfile.open(z) as t: t.extractall(D, filter='data')
    z.unlink(); print(f'{N}: pronto.')
