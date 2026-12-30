# Fábrica de vídeos em papel

Fábrica de vídeos curtos (e longos) com animação em estilo papel recortado, feita em Remotion + Python.
Tudo é operado pelo Claude Code dentro deste repositório, no WSL do Tiago. Ele fala português (pt-BR).

## Dois tipos de vídeo
1. **Corte**: trecho de vídeo de outro criador (ex.: Peter, do Ei Nerd, que libera cortes) com a voz original.
   Animação em cima, vídeo dele embaixo, legenda-pílula no meio. Skills: `roteiro-cortes-shorts`, `edicao-folha-de-papel`, `animacao-papel`.
2. **Dark**: roteiro próprio, narração gerada no Google AI Studio (Gemini TTS). Primeiro o vídeo longo, depois os cortes dele.
   Skills: `voz-ritmo-peter` (ritmo e entonação da narração) e `animacao-papel`.

## Linha de produção dos cortes
    source .venv/bin/activate
    python3 etapas/cortes.py prepara LINK_DO_YOUTUBE nome      # baixa até 1080p, transcreve, escreve cortes/nome/roteiro.txt
    #   -> Claude lê o roteiro.txt, aplica a skill roteiro-cortes-shorts e mostra o PLANO dos shorts ao Tiago. Só segue com o ok dele.
    python3 etapas/cortes.py monta nome 1 cortes/nome/parte1.json   # corta, acha rostos, cria videos/nome-1 e sincroniza
    #   -> revisar o texto.json (nomes certos, [marcos], <cores>), desenhar as cenas em videos/nome-1/cenas.tsx,
    #      validar (python3 etapas/cortes_lib/valida.py nome-1 c1,c2,... 4) e corrigir até ficar perfeito
    python3 etapas/fabrica.py nome-1 pt-BR                     # render (10–15 min; use --refaz c3,c7 depois de mexer em cenas)
    python3 etapas/cortes.py compoe nome 1 cortes/nome/modos1.json --quadros 60,300   # quadros de teste com legenda
    python3 etapas/cortes.py compoe nome 1 cortes/nome/modos1.json                   # vídeo final em cortes/nome/nome-1.mp4

## Vídeos próprios (dark) e o resto da fábrica
Ver README.md (`etapas/fabrica.py`, vídeos longos em blocos, vários idiomas).

## Regras do Tiago (importantes)
- Mandar o **vídeo pronto**, nunca imagens das cenas para aprovar.
- A animação é o diferencial: capricho e **validação quadro a quadro em tamanho real** antes de entregar (skill animacao-papel).
  Ele já reclamou de animação "desleixada, feita de qualquer jeito".
- Toda animação ou arte passa por um diretor (skill `diretor-papel`): plano, quadros e vídeo pronto.
- Sem pessoas reais desenhadas, sem personagens/marcas com direito autoral, sem gore.
- Uma melhoria da fábrica por vez; tudo o que mudar fica commitado neste repositório.
