#!/usr/bin/env bash
# Instala a fábrica no Ubuntu (WSL2). Rode uma vez, na pasta do repositório: ./setup.sh
set -e
cd "$(dirname "$0")"
echo "1/5 Pacotes do sistema (ffmpeg, Python, bibliotecas do navegador que renderiza)"
sudo apt-get update -qq
sudo apt-get install -y -qq ffmpeg python3-venv python3-pip git curl \
  libnss3 libatk1.0-0 libatk-bridge2.0-0 libcups2 libdrm2 libxkbcommon0 libxcomposite1 libxdamage1 \
  libxfixes3 libxrandr2 libgbm1 libpango-1.0-0 libcairo2 fonts-liberation
sudo apt-get install -y -qq libasound2t64 2>/dev/null || sudo apt-get install -y -qq libasound2
echo "2/5 Node"
if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 20 ]; then
  echo "  Precisa do Node 20 ou mais novo. Instale com: curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt-get install -y nodejs"
  exit 1
fi
npm install --silent
npx remotion browser ensure
echo "3/5 Python (ambiente em .venv)"
python3 -m venv .venv
. .venv/bin/activate
pip install -q -r requirements.txt
echo "4/5 Modelos de voz"
python3 etapas/baixa_modelo.py
mkdir -p cortes saida
echo "5/5 Pronto. Antes de usar: source .venv/bin/activate"
