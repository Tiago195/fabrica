import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {W, H, L, C, AC, GEL, VERM, AM, S, marco, texto, ip, mola, passo, N, R, Cam, Palco, Txt, Etiqueta, Idioma, Estomago, Bacteria} from '@estilo/base';
import {Gente} from '@estilo/Gente';
import {duracao, Raios} from '@estilo/Pecas';
import {Chao, Noite, Laboratorio, Bancada, Cortina, Copo} from '@estilo/Cenarios';
type F = {f: number};
const D = (k: string) => duracao(S, k), sen = Math.sin, cos = Math.cos;
const medico = {jaleco: true, oculos: true, liso: true, cabelo: '#4a3226', pele: '#d9a07a'};
const Penumbra = ({x = '50%', y = '50%', o = .72}: any) => <AbsoluteFill style={{background: `radial-gradient(circle at ${x} ${y},transparent 22%,rgba(8,10,28,${o}) 78%)`}} />;

/* 1 — Austrália, 1984: o hospital à noite */
const c1a = ({f}: F) => <Palco f={f} d={D('c1a')} z={[1, 1.22]} o="48% 42%" bg="#1d2547" soco={false}><Noite f={f} lua={[1560, 200]} /><Chao y={880} c="#39406b" /><Cam>
  {[[60, 300, 250], [1420, 260, 330], [1650, 330, 240]].map(([x, w, h]) => <rect key={x} x={x} y={880 - h} width={w} height={h} fill="#2a3157" stroke={L} strokeWidth={7} />)}
  <g filter="url(#recorte)"><rect x={520} y={300} width={880} height={585} fill="#6f7fa8" stroke={L} strokeWidth={11} /><rect x={490} y={262} width={940} height={50} fill="#8a99bf" stroke={L} strokeWidth={10} />
    {N(15).map((i) => { const x = 590 + (i % 5) * 165, y = 360 + Math.floor(i / 5) * 160, ac = i === 2, porta = i === 12; return porta ? <path key={i} d="M870 885 V700 H1050 V885z M960 700V885" fill="#c9d4ea" stroke={L} strokeWidth={9} /> : <g key={i}><rect x={x} y={y} width={90} height={102} fill={ac ? '#ffe08a' : '#39456f'} stroke={L} strokeWidth={8} /><path d={`M${x + 45} ${y}v102M${x} ${y + 51}h90`} stroke={L} strokeWidth={5} /></g>; })}
    <circle cx={960} cy={286} r={58} fill={C} stroke={L} strokeWidth={9} /><path d="M946 248 H974 V272 H998 V300 H974 V324 H946 V300 H922 V272 H946z" fill={VERM} /></g>
  <circle cx={965} cy={410} r={170 + 10 * sen(f / 6)} fill="#ffe08a" opacity={.13} /><g opacity={.9}><circle cx={965} cy={408} r={15} fill={L} /><path d="M941 462 q0 -38 24 -38 q24 0 24 38z" fill={L} /></g>
  <g transform="translate(40,0)" filter="url(#recorte)"><path d="M270 900 V600" stroke="#8790a3" strokeWidth={20} /><path d="M270 380 L420 530 L270 680 L120 530z" fill={AM} stroke={L} strokeWidth={12} strokeLinejoin="round" /><path d="M214 606 q-26 -4 -44 -30 q26 14 46 4 q2 -44 42 -58 q22 -8 34 -32 l-6 -22 l14 12 l8 -14 l4 22 q16 6 22 16 l-22 8 q-6 24 -22 38 l20 16 l-10 4 l-24 -10 q-4 18 -20 24 l22 22 h26 v8 h-40 l-28 -26 q-10 10 -22 18z" fill={L} /></g>
  <Etiqueta f={f} em={marco('australia') + 4} x={960} y={800} t={texto('australia')} s={100} cor={AM} r={-2} /></Cam></Palco>;

/* 2 — o médico e o copo */
const c1b = ({f}: F) => { const k = ip(f, [marco('copo') - 10, marco('copo') + 8], [0, .42], Easing.inOut(Easing.quad)); return <Palco f={f - S.c1b} d={D('c1b')} z={[1, 1.22]} o="56% 52%" bg="#46566f"><Laboratorio noite /><Cam><path d="M960 -60 L560 1100 H1420z" fill="#ffe9a8" opacity={.16} /><g filter="url(#recorte)"><path d="M960 -80V70" stroke={L} strokeWidth={10} /><path d="M860 130 Q870 50 960 50 Q1050 50 1060 130z" fill="#2f7d6b" stroke={L} strokeWidth={9} /></g><circle cx={960} cy={140} r={34} fill="#ffe9a8" />
  <Gente x={930} y={1110} e={1.28} {...medico} humor="serio" bE={14} copo={k} lx={k > .2 ? .9 : 0} ly={k > .2 ? .7 : 0} cabeca={sen(passo(f) / 9) * 2} /></Cam><Bancada noite y={920} /><Penumbra x="50%" y="45%" /></Palco>; };

/* 3 — dentro do copo */
const c1c = ({f}: F) => { const p = marco('paciente') - 12, q = marco('bacterias'), k = ip(f, [p - 4, p + 12], [0, 1], Easing.inOut(Easing.quad)); return <Palco f={f - S.c1c} d={D('c1c')} z={[1.06, 1.14]} bg="#3d4c64"><Laboratorio noite blur={9} /><Cam><g transform={`translate(${-330 * k},0)`}><Copo x={960} y={500} e={1.42}><clipPath id="dentro"><path d="M-228 -170 H228 L180 296 Q178 318 154 318 H-154 Q-178 318 -180 296z" /></clipPath><g clipPath="url(#dentro)">{N(11).map((i) => { const ap = mola(f, q - 10 + i * 3, 12); return ap > 0 && <Bacteria key={i} x={-150 + (i % 4) * 100 + sen(f / 11 + i * 2) * 26} y={-90 + Math.floor(i / 4) * 140 + cos(f / 13 + i) * 22} e={(i % 3 ? .3 : .42) * ap} f={f + i * 11} r={sen(f / 14 + i * 1.7) * 50 + i * 35} lx={sen(f / 10 + i)} />; })}{N(12).map((i) => { const t = (f / R('cb' + i, 50, 100) + R('co' + i)) % 1; return <circle key={i} cx={R('cx' + i, -170, 170)} cy={300 - t * 470} r={R('cr' + i, 5, 14)} fill="#dbe58a" opacity={.6} />; })}</g></Copo></g>
  {k > 0 && <g transform={`translate(${1440 + (1 - k) * 700},430)`}><g filter="url(#recorte)"><rect x={-270} y={-310} width={540} height={560} rx={26} fill="#fffaf0" stroke={L} strokeWidth={12} /><rect x={-230} y={-270} width={460} height={400} rx={14} fill="#f3c9bd" stroke={L} strokeWidth={8} /></g><Estomago x={0} y={-60} e={.62} f={f} boca="medo" ly={.4} bE={-6} bD={-6} suor r={sen(f / 3) * 1.5} /><path d={`M-330 -40 q-60 -60 -130 -10 m8 -44 l-12 46 l48 6`} stroke={C} strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
  <Etiqueta f={f} em={marco('paciente')} x={1440} y={625} t={texto('paciente')} s={44} cor={VERM} r={-2} /></Cam></Palco>; };

/* 4 — respira fundo e bebe */
const c1d = ({f}: F) => { const r = marco('respira'), b = marco('bebe'), t = marco('tudo'), ar = ip(f, [r, b - 4], [0, 1], Easing.inOut(Easing.quad)), k = ip(f, [b - 5, b + 5], [.42, 1], Easing.in(Easing.quad)), ch = ip(f, [b + 6, b + 24], [1, 0]); return <Palco f={f - S.c1d} d={D('c1d')} z={[1.02, 1.14]} o="50% 40%" bg="#46566f" tremor={f > b + 4 && f < b + 26 ? 2.5 : 0}><Laboratorio noite blur={8} /><Cam>
  <g transform={`translate(0,${-ar * 16 * (f < b ? 1 : 0)})`}><Gente x={930} y={1500} e={1.95} {...medico} humor={f < b ? (ar > .25 ? 'choque' : 'serio') : 'serio'} pisca={f >= b - 2} bE={14} copo={k} cheio={ch} cabeca={f >= b ? -7 : -3 * ar} lx={.5} /></g>
  {f > r && f < b - 2 && N(5).map((i) => { const u = ((f - r) / 13 + i / 5) % 1; return <path key={i} d={`M${1390 - u * 250} ${550 + (i - 2) * 46 * (1 - u)} q-30 -18 -62 0 t-62 0`} stroke="#dfe9f5" strokeWidth={11} fill="none" strokeLinecap="round" opacity={sen(u * 3.14) * .9} />; })}</Cam><Penumbra x="50%" y="40%" o={.6} /></Palco>; };

/* 5 — ninguém mandou, ninguém sabia */
const c1e = ({f}: F) => { const q = marco('sabia') - 22, k = ip(f, [q - 6, q + 8], [0, 1], Easing.inOut(Easing.cubic)); return <Palco f={f - S.c1e} d={D('c1e')} z={[1, 1.06]} bg="#1d2547"><Laboratorio noite /><Cam><Gente x={480} y={1130} e={1.3} {...medico} humor="serio" lx={k > .5 ? 1 : 0} bE={12} copo={0} cheio={0} cabeca={k > .5 ? 5 : sen(passo(f) / 3) * 6} /></Cam><Bancada noite y={930} />
  {k > 0 && <AbsoluteFill style={{clipPath: `polygon(${W - 1000 * k}px 0px,${W + 60}px 0px,${W + 60}px ${H}px,${W - 1180 * k}px ${H}px)`}}><Noite f={f} lua={[1700, 160]} /><Chao y={900} c="#39406b" /><Cam><g filter="url(#recorte)"><rect x={1160} y={470} width={600} height={435} fill="#c98f7a" stroke={L} strokeWidth={11} /><path d="M1100 480 L1460 230 L1820 480z" fill="#8f3f45" stroke={L} strokeWidth={11} strokeLinejoin="round" /><rect x={1240} y={560} width={270} height={250} fill="#ffe08a" stroke={L} strokeWidth={10} /><path d="M1600 905 V620 H1710 V905z" fill="#7d4a38" stroke={L} strokeWidth={10} /><circle cx={1690} cy={770} r={8} fill={AM} /></g>
    <clipPath id="janela"><rect x={1245} y={565} width={260} height={240} /></clipPath><g clipPath="url(#janela)"><Gente x={1375} y={1010} e={.6} cabelo="#7a3d1d" liso longo pele="#eab892" roupa="#8d5bc0" humor="neutro" lx={sen(f / 12)} bE={10} bD={10} /></g><path d="M1375 560V810M1240 685H1510" stroke={L} strokeWidth={8} /></Cam></AbsoluteFill>}
  {k > 0 && <Cam><path d={`M${W - 1000 * k} -20 L${W - 1184 * k} ${H + 20}`} stroke={C} strokeWidth={20} /></Cam>}
  <Cam>{f > marco('sabia') && <g transform={`translate(1375,470) scale(${mola(f, marco('sabia'))})`} filter="url(#recorte)"><Txt s={150} y={20} c={AM}>?</Txt></g>}<Etiqueta f={f} em={marco('mandou') + 3} x={480} y={160} t={texto('shh')} s={84} cor={GEL} r={-5} /></Cam></Palco>; };

/* 6 — por que alguém faria isso? */
const c1f = ({f}: F) => <Palco f={f - S.c1f} d={D('c1f')} z={[1, 1.14]} o="50% 60%" bg="#6f407d"><Raios f={f} a="#6f407d" b="#7f4e8e" y={640} v={1} /><Cam>{N(9).map((i) => <g key={i} transform={`translate(${[190, 420, 660, 1270, 1500, 1730, 330, 1610, 960][i]},${[300, 620, 220, 230, 600, 330, 830, 830, 130][i] + sen(passo(f) / 6 + i) * 18}) rotate(${sen(f / 9 + i) * 16}) scale(${mola(f, S.c1f + 2 + i * 2)})`} filter="url(#recorte)"><Txt s={[170, 130, 120, 130, 140, 180, 110, 120, 110][i]} y={50} c={[AM, GEL, C][i % 3]}>?</Txt></g>)}
  <Gente x={960} y={1130} e={1.3} {...medico} humor="choque" bE={62 + sen(passo(f) / 5) * 8} bD={62 - sen(passo(f) / 5) * 8} cabeca={sen(passo(f) / 6) * 6} /></Cam></Palco>;

/* 7 — ninguém levava a sério */
const c1g = ({f}: F) => { const v = marco('provar'), s = marco('serio') - 14, p = passo(f); return <Palco f={f - S.c1g} d={D('c1g')} z={[1.02, 1.1]} bg="#d9c7a0"><Cam blur={3}><rect x={-300} y={-300} width={W + 620} height={H + 680} fill="#d9c7a0" />{N(16).map((i) => <rect key={i} x={-200 + i * 160} y={-300} width={80} height={1400} fill="#d0bc92" />)}</Cam><Chao y={900} c="#8f6a48" /><Cam>
  <g filter="url(#recorte)"><rect x={560} y={110} width={560} height={420} rx={14} fill="#2f5a48" stroke="#8a5a36" strokeWidth={24} /><rect x={548} y={98} width={584} height={444} rx={20} fill="none" stroke={L} strokeWidth={8} /></g><g transform={`scale(${mola(f, v - 4) || .001})`} style={{transformOrigin: '840px 320px'}}><Bacteria x={715} y={350} e={.6} f={f} r={-12} lx={1} /><path d="M800 320 H880 m-26 -24 l28 24 l-28 24" stroke={C} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /><g transform="translate(1010,330)"><Estomago x={-6} y={0} e={.44} f={f} boca="medo" bE={0} bD={0} /></g></g>
  <Gente x={340} y={1060} e={1.06} {...medico} humor={f > s ? 'choque' : 'feliz'} bE={14} bD={f > s ? 30 : 112 + sen(p / 3) * 6} lx={1} cabeca={sen(p / 5) * 4} />
  {[[1235, 1060, '#8d8d94', '#f0c7a6'], [1480, 1090, '#1c1416', '#8a5536'], [1725, 1060, '#c98a3a', '#e8b48f']].map(([x, y, cb, pl]: any, i) => <Gente key={i} x={x} y={y} e={.9} jaleco liso={i !== 1} cabelo={cb} pele={pl} humor={f > s ? 'serio' : 'neutro'} lx={-1} ly={f > s ? -.6 : 0} bE={f > s ? 48 : 12} bD={f > s ? 48 : 12} cabeca={f > s ? sen(p / 2.6 + i) * 9 : 0} />)}
  {[0, 1, 2].map((i) => <Etiqueta key={i} f={f} em={s + i * 5} x={[1310, 1500, 1710][i]} y={[345, 215, 335][i]} t={texto('sera')} s={[54, 66, 50][i]} cor={[C, AM, C][i]} r={[-6, 3, 7][i]} />)}</Cam></Palco>; };

/* 8 — abrem as cortinas */
const c1h = ({f}: F) => { const e = marco('estranha'), k = ip(f, [e - 18, e + 10], [0, 1], Easing.inOut(Easing.cubic)); return <Palco f={f - S.c1h} d={D('c1h')} z={[1, 1.08]} bg="#3a1a2c"><Cam><rect x={-300} y={-300} width={W + 620} height={H + 680} fill="#4a2038" /><path d="M960 -100 L520 900 H1400z" fill="#ffe9a8" opacity={.3} /></Cam><Chao y={860} c="#8a5a36" /><Cam><ellipse cx={960} cy={905} rx={420} ry={54} fill="#ffe9a8" opacity={.45} /><Estomago x={940} y={590} e={.98} f={f} boca={f > e + 8 ? 'feliz' : 'ok'} bE={f > e + 8 ? 78 + sen(passo(f) / 3) * 16 : 18} bD={f > e + 8 ? 92 + sen(passo(f) / 3) * 16 : 18} amassa={1 + sen(passo(f) / 5) * .012} /></Cam><Cortina abre={k} f={f} />
  {k < .98 && <Cam><g opacity={Math.max(0, 1 - k * 5)}>{[-1, 1].map((l) => <ellipse key={l} cx={960 + sen(f / 10) * 120} cy={470} rx={230} ry={230} fill="#ffe9a8" opacity={.11} />)}</g></Cam>}</Palco>; };

/* 9 — por que ele não come você? */
const c1i = ({f}: F) => { const q = marco('come'), p = passo(f), b = sen(p / 3) * 9; return <Palco f={f - S.c1i} d={D('c1i')} z={[1, 1.13]} o="52% 50%" bg="#b5482f" tremor={f > q ? 6 * Math.exp(-(f - q) / 8) : 0}><Raios f={f} a="#a8402c" b="#bd5237" y={560} /><Cam>
  <Estomago x={640} y={580} e={1.1} f={f} boca="feliz" lx={1} ly={.35} bE={60 + b} bD={96 + b} />
  <g transform="translate(640,580) scale(1.1)"><g filter="url(#recorte)"><path d="M-14 -232 Q30 -186 74 -232 L150 -120 Q60 -88 -60 -130z" transform="translate(68,308)" fill={C} stroke={L} strokeWidth={7} strokeLinejoin="round" /></g>
    <g transform={`translate(${252 + sen((96 + b) * Math.PI / 180) * 138},${-30 + cos((96 + b) * Math.PI / 180) * 138}) rotate(8)`} filter="url(#recorte)"><path d="M0 96V-92" stroke="#c4cbd8" strokeWidth={17} strokeLinecap="round" /><path d="M-32 -190V-116 Q-32 -84 0 -84 Q32 -84 32 -116V-190M0 -190V-90" stroke="#c4cbd8" strokeWidth={14} fill="none" strokeLinecap="round" /><circle r={28} fill="#fff" stroke={L} strokeWidth={6} /></g></g>
  <g filter="url(#recorte)"><ellipse cx={1480} cy={842} rx={330} ry={64} fill="#fffaf0" stroke={L} strokeWidth={10} /><ellipse cx={1480} cy={834} rx={236} ry={38} fill="#e9e2d0" /></g>
  <Gente x={1480 + (f > q ? sen(f * 2.5) * 5 : 0)} y={842} e={.8} humor={f > q ? 'frio' : 'choque'} lx={-1} bE={f > q ? 118 : 30} bD={f > q ? 118 : 30} cabeca={sen(p / 4) * 5} /></Cam></Palco>; };

/* 10 — título */
const c1j = ({f}: F) => { const l = marco('literal'), p = passo(f), t = S.c1j; const placa = (em: number, y: number, n: string, cor: string, s0: number) => { const T = texto(n), s = Math.min(s0, 1010 / (T.length * .78)), w = T.length * s * .78 + 90; return f < em ? null : <Idioma><g transform={`translate(1300,${y}) rotate(-2) scale(${mola(f, em, 10)})`} filter="url(#recorte)"><rect x={-w / 2} y={-s * .88} width={w} height={s * 1.76} rx={20} fill={cor} stroke={L} strokeWidth={11} /><Txt y={s * .36} s={s}>{T}</Txt></g></Idioma>; };
  return <Palco f={f - t} d={D('c1j')} z={[1, 1.07]} bg="#2f6f8f"><Raios f={f} a="#2f6f8f" b="#3d86a6" y={600} v={.9} /><Cam>
  <Estomago x={375} y={580 - (f > l ? Math.abs(sen((f - l) / 6)) * 34 : 0)} e={1.06} f={f} boca="feliz" lx={f > l ? 1 : 0} capacete={f > t + 8} gel={mola(f, l, 9)} bE={f > l ? 110 : 30} bD={f > l ? 110 + sen(p / 3) * 14 : 30} />
  {placa(t + 6, 410, 'titulo1', C, 92)}{placa(l, 580, 'titulo2', AM, 112)}</Cam></Palco>; };
export const CENAS = {c1a, c1b, c1c, c1d, c1e, c1f, c1g, c1h, c1i, c1j};
