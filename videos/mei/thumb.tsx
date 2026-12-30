// capa do vídeo: npx remotion still videos/mei/thumb.tsx Thumb (com FABRICA_VIDEO, FABRICA_ESTILO e FABRICA_TEMPOS)
import React from 'react';
import {Composition, registerRoot, staticFile, delayRender, continueRender, AbsoluteFill} from 'remotion';
import {W, H, L, VERM, AM, N, R, Txt, Defs} from '../../estilos/papel/base';
import {Gente} from '../../estilos/papel/Gente';

const h = delayRender('fonte');
new FontFace('Archivo Black', `url(${staticFile('f.woff2')})`).load().then((x) => { (document.fonts as any).add(x); continueRender(h); });
const AZ = '#2f6da8', CR = '#fffaf0', OK = '#4c9a4f', VD = '#2f9e8f';

const Guia = ({x, y, e = 1, r = 0}: any) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${e})`} filter="url(#recorte)">
  <rect x={-130} y={-170} width={260} height={340} rx={10} fill={CR} stroke={L} strokeWidth={7} />
  <Txt y={-112} s={44}>DAS</Txt>
  <rect x={-108} y={-48} width={216} height={70} rx={8} fill={VERM} stroke={L} strokeWidth={5} /><Txt y={2} s={40} c={CR}>INSS</Txt>
  <rect x={-108} y={32} width={216} height={62} rx={8} fill={AZ} stroke={L} strokeWidth={5} /><Txt y={76} s={32} c={CR}>ICMS/ISS</Txt>
  {N(17).map((i) => <rect key={i} x={-104 + i * 12.4} y={112} width={i % 3 ? 5 : 9} height={40} fill={L} />)}
</g>;
const Faixa = ({y, t, s, cor, c, r}: any) => { const LG = Math.min(1020, t.length * s * .76 + 70);
  return <g transform={`translate(540,${y}) rotate(${r})`} filter="url(#recorte)"><rect x={-LG / 2} y={-s * .85} width={LG} height={s * 1.7} rx={18} fill={cor} stroke={L} strokeWidth={12} /><Txt y={s * .36} s={s} c={c}>{t}</Txt></g>; };

const Thumb = () => <AbsoluteFill>
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
    <Defs />
    <rect width={W} height={H} fill="#8fd0c8" />
    {N(60).map((i) => <circle key={i} cx={(i % 6) * 200 + 60 + (Math.floor(i / 6) % 2) * 100} cy={Math.floor(i / 6) * 200 + 60} r={16} fill="#fff" opacity={.18} />)}
    <g filter="url(#recorte)"><rect x={-100} y={1600} width={W + 200} height={500} fill="#a8683f" stroke={L} strokeWidth={8} /></g>
    <Guia x={190} y={930} e={1.05} r={-18} />
    <Guia x={890} y={900} e={1.05} r={16} />
    <Guia x={120} y={1380} e={.8} r={14} />
    <Guia x={955} y={1370} e={.8} r={-12} />
    {N(40).map((i) => <rect key={i} x={-18} y={-11} width={36} height={22} fill={i % 3 ? VERM : CR} stroke={L} strokeWidth={3} transform={`translate(${60 + R('tx' + i, 0, 960)},${650 + R('ty' + i, 0, 420)}) rotate(${i * 47})`} />)}
    <Gente x={540} y={1650} e={1.55} roupa={VD} pele="#b9794f" cabelo="#4a2618" longo humor="feliz" bE={135} bD={135} />
    <Faixa y={230} t="DÍVIDA DO MEI" s={104} cor={CR} c={L} r={-3} />
    <Faixa y={450} t="PERDOADA?" s={140} cor={AM} c={L} r={2} />
    <Faixa y={1760} t="VEJA A PEGADINHA" s={66} cor={VERM} c={CR} r={-2} />
  </svg>
</AbsoluteFill>;

registerRoot(() => <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={30} width={W} height={H} />);
