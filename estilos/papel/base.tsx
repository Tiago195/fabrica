import React from 'react';
import {AbsoluteFill, interpolate, random, spring, Easing} from 'remotion';
import T from '@tempos';
export const L = '#1d1a2b', C = '#f7efdd', AC = '#9ccf3f', GEL = '#7fd3d6', ROSA = '#e58e8a', VERM = '#d9472f', AM = '#f2bd46';
// tamanho da tela, definido pelo "formato" do video.json
export const W: number = (T as any).W ?? 1080, H: number = (T as any).H ?? 1920, DEITADO = W > H, META = W > H && W < 1200; // META: metade de cima de um short (vídeo real embaixo)
// 'base' = só desenho, 'texto' = só o que depende do idioma, vazio = tudo junto
export const CAMADA = (T as any).camada as 'base' | 'texto' | undefined, MAPA = (T as any).mapa as number[] | undefined;
// tudo que muda com o idioma fica dentro deste grupo
export const Idioma: React.FC<{children: React.ReactNode}> = ({children}) => CAMADA === 'base' ? null : <g style={CAMADA === 'texto' ? {visibility: 'visible'} : undefined}>{children}</g>;
export const visivel = CAMADA === 'texto' ? {visibility: 'visible' as const} : {};
export type Palavra = {t: string; em: number; cor: string | null};
export type Fala = {id: string; ini: number; fim: number; g: {quebra: boolean; p: Palavra[]}[]};
export const S = T.S as Record<string, number>, FALAS = T.L as Fala[];
// quando (em quadros) acontece um marco, e o texto de tela do idioma atual
export const marco = (n: string) => { const v = (T.M as Record<string, number>)[n]; if (v === undefined) throw new Error('marco desconhecido: ' + n); return v; };
export const texto = (n: string) => { const v = (T.X as Record<string, string>)[n]; if (v === undefined) throw new Error('texto desconhecido: ' + n); return v; };
export const fala = (id: string) => FALAS.find((l) => l.id === id)!;
export const CORES: Record<string, string> = {perigo: VERM, destaque: AM, gel: GEL, acido: AC, bacteria: '#c792ff'};
export const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ip = (f: number, a: number[], b: number[], easing?: (n: number) => number) => interpolate(f, a, b, {...cl, easing});
export const mola = (f: number, ini = 0, damping = 11) => f < ini ? 0 : spring({frame: f - ini, fps: 30, config: {damping, stiffness: 170, mass: .7}});
export const passo = (f: number) => Math.floor(f / 3) * 3;
export const R = (s: string | number, a = 0, b = 1) => a + random(String(s)) * (b - a);
export const fonte = {fontFamily: 'Archivo Black'};
export const N = (n: number) => Array.from({length: n}, (_, i) => i);
export const Defs = () => <defs>
  {/* borda de papel e sombra a partir de um único desfoque: mesmo visual do filtro antigo, quase 3x mais rápido */}
  <filter id="recorte" x="-25%" y="-20%" width="150%" height="140%" colorInterpolationFilters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="5.5" result="g" />
    <feColorMatrix in="g" values="0 0 0 0 .969  0 0 0 0 .937  0 0 0 0 .867  0 0 0 24 -1.25" result="borda" />
    <feOffset in="g" dx="10" dy="14" /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .42 0" result="s" />
    <feMerge><feMergeNode in="s" /><feMergeNode in="borda" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
  <linearGradient id="acido" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9e04f" /><stop offset="1" stopColor="#5f9a2c" /></linearGradient>
</defs>;
export const Cam: React.FC<{children: React.ReactNode; blur?: number; t?: string; o?: string}> = ({children, blur, t, o}) =>
  <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0, width: W, height: H, overflow: 'visible', filter: blur ? `blur(${blur}px)` : undefined, transform: t, transformOrigin: o}}><Defs />{children}</svg>;
// enquadramento: entrada com "soco" + aproximação lenta + tremor
export const Palco: React.FC<{f: number; d: number; z?: [number, number]; o?: string; tremor?: number; bg: string; children: React.ReactNode; soco?: boolean}> = ({f, d, z = [1, 1.08], o = '50% 55%', tremor = 0, bg, children, soco = true}) =>
  <AbsoluteFill style={{background: bg, overflow: 'hidden'}}><AbsoluteFill style={{transformOrigin: o, transform: `translate(${Math.sin(f * 2.4) * tremor}px,${Math.cos(f * 2.9) * tremor}px) scale(${ip(f, [0, d], z) * (soco ? 1 + .1 * Math.exp(-Math.max(0, f) / 3) : 1)})`}}>{children}</AbsoluteFill></AbsoluteFill>;
export const Txt: React.FC<{x?: number; y?: number; s: number; c?: string; children: React.ReactNode; a?: 'middle' | 'start'}> = ({x = 0, y = 0, s, c = L, children, a = 'middle'}) => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} style={fonte}>{children}</text>;
export const Etiqueta: React.FC<{f: number; em: number; x: number; y: number; t: string; cor?: string; s?: number; r?: number}> = ({f, em, x, y, t, cor = C, s = 50, r = -3}) => {
  if (f < em) return null; const LG = t.length * s * .78 + 60; x = Math.max(LG / 2 + 24, Math.min(W - LG / 2 - 24, x)); // nunca sai do quadro
  return <Idioma><g transform={`translate(${x},${y}) rotate(${r}) scale(${mola(f, em)})`} filter="url(#recorte)"><rect x={-LG / 2} y={-s * .85} width={LG} height={s * 1.7} rx={12} fill={cor} stroke={L} strokeWidth={7} /><Txt y={s * .36} s={s} c={cor === C || cor === AM || cor === GEL || cor === AC || cor[1] === 'a' ? L : C}>{t}</Txt></g></Idioma>;
};
// carimbo grande do roteiro
export const Carimbo: React.FC<{f: number; em: number; t: string; y?: number; s?: number; cor?: string}> = ({f, em, t, y = META ? 150 : DEITADO ? 800 : 1450, s: s0 = 78, cor = AM}) => {
  const s = Math.min(s0, ((DEITADO && !META ? 1500 : 940) - 80) / (t.length * .77)); // encolhe se o idioma for mais comprido
  if (f < em) return null; const k = ip(f, [em, em + 5], [2.3, 1], Easing.in(Easing.quad)), LG = t.length * s * .77 + 80, b = f > em + 5 ? Math.exp(-(f - em - 5) / 4) * Math.sin(f * 2) * 4 : 0;
  return <Cam><Idioma><g transform={`translate(${DEITADO || META ? W / 2 : 520},${y}) rotate(${-3 + b}) scale(${k})`} filter="url(#recorte)"><rect x={-LG / 2} y={-s * .95} width={LG} height={s * 1.9} rx={16} fill="#fffaf0" stroke={L} strokeWidth={9} /><rect x={-LG / 2 + 34} y={-2} width={(LG - 68) * ip(f, [em + 4, em + 12], [0, 1])} height={s * .52} fill={cor} /><Txt y={s * .36} s={s}>{t}</Txt></g></Idioma></Cam>;
};
export const Olho = ({x, y, r, lx, ly, pisca, L2 = 1}: any) => pisca ? <path d={`M${x - r} ${y} h${r * 2}`} stroke={L} strokeWidth={8} strokeLinecap="round" /> : <g><ellipse cx={x} cy={y} rx={r} ry={r * 1.12 * L2} fill="#fff" stroke={L} strokeWidth={6} /><circle cx={x + lx * r * .42} cy={y + ly * r * .42} r={r * .48} fill={L} /><circle cx={x + lx * r * .42 + r * .16} cy={y + ly * r * .42 - r * .18} r={r * .16} fill="#fff" /></g>;

export const CORPO = 'M-22 -330 L-22 -215 C-22 -140 -60 -70 -150 -30 C-195 -10 -245 5 -285 8 L-285 108 C-200 128 -120 215 10 215 C170 215 272 90 272 -70 C272 -200 200 -290 132 -272 C100 -263 80 -250 72 -232 L72 -330 Z';
export type EstP = {x: number; y: number; e?: number; f: number; boca?: 'ok' | 'feliz' | 'medo' | 'o' | 'bravo'; lx?: number; ly?: number; gel?: number; capa?: number; gole?: number; bE?: number; bD?: number; capacete?: boolean; suor?: boolean; amassa?: number; nivel?: number; r?: number};
// Estômago: personagem original
export const Estomago: React.FC<EstP> = ({x, y, e = 1, f, boca = 'ok', lx = 0, ly = 0, gel = 0, capa = 0, gole = -1, bE = 20, bD = 20, capacete, suor, amassa = 1, r = 0}) => {
  const p = passo(f), pisca = p % 57 === 27, on = Math.sin(p / 4) * 14;
  const braco = (bx: number, by: number, l: number, a: number) => <g transform={`translate(${bx},${by}) rotate(${-l * a})`}><path d="M0 0 V120" stroke="#c96e6c" strokeWidth={30} strokeLinecap="round" /><circle cy={138} r={27} fill="#fff" stroke={L} strokeWidth={6} /></g>;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${e * (2 - amassa)},${e * amassa})`}>
    {capa > 0 && <g filter="url(#recorte)" opacity={Math.min(1, capa * 2)}><path d={`M-40 -205 Q60 -240 170 -205 L${170 + 230 * capa} ${230 + on} Q${220 * capa} ${300 - on} ${60} ${250 + on} Q${-160 * capa} ${310 + on} ${-40 - 250 * capa} ${240 - on} Z`} fill="#3fa7b5" stroke={L} strokeWidth={7} /></g>}
    <g filter="url(#recorte)" fill="none">
      {gel > 0 && <><path d={CORPO} stroke={L} strokeWidth={96 * gel + 10} strokeLinejoin="round" /><path d={CORPO} stroke={GEL} strokeWidth={96 * gel} strokeLinejoin="round" fill={GEL} />{N(6).map((i) => <path key={i} d={`M${-150 + i * 75} ${[170, 225, 250, 245, 205, 130][i]} v${(22 + 22 * Math.sin(p / 7 + i * 2)) * gel + 10}`} stroke={GEL} strokeWidth={30} strokeLinecap="round" />)}</>}
      <path d="M-25 195 V300 M110 190 V300" stroke="#c96e6c" strokeWidth={32} /><path d="M-72 318 q0 -36 47 -36 h20 v36z M65 318 q0 -36 47 -36 h20 v36z" fill="#3a4468" stroke={L} strokeWidth={6} />
      <path d={CORPO} fill={ROSA} stroke={L} strokeWidth={9} strokeLinejoin="round" />
      <path d="M232 -110 C245 20 160 150 30 170 M-250 60 C-190 70 -140 110 -90 145" stroke="#c96e6c" strokeWidth={14} strokeLinecap="round" /><path d="M150 -235 Q205 -220 222 -165" stroke="#f7bdb5" strokeWidth={18} strokeLinecap="round" />
      {gel > 0 && <path d="M-55 -300 V-215 C-60 -150 -95 -100 -170 -62" stroke="#d8f6f5" strokeWidth={13} strokeLinecap="round" opacity={gel} />}
      {gole >= 0 && gole <= 1 && <ellipse cx={25} cy={-320 + gole * 150} rx={62} ry={34} fill={ROSA} stroke={L} strokeWidth={8} />}
      {braco(252, -30, 1, bD)}
      {braco(-75, 30, -1, bE)}<Olho x={40} y={-75} r={40} lx={lx} ly={ly} pisca={pisca} /><Olho x={150} y={-75} r={40} lx={lx} ly={ly} pisca={pisca} />
      <path d={boca === 'bravo' ? 'M0 -135 L65 -115 M190 -135 L125 -115' : boca === 'medo' || boca === 'o' ? 'M0 -125 L55 -147 M190 -125 L135 -147' : 'M5 -140 q35 -16 62 0 M122 -140 q35 -16 62 0'} stroke={L} strokeWidth={10} strokeLinecap="round" />
      {boca === 'ok' && <path d="M70 5 Q95 22 122 5" stroke={L} strokeWidth={9} strokeLinecap="round" />}
      {(boca === 'feliz' || boca === 'bravo') && <path d="M50 -8 H142 Q136 52 96 52 Q56 52 50 -8z" fill={L} />}
      {boca === 'medo' && <path d="M55 20 q12 -16 22 0 t22 0 t22 0 t20 0" stroke={L} strokeWidth={9} strokeLinecap="round" />}
      {boca === 'o' && <ellipse cx={96} cy={14} rx={18} ry={25} fill={L} />}
      <circle cx={-2} cy={-22} r={19} fill="#d9605c" opacity={.5} /><circle cx={194} cy={-22} r={19} fill="#d9605c" opacity={.5} />
      {suor && [0, 1].map((i) => <path key={i} transform={`translate(${i ? 238 : -38},${-150 + ((p * 4 + i * 50) % 110)})`} d="M0 -20 Q16 6 0 14 Q-16 6 0 -20" fill="#8fd0ee" stroke={L} strokeWidth={4} />)}
      {capacete && <g transform="translate(160,-262) rotate(14)"><path d="M-95 12 Q-90 -85 0 -85 Q90 -85 95 12z" fill={AM} stroke={L} strokeWidth={7} /><path d="M-118 14 H118" stroke={L} strokeWidth={24} strokeLinecap="round" /><path d="M-114 14 H114" stroke={AM} strokeWidth={12} strokeLinecap="round" /><path d="M0 -84 V4" stroke="#d99a22" strokeWidth={16} /></g>}
    </g></g>;
};
export const Gota: React.FC<{x: number; y: number; e?: number; cor?: string; r?: number; calma?: boolean; sx?: number; sy?: number; o?: number}> = ({x, y, e = 1, cor = AC, r = 0, calma, sx = 1, sy = 1, o = 1}) =>
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${e * sx},${e * sy})`} opacity={o} fill="none"><path d="M0 -92 Q62 -8 48 32 Q34 66 0 66 Q-34 66 -48 32 Q-62 -8 0 -92z" fill={cor} stroke={C} strokeWidth={22} /><path d="M0 -92 Q62 -8 48 32 Q34 66 0 66 Q-34 66 -48 32 Q-62 -8 0 -92z" fill={cor} stroke={L} strokeWidth={7} />
    <circle cx={-17} cy={12} r={8} fill={L} /><circle cx={17} cy={12} r={8} fill={L} />{calma ? <path d="M-14 34 Q0 46 14 34" stroke={L} strokeWidth={6} strokeLinecap="round" /> : <path d="M-30 -8 L-9 3 M30 -8 L9 3 M-14 42 Q0 28 14 42" stroke={L} strokeWidth={6} strokeLinecap="round" />}</g>;
// Bactéria: personagem original (bastonete em espiral com flagelos e broca)
export const Bacteria: React.FC<{x: number; y: number; e?: number; f: number; r?: number; broca?: boolean; lx?: number; ly?: number}> = ({x, y, e = 1, f, r = 0, broca, lx = 0, ly = 0}) => { const p = passo(f), q = (a: number) => Math.sin(p / 2.5 + a) * 26;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${e})`} filter="url(#recorte)" fill="none">
    {[-34, 0, 34].map((k) => <path key={k} d={`M${k * .8} -165 C${k * 2 + q(k)} -205 ${k * 1.5 - q(k)} -235 ${k * 2.6 + q(k + 1)} -272`} stroke="#5b3884" strokeWidth={13} strokeLinecap="round" />)}
    <path d="M-14 -130 C-40 -60 34 -10 10 90" stroke={L} strokeWidth={156} strokeLinecap="round" /><path d="M-14 -130 C-40 -60 34 -10 10 90" stroke="#8d5bc0" strokeWidth={138} strokeLinecap="round" />
    <path d="M-58 -150 C-100 -90 -20 -10 -50 60" stroke="#b48be0" strokeWidth={14} strokeLinecap="round" />{[[30, -150, 9], [-30, 100, 10], [35, 95, 7]].map(([a, b, c]) => <circle key={a} cx={a} cy={b} r={c} fill="#6c419c" />)}
    <Olho x={-28} y={-40} r={27} lx={lx} ly={ly} /><Olho x={32} y={-40} r={27} lx={lx} ly={ly} /><path d="M-62 -84 L-8 -62 M66 -84 L12 -62" stroke={L} strokeWidth={13} strokeLinecap="round" />
    <path d="M-36 18 Q4 52 44 12 Q8 30 -36 18z" fill={L} stroke={L} strokeWidth={7} strokeLinejoin="round" /><path d="M-16 27 l7 14 l8 -11z M14 29 l8 11 l6 -14z" fill="#fff" />
    {broca && <g transform={`translate(${Math.sin(f * 2.2) * 4},150)`}><path d="M-70 -70 L-40 10 M74 -70 L40 10" stroke="#8d5bc0" strokeWidth={26} strokeLinecap="round" /><rect x={-52} y={0} width={104} height={62} rx={12} fill={VERM} stroke={L} strokeWidth={7} /><path d="M-42 62 H42 L0 200z" fill="#c9ced8" stroke={L} strokeWidth={7} strokeLinejoin="round" />{[0, 1, 2].map((i) => { const t = ((f * .14 + i / 3) % 1); const h = 70 + t * 110, l = 42 * (1 - (h - 62) / 138); return <path key={i} d={`M${-l} ${h} L${l} ${h + 12}`} stroke={L} strokeWidth={7} />; })}</g>}
  </g>; };
