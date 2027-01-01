// capa do vídeo: npx remotion still videos/namorada/thumb.tsx Thumb (com FABRICA_VIDEO, FABRICA_ESTILO e FABRICA_TEMPOS)
import React from 'react';
import {Composition, registerRoot, staticFile, delayRender, continueRender, AbsoluteFill} from 'remotion';
import {W, H, L, VERM, AM, N, Txt, Defs} from '../../estilos/papel/base';
import {Gente} from '../../estilos/papel/Gente';

const h = delayRender('fonte');
new FontFace('Archivo Black', `url(${staticFile('f.woff2')})`).load().then((x) => { (document.fonts as any).add(x); continueRender(h); });
const CR = '#fffaf0', VERDE = '#cfeeb4';
const Faixa = ({y, t, s, cor, c, r}: any) => { const LG = Math.min(1030, t.length * s * .76 + 70);
  return <g transform={`translate(540,${y}) rotate(${r})`} filter="url(#recorte)"><rect x={-LG / 2} y={-s * .85} width={LG} height={s * 1.7} rx={18} fill={cor} stroke={L} strokeWidth={12} /><Txt y={s * .36} s={s} c={c}>{t}</Txt></g>; };
const Balao = ({x, y, t, cor, lado}: any) => { const LG = t.length * 46 + 90;
  return <g transform={`translate(${x},${y})`} filter="url(#recorte)"><path d={`M${lado * 60} 40 L${lado * 110} 150 L${lado * 150} 40z`} fill={cor} stroke={L} strokeWidth={9} /><rect x={-LG / 2} y={-75} width={LG} height={150} rx={55} fill={cor} stroke={L} strokeWidth={10} /><Txt y={22} s={60}>{t}</Txt></g>; };

const Thumb = () => <AbsoluteFill>
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
    <Defs />
    <rect width={540} height={H} fill="#9db4d8" /><rect x={540} width={540} height={H} fill="#bfe3d6" />
    <path d={'M540 0 ' + N(24).map((i) => `L${540 + (i % 2 ? 22 : -22)} ${i * 90}`).join(' ')} fill="none" stroke={CR} strokeWidth={26} />
    <g filter="url(#recorte)"><rect x={-100} y={1640} width={W + 200} height={500} fill="#a8683f" stroke={L} strokeWidth={8} /></g>
    <Gente x={270} y={1700} e={1.35} roupa="#2f6da8" pele="#c98e66" cabelo="#24160f" humor="choque" lx={1} bE={150} bD={150} />
    <Gente x={810} y={1700} e={1.35} roupa="#e2a62f" pele="#a86b45" cabelo="#2a1712" longo humor="serio" lx={-1} />
    <Faixa y={190} t="MINHA NAMORADA" s={88} cor={CR} c={L} r={-3} />
    <Faixa y={385} t="FOI INTERNADA" s={94} cor={VERM} c={CR} r={2} />
    <Balao x={540} y={640} t="depois da festa…" cor={AM} lado={1} />
    <Faixa y={1790} t="O QUE VOCÊ FARIA?" s={70} cor={VERDE} c={L} r={-2} />
  </svg>
</AbsoluteFill>;

registerRoot(() => <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={30} width={W} height={H} />);
