import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {W, H, L, C, GEL, VERM, AM, S, marco, texto, ip, mola, passo, N, R, Cam, Palco, Txt, Etiqueta, Idioma} from '@estilo/base';
import {duracao, Raios} from '@estilo/Pecas';
import {Gente} from '@estilo/Gente';
type F = {f: number};
const D = (k: string) => duracao(S, k), sen = Math.sin, cos = Math.cos, abs = Math.abs;
const LR = '#f0a03a', VD = '#2f7d6b', AZ = '#2f5d8c', RX = '#8d5bc0', VI = '#a8404a', CR = '#fffaf0';
/* a legenda ocupa o topo (y 250-500): o que importa fica de 540 para baixo */

/* ---------- peças ---------- */
// asa de papel presa no braço: acompanha o mesmo ângulo do braço do Gente
const Asa = ({l, a, cor}: {l: number; a: number; cor: string}) => <g transform={`translate(${l * 82},-385) rotate(${-l * a})`} filter="url(#recorte)">
  <g transform={`scale(${l},1)`}>
    <path d="M8 -6 L14 250 Q-6 330 -40 300 Q-48 268 -74 262 Q-92 262 -98 226 Q-118 228 -124 190 Q-144 186 -140 146 Q-158 130 -142 98 Q-150 40 -20 -14z" fill={cor} stroke={L} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-4 30 L-112 110 M-2 80 L-114 180 M0 130 L-86 232 M2 180 L-44 280" stroke={L} strokeWidth={5} opacity={.45} strokeLinecap="round" />
    <path d="M-10 4 L-108 96" stroke={CR} strokeWidth={10} opacity={.5} strokeLinecap="round" />
  </g></g>;
// pessoa com asas. (x,y) = pés; bate = velocidade; giro em torno do meio do corpo
const Voador = ({x, y, e = 1, f, bate = 1, cor = LR, giro = 0, fase = 0, abre = 1, asas = true, ang, ...g}: any) => {
  const a = ang ?? (94 + sen((f + fase) * .42 * bate) * 34) * abre + 12 * (1 - abre);
  return <g transform={`rotate(${giro} ${x} ${y - 350 * e})`}>
    {asas && <g transform={`translate(${x},${y}) scale(${e})`}><Asa l={-1} a={a} cor={cor} /><Asa l={1} a={a} cor={cor} /></g>}
    <Gente x={x} y={y} e={e} bE={a} bD={a} {...g} />
  </g>;
};
const HEROI = {roupa: VD, pele: '#b9794f', cabelo: '#2b1d1a'};
const MAE = {roupa: RX, pele: '#b9794f', cabelo: '#2b1d1a', longo: true};
const TIO = {roupa: VI, pele: '#d9a07a', cabelo: '#9a949c', liso: true, oculos: true};
const GALERA = [{roupa: AZ, pele: '#e8b48f', cabelo: '#7a3d1d', cor: GEL}, {roupa: VI, pele: '#8a5536', cabelo: '#1c1416', cor: AM}, {roupa: RX, pele: '#c98f63', cabelo: '#2b1d1a', cor: '#9ccf3f'}, {roupa: '#e0762f', pele: '#e8b48f', cabelo: '#c9952f', cor: '#e58e8a'}];

const Fundo = ({c}: {c: string}) => <Cam><rect x={-300} y={-300} width={W + 620} height={H + 680} fill={c} /></Cam>;
const Nuvenzinha = ({x, y, e = 1, cor = CR}: any) => <g transform={`translate(${x},${y}) scale(${e})`} filter="url(#recorte)"><path d="M-130 30 Q-160 30 -156 0 Q-150 -34 -108 -28 Q-100 -86 -38 -76 Q-6 -122 50 -92 Q92 -94 96 -46 Q154 -52 156 -4 Q166 32 128 30z" fill={cor} stroke={L} strokeWidth={7} strokeLinejoin="round" /></g>;
const Ceu = ({f, c = '#8fd0ee', nuvens = true, vel = 1}: any) => <><Fundo c={c} /><Cam>{nuvens && [[180, 640, .9], [860, 820, .75], [330, 1180, .6], [980, 1420, .85], [80, 1540, .7]].map(([x, y, e], i) => <Nuvenzinha key={i} x={((x + f * vel * e * 1.6 + 200) % 1500) - 200} y={y} e={e} />)}</Cam></>;
const Predio = ({x, y, w, h, cor, porta = 0, jan = '#ffe08a'}: any) => <g filter="url(#recorte)">
  <rect x={x} y={y} width={w} height={h} fill={cor} stroke={L} strokeWidth={8} />
  <rect x={x - 12} y={y - 18} width={w + 24} height={30} fill={C} stroke={L} strokeWidth={7} />
  {N(Math.floor((h - 60) / 110)).map((l) => N(Math.floor((w - 24) / 82)).map((c) => <rect key={l + '-' + c} x={x + 24 + c * ((w - 48 - 46) / Math.max(1, Math.floor((w - 24) / 82) - 1))} y={y + 50 + l * 110} width={46} height={62} fill={(l * 3 + c) % 4 ? jan : '#c8e6ee'} stroke={L} strokeWidth={5} />))}
  {porta > 0 && <g transform={`translate(${x + w / 2},${y - 18}) scale(${porta})`}><path d="M-62 0 V-150 H62 V0z" fill={VI} stroke={L} strokeWidth={8} /><circle cx={34} cy={-72} r={9} fill={AM} stroke={L} strokeWidth={4} /><path d="M-76 -150 L0 -200 L76 -150z" fill={AM} stroke={L} strokeWidth={8} strokeLinejoin="round" /></g>}
</g>;
const Gota = ({x, y, e = 1}: any) => <path transform={`translate(${x},${y}) scale(${e})`} d="M0 -26 Q20 4 14 16 Q0 32 -14 16 Q-20 4 0 -26z" fill={GEL} stroke={L} strokeWidth={5} />;
const Suor = ({x, y, f, e = 1}: any) => <>{N(6).map((i) => { const t = ((f + i * 5) % 20) / 20, l = i % 2 ? 1 : -1; return <g key={i} opacity={1 - t * t}><Gota x={x + l * (105 + t * 120) * e} y={y + (-30 + 150 * t * t - (i % 3) * 26) * e} e={e * 1.1} /></g>; })}</>;
const Estouro = ({x, y, f, em, r = 120}: any) => f < em || f > em + 16 ? null : <g transform={`translate(${x},${y})`}>{N(10).map((i) => <path key={i} d={`M0 ${-r}V${-r - 70}`} transform={`rotate(${i * 36}) scale(${1 + (f - em) / 22})`} stroke={CR} strokeWidth={18 * (1 - (f - em) / 16)} strokeLinecap="round" />)}</g>;
const Roda = ({x, y, f, r = 120}: any) => <g transform={`translate(${x},${y})`}><circle r={r} fill="none" stroke={L} strokeWidth={30} /><circle r={r - 20} fill="none" stroke="#c9d3df" strokeWidth={10} /><g transform={`rotate(${f * 14})`}>{N(6).map((i) => <path key={i} d={`M0 0V${-r + 22}`} transform={`rotate(${i * 60})`} stroke={L} strokeWidth={7} />)}</g><circle r={18} fill={AM} stroke={L} strokeWidth={6} /></g>;
const Bike = ({x, y, f, e = 1}: any) => <g transform={`translate(${x},${y}) scale(${e})`} filter="url(#recorte)"><Roda x={-190} y={0} f={f} /><Roda x={190} y={0} f={f} />
  <path d="M-190 0 L-60 -150 H110 L20 0 Z M-60 -150 L20 0 M110 -150 L190 0 M110 -150 L96 -215 H150 M-60 -150 L-76 -195" stroke={L} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  <path d="M-190 0 L-60 -150 H110 L20 0 Z M-60 -150 L20 0 M110 -150 L190 0 M110 -150 L96 -215 H150" stroke={VERM} strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  <path d="M-116 -200 H-36" stroke={L} strokeWidth={30} strokeLinecap="round" />
  <g transform={`translate(20,0) rotate(${f * 14})`}><path d="M0 -55V55" stroke={L} strokeWidth={14} /><path d="M-22 -55h44M-22 55h44" stroke={L} strokeWidth={18} strokeLinecap="round" /></g></g>;

/* 1: e se voar fosse que nem andar de bicicleta */
const c1a = ({f}: F) => {
  const b = marco('bicicleta') - 3, a = marco('aprende') - 8, sobe = ip(f, [b, a + 16], [0, 1], Easing.inOut(Easing.cubic)), y = 1590 - sobe * 500, k = mola(f, b, 9), bx = ip(f, [0, 14], [-120, 540], Easing.out(Easing.quad));
  return <Palco f={f} d={D('c1a')} z={[1, 1.1]} bg="#8fd0ee" soco={false}><Ceu f={f} /><Cam>
    <path d="M-300 1690 Q260 1590 620 1650 T1400 1620 V2300 H-300z" fill="#8cc152" stroke={L} strokeWidth={9} />
    {N(9).map((i) => <path key={i} d={`M${((i * 190 - f * 16) % 1600 + 1600) % 1600 - 260} 1800 h90`} stroke={CR} strokeWidth={16} strokeLinecap="round" />)}
    {f >= b + 9 && <Bike x={bx} y={1600} f={f} />}
    <Voador x={bx - 10} y={y + (f < b ? abs(sen(f / 3)) * 8 : 0)} e={.95} f={f} asas={f >= b} abre={Math.min(1, k)} {...HEROI} capacete humor={f > a ? 'feliz' : f > b ? 'choque' : 'neutro'} ly={f > b && f < a ? 1 : 0} ang={f < b ? 42 : undefined} />
    {f < b + 9 && <Bike x={bx} y={1600} f={f} />}
    <Estouro x={bx} y={y - 360} f={f} em={b} r={240} />
    {sobe > .2 && [-1, 0, 1].map((i) => <path key={i} d={`M${bx + i * 80} ${y + 40} v${60 + abs(i) * 30}`} stroke={CR} strokeWidth={14} strokeLinecap="round" opacity={.8} />)}
  </Cam></Palco>; };

/* 2: aula 1, cinco anos, capacete, mãe gritando */
const Casa = () => <g filter="url(#recorte)"><rect x={600} y={1040} width={420} height={600} fill="#e9c98a" stroke={L} strokeWidth={9} /><path d="M560 1050 L810 830 L1060 1050z" fill="#b3424a" stroke={L} strokeWidth={10} strokeLinejoin="round" /><rect x={860} y={1420} width={110} height={220} fill={VI} stroke={L} strokeWidth={8} /><rect x={660} y={1150} width={130} height={130} fill="#c8e6ee" stroke={L} strokeWidth={8} /><path d="M725 1150v130M660 1215h130" stroke={L} strokeWidth={6} /></g>;
const c2a = ({f}: F) => {
  const c = marco('cinco') - 3, cap = marco('capacete') - 4, m = marco('mae') - 5, t = marco('telhado') - 4, p = passo(f);
  const y = ip(f, [S.c2a, cap, m + 10, t, t + 30], [1560, 1500, 1320, 1150, 1060], Easing.inOut(Easing.quad)), x = 300 + sen(f / 14) * 24;
  return <Palco f={f - S.c2a} d={D('c2a')} z={[1, 1.08]} o="50% 68%" bg="#9fd9f2" tremor={f > t && f < t + 12 ? 6 : 0}><Ceu f={f} c="#9fd9f2" vel={.5} /><Cam>
    <Casa />
    <rect x={-300} y={1630} width={1700} height={700} fill="#8cc152" stroke={L} strokeWidth={9} />
    <Voador x={x} y={y + sen(f / 4) * 16} e={.74} f={f} bate={1.35} {...HEROI} cor={AM} capacete={f >= cap} humor={f > t ? 'choque' : 'feliz'} ly={f > t ? 1 : -1} giro={sen(f / 8) * 7} />
    <Estouro x={x} y={y - 470} f={f} em={cap} r={90} />
    {f >= c && <g transform={`translate(580,665) scale(${mola(f, c, 8)}) rotate(-8)`} filter="url(#recorte)"><circle r={104} fill={VERM} stroke={L} strokeWidth={10} /><circle r={80} fill="none" stroke={CR} strokeWidth={7} strokeDasharray="14 12" /><Txt y={46} s={132} c={CR}>5</Txt></g>}
    {f >= m && <g transform={`translate(0,${(1 - mola(f, m, 10)) * 700})`}>
      <Gente x={690} y={1700} e={.86} {...MAE} humor="choque" bD={142 + sen(p / 2) * 12} bE={60} lx={-1} ly={-.7} />
    </g>}
    {f >= t && <g><path d={`M20 830 H${20 + 530 * ip(f, [t, t + 8], [0, 1])}`} stroke={VERM} strokeWidth={20} strokeDasharray="46 26" strokeLinecap="round" />
      <g transform={`translate(470,${815}) scale(${mola(f, t, 8)})`} filter="url(#recorte)"><path d="M0 -92 L84 56 H-84z" fill={AM} stroke={L} strokeWidth={10} strokeLinejoin="round" /><path d="M0 -40 V8" stroke={L} strokeWidth={18} strokeLinecap="round" /><circle cy={34} r={10} fill={L} /></g></g>}
    <Etiqueta f={f} em={S.c2a + 6} x={830} y={680} t={texto('aula')} s={66} cor={AM} r={5} />
  </Cam></Palco>; };

/* 3: o primeiro tombo, e o chão de colchão */
const Colchao = ({x, y, w, cor, a = 0}: any) => <g transform={`translate(${x},${y + a}) `} filter="url(#recorte)"><rect x={-w / 2} y={0} width={w} height={110 - a * .5} rx={34} fill={cor} stroke={L} strokeWidth={9} />{N(Math.floor(w / 90)).map((i) => <circle key={i} cx={-w / 2 + 60 + i * 90} cy={38} r={9} fill={L} opacity={.6} />)}<path d={`M${-w / 2 + 14} 72 H${w / 2 - 14}`} stroke={CR} strokeWidth={8} strokeDasharray="26 18" /></g>;
const c3a = ({f}: F) => {
  const t = marco('tombo') - 2, col = Math.min(marco('colchao') - 6, t + 34), cai = ip(f, [S.c3a, t + 7], [0, 1], Easing.in(Easing.quad)), bateu = f >= t + 7;
  if (f < col) return <Palco f={f - S.c3a} d={D('c3a')} z={[1, 1.1]} o="50% 75%" bg="#f4b266" tremor={bateu ? 18 * Math.exp(-(f - t - 7) / 7) : 0}><Raios f={f} a="#f4b266" b="#f7c27c" y={1500} /><Cam>
    <rect x={-300} y={1560} width={1700} height={800} fill="#c98f4e" stroke={L} strokeWidth={10} />
    {!bateu ? <><Voador x={540} y={1100 + cai * 460} e={.82} f={f} bate={3} {...HEROI} cor={AM} capacete humor="choque" giro={cai * 165} />
      {[-180, -90, 90, 180].map((dx, i) => <path key={i} d={`M${540 + dx} ${640 + cai * 300 + (i % 2) * 70} v${-90 - (i % 2) * 50}`} stroke={CR} strokeWidth={15} strokeLinecap="round" />)}</>
      : <><g transform="translate(540,1560) scale(1.25,.55) translate(-540,-1560)"><Voador x={540} y={1560} e={.82} f={f} ang={70} {...HEROI} cor={AM} capacete humor="choque" /></g>
        {N(14).map((i) => { const u = (f - t - 7) / 18, a = -3.14 * (i / 13); return u < 1 && <circle key={i} cx={540 + cos(a) * (170 + 380 * u) + R('px' + i, -30, 30)} cy={1545 + sen(a) * (90 + R('pa' + i, 0, 140)) * u} r={R('pr' + i, 40, 105) * (1 - u)} fill="#e8d3ab" stroke={L} strokeWidth={6} />; })}
        {N(5).map((i) => { const a = f / 5 + i * 1.256; return <path key={i} transform={`translate(${540 + cos(a) * 190},${1090 + sen(a) * 55}) scale(1.1) rotate(${f * 6})`} d="M0 -34 L10 -10 L36 -10 L15 7 L23 33 L0 17 L-23 33 L-15 7 L-36 -10 L-10 -10z" fill={AM} stroke={L} strokeWidth={6} strokeLinejoin="round" />; })}</>}
  </Cam></Palco>;
  const u = f - col, pulo = abs(sen(u / 9)) * 250, amassa = Math.max(0, 1 - pulo / 90) * 34;
  return <Palco f={u} d={D('c3a') - (col - S.c3a)} z={[1, 1.07]} o="50% 70%" bg="#7fb8a8"><Raios f={f} a="#6aa897" b="#78b5a4" y={1400} v={-.5} /><Cam>
    <g filter="url(#recorte)"><path d="M300 500 V580 M780 500 V580" stroke={L} strokeWidth={14} /><rect x={170} y={580} width={740} height={150} rx={22} fill={CR} stroke={L} strokeWidth={10} /></g>
    <Idioma><g transform="translate(540,685)"><Txt s={76}>{texto('escola')}</Txt></g></Idioma>
    <Colchao x={190} y={1440} w={430} cor="#e58e8a" /><Colchao x={890} y={1440} w={430} cor={AM} /><Colchao x={540} y={1440} w={380} cor={GEL} a={amassa} />
    <Colchao x={360} y={1545} w={520} cor="#9ccf3f" /><Colchao x={860} y={1545} w={460} cor={RX} /><Colchao x={180} y={1655} w={460} cor={AM} /><Colchao x={630} y={1655} w={500} cor="#e58e8a" /><Colchao x={1070} y={1655} w={400} cor={GEL} />
    <Colchao x={380} y={1765} w={540} cor={RX} /><Colchao x={890} y={1765} w={520} cor="#9ccf3f" />
    <Voador x={540} y={1452 + amassa - pulo * .8} e={.76} f={f} bate={1.4} {...HEROI} cor={AM} capacete humor="feliz" giro={sen(u / 9) * 10} />
  </Cam></Palco>; };

/* 4: voar cansa */
const Bateria = ({x, y, n}: any) => <g transform={`translate(${x},${y})`} filter="url(#recorte)"><rect x={-84} y={-150} width={168} height={300} rx={24} fill={CR} stroke={L} strokeWidth={10} /><rect x={-34} y={-182} width={68} height={34} rx={8} fill={L} />{N(4).map((i) => i < n && <rect key={i} x={-60} y={76 - i * 66} width={120} height={52} rx={10} fill={n > 2 ? '#9ccf3f' : n > 1 ? AM : VERM} stroke={L} strokeWidth={6} />)}</g>;
const c4a = ({f}: F) => {
  const c = marco('cansa') - 3, m = marco('muito') - 3, es = marco('escada') - 5;
  if (f < es) {
    const n = f < c ? 4 : f < c + 8 ? 3 : f < m ? 2 : 1, desce = ip(f, [c, es], [0, 130]);
    return <Palco f={f - S.c4a} d={D('c4a')} z={[1, 1.14]} o="50% 68%" bg="#e9775a" tremor={f > m ? 3 : 0}><Raios f={f} a="#e06a50" b="#e9775a" y={1250} /><Cam>
      <Voador x={470} y={1520 + desce + sen(f / 3) * 20} e={1.1} f={f} bate={f > c ? .8 : 1.5} {...HEROI} pele={f > m ? '#d0604a' : f > c ? '#c46e4c' : HEROI.pele} humor={f > c ? 'frio' : 'feliz'} cabeca={f > c ? sen(f / 5) * 9 : 0} />
      {f > c && <Suor x={470} y={940 + desce} f={f} e={1.15} />}
      <Bateria x={900} y={1560} n={n} />
    </Cam></Palco>; }
  const u = f - es, p = passo(u), k = Math.min(1, u / 60);
  return <Palco f={u} d={D('c4a') - (es - S.c4a)} z={[1, 1.08]} o="50% 70%" bg="#5c6fa8"><Raios f={f} a="#52649c" b="#5c6fa8" y={1100} v={-1} /><Cam>
    <g filter="url(#recorte)">{N(9).map((i) => { const x = -60 + i * 150, y = 1780 - i * 105; return <path key={i} d={`M${x} ${y} h150 v${2200 - y} h-150z`} fill={i % 2 ? '#d9c7a0' : '#c9b48c'} stroke={L} strokeWidth={9} />; })}</g>
    {(() => { const x = 180 + k * 520, y = 1570 - k * 364 - abs(sen(p / 2.4)) * 40; return <><Gente x={x} y={y} e={.8} {...HEROI} pele="#d0604a" humor="frio" bE={50 + sen(p / 2.4) * 60} bD={50 - sen(p / 2.4) * 60} cabeca={9} lx={1} /><Suor x={x} y={y - 420} f={f} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${x - 150 - i * 20} ${y - 250 + i * 80} h${-80}`} stroke={CR} strokeWidth={14} strokeLinecap="round" />)}</>; })()}
  </Cam></Palco>; };

/* 5: três pratos no café, e fome no trabalho */
const Panqueca = ({x, y}: any) => <g transform={`translate(${x},${y})`}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cy={-i * 24} rx={104} ry={30} fill="#e0a052" stroke={L} strokeWidth={7} />)}<path d="M-70 -80 Q0 -112 70 -80 Q76 -40 56 -48 Q40 -20 26 -56 Q-20 -46 -40 -24 Q-58 -40 -70 -80z" fill="#8a4a1d" stroke={L} strokeWidth={5} /></g>;
const Ovos = ({x, y}: any) => <g transform={`translate(${x},${y})`}>{[-48, 52].map((dx) => <g key={dx}><ellipse cx={dx} cy={-14} rx={64} ry={30} fill="#fff" stroke={L} strokeWidth={7} /><circle cx={dx} cy={-24} r={24} fill={AM} stroke={L} strokeWidth={6} /></g>)}</g>;
const Paes = ({x, y}: any) => <g transform={`translate(${x},${y})`}>{[[-56, -26], [56, -26], [0, -74]].map(([a, b], i) => <g key={i} transform={`translate(${a},${b})`}><ellipse rx={66} ry={40} fill="#d9934a" stroke={L} strokeWidth={7} /><path d="M-30 -10 q10 -16 24 -18 M6 -4 q10 -16 24 -18" stroke={CR} strokeWidth={8} strokeLinecap="round" fill="none" /></g>)}</g>;
const c5a = ({f}: F) => {
  const pr = marco('pratos') - 6, mo = marco('morrendo') - 14;
  if (f < mo) { const come = f > pr + 20, p = passo(f);
    return <Palco f={f - S.c5a} d={mo - S.c5a} z={[1, 1.08]} o="50% 70%" bg="#f2bd46"><Raios f={f} a="#efb53c" b="#f5c558" y={1300} /><Cam>
      <Gente x={540} y={1650} e={1.45} {...HEROI} humor="feliz" bE={come ? 118 + sen(p / 2) * 22 : 30} bD={come ? 118 - sen(p / 2) * 22 : 30} cabeca={come ? sen(p / 3) * 5 : 0} />
      <g filter="url(#recorte)"><rect x={-100} y={1420} width={1280} height={56} fill="#c98f4e" stroke={L} strokeWidth={9} /><rect x={-100} y={1476} width={1280} height={600} fill="#a8713a" stroke={L} strokeWidth={9} /></g>
      {[[220, Panqueca], [540, Ovos], [860, Paes]].map(([x, Comida]: any, i) => (!i || f >= pr + i * 5) && <g key={i} transform={`translate(0,${i ? (1 - mola(f, pr + i * 5, 9)) * -700 : 0})`}><g filter="url(#recorte)"><ellipse cx={x} cy={1426} rx={152} ry={40} fill={CR} stroke={L} strokeWidth={8} /><ellipse cx={x} cy={1422} rx={112} ry={27} fill="none" stroke={GEL} strokeWidth={6} /><Comida x={x} y={1420} /></g></g>)}
    </Cam></Palco>; }
  const u = f - mo, ronca = f > marco('morrendo') - 2;
  return <Palco f={u} d={D('c5a') - (mo - S.c5a)} z={[1, 1.1]} o="50% 68%" bg="#8d9bb8" tremor={ronca ? 4 : 0}><Fundo c="#8d9bb8" /><Cam>
    <g filter="url(#recorte)"><rect x={720} y={590} width={270} height={230} rx={10} fill="#c8e6ee" stroke={L} strokeWidth={9} /><path d="M855 590v230M720 705h270" stroke={L} strokeWidth={7} /><circle cx={190} cy={700} r={106} fill={CR} stroke={L} strokeWidth={10} /><path d="M190 700 V630 M190 700 H244" stroke={L} strokeWidth={14} strokeLinecap="round" /></g>
    <Gente x={500} y={1700} e={1.3} {...HEROI} humor={ronca ? 'choque' : 'serio'} bE={-20} bD={-20} cabeca={ip(f, [mo, mo + 16], [0, 16])} ly={1} />
    <g filter="url(#recorte)"><rect x={-100} y={1430} width={1280} height={60} fill="#8a6a3c" stroke={L} strokeWidth={9} /><rect x={-100} y={1490} width={1280} height={600} fill="#6d5230" stroke={L} strokeWidth={9} />
      <path d="M700 1430 V1400 H800 V1430" fill="none" stroke={L} strokeWidth={16} /><rect x={620} y={1210} width={300} height={200} rx={16} fill="#3a4468" stroke={L} strokeWidth={9} /><circle cx={770} cy={1310} r={28} fill={GEL} stroke={L} strokeWidth={6} />
      <ellipse cx={250} cy={1430} rx={150} ry={36} fill={CR} stroke={L} strokeWidth={8} /></g>
    {ronca && [0, 1, 2].map((i) => { const t = ((f + i * 6) % 18) / 18; return <g key={i} opacity={1 - t}>{[-1, 1].map((l) => <path key={l} transform={`translate(${500 + l * (170 + t * 130)},1300) scale(${l * (1 + t)},${1 + t})`} d="M0 -70 q50 70 0 140" stroke={CR} strokeWidth={16} fill="none" strokeLinecap="round" />)}</g>; })}
  </Cam></Palco>; };

/* 6: a cidade: porta no teto, escada inútil, muro que não serve */
const c6a = ({f}: F) => {
  const teto = marco('teto') - 8, inu = marco('forte') - 42, muro = marco('nada') - 26;
  if (f < inu) { const k = mola(f, S.c6a + 5, 10), pousa = ip(f, [S.c6a, marco('teto') + 8], [0, 1], Easing.out(Easing.cubic));
    return <Palco f={f - S.c6a} d={inu - S.c6a} z={[1, 1.1]} o="55% 60%" bg="#8fd0ee"><Ceu f={f} vel={.7} /><Cam>
      <Predio x={40} y={1420} w={250} h={800} cor="#c9545a" porta={k * .8} /><Predio x={350} y={1160} w={380} h={1100} cor="#e0a052" porta={k * 1.15} /><Predio x={790} y={1330} w={250} h={900} cor="#6a8fb5" porta={k * .8} />
      <Voador x={180 + pousa * 190} y={700 + pousa * 450} e={.6} f={f} bate={1.2} {...GALERA[0]} humor="feliz" lx={1} ly={1} />
      <Voador x={930 - ip(f, [S.c6a, inu], [0, 40])} y={950 + sen(f / 8) * 20} e={.4} f={f} fase={7} {...GALERA[1]} humor="feliz" />
      <Estouro x={540} y={1040} f={f} em={marco('teto') - 2} r={140} />
      <Etiqueta f={f} em={marco('teto')} x={540} y={1450} t={texto('teto')} s={64} cor={AM} r={-4} />
    </Cam></Palco>; }
  if (f < muro) return <Palco f={f - inu} d={muro - inu} z={[1, 1.08]} o="50% 65%" bg="#6b5d80"><Fundo c="#6b5d80" /><Cam>
    <g filter="url(#recorte)"><path d="M90 1700 h180 v-160 h180 v-160 h180 v-160 h180 v-160 h180 V1700z" fill="#b9a98a" stroke={L} strokeWidth={10} strokeLinejoin="round" /><path d="M120 1520 L900 830" stroke={L} strokeWidth={30} strokeLinecap="round" /><path d="M120 1520 L900 830" stroke="#8790a3" strokeWidth={14} strokeLinecap="round" />{[[210, 1440], [570, 1122], [860, 866]].map(([x, y]) => <path key={x} d={`M${x} ${y} v130`} stroke={L} strokeWidth={16} />)}</g>
    {(() => { const k = ip(f, [inu, muro], [0, 1]), p = passo(f - inu);
      const degrau = (u: number) => ({x: 180 + u * 720, y: 1700 - Math.min(4, Math.floor(u * 4 + .5)) * 160});
      const sobe = degrau(.1 + k * .34), desce = degrau(.98 - k * .3);
      return <><Gente x={desce.x} y={desce.y - abs(sen(p / 2.6)) * 26} e={.56} {...MAE} humor="feliz" bE={20 + sen(p / 2.6) * 30} bD={20 - sen(p / 2.6) * 30} lx={-1} />
        <Gente x={sobe.x} y={sobe.y - abs(sen(p / 2.4)) * 30} e={.56} roupa={AZ} pele="#8a5536" cabelo="#1c1416" humor="feliz" bE={30 - sen(p / 2.4) * 35} bD={30 + sen(p / 2.4) * 35} lx={1} /></>; })()}
    <Etiqueta f={f} em={marco('forte') - 2} x={540} y={660} t={texto('forte')} s={64} cor={AM} r={-5} />
  </Cam></Palco>;
  const v = ip(f, [muro, S.c7a], [0, 1]), x = 120 + v * 840;
  return <Palco f={f - muro} d={S.c7a - muro} z={[1, 1.06]} o="50% 70%" bg="#8fd0ee"><Ceu f={f} /><Cam>
    <rect x={-300} y={1640} width={1700} height={700} fill="#8cc152" stroke={L} strokeWidth={9} />
    <g filter="url(#recorte)"><rect x={380} y={1150} width={320} height={500} fill="#c9545a" stroke={L} strokeWidth={10} />{N(9).map((l) => N(3).map((c) => <path key={l + '-' + c} d={`M${384 + c * 110 + (l % 2) * 50} ${1150 + l * 55} h108 v55`} fill="none" stroke="#f0d9c0" strokeWidth={6} />))}{N(6).map((i) => <path key={i} d={`M${392 + i * 54} 1150 l18 -52 l18 52z`} fill="#c9d3df" stroke={L} strokeWidth={6} />)}</g>
    <Voador x={x} y={1330 - sen(v * 3.14) * 370} e={.58} f={f} bate={1.3} {...HEROI} humor="feliz" giro={14} />
    <Gente x={880} y={1680} e={.62} roupa={AZ} pele="#8a5536" cabelo="#1c1416" humor="choque" lx={-1} ly={-1} bE={v > .5 ? 110 : 20} />
  </Cam></Palco>; };

/* 7: vigésimo andar: cortina */
const c7a = ({f}: F) => {
  const c = marco('cortina') - 5, k = ip(f, [c, c + 9], [0, 1], Easing.out(Easing.back(1.2))), passa = ip(f, [S.c7a, c + 6], [0, 1]);
  return <Palco f={f - S.c7a} d={D('c7a')} z={[1, 1.1]} o="50% 62%" bg="#c9774f" tremor={f > c && f < c + 8 ? 5 : 0}><Fundo c="#c9774f" /><Cam>
    {N(16).map((l) => N(7).map((i) => <rect key={l + '-' + i} x={-160 + i * 210 + (l % 2) * 105} y={-60 + l * 130} width={190} height={110} rx={8} fill={(i + l) % 2 ? '#bd6b47' : '#c27049'} />))}
    <g filter="url(#recorte)"><rect x={120} y={780} width={840} height={820} rx={16} fill="#f3dfb6" stroke={L} strokeWidth={14} /></g>
    <clipPath id="vao"><rect x={120} y={780} width={840} height={820} rx={16} /></clipPath>
    <g clipPath="url(#vao)"><rect x={120} y={1500} width={840} height={100} fill="#c98f4e" stroke={L} strokeWidth={8} />
      <Gente x={540} y={1760} e={1.25} pele="#e8b48f" cabelo="#7a3d1d" roupa="#e58e8a" filtro humor="choque" bE={132} bD={132} lx={sen(f / 8)} />
      <g filter="url(#recorte)"><path d="M400 1330 Q540 1290 680 1330 L700 1640 H380z" fill={CR} stroke={L} strokeWidth={9} />{[1380, 1450, 1520].map((y) => <path key={y} d={`M396 ${y} Q540 ${y - 34} 686 ${y}`} stroke={GEL} strokeWidth={18} fill="none" />)}</g>
      {[-1, 1].map((l) => { const larg = 70 + 370 * k, x0 = l < 0 ? 120 : 960; return <g key={l} filter="url(#recorte)">{N(5).map((i) => { const a = x0 - l * larg * i / 5, b = x0 - l * larg * (i + 1) / 5; return <path key={i} d={`M${a} 780 H${b} V${1600 + sen(f / 6 + i) * 8} H${a}z`} fill={i % 2 ? '#a8303a' : '#8a2431'} stroke={L} strokeWidth={5} />; })}</g>; })}
    </g>
    <g filter="url(#recorte)"><path d="M100 780 H980" stroke={L} strokeWidth={34} strokeLinecap="round" /><path d="M100 780 H980" stroke={AM} strokeWidth={16} strokeLinecap="round" /><rect x={90} y={1590} width={900} height={52} rx={14} fill={C} stroke={L} strokeWidth={10} /></g>
    {f >= S.c7a && <Voador x={180 + passa * 60} y={1800 - passa * 30} e={.5} f={f} {...GALERA[2]} humor="feliz" lx={1} ly={-1} />}
    <Voador x={900 - passa * 60} y={1830} e={.5} f={f} fase={9} {...GALERA[3]} humor="choque" lx={-1} ly={-1} />
        <Etiqueta f={f} em={S.c7a + 4} x={540} y={650} t={texto('andar')} s={72} cor={AM} r={-3} />
  </Cam></Palco>; };

/* 8: não ia ter trânsito: cansa demais, pouca gente voa, tem quem nem queira */
const c8a = ({f}: F) => {
  const nad = marco('nadar') - 11, tan = marco('tanto') - 14, que = marco('quem') - 14;
  if (f < nad) { const tr = marco('transito');
    return <Palco f={f - S.c8a} d={nad - S.c8a} z={[1, 1.07]} bg="#7cc3e6"><Ceu f={f} c="#7cc3e6" vel={.3} /><Cam>
      {[1120, 1420].map((y) => <path key={y} d={`M-200 ${y} H1300`} stroke={CR} strokeWidth={20} strokeDasharray="80 50" strokeDashoffset={-f} />)}
      <g transform="translate(720,800)" filter="url(#recorte)"><ellipse cx={0} cy={20} rx={92} ry={108} fill={VERM} stroke={L} strokeWidth={9} /><path d="M-40 110 L-30 200 M40 110 L30 200" stroke={L} strokeWidth={8} /><rect x={-58} y={196} width={116} height={272} rx={30} fill={L} /><circle cy={246} r={36} fill="#6b2a22" /><circle cy={330} r={36} fill={f % 20 < 12 ? '#ffd23f' : '#6b5a2a'} /><circle cy={414} r={36} fill="#2c5a34" />
        <path d="M-60 -92 q10 -70 70 -66 q34 2 40 36 l34 12 l-34 10 q-12 40 -64 34 q-40 -4 -46 -26z" fill={GEL} stroke={L} strokeWidth={8} /><path d="M18 -130 q12 -8 22 0" stroke={L} strokeWidth={7} fill="none" /></g>
      {[0, 1, 2].map((i) => { const t = ((f + i * 12) % 36) / 36; return <g key={i} transform={`translate(${790 + t * 90},${660 - t * 110}) scale(${.6 + t * .7})`} opacity={1 - t}><Txt s={60} c={CR}>z</Txt></g>; })}
      <Etiqueta f={f} em={tr - 2} x={540} y={1640} t={texto('zero')} s={62} cor={AM} r={-4} />
    </Cam></Palco>; }
  if (f < tan) { const u = f - nad, x = 330 + u * 3.2, br = f * 9;
    return <Palco f={u} d={tan - nad} z={[1.1, 1]} o="50% 65%" bg="#9fd9f2"><Fundo c="#9fd9f2" /><Cam>
      <circle cx={860} cy={780} r={120} fill="#ffe08a" stroke={L} strokeWidth={9} /><Nuvenzinha x={220 + u} y={720} />
      <path d="M-300 1150 H1400 V2300 H-300z" fill="#4aa9c9" stroke={L} strokeWidth={9} />
      <g transform={`rotate(${sen(f / 8) * 5} ${x} 1360)`}><Gente x={x} y={1700} e={.9} {...HEROI} humor="feliz" bE={105 + sen(br / 30) * 65} bD={105 - sen(br / 30) * 65} lx={1} /></g>
      <Mar f={f} y={1420} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${x - 170 - i * 110} ${1420 + (i % 2) * 34} q34 -30 68 0`} stroke={CR} strokeWidth={13} fill="none" strokeLinecap="round" opacity={1 - i * .18} />)}
    </Cam></Palco>; }
  if (f < que) { const u = f - tan, p = passo(u), cor = marco('correr') - 4, voa = ip(f, [tan, que], [0, 1]);
    const parado = (x: number, i: number, extra: any) => <Voador x={x} y={1720} e={.56} f={f} abre={0} {...GALERA[i]} {...extra} />;
    return <Palco f={u} d={que - tan} z={[1, 1.07]} o="50% 65%" bg="#8fd0ee"><Ceu f={f} vel={.6} /><Cam>
      <path d="M-300 1650 Q260 1570 620 1630 T1400 1600 V2300 H-300z" fill="#8cc152" stroke={L} strokeWidth={9} />
      <Voador x={820 - voa * 420} y={1150 + voa * 90 + sen(f / 4) * 26} e={.6} f={f} bate={.9} {...HEROI} pele="#d0604a" humor="frio" giro={-18} />
      <Suor x={820 - voa * 420} y={790 + voa * 90} f={f} e={.9} />
      {parado(190, 0, {humor: 'feliz', cabeca: sen(f / 11) * 6, lx: 1, ly: -1})}
      {parado(500, 1, {humor: 'neutro', cabeca: -6, ly: -1})}
      {f >= cor - 30 && <Gente x={ip(f, [cor - 30, que], [1180, 740])} y={1780 - abs(sen(p / 2)) * 40} e={.56} roupa="#e0762f" pele="#e8b48f" cabelo="#c9952f" humor="serio" bE={45 + sen(p / 2) * 60} bD={45 - sen(p / 2) * 60} cabeca={-7} lx={-1} />}
    </Cam></Palco>; }
  const u = f - que, nao = marco('quisesse') - 2, k = mola(f, que + 3, 10);
  return <Palco f={u} d={S.c9a - que} z={[1, 1.08]} o="45% 70%" bg="#e9b05a"><Raios f={f} a="#e3a54f" b="#e9b05a" y={1450} v={-.4} /><Cam>
    <g filter="url(#recorte)"><rect x={130} y={1080} width={480} height={600} rx={100} fill={VD} stroke={L} strokeWidth={10} /></g>
    <Gente x={370} y={1700} e={1.05} {...GALERA[2]} humor={f > nao ? 'feliz' : 'serio'} bE={-34} bD={f > nao ? 100 + sen(f / 3) * 18 : -34} cabeca={f > nao ? sen(f / 4) * 9 : 0} lx={1} />
    <g filter="url(#recorte)"><rect x={90} y={1540} width={560} height={220} rx={50} fill="#276a5a" stroke={L} strokeWidth={10} />{[90, 560].map((x) => <rect key={x} x={x} y={1380} width={90} height={300} rx={42} fill="#276a5a" stroke={L} strokeWidth={10} />)}</g>
    <g transform={`translate(${(1 - k) * 600},0)`}><Gente x={890} y={1800} e={.82} {...HEROI} humor={f > nao ? 'choque' : 'feliz'} bE={95} bD={20} lx={-1} />
      <g transform="translate(730,1370) scale(.9) translate(-82,385)"><Asa l={1} a={28} cor={AM} /></g></g>
    <Etiqueta f={f} em={nao} x={540} y={780} t={texto('nao')} s={72} cor={AM} r={-5} />
  </Cam></Palco>; };

/* 9: quanto mais alto, mais frio */
const Termo = ({x, y, temp}: any) => { const h = 70 + (temp / 30) * 250; return <g transform={`translate(${x},${y})`} filter="url(#recorte)"><rect x={-52} y={-380} width={104} height={420} rx={52} fill={CR} stroke={L} strokeWidth={10} /><circle cy={66} r={84} fill={CR} stroke={L} strokeWidth={10} /><circle cy={66} r={60} fill={temp > 18 ? VERM : '#3f8fd6'} /><rect x={-22} y={66 - h} width={44} height={h} rx={20} fill={temp > 18 ? VERM : '#3f8fd6'} />{N(6).map((i) => <path key={i} d={`M24 ${-320 + i * 52} h24`} stroke={L} strokeWidth={7} />)}</g>; };
const c9a = ({f}: F) => {
  const fr = marco('frio') - 4, seis = marco('seis') - 4, dez = marco('dez') - 6, fim = S.c10a;
  const sobe = ip(f, [S.c9a, fr, dez], [0, .3, 1], Easing.inOut(Easing.quad)), temp = ip(f, [seis, dez], [30, 10]), frio = sobe > .55, cam = sobe * 900;
  const ceu = `rgb(${Math.round(143 - 90 * sobe)},${Math.round(214 - 110 * sobe)},${Math.round(240 - 70 * sobe)})`;
  return <Palco f={f - S.c9a} d={D('c9a')} z={[1, 1.06]} bg={ceu} tremor={f > dez && f < fim ? 2 : 0}><Fundo c={ceu} /><Cam>
    <circle cx={180} cy={700} r={100} fill={AM} stroke={L} strokeWidth={9} />
    <g transform={`translate(0,${cam})`}>
      <path d="M-300 1600 q120 -50 240 0 t240 0 t240 0 t240 0 t240 0 t240 0 V2300 H-300z" fill="#2f8fb5" stroke={L} strokeWidth={9} /><path d="M-300 1730 Q300 1660 700 1760 T1400 1720 V2300 H-300z" fill="#f0d79a" stroke={L} strokeWidth={9} />
      <g filter="url(#recorte)"><path d="M190 1790 L250 1600" stroke={L} strokeWidth={14} /><path d="M110 1630 Q250 1500 390 1630z" fill={VERM} stroke={L} strokeWidth={9} /></g>
      <Nuvenzinha x={860} y={760} e={1.1} /><Nuvenzinha x={240} y={420} e={1} /><Nuvenzinha x={780} y={180} e={.9} />
    </g>
    {N(30).map((i) => { const t = ((f * R('vn' + i, .006, .014) + R('no' + i)) % 1); return sobe > .4 && <circle key={i} cx={R('nx' + i, 0, W) + sen(f / 14 + i) * 30} cy={t * 1900} r={R('nr' + i, 6, 13)} fill={CR} stroke={L} strokeWidth={3} opacity={(sobe - .4) * 1.6} />; })}
    <Voador x={400} y={1700 - sobe * 320 + sen(f / 5) * 14} e={.82} f={f} {...HEROI} humor={frio ? 'frio' : 'feliz'} cachecol={frio} cabeca={frio ? sen(f * 1.7) * 3 : 0} />
    <Termo x={900} y={1520} temp={temp} />
    <Etiqueta f={f} em={S.c9a + 4} x={840} y={1700} t={texto(temp > 18 ? 'g30' : 'g10')} s={72} cor={temp > 18 ? AM : GEL} r={-4} />
    <Etiqueta f={f} em={marco('dez') - 2} x={300} y={620} t={texto('alt')} s={72} cor={C} r={-5} />
    {f >= seis && f < dez && <g transform={`translate(820,720) scale(${mola(f, seis, 8)})`} filter="url(#recorte)"><circle r={118} fill={CR} stroke={L} strokeWidth={10} /><Txt y={34} s={96} c="#2f6fb5">−6°</Txt></g>}
  </Cam></Palco>; };

/* 10: campeonato, maratona, o tio */
const c10a = ({f}: F) => {
  const me = marco('mergulho') - 8, tio = marco('tio') - 2, po = marco('pousar') - 12;
  if (f < tio) { const v = ip(f, [S.c10a, tio], [0, 1], Easing.in(Easing.quad));
    return <Palco f={f - S.c10a} d={tio - S.c10a} z={[1, 1.08]} o="50% 70%" bg="#4d9fd6"><Ceu f={f} c="#4d9fd6" vel={2} /><Cam>
      <g filter="url(#recorte)">{[[760, 1350], [760, 1000]].map(([x, y], i) => <ellipse key={i} cx={x - i * 40} cy={y + i * 0} rx={170} ry={54} fill="none" stroke={L} strokeWidth={40} />)}{[[760, 1350], [720, 1000]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={170} ry={54} fill="none" stroke={AM} strokeWidth={22} />)}</g>
      <Voador x={760 - (1 - v) * 40} y={900 + v * 740} e={.6} f={f} ang={26} giro={180} {...HEROI} capacete humor="feliz" />
      {[-110, 110].map((dx) => <path key={dx} d={`M${740 + dx} ${620 + v * 600} v-120`} stroke={CR} strokeWidth={15} strokeLinecap="round" />)}
      {[0, 1, 2].map((i) => { const x = -120 + ((f - S.c10a) * (9 + i * 2) + i * 90) % 900; return <g key={i}><Voador x={x * .62 + 40} y={1150 + i * 270} e={.36} f={f} bate={1.8} fase={i * 6} giro={48} {...GALERA[i + 1]} humor="serio" lx={1} barriga={<g><rect x={-52} y={-330} width={104} height={90} rx={10} fill={CR} stroke={L} strokeWidth={7} /><Txt y={-262} s={66}>{i + 1}</Txt></g>} /></g>; })}
      {f >= me && <g transform={`translate(230,720) scale(${mola(f, me, 8)}) rotate(-8)`} filter="url(#recorte)"><path d="M-80 -100 H80 V-40 Q80 40 0 50 Q-80 40 -80 -40z" fill={AM} stroke={L} strokeWidth={10} /><path d="M-80 -80 h-44 q0 70 60 74 M80 -80 h44 q0 70 -60 74" fill="none" stroke={L} strokeWidth={12} /><path d="M0 50 V100 M-56 118 H56" stroke={L} strokeWidth={28} strokeLinecap="round" /></g>}
    </Cam></Palco>; }
  const p = passo(f), u = f - tio, k = mola(f, tio + 6, 10), voa = ip(f, [po - 20, S.c11a], [0, 1]);
  return <Palco f={u} d={D('c10a') - (tio - S.c10a)} z={[1, 1.07]} o="50% 68%" bg="#8a5a78"><Raios f={f} a="#82536f" b="#8a5a78" y={1500} v={-.4} /><Cam>
    <g transform={`translate(560,800) scale(${k})`} filter="url(#recorte)"><path d="M-430 -20 Q-450 -250 -200 -230 Q-80 -310 110 -250 Q330 -300 410 -130 Q490 40 300 170 Q180 270 -40 220 Q-250 280 -350 150 Q-440 90 -430 -20z" fill={CR} stroke={L} strokeWidth={10} /></g>
    <circle cx={470} cy={1090} r={34 * k} fill={CR} stroke={L} strokeWidth={8} /><circle cx={430} cy={1165} r={22 * k} fill={CR} stroke={L} strokeWidth={8} />
    {k > .7 && <g><g filter="url(#recorte)">{[[170, 90], [270, 140], [360, 70], [720, 110], [810, 160], [900, 80]].map(([x, h], i) => <g key={i}><rect x={x} y={950 - h} width={80} height={h} fill={[VI, AZ, VD][i % 3]} stroke={L} strokeWidth={6} />{[0, 1].map((j) => <rect key={j} x={x + 16 + j * 30} y={966 - h} width={18} height={22} fill="#ffe08a" />)}</g>)}</g>
      <path d="M230 860 Q540 420 850 830" fill="none" stroke={VERM} strokeWidth={12} strokeDasharray="28 22" strokeDashoffset={-f * 2} />
      <Voador x={230 + voa * 620} y={(1 - voa) * (1 - voa) * 860 + 2 * voa * (1 - voa) * 440 + voa * voa * 830 + 90} e={.3} f={f} bate={1.6} giro={40} {...TIO} humor="feliz" /></g>}
    <g filter="url(#recorte)"><rect x={180} y={1290} width={460} height={420} rx={90} fill={VD} stroke={L} strokeWidth={10} /></g>
    <Gente x={410} y={1760} e={1.02} {...TIO} humor="feliz" bE={28} bD={118 + sen(p / 2.5) * 26} cabeca={sen(p / 5) * 6} />
    <g filter="url(#recorte)"><rect x={150} y={1620} width={520} height={200} rx={50} fill="#276a5a" stroke={L} strokeWidth={10} />{[150, 590].map((x) => <rect key={x} x={x} y={1470} width={80} height={260} rx={38} fill="#276a5a" stroke={L} strokeWidth={10} />)}</g>
    <Gente x={880} y={1800} e={.82} roupa={AZ} pele="#8a5536" cabelo="#1c1416" humor="serio" lx={-1} ly={-.4} bE={20} bD={20} cabeca={-8} />
  </Cam></Palco>; };

/* 11: 1988, o avião de pedal */
const AviaoPedal = ({x, y, f, e = 1, r = 0}: any) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${e})`} filter="url(#recorte)">
  <path d="M-60 40 H390" stroke={L} strokeWidth={26} strokeLinecap="round" /><path d="M-60 40 H390" stroke="#c9d3df" strokeWidth={12} strokeLinecap="round" />
  <path d="M320 40 L380 -90 H420 L410 50z M330 40 L420 70 H320z" fill="#e58e8a" stroke={L} strokeWidth={8} strokeLinejoin="round" />
  <path d="M-30 -110 L-10 -10 M40 -110 L20 -10" stroke={L} strokeWidth={14} />
  <path d="M-480 -150 Q0 -104 480 -150 Q500 -122 470 -112 Q0 -62 -470 -112 Q-500 -122 -480 -150z" fill="#ffd9a0" stroke={L} strokeWidth={9} />{N(13).map((i) => <path key={i} d={`M${-420 + i * 70} ${-128 + 8 * (1 - abs(i - 6) / 6)} v26`} stroke={L} strokeWidth={5} opacity={.5} />)}
  <path d="M-150 -30 Q-40 -60 60 -20 Q90 60 40 130 Q-60 160 -140 100 Q-180 40 -150 -30z" fill="rgba(200,230,238,.75)" stroke={L} strokeWidth={9} />
  <circle cx={-48} cy={8} r={34} fill="#b9794f" stroke={L} strokeWidth={6} /><path d="M-84 0 Q-80 -42 -44 -40 Q-10 -40 -14 0z" fill={AM} stroke={L} strokeWidth={6} />
  <path d="M-40 40 L10 80" stroke={VD} strokeWidth={30} strokeLinecap="round" />
  <path d={`M10 80 L${-52 + cos(f * .5) * 24} ${96 + sen(f * .5) * 24} M10 80 L${-52 - cos(f * .5) * 24} ${96 - sen(f * .5) * 24}`} stroke={L} strokeWidth={18} strokeLinecap="round" />
  <g transform={`translate(-52,96) rotate(${f * 28})`}><circle r={24} fill="none" stroke={L} strokeWidth={8} /><path d="M-24 0H24M0 -24V24" stroke={L} strokeWidth={6} /></g>
  <g transform="translate(-164,30)"><ellipse rx={11} ry={96 * abs(cos(f * .9)) + 14} fill={CR} stroke={L} strokeWidth={6} /><circle r={16} fill={VERM} stroke={L} strokeWidth={5} /></g>
</g>;
const Mar = ({f, y = 1450}: any) => <>{[0, 1, 2].map((i) => <path key={i} d={`M${-420 - ((f * (3 + i * 2)) % 240)} ${y + i * 130} ${N(9).map(() => 'q60 -46 120 0 t120 0').join(' ')} V2400 H-600z`} fill={['#2f8fb5', '#27789c', '#1f6384'][i]} stroke={L} strokeWidth={8} />)}</>;
const c11a = ({f}: F) => {
  const pe = marco('perto') - 6, an = marco('ano') - 4, ped = marco('pedal') - 4, km = marco('cento') - 5;
  if (f < an) return <Palco f={f - S.c11a} d={an - S.c11a} z={[1, 1.14]} o="50% 66%" bg="#e9775a" tremor={f > pe && f < pe + 8 ? 4 : 0}><Raios f={f} a="#e06a50" b="#e9775a" y={1150} /><Cam>
    <Voador x={540} y={1600 - ip(f, [S.c11a, pe, an], [0, 60, 120]) + sen(f / 5) * 18} e={1.08} f={f} {...HEROI} humor={f > pe ? 'feliz' : 'choque'} />
    <Estouro x={540} y={1180} f={f} em={pe} r={330} />
  </Cam></Palco>;
  if (f < km) { const perto = f >= ped;
    return <Palco f={f - an} d={km - an} z={perto ? [1.04, 1.12] : [1, 1.06]} o="45% 55%" bg="#f7c98a"><Fundo c="#f7c98a" /><Cam><circle cx={880} cy={780} r={130} fill="#ffe08a" stroke={L} strokeWidth={9} /><Nuvenzinha x={220 - (f - an) * 2} y={700} /><Mar f={f} />
      <AviaoPedal x={ip(f, [an, an + 16], [1500, 540], Easing.out(Easing.cubic)) - (perto ? 0 : 0)} y={1040 + sen(f / 10) * 24} f={f} e={perto ? 1 : .92} r={sen(f / 17) * 2} />
      {perto && <g><circle cx={502} cy={1136 + sen(f / 10) * 24} r={ip(f, [ped, ped + 10], [260, 108], Easing.out(Easing.quad))} fill="none" stroke={VERM} strokeWidth={16} strokeDasharray="44 24" /></g>}
      <Etiqueta f={f} em={an + 6} x={270} y={620} t={texto('ano')} s={100} cor={AM} r={-6} />
    </Cam></Palco>; }
  const v = ip(f, [km, S.c12a - 6], [0, 1], Easing.inOut(Easing.quad)), bx = (1 - v) * (1 - v) * 320 + 2 * v * (1 - v) * 760 + v * v * 700, by = (1 - v) * (1 - v) * 760 + 2 * v * (1 - v) * 1050 + v * v * 1490;
  const ilha = (d: string, i: number) => <path key={i} d={d} fill="#d9c27a" stroke={L} strokeWidth={9} strokeLinejoin="round" />;
  return <Palco f={f - km} d={S.c12a - km} z={[1.08, 1]} o="50% 60%" bg="#2f8fb5"><Fundo c="#2f8fb5" /><Cam>
    {N(40).map((i) => <path key={i} d={`M${R('ox' + i, 0, 1080)} ${R('oy' + i, 520, 1850)} q18 -16 36 0 t36 0`} stroke="#7cc3e6" strokeWidth={8} fill="none" strokeLinecap="round" />)}
    <g filter="url(#recorte)">{ilha('M-60 520 Q180 560 360 540 Q330 640 390 700 Q300 830 180 780 Q120 880 -60 820z', 0)}{ilha('M150 1500 Q300 1440 520 1480 Q700 1420 940 1490 Q860 1590 640 1560 Q420 1610 150 1500z', 1)}{ilha('M660 660 q70 -40 130 10 q-40 60 -130 -10z', 2)}{ilha('M900 1000 q60 -20 90 40 q-60 40 -90 -40z', 3)}{ilha('M330 1080 q50 -40 100 10 q-40 50 -100 -10z', 4)}</g>
    <path d="M320 760 Q760 1050 700 1490" fill="none" stroke={CR} strokeWidth={14} strokeDasharray="30 24" pathLength={undefined} />
    {[[320, 760], [700, 1490]].map(([x, y], i) => (i === 0 || v > .97) && <g key={i} transform={`translate(${x},${y})`} filter="url(#recorte)"><path d="M0 0 C-50 -60 -46 -120 0 -120 C46 -120 50 -60 0 0z" fill={VERM} stroke={L} strokeWidth={9} /><circle cy={-78} r={18} fill={CR} /></g>)}
    <g transform={`translate(${bx},${by - 40})`}><AviaoPedal x={0} y={0} f={f} e={.34} r={10 + sen(f / 8) * 4} /></g>
    <Etiqueta f={f} em={km + 3} x={780} y={880} t={texto('km')} s={84} cor={AM} r={5} />
  </Cam></Palco>; };

/* 12: ninguém ganhou asa; a gente construiu. e você? */
const c12a = ({f}: F) => {
  const as_ = marco('asa') - 4, co = marco('construir') - 20, ch = marco('chao') - 26;
  if (f < co) return <Palco f={f - S.c12a} d={co - S.c12a} z={[1, 1.08]} o="50% 65%" bg="#6a8fb5"><Raios f={f} a="#62869f" b="#6a8fb5" y={1200} /><Cam>
    <rect x={-300} y={1680} width={1700} height={700} fill="#8cc152" stroke={L} strokeWidth={9} />
    <Gente x={540} y={1700} e={1.28} {...HEROI} humor={f > as_ ? 'serio' : 'neutro'} bE={f > as_ ? 70 : 92} bD={f > as_ ? 70 : 92} lx={sen(f / 7)} ly={.6} />
    {f < as_ + 14 && [-1, 1].map((l) => <g key={l} transform={`translate(${540 + l * (150 + ip(f, [as_, as_ + 14], [0, 260]))},${1200 + ip(f, [as_, as_ + 14], [0, 420], Easing.in(Easing.quad))}) rotate(${l * ip(f, [as_, as_ + 14], [-20, 120])}) scale(1.15)`}><g transform={`scale(${l},1) rotate(-95)`}><g transform="translate(-82,385)"><Asa l={1} a={0} cor={LR} /></g></g></g>)}
    {f >= as_ && <g transform={`translate(860,760) scale(${mola(f, as_, 8)})`} filter="url(#recorte)"><circle r={106} fill={CR} stroke={L} strokeWidth={10} /><path d="M-44 -44 L44 44 M44 -44 L-44 44" stroke={VERM} strokeWidth={30} strokeLinecap="round" /></g>}
  </Cam></Palco>;
  if (f < ch) { const k = ip(f, [co, co + 20], [0, 1], Easing.out(Easing.cubic)), p = passo(f);
    return <Palco f={f - co} d={ch - co} z={[1, 1.08]} o="50% 60%" bg="#f7c98a"><Raios f={f} a="#f3bd74" b="#f7c98a" y={1000} /><Cam>
      <rect x={-300} y={1680} width={1700} height={700} fill="#c98f4e" stroke={L} strokeWidth={9} />
      <AviaoPedal x={540} y={1100 - (1 - k) * 600} f={f * k} e={.98} />
      <Gente x={250} y={1760} e={.72} {...HEROI} humor="feliz" bE={20} bD={130 + sen(p / 2) * 26} lx={.8} ly={-1} />
      <Gente x={840} y={1760} e={.72} {...MAE} humor="feliz" bE={130 - sen(p / 2) * 26} bD={20} lx={-.8} ly={-1} />
      <g transform={`translate(${250 + 118},${1340}) rotate(${-30 + sen(p / 2) * 34})`} filter="url(#recorte)"><path d="M0 40 V-60" stroke="#8a6a3c" strokeWidth={26} strokeLinecap="round" /><rect x={-50} y={-104} width={100} height={50} rx={10} fill="#8790a3" stroke={L} strokeWidth={8} /></g>
    </Cam></Palco>; }
  const chao = marco('chao') - 8;
  return <Palco f={f - ch} d={S.fim - ch} z={[1, 1.07]} o="50% 60%" bg="#8fd0ee"><Ceu f={f} /><Cam>
    <rect x={-300} y={1660} width={1700} height={700} fill="#8cc152" stroke={L} strokeWidth={9} />
    <Voador x={340} y={1270 + sen(f / 7) * 30} e={.74} f={f} {...HEROI} humor="feliz" />
    <Gente x={800} y={1690} e={.86} roupa={AZ} pele="#e8b48f" cabelo="#7a3d1d" capacete humor={f > chao ? 'choque' : 'neutro'} bE={-24} bD={-24} lx={-1} ly={-1} cabeca={sen(f * 1.3) * 2.5} />
    <Etiqueta f={f} em={marco('chao') - 6} x={540} y={640} t={texto('ou')} s={72} cor={AM} r={-3} />
  </Cam></Palco>; };

export const CENAS = {c1a, c2a, c3a, c4a, c5a, c6a, c7a, c8a, c9a, c10a, c11a, c12a};
