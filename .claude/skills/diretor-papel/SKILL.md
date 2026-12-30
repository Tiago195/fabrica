---
name: diretor-papel
description: Use SEMPRE antes e depois de fazer a animação de um vídeo em papel da fábrica (short, corte, dark ou thumb). Um diretor, em subagente separado, aprova o plano das cenas, os quadros e o vídeo pronto antes de o Tiago ver.
---

# Direção dos vídeos em papel

Regra do Tiago (30/12/2026): toda animação ou arte passa por um diretor, também nos vídeos em papel. O padrão de desenho, o layout e a validação continuam na skill `animacao-papel`. Esta skill diz quem aprova e com quais critérios.

## Quem é o diretor
Um **subagente novo** (ferramenta Agent, `general-purpose`). Quem desenhou não aprova. Ele não edita arquivos. Entre os portões, continue com o mesmo diretor (SendMessage) ou mande a um novo as notas anteriores. Sem subagente disponível, diga isso ao Tiago e não chame o vídeo de aprovado.

## Três portões
O Tiago recebe o **vídeo pronto**, nunca quadros para aprovar. Os portões são todos internos.

| Portão | Quando | O diretor recebe |
|---|---|---|
| 1. Plano | antes de escrever `cenas.tsx` | roteiro e, por cena: o que aparece, o que se move, em que marco da fala, de onde vem o número ou o fato |
| 2. Quadros | cenas escritas, antes do render final | as imagens `val_N.jpg` de `etapas/cortes_lib/valida.py` (4 quadros por cena) |
| 3. Vídeo pronto | antes de enviar | o mp4 e quadros extraídos dele, mais a thumb |

```bash
mkdir -p quadros && ffmpeg -i video.mp4 -vf fps=3 quadros/f_%03d.png
ffmpeg -ss 12.0 -t 1 -i video.mp4 -vf fps=30 quadros/rapido_%03d.png   # todo quadro de um movimento rápido
```

Com prazo curto, encurte o material, não pule o portão. No portão 3, se só algumas cenas mudaram, mande só elas.

## O que o diretor confere no papel
**Sem som**
- Cada cena diz o que a fala diz. Legenda escondida, dá para contar o assunto.
- Uma ideia por cena, e o olho vai primeiro nela.
- Cena seguida de cena não repete a mesma composição. Cartão com texto não substitui desenho.

**Vídeo explicativo**
- Todo número, data, valor, prazo e nome de lei na tela é igual ao do roteiro, e o roteiro tem a fonte. Diferença é REFAZER.
- Regra, exceção e quem fica de fora são visíveis como coisas diferentes, não só ditas.
- Ícone genérico no lugar de logo, brasão ou pessoa real.

**Papel**
- Tudo parece recortado do mesmo material: borda, sombra e textura coerentes entre os elementos.
- Há camadas: fundo, meio e frente com sombra. Fundo liso e chapado reprova.
- As peças entram e reagem como papel (caem, assentam, dobram, rasgam), no marco da fala. Nada fica parado mais de 2 segundos sem algo acontecer.
- Peça reaproveitada de outro vídeo tem que fazer sentido nesta cena. Movimento repetido em cenas seguidas reprova.

**Continuidade e física**
- O mesmo personagem tem a mesma cor e roupa do começo ao fim.
- Nada flutua, atravessa, nasce do nada ou some sem motivo. Quem segura, segura com a mão no objeto.

**Layout** (números na `animacao-papel`)
- Faixa da legenda livre, rosto acima dela, nada cortado na borda, nenhum texto encostado ou sobreposto.
- A cena não começa vazia.

**Thumb**
- Entende-se em tamanho de celular: um assunto, poucas palavras grandes, e não promete o que o vídeo não entrega.

## Veredito
Só **APROVADO** ou **REFAZER**. Cada nota diz a cena e o quadro, o que está errado, por que, como deve ficar e o que não muda. Não há "aprovado com ressalvas". Depois de 3 reprovações no mesmo portão, use a solução mais simples que passe (menos ação, composição mais clara) e diga isso ao Tiago na entrega.

## O pedido ao diretor
```
Você é o diretor de um vídeo em animação de papel. Ache o que o dono do canal recusaria,
antes que ele veja. Ele já reclamou de animação "desleixada, feita de qualquer jeito".
Não elogie e não edite arquivos.
Leia inteiros: <repo>/.claude/skills/diretor-papel/SKILL.md e <repo>/.claude/skills/animacao-papel/SKILL.md
Portão: <1 plano | 2 quadros | 3 vídeo pronto>
Assunto e público: <uma frase>
Roteiro com fontes: <caminho>
Material (abra cada arquivo, em tamanho real): <caminhos>
Se houver imagem, diga primeiro o que entende só olhando.
Responda: VEREDITO (APROVADO ou REFAZER), notas da mais grave para a menos grave
(cena e quadro | erro | por que | como deve ficar | o que não muda) e o que não deu para verificar.
```

## Quando o Tiago recusar
Anote embaixo o caso, com as palavras dele, e a checagem que teria pego.

## O que ele já recusou
- Animação desleixada, feita de qualquer jeito (ver os erros listados na `animacao-papel`).
- Hipótese que não faz sentido na vida real (30/12/2026, trânsito no céu num "e se os humanos voassem").
