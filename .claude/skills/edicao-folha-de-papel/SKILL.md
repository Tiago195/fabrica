---
name: edicao-folha-de-papel
description: Use para montar o short final que junta a animação em papel com o vídeo original do falante — três modos de tela, folha de papel rasgada nas transições, legenda-pílula fixa no centro com karaokê. Inclui os scripts de corte, detecção de rosto e o compositor.
---

# Edição: animação + vídeo original (estilo "folha de papel")

O formato foi aprovado pelo Tiago ("a edição ficou exatamente da forma como eu gostaria"). A referência é o corte do Raul Sena estudado em 18/12/2026 (`fabrica/estilos/papel/REFERENCIA-cortes.md`).

## Os três modos (alternar com intenção)
| modo | uso | proporção alvo |
|---|---|---|
| **S** dividido (animação em cima, vídeo embaixo) | abrir cada bloco; o rosto do falante dá credibilidade | ~30% |
| **A** animação em tela cheia | o miolo da explicação | ~60% |
| **V** vídeo em tela cheia (close do falante) | respiro de 2–5 s nas frases de efeito ("só que não", "caiu pra trás") | ~7–10% |

O ciclo é S → A → V → S. Cada troca acontece **no início de uma fala**, e só em duas situações: quando a ideia muda ou quando há uma frase de efeito.

## Como a folha se comporta (`compoe.py`)
- A animação é uma folha com a borda de baixo rasgada, fibras brancas e sombra sobre o vídeo.
- **S→A:** a borda desce até cobrir a tela. **A→S:** a borda sobe até y=1000.
- **A→V:** a folha inteira cai e revela o falante. **V→S** e **V→A:** a folha desce de cima.
- A troca dura 10 quadros, centrada no instante de `modos.json`.
- **Vídeo na tela dividida:** recorte 828x720 centrado no rosto, escalado para 1080x940 a partir de y=980.
- **Vídeo no modo V:** recorte 405x720, escalado para 1080x1920 com nitidez leve. A fonte é 720p, então fica um pouco mais mole.
- **Legenda:**
  - Pílula branca com borda e sombra preta deslocada, sempre em (540, 960), em todos os modos.
  - Fonte Archivo Black 60; 1 a 3 palavras por vez (são os grupos "/" do `texto.json`).
  - Karaokê: cinza até a palavra ser falada.
  - Palavra com cor no roteiro: vermelho com marca-texto amarelo (`acido` vai em verde, `gel` em azul).

## Passo a passo
Na fábrica, os passos 1 a 3 e 6 viram três comandos (`etapas/cortes.py prepara | monta | compoe`, ver CLAUDE.md). Os passos abaixo explicam o que cada um faz.
1. **Cortar** com `etapas/cortes_lib/corta.py VIDEO w.json cortes_brutos.json PASTA`.
   - Gera `cortes.json`, `fonte.mov` (1280x720, 30 fps), `peter.wav` e `palavras.json`.
   - `w.json` vem da transcrição (ver a skill de roteiro).
2. **Achar os rostos** com `etapas/cortes_lib/planos.py fonte.mov planos.json face.xml`.
   - O xml vem do wheel do opencv-python 4.x, porque o 5.x não o traz.
3. **Montar o vídeo na fábrica** (`videos/NOME`):
   - `video.json` com `formato: "vertical"`, `original: true` e `folga_final: ~80` (para o cartão "PARTE N").
   - Em `idiomas/pt-BR/`, colocar `voz.wav` (é o `peter.wav`) e `palavras.json`, para não rodar a transcrição de novo.
   - No `filme.tsx`: `montaFilme({cenas, semLegenda: [IDS DAS FALAS]})`, para desligar a legenda antiga.
   - Cenas escondidas no modo V: use `tela(CenaAnterior, 'cN')`, que congela o último quadro da anterior.
   - No `tsconfig.json`, apontar `videos/NOME` e `saida/NOME`.
   - Rodar `python3 etapas/fabrica.py NOME pt-BR --ate sincronia`, depois as cenas (skill **animacao-papel**) e por fim o render completo. Passa de 10 min em 1080x1920: rode com `nohup` e acompanhe o log.
4. **Escrever o `modos.json`:** `[[seg, "S"|"A"|"V"], ...]`, alinhado ao início das cenas (`tempos.json` → `S`).
5. **Testar quadros** com `python3 etapas/cortes_lib/compoe.py ANIM.mp4 fonte.mov planos.json tempos.json modos.json x.mp4 --quadros 60,105,...`.
   - Confira as trocas (quadro −5, 0 e +5 de cada uma), a legenda e o cartão final.
   - A fonte sai de `public/f.woff2` via fontTools (`pip install brotli`; `TTFont(...).flavor=None; save`).
6. **Composição final:** o mesmo comando, sem `--quadros`. O áudio sai do mix da fábrica (voz + efeitos).
7. **Conferir:** duração, `ebur128` ≈ -14 LUFS e uma folha de quadros do vídeo final. Só então enviar.

## Som
- Sem música. A voz é a original e o mix fica alto e comprimido (alvo ≈ -14 LUFS).
- Efeito de papel (`rasga` + `whoosh` curto) em **cada troca de modo**.
- Efeitos discretos nos marcos (carimbo, pop, baque). Nada pode mascarar a fala.

## Armadilhas já resolvidas
- `afade` com `-ss` depois do `-i` silenciava o fim dos trechos. Por isso o `-ss` vai **antes** do `-i`.
- O fim do corte vazava a palavra seguinte, então o fim é ajustado só para trás (até -100 ms).
- A transcrição por silêncio falha em falas longas. Use `palavras.json` com os tempos já conhecidos.
- Folha totalmente acima da tela (`off ≤ −H`): o compositor só desenha com `-H < off < H`.
- A cena mudou mas o render reaproveitou a base: use `--refaz` com as cenas.

## Direitos
Só use cortes de criadores que liberam isso abertamente. Por exemplo, o Peter do Ei Nerd libera cortes e shorts dos vídeos dele.
