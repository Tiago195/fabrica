---
name: animacao-papel
description: Use sempre que for criar, refazer ou revisar a animação em estilo papel (Remotion, fábrica deste repositório) de um short ou corte. Traz o padrão de qualidade, as regras de composição e a validação quadro a quadro obrigatória antes de entregar.
---

# Animação em papel: padrão de qualidade

A animação é o diferencial do canal. O Tiago já recusou entregas "desleixadas, feitas de qualquer jeito" mais de uma vez. **Nenhum vídeo sai sem passar pela validação do fim desta skill.** Ele quer receber o vídeo pronto, não imagens das cenas para aprovar.

**Diretor obrigatório:** use a skill `diretor-papel` antes de escrever as cenas, com os quadros validados e com o vídeo pronto.

## 1. O desenho tem que mostrar o que a frase diz
- Leia a fala de cada cena e pergunte: *quem olha sem som entende?* Se a frase diz "havia corpos no lugar", **aparecem corpos**, não macas vazias.
- Quase todo substantivo vira um objeto na tela, de preferência com etiqueta (estilo adesivo com fita crepe).
- Física e lógica corretas:
  - Quem está deitado fica apoiado: cabeça no travesseiro, corpo sobre a mesa, nada pendurado na ponta.
  - Coisas dentro de moldura ficam recortadas por ela (`clipPath`); nada "escapa" de TV, fita de filme ou tela.
  - O telefone fica na orelha, com fio até o aparelho, e não flutua.
  - O objeto que cai, cai antes do impacto e só depois vem a fumaça.
- Planeta, mapa e objetos conhecidos têm que ser reconhecíveis: continentes, brilho, sombra. Círculos com bolinhas não servem.
- Use um **elenco fixo, cada personagem sempre com a mesma cor** (ex.: Santilli de azul, o senhorzinho de cardigã marrom e cabelo branco, o general verde-oliva com quepe).

## 2. Layout 1080x1920 (regras numéricas)
- **Faixa da legenda: y 911–1009** (pílula fixa no centro, desenhada pelo compositor). Nada importante pode ficar ali.
- **Tela cheia: o rosto termina acima de y≈905**, para a legenda cair no peito, como na referência.
  - No `Gente`, a cabeça vai de `y − 672·e` a `y − 430·e`, e as orelhas ficam em (±104·e, −525·e).
  - e=1.7 → pés em y ≤ 1636 (close individual).
  - e=1.45 → pés em y ≤ 1530 (dois personagens lado a lado, em x≈280 e 810).
  - e=1.15 → pés em y≈1830, com o rosto abaixo da legenda.
- **Tela dividida:** tudo o que importa fica em y < 960, porque o vídeo ocupa a metade de baixo. Use `Gente` com e≈1.1 e pés em y≈1300.
- **Margem:** o zoom do `Palco` corta ~40 px. Conteúdo entre x 60 e 1020; nenhum personagem, chapéu ou placa encostado na borda.
- **Texto grande (`Manchete`):**
  - Fica no topo (y≈250–420) ou logo acima da legenda.
  - As palavras entram 2,5x maiores e assentam, sincronizadas com o marco da fala.
  - A largura se ajusta sozinha (largura ≈ 0,8·s por letra).
  - Uma ideia por vez; quando a ideia muda, troque a linha e não deixe sobrepor.
- **Uma cena nunca começa vazia:** o elemento principal aparece em até 10 quadros. Para queda e chegada, use `Cai()`, que cai e quica.

## 3. Proibido
- Pessoas reais desenhadas reconhecíveis. Use personagens genéricos e o nome numa etiqueta.
- Personagens ou marcas com direito autoral (logos de apps viram ícones genéricos).
- Sangue ou gore: autópsia é sempre ET de desenho coberto com lençol.

## 4. Peças prontas (em `videos/et-1/cenas.tsx` e `videos/*/pecas.tsx`)
`Terra`, `ETDeitado` (com mesa=false vira corpo no chão; `olho` baixo = olhos fechados), `Fita2` (fita de filme com quadros recortados), `QuadroET`, `TV`, `Telefone`, `Fone`, `Disco`, `Projetor`, `Lata`, `Rolo`, `Quepe`, `Manchete`, `Etiq`, `Cai`, `Calendario`, `Lupa`, `Placa`, `Cacto`, `Cogumelo`, `Sofa`, `Icone`, `Notas`. Reaproveite, mas **confira cada uso no contexto da cena nova**.

## 5. Validação obrigatória (antes de qualquer entrega)
1. **Depois de escrever as cenas:** rode `etapas/cortes_lib/valida.py` de dentro de `fabrica/etapas`. Ele renderiza 4 quadros por cena a 540x960, com a faixa da legenda marcada em rosa.
   ```
   python3 etapas/cortes_lib/valida.py VIDEO c1,c2,... 4   # na raiz do repositório; as imagens saem como val_N.jpg
   ```
2. **Olhe cada quadro de verdade** (não em miniatura) e responda, cena por cena:
   - O desenho mostra o que está sendo dito?
   - Alguma coisa está cortada na borda?
   - A faixa rosa passa por algum rosto?
   - Algum elemento está sobreposto, flutuando ou com a física errada?
   - Algum texto encosta, sai da tela ou se sobrepõe a outro?
   - A cena começa vazia?
   - Está com cara de rascunho?
3. Corrija, revalide **só as cenas mexidas** e repita até não sobrar nada.
4. Renderize tudo. Quando a cena mudar, a base fica em cache, então use `--refaz c1,c2,...`.
5. **Depois da composição (edição), revise de novo** os quadros já com a legenda e o vídeo (`compoe.py --quadros ...`) antes de mandar.

## 6. Erros que já aconteceram (não repetir)
- Terra feita de círculos verdes e TVs amontoadas em cima da faixa da legenda.
- ET com a cabeça "pendurada" fora da maca, como se fosse um travesseiro.
- "Corpos" ilustrados com macas vazias.
- Imagens do ET escapando dos quadros da fita de filme, por falta de recorte.
- Legenda cobrindo o rosto em várias cenas, com personagens grandes posicionados baixo demais.
- Fones gigantes tapando o rosto e telefone flutuando sobre a cabeça.
- Cena da queda começando com a noite vazia.
- Personagens a 1.7 lado a lado, cortados nas bordas.
- Texto grande com palavras encostadas ("CMUNDOPAROU"), porque a largura da fonte foi subestimada.
- A legenda antiga da fábrica ligada junto com a nova: `semLegenda` recebe os **ids das falas**, não das cenas.
