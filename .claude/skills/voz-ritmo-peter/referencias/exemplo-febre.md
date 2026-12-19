# Exemplo completo: o curto da febre no ritmo do Peter

O conteúdo médico é **o mesmo** do roteiro aprovado pelo revisor. Muda só o jeito de falar. Se alguma reescrita mudar o sentido de uma informação de saúde, ela volta para o revisor.

## Antes (roteiro aprovado, voz de locutor)
> Seu corpo tá pegando fogo... e você treme de frio! Estranho, né? É que a febre não é um defeito. Seu corpo ligou ela de propósito! Imagina um castelo invadido. Lá no cérebro, um guarda vê o ataque e aumenta o termostato. Aí o seu calor normal parece gelado. Então você treme, pra esquentar mais rápido. No calor, muitos invasores se multiplicam mais devagar. E os seus soldados lutam melhor! Então ela é heroína? Quase sempre. Mas fogo demais também queima o castelo. Febre muito alta, que não passa, ou em bebê pequeno, é caso de médico. E teve um médico que passou malária pros pacientes, só pra causar febre. Ele ganhou o Nobel! A história tá no vídeo completo!

## Depois (mesmo conteúdo, hábitos do Peter)
> Seu corpo tá pegando fogo e você tá tremendo de frio. Faz sentido isso? Não faz, né? Só que a febre não é defeito, não. Foi o seu corpo que ligou ela. De propósito. Imagina um castelo invadido, tá? Lá no cérebro tem um guarda. Ele vê o ataque e aumenta o termostato. Aí o seu calor normal parece gelado, e você treme pra esquentar mais rápido. E por que esquentar? Porque no calor muito invasor se multiplica mais devagar, e os seus soldados lutam melhor. Então a febre é heroína? Quase sempre. Só que fogo demais também queima o castelo, ok? Febre muito alta, que não passa, ou em bebê pequeno, é caso de médico. E olha que loucura: teve um médico que passou malária pros pacientes só pra causar febre. E ganhou um Nobel por isso. Essa história tá no vídeo completo.

O que mudou e por quê:

| mudança | hábito do Peter |
|---|---|
| tirou "..." e os "!" | reticências viram pausa no TTS e "!" puxa o tom de locutor; a energia vem da voz |
| "Faz sentido isso? Não faz, né?" | pergunta respondida na hora |
| "Só que…", "E olha que loucura:" | marcadores de virada antes da revelação |
| "De propósito." sozinho | frase-soco de até 4 palavras |
| "tá?", "ok?", "né?" | checagem com o público, ~1 por 15 s |
| "E por que esquentar? Porque…" | o espectador "pergunta" e o narrador responde |
| "E ganhou um Nobel por isso." | a palavra forte ("Nobel") perto do fim da frase |

## Direção do vídeo (campo "direcao" do texto.json)
> Tema de saúde para leigos. No trecho "Febre muito alta… é caso de médico", a energia baixa um pouco e a fala fica clara e séria, só nessa frase; depois volta ao ritmo.

## tags_voz (opcional)
```json
"tags_voz": {"alerta": "[serious]"}
```
