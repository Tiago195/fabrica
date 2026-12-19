---
name: voz-ritmo-peter
description: Use ao criar ou revisar a narração de um vídeo dark da fábrica (voz gerada no AI Studio) para que ela tenha o ritmo e as entonações do Peter (Ei Nerd) — roteiro falado, direção para o Gemini TTS, corte seco das pausas e medição contra o padrão dele.
---

# Narração do vídeo dark com o ritmo do Peter

A fábrica faz dois tipos de vídeo:
- **Corte** de vídeo de outro criador. Usa a voz original e não precisa desta skill.
- **Vídeo dark.** Usa narração gerada no Google AI Studio. **Esta skill serve para ele.**

O jeito de falar do Peter já foi validado: ele prende o público até pela forma de falar. A meta é copiar o **jeito de falar** (ritmo, ênfase e contorno da frase), nunca a voz nem a identidade dele.

Os números e os exemplos estão em `referencias/perfil-peter.md`. Um antes/depois completo está em `referencias/exemplo-febre.md`.

## O padrão em 6 regras
1. **Rápido e colado:** ~7,5 sílabas por segundo, com uma pausa longa (≥ 0,25 s) a cada 30–60 s no máximo.
2. **Ênfase por volume e por esticar a palavra,** sem cantar. Ela sobe ~6 semitons, não 15. São ~23 palavras fortes por minuto.
3. **A frase não fecha:** termina no meio do tom e a próxima emenda.
4. **Pergunta retórica e resposta coladas,** sem pausa de suspense.
5. **Números, nomes e a palavra que fecha a ideia** são sempre os destaques.
6. **Voz "pra cima",** animada e constante. Não é trailer, não é audiolivro, não é jornal.

## Passo a passo

### 1. Roteiro falado (antes de gerar a voz)
Reescreva as falas do `texto.json` com os hábitos do Peter, **sem mudar o conteúdo**. No canal de saúde, uma mudança de sentido volta para o revisor.
- Frases com ~10 palavras em média. Ponha uma frase-soco curta a cada 3–4 frases ("De propósito." "Não era.").
- 1 pergunta a cada ~15 s, quase sempre respondida na hora ("Faz sentido? Não faz, né?").
- Checagens com o público: "né?", "tá?", "ok?", ~1 a cada 15 s.
- Viradas com "Só que…", "Bom,…" e "E olha que loucura:".
- Números concretos. Repita o número que importa ("157 metros. Lembra desse número? 157 metros.").
- Listas em três com repetição ("antes de X, antes de Y, antes de Z").
- Registro falado: "tá", "pra", "tava", "pro".
- **Sem reticências, sem quebra de linha e com pouco "!"**: no TTS, tudo isso vira pausa ou tom de locutor.
- Não usar: "Peter aqui", o nome dele, palavrão, piada política ou pedido de inscrição no meio.

### 2. Direção para o AI Studio
```
python3 .claude/skills/voz-ritmo-peter/scripts/prompt_aistudio.py videos/NOME/idiomas/pt-BR/texto.json prompt.txt
```
Isso gera o texto completo para colar no AI Studio: perfil, cena, notas de direção com as 6 regras e a transcrição num parágrafo só, sem a marcação da fábrica.
- O campo `direcao` do texto.json entra como nota específica do vídeo. Ele **não pode contradizer** as regras: nada de "baixa o tom e fica misterioso" ou "pausa dramática". Só pode pedir um trecho sério e mais claro, como um alerta médico.
- `tags_voz` (opcional) põe uma tag no começo de uma fala: `{"alerta": "[serious]"}`. Use 1 ou 2 por vídeo, no máximo.
- Na primeira vez, teste 2–3 vozes masculinas animadas do Gemini TTS com o mesmo texto e fique com a que medir melhor no passo 4.

### 3. Corte seco
```
python3 .claude/skills/voz-ritmo-peter/scripts/aperta_pausas.py voz_aistudio.wav videos/NOME/idiomas/pt-BR/voz.wav
```
- Silêncios acima de 0,10 s viram no máximo 0,16 s, com crossfade de 4 ms. Na narração da febre, isso levou o tempo em silêncio de 27% para 12%.
- `--manter 23.4` preserva a pausa nesse instante: é o único respiro antes de uma grande revelação, no máximo 1 por short.
- `--ritmo 1.08` acelera sem mudar o tom. Use só se a velocidade ficar logo abaixo do alvo; acima de 1.12, a voz fica artificial.

### 4. Medir
```
python3 .claude/skills/voz-ritmo-peter/scripts/mede_voz.py videos/NOME/idiomas/pt-BR/voz.wav
```
O script compara 8 métricas com as faixas medidas no Peter (os dois vídeos dele passam em todas) e diz o que ajustar.
- **Velocidade, pausas, faixa de tom e pico da ênfase** dependem da geração. Ajuste as notas e gere de novo. Quando a faixa de tom ou a ênfase passa do limite, a voz está "cantada"; reforce "NOT a storyteller, punch with volume, not pitch".
- **Ênfases por minuto** depende do roteiro: marque mais números e nomes e reescreva as frases.
- No máximo 3 gerações. Se ainda faltar, entregue com o corte seco e avise o Tiago quais métricas ficaram fora.

### 5. Seguir na fábrica
Com o `voz.wav` aprovado no medidor, rode a sincronia (`etapas/fabrica.py NOME pt-BR --ate sincronia`) e siga com a skill **animacao-papel**. Como a fala ficou mais rápida, as cenas ficam mais curtas: confira o ritmo da animação na validação.

## Como medimos (para refazer com outro criador)
1. Separe a voz da trilha com o Spleeter do sherpa-onnx. O modelo `sherpa-onnx-spleeter-2stems-fp16` está nas releases do GitHub do k2-fsa e processa ~1 min em 3 s.
2. Transcreva com o Parakeet em blocos de 20 s.
3. Rode `mede_voz.py voz.wav palavras.json` em pelo menos 2 vídeos e ajuste as faixas `ALVO` com uma margem em volta dos valores dele.

Sem separar a trilha, o medidor encontra "zero pausas", porque a música preenche os silêncios.
