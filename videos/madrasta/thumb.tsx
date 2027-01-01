// capa do vídeo: npx remotion still videos/madrasta/thumb.tsx Thumb (com FABRICA_VIDEO, FABRICA_ESTILO e FABRICA_TEMPOS)
import React from 'react';
import {Composition, registerRoot, staticFile, delayRender, continueRender, AbsoluteFill} from 'remotion';
import {W, H, L, VERM, AM, N, Txt, Defs} from '../../estilos/papel/base';
import {Gente} from '../../estilos/papel/Gente';

const h = delayRender('fonte');
new FontFace('Archivo Black', `url(${staticFile('f.woff2')})`).load().then((x) => { (document.fonts as any).add(x); continueRender(h); });
const CR = '#fffaf0', RS = '#e0457b', RX = '#7a4f9e';
const Faixa = ({y, t, s, cor, c, r}: any) => { const LG = Math.min(1020, t.length * s * .76 + 70);
  return <g transform={`translate(540,${y}) rotate(${r})`} filter="url(#recorte)"><rect x={-LG / 2} y={-s * .85} width={LG} height={s * 1.7} rx={18} fill={cor} stroke={L} strokeWidth={12} /><Txt y={s * .36} s={s} c={c}>{t}</Txt></g>; };
const Pepino = ({x, y}: any) => <g transform={`translate(${x},${y})`} filter="url(#recorte)"><circle r={62} fill="#b7d98a" stroke="#3f6b2f" strokeWidth={18} />{N(6).map((i) => <ellipse key={i} cx={Math.cos(i) * 27} cy={Math.sin(i) * 27} rx={7} ry={11} fill={CR} />)}</g>;
const Pote = ({x, y, r}: any) => <g transform={`translate(${x},${y}) rotate(${r})`} filter="url(#recorte)"><rect x={-75} y={-48} width={150} height={110} rx={20} fill="#f6b7cc" stroke={L} strokeWidth={9} /><rect x={-85} y={-84} width={170} height={44} rx={14} fill={CR} stroke={L} strokeWidth={9} /></g>;

const Thumb = () => <AbsoluteFill>
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
    <Defs />
    <rect width={W} height={H} fill="#f7c6d6" />
    {N(16).map((i) => <path key={i} d="M0 -420 v-900" transform={`translate(540,1150) rotate(${i * 22.5})`} stroke="#fff" strokeWidth={70} opacity={.35} />)}
    <g filter="url(#recorte)"><rect x={-100} y={1640} width={W + 200} height={500} fill="#a8683f" stroke={L} strokeWidth={8} /></g>
    <Gente x={330} y={1690} e={1.6} roupa={RX} pele="#b9794f" cabelo="#3a2016" longo humor="serio" bD={95} />
    <Gente x={850} y={1660} e={1.05} roupa={RS} pele="#f6d9c8" cabelo="#120c10" liso longo humor="choque" bE={140} bD={140} />
    <Pepino x={940} y={720} /><Pepino x={110} y={640} /><Pote x={700} y={690} r={18} /><Pote x={990} y={920} r={-20} />
    <Faixa y={200} t="TRATAMENTO" s={112} cor={CR} c={L} r={-3} />
    <Faixa y={430} t="“VIP”" s={170} cor={AM} c={L} r={2} />
    <Faixa y={1780} t="NA MADRASTA" s={92} cor={VERM} c={CR} r={-2} />
  </svg>
</AbsoluteFill>;

registerRoot(() => <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={30} width={W} height={H} />);
