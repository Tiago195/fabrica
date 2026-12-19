# Fábrica de vídeos

O desenho é feito uma vez. Cada idioma só acrescenta texto, voz e efeitos, e tudo se junta no final.

    base (desenho, sem texto)  ──┐
    texto do idioma            ──┼──>  montagem  ──>  video-idioma.mp4
    voz + efeitos              ──┘

- **Base:** renderizada uma vez por vídeo e guardada cena por cena em `saida/VIDEO/base/`.
- **Texto:** legenda, etiquetas e carimbos em fundo transparente.
- **Montagem:** estica ou encurta a base entre os marcos, para a imagem seguir a voz daquele idioma.

O idioma `mestre` (em `video.json`) dita o ritmo da base. Se a voz dele mudar, as cenas afetadas são refeitas.

## Instalar (uma vez, no Ubuntu/WSL2)

    ./setup.sh
    source .venv/bin/activate      # em todo terminal novo

Precisa do Node 20+ (o setup avisa como instalar). Os modelos de voz vão para `modelos/` e não entram no git.

## Cortes de vídeos do YouTube

Ver CLAUDE.md: `python3 etapas/cortes.py prepara | monta | compoe`.

## Usar

    npm run video estomago en                        # vídeo completo
    npm run video estomago en -- --ate confere       # valida o texto e gera o para-gravar.txt
    npm run video estomago en -- --ate sincronia     # para depois de achar o tempo das palavras
    npm run video estomago en -- --escala 0.35       # prévia em movimento, em baixa resolução
    npm run video febre pt-BR -- --refaz c6c,c7a     # refaz só estas cenas da base
    npm run video febre pt-BR -- --refaz tudo

Tudo sai em `saida/VIDEO/IDIOMA/`. Cena alterada em `cenas.tsx` é refeita sozinha. Se você mudar uma peça
compartilhada (em `estilos/` ou uma função de apoio), a fábrica avisa e você escolhe o que refazer.

## Vídeo longo

Um longo é uma pasta com `longo.json` e um bloco por subpasta. Cada bloco é um vídeo completo, com texto, voz e
base próprios. No fim, a fábrica cola os blocos sem renderizar de novo e escreve o `capitulos.txt`.

    videos/estomago-longo/
      longo.json            {"titulo": "...", "blocos": ["1-copo", "2-panela"]}
      1-copo/               igual a um curto: video.json, cenas.tsx, filme.tsx, sons.py, idiomas/

    npm run video estomago-longo pt-BR -- --ate estado   # o que já está pronto em cada bloco
    npm run video estomago-longo/1-copo pt-BR            # só um bloco
    npm run video estomago-longo pt-BR                   # tudo, reaproveitando o que está pronto

- O nome do capítulo vem de `"capitulo"` no `texto.json` de cada bloco e idioma.
- Use `"folga_final": 12` nos blocos do meio e 62 no último.
- `videos/exemplo-longo/` é um modelo mínimo que funciona, com três blocos.

## Formato

Em `video.json`: `"formato": "horizontal"` (1920x1080) ou `"vertical"` (1080x1920, o padrão).
Nas cenas, use `W` e `H` de `@estilo/base` para posicionar.

## Novo idioma

1. Copie `videos/VIDEO/idiomas/pt-BR/texto.json` para uma pasta nova, como `fr/`, e adapte.
2. Rode com `--ate confere` e use o `para-gravar.txt` para gerar a voz.
3. Salve o áudio como `voz.wav` na mesma pasta e rode o vídeo.

## Como escrever uma fala

    "bacteria": "Mas existe / uma [bacteria]bactéria<bacteria> / que sabe [broca_liga]furar<perigo> / essa armadura.<gel>"

- `/` troca o pedaço da legenda. `//` também quebra a linha na tela da pergunta.
- `[broca_liga]` é o marco: a broca liga nesta palavra. A lista obrigatória fica em `video.json`.
- `<perigo>` é a cor. Opções: perigo, destaque, gel, acido, bacteria.

## Regra de ouro das cenas

Nada escrito entra direto no desenho. Use `Etiqueta`, `Carimbo` ou embrulhe em `<Idioma>`, sempre com `texto('chave')`.
O que fica fora disso vai para a base e aparece igual em todos os idiomas.

## Quem é quem

- `videos/X/video.json`: ordem das falas, marcos, início das cenas e idioma mestre
- `videos/X/cenas.tsx` e `filme.tsx`: a animação
- `videos/X/sons.py`: quando cada efeito toca
- `estilos/papel/`: personagens, cores, legenda e transições, reaproveitados entre vídeos
- `sons/`: biblioteca de efeitos
- `etapas/`: sincronia, som, camadas e montagem
