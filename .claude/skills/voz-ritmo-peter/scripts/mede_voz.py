"""Mede uma narração e compara com o ritmo do Peter (Ei Nerd), medido em 2 vídeos (25 min).
Uso: python3 mede_voz.py voz.wav [palavras_asr.json]
Sem o json, transcreve com o Parakeet (FABRICA_MODELO). Imprime cada métrica, a faixa-alvo e OK/AJUSTAR.
"""
import sys, os, re, json, numpy as np, soundfile as sf, parselmouth as pm
ALVO={ # (mín, máx) medidos no Peter: Autópsia do ET (11 min) e Arca de Noé (14 min), voz separada da trilha
 'silabas_por_s':(6.8,8.0),            # Peter 7.4–7.5 (contando as pausas)
 'pausas_longas_por_min':(0,4),         # pausas >= 0,25 s. Peter 1–2/min
 'pct_tempo_em_silencio':(6,14),        # Peter 9–12%
 'faixa_tom_st':(10,15),                # p5–p95 do tom, semitons. Peter 12–13
 'pico_enfase_st':(4,8),                # quanto a palavra enfatizada sobe. Peter 5,6–6,2
 'enfases_por_min':(18,30),             # Peter 23–24
 'alongamento_enfase':(1.4,2.1),        # duração por sílaba enfatizada / normal. Peter 1,7–1,8
 'fim_de_frase_st':(-1.5,2.0),          # nível do fim da frase vs. a média local. Peter +0,2 a +1 (não "fecha" descendo)
}
V=re.compile(r'[aeiouáéíóúâêôãõàü]+',re.I)
def sil(w): return 2*len(re.findall(r'\d+',w)) if re.search(r'\d',w) else max(1,len(V.findall(w)))
def transcreve(wav):
    import sherpa_onnx
    M=os.environ.get('FABRICA_MODELO',str(__import__('pathlib').Path(__file__).resolve().parents[4]/'modelos'/'sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8')).rstrip('/')+'/'
    R=sherpa_onnx.OfflineRecognizer.from_transducer(M+'encoder.int8.onnx',M+'decoder.int8.onnx',M+'joiner.int8.onnx',M+'tokens.txt',num_threads=2,model_type='nemo_transducer')
    a,sr=sf.read(wav,dtype='float32'); a=a if a.ndim==1 else a.mean(1)
    if sr!=16000:
        import subprocess; subprocess.run(['ffmpeg','-v','error','-y','-i',wav,'-ac','1','-ar','16000',__import__('tempfile').gettempdir()+'/_mv16.wav']); a,sr=sf.read(__import__('tempfile').gettempdir()+'/_mv16.wav',dtype='float32')
    W=[]
    for s in range(0,len(a),20*sr):
        st=R.create_stream(); st.accept_waveform(sr,np.pad(a[s:s+20*sr],4000)); R.decode_stream(st); ws=[]
        for k,t in zip(st.result.tokens,st.result.timestamps):
            if k.startswith(' ') or not ws: ws.append([k.strip(),s/sr+max(0,t-.25)])
            else: ws[-1][0]+=k
        W+=ws
    return [[w,t+.25] for w,t in W if w]
wav=sys.argv[1]
W=[[w,t+.25] for w,t in json.load(open(sys.argv[2])) if w] if len(sys.argv)>2 and sys.argv[2].endswith('.json') else transcreve(wav)
s=pm.Sound(wav); P=s.to_pitch_ac(.01,70,420); I=s.to_intensity(75,.01)
pt=P.xs(); pf=P.selected_array['frequency']; it=I.xs(); iv=I.values[0]; vs=pf>0
S=np.full(len(pf),np.nan); S[vs]=12*np.log2(pf[vs]/100); mudo=iv<=np.percentile(iv,95)-22
dur=s.duration
g=[];k=0
while k<len(mudo):
    if mudo[k]:
        j=k
        while j<len(mudo) and mudo[j]: j+=1
        if k>0 and j<len(mudo): g.append((j-k)*.01)
        k=j
    else: k+=1
g=np.array(g) if g else np.zeros(1)
base=lambda t:np.nanmedian(S[(pt>t-2)&(pt<t+2)&vs]); ibase=lambda t:np.mean(iv[(it>t-2)&(it<t+2)&~mudo])
ws=[]
for i,(w,t) in enumerate(W):
    e=min(W[i+1][1] if i+1<len(W) else t+.4,t+1); m=(pt>=t)&(pt<e)&vs; mi=(it>=t)&(it<e)
    if m.sum()<3 or mi.sum()<2: continue
    b=base(t); y=S[m]; ws.append(dict(w=w,pk=np.nanpercentile(y,90)-b,fim=np.nanmean(y[-3:])-b,ii=np.max(iv[mi])-ibase(t),dps=(e-t)/sil(w)))
A=np.array([[x['pk'],x['ii'],x['dps']] for x in ws]); ok=~np.isnan(A).any(1); Z=(A-A[ok].mean(0))/A[ok].std(0)
pr=np.where(ok,Z.sum(1),np.nan); enf=pr>2.5
R={'silabas_por_s':sum(sil(w) for w,_ in W)/dur,'pausas_longas_por_min':(g>=.25).sum()/dur*60,'pct_tempo_em_silencio':g[g>=.06].sum()/dur*100,
   'faixa_tom_st':np.nanpercentile(S,95)-np.nanpercentile(S,5),'pico_enfase_st':np.nanmedian(A[enf,0]),'enfases_por_min':enf.sum()/dur*60,
   'alongamento_enfase':np.nanmedian(A[enf,2])/np.nanmedian(A[~enf&ok,2]),'fim_de_frase_st':np.nanmedian([x['fim'] for x in ws if re.search(r'[.?!]$',x['w'])] or [np.nan])}
print(f'{os.path.basename(wav)}: {dur:.1f}s, {len(W)} palavras, tom mediano {np.nanmedian(pf[vs]):.0f} Hz')
ruim=0
for k,(lo,hi) in ALVO.items():
    v=R[k]; st='OK' if lo<=v<=hi else 'AJUSTAR'; ruim+=st!='OK'
    print(f'  {k:24s} {v:6.2f}   alvo {lo}–{hi}   {st}')
dicas={'silabas_por_s':'fala lenta: peça [fast]/ritmo acelerado no AI Studio; se ainda faltar, aperta_pausas.py --ritmo 1.08',
'pausas_longas_por_min':'muita pausa: rode aperta_pausas.py e tire reticências/quebras de linha do texto','pct_tempo_em_silencio':'idem: aperta_pausas.py',
'faixa_tom_st':'acima: voz teatral demais, peça "conversa animada, sem tom de trailer/contador de história"; abaixo: monótona, peça mais energia',
'pico_enfase_st':'acima: a ênfase está cantada; peça ênfase por volume e por esticar a palavra, não por subir a nota',
'enfases_por_min':'abaixo: marque mais palavras-chave (números, nomes, a palavra que fecha a frase)','alongamento_enfase':'peça para "esticar" as palavras-chave',
'fim_de_frase_st':'abaixo: a frase está "fechando" com o tom caindo; peça que termine no meio e já emende a próxima'}
for k,(lo,hi) in ALVO.items():
    if not lo<=R[k]<=hi: print('  ->',dicas[k])
print('RESULTADO:', 'dentro do padrão' if ruim==0 else f'{ruim} métrica(s) fora do padrão')
