---
name: "roteiro-cortes-shorts"
description: "Use para transformar um vídeo longo (ex.: Ei Nerd/Peter) em uma série de shorts: transcrever, mapear a estrutura do roteiro, escolher ganchos e viradas e definir os cortes de cada short."
---

# Roteiro de cortes: do vídeo longo para uma série de shorts

Referência estudada: "A autópsia do ET" (Peter, Ei Nerd), em `fabrica/estilos/papel/REFERENCIA-roteiro.md`. O vídeo da Arca de Noé e o do ET seguiram este método.

## 1. Transcrever com o tempo de cada palavra
- Extraia o áudio (`ffmpeg -ac 1 -ar 16000 a.wav`) e rode o Parakeet TDT 0.6b v3 (sherpa-onnx) em **blocos fixos de 20 s**.
- Guarde `t.txt` (texto por bloco, com tempo) e `w.json` (`[[palavra, seg], ...]`). Um token que começa com espaço ou '▁' abre uma palavra nova; tire 0,25 s do tempo.
- **Não** divida por silêncio em falas longas: o modelo devolve vazio.
- Nomes próprios saem errados no reconhecimento de fala ("Rei Santilli", "Cine Grafista", "discoador"). Confira nos quadros do vídeo (letreiros, telas) e corrija **só na legenda**. Se não tiver certeza de um nome, tire o nome em vez de inventar.

## 2. Mapear o roteiro antes de cortar
Faça uma tabela tempo → bloco → função: gancho, moldura, atos, patrocínio, desfecho, saída. Marque:
- as **viradas** (cada short precisa de uma);
- os **detalhes visuais** (números, datas, objetos, coisas nojentas ou absurdas), que são onde a animação rende mais;
- os microganchos ("Como assim?", "Era coisa de música, Peter? Não era.").

## 3. Dividir em shorts
- **Um short = um ato com uma virada.** Em geral dá 3 shorts por vídeo de 11–14 min.
- **Teste obrigatório:** juntando os shorts, sai um bom resumo do vídeo inteiro? Se não sai, a divisão está errada. Mostre o plano ao Tiago antes de produzir.
- **Duração:** 90–125 s. Os Shorts do YouTube aceitam até 3 min; no TikTok, acima de 1 min tende a render menos. Avise quando passar disso.

## 4. Estrutura de cada short
1. **Gancho em até 3 s.** Use uma âncora no tempo ("Em 1995, não tinha YouTube...") ou a pergunta que o público faria ("A broca quebrou, então é madeira petrificada? Calma, rapaz."). **Pode entregar o final logo de cara**: o suspense fica no *como*.
2. **Escada de credibilidade:** cada pessoa ganha credencial antes de falar.
3. **Microgancho a cada 20–30 s**, de preferência com o "pergunta e responde" do próprio Peter.
4. **O detalhe mais visual** fica do meio para o fim.
5. **Fim:**
   - Shorts do meio da série terminam em suspense, com o cartão "PARTE N ›" (ex.: "houve imprevistos.").
   - O último fecha com um número de impacto e uma pergunta de debate específica, nunca um "comenta aí" genérico.
   - Se o assunto for controverso, mantenha a frase honesta ("ninguém confirmou cientificamente").

## 5. O que cortar e o que manter
- **Cortar:** patrocínio, pedidos de inscrição e de sininho, piadas que dependem da imagem do Peter, cultura pop que não cabe no tempo, palavrão, muletas ("cara", "ok?"), contas detalhadas e citações a outros canais dele.
- **Manter:** a opinião dele (é o valor do canal), as datas e números, e o "Peter?" que ele usa como pergunta.
- **Reordenar** só quando o sentido não muda (ex.: pôr a pergunta do gancho antes da frase de transição).
- Se algo que estava no plano mudar de lado no argumento (ex.: um dado que reforça a tese em vez de questionar), tire e avise.

## 6. Entregar os cortes
- Liste os trechos como `[inicio, fim]` em segundos do original. O início é o tempo da 1ª palavra e o fim é o **início da palavra seguinte**.
- Leia em voz alta, de cabeça, a sequência de frases do short: precisa soar natural, sem palavra cortada ou sobrando.
- Siga para a skill **edicao-folha-de-papel** (cortar e compor) e para a **animacao-papel** (cenas).

## Direitos
Só corte vídeos de criadores que liberam cortes abertamente (o Peter do Ei Nerd libera). Se for outro criador, pergunte antes.