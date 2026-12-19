"""Monta o texto para colar no AI Studio (Gemini TTS): direção no ritmo do Peter + transcrição.
Uso: python3 prompt_aistudio.py videos/NOME/idiomas/pt-BR/texto.json [saida.txt]
- Tira a marcação da fábrica ([marco], <cor>, '/'), troca reticências por vírgula e junta tudo num parágrafo só
  (quebra de linha e reticências viram pausa no TTS).
- "tags_voz" opcional no texto.json: {"id_da_fala": "[serious]"} entra no começo daquela fala (use pouco).
- "direcao" do texto.json entra como nota extra do vídeo (o que é específico deste tema).
"""
import json, re, sys, os
p=sys.argv[1]; T=json.load(open(p,encoding='utf8'))
vj=os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(p))),'video.json')
ordem=json.load(open(vj,encoding='utf8'))['falas'] if os.path.exists(vj) else list(T['falas'])
tags=T.get('tags_voz',{})
def limpa(s):
    s=re.sub(r'\[[\w-]+\]','',s); s=re.sub(r'<[\w-]+>','',s); s=s.replace(' / ',' ').replace('/',' ')
    s=s.replace('...',',').replace('…',','); return re.sub(r'\s+',' ',s).strip()
linhas=[(tags.get(f,'')+' '+limpa(T['falas'][f])).strip() for f in ordem]
DIRECAO=f"""# AUDIO PROFILE
Energetic Brazilian YouTube storyteller in his 30s, explaining an absurd curiosity to his audience as if telling a friend. Talks straight to camera from a home studio.

# SCENE
Recording a short for YouTube/TikTok. The final video is edited with jump cuts, so there are no breaths or silences between sentences.

# DIRECTOR'S NOTES
- Accent: Brazilian Portuguese, casual spoken register (tá, pra, tava, né).
- Style: animated, high and constant energy, voice slightly above his normal pitch, like a YouTuber who is genuinely excited. NOT a movie-trailer voice, NOT an audiobook storyteller, NOT a news anchor, no dramatic whispering.
- Pace: fast, around 7 to 8 syllables per second. Sentences are glued to each other. Commas are not pauses. Never pause before a reveal; the reveal comes immediately.
- Emphasis: punch the key words (numbers and dates, names, the word that closes the idea, the first word of a twist like "Só que") with more volume and by stretching them a little. Do not "sing" them higher; keep pitch movements moderate.
- Sentence endings: do not drop the pitch at the end of sentences. End at mid level and go straight into the next sentence, as if there is still more to tell.
- Rhetorical questions: ask and answer immediately, no pause between question and answer. Tags like "né?", "tá?", "ok?" are quick checks with the audience, short and slightly rising.
- Lists and repetitions ("antes de X, antes de Y, antes de Z"): hit every item with the same punch, accelerating a little.
{('- This video: '+T['direcao']) if T.get('direcao') else ''}

#### TRANSCRIPT
[excitedly] """+' '.join(linhas)
out=sys.argv[2] if len(sys.argv)>2 else None
(open(out,'w',encoding='utf8').write(DIRECAO) if out else print(DIRECAO))
