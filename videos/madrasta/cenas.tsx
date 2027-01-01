import React from 'react';
import {Easing} from 'remotion';
import {W, H, L, VERM, AM, S, marco as m, ip, mola, N, R, Cam, Palco, Txt} from '@estilo/base';
import {duracao} from '@estilo/Pecas';
import {Gente} from '@estilo/Gente';

type F = {f: number};
const D = (k: string) => duracao(S, k), sen = Math.sin, abs = Math.abs;
const VD = '#2f9e8f', AZ = '#2f6da8', LR = '#e8893a', RX = '#7a4f9e', CR = '#fffaf0', CZ = '#9aa0ad', MD = '#a8683f', OK = '#4c9a4f', RS = '#e0457b', AMR = '#f0c23c';
/* legenda da fábrica em y 250-500: o desenho vive de y 540 a 1600 (chão até 1920) */
const at = (id: string, k: number) => S[id] + D(id) * k;
const sm = (f: number, a: number, b: number) => ip(f, [a, b], [0, 1], Easing.inOut(Easing.quad));

const Cena = ({f, id, parede, chao = MD, piso = 1560, children, z = [1, 1.07]}: any) =>
  <Palco f={f - S[id]} d={D(id)} z={z} bg={parede}>
    <Cam>
      <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={parede} />
      {N(60).map((i) => <circle key={i} cx={(i % 6) * 200 + 60 + (Math.floor(i / 6) % 2) * 100} cy={Math.floor(i / 6) * 180 + 60} r={14} fill="#fff" opacity={.14} />)}
      <g filter="url(#recorte)"><rect x={-100} y={piso} width={W + 200} height={H - piso + 200} fill={chao} stroke={L} strokeWidth={8} />{N(7).map((i) => <path key={i} d={`M${i * 190 - 40} ${piso + 20} l-60 400`} stroke="rgba(0,0,0,.18)" strokeWidth={8} />)}</g>
      {children}
    </Cam>
  </Palco>;

const Pop = ({f, em, x, y, r = 0, e = 1, children}: any) => f < em ? null : <g transform={`translate(${x},${y}) rotate(${r}) scale(${mola(f, em) * e})`}>{children}</g>;
const Selo = ({f, em, x, y, t, s = 60, cor = VERM, r = -7}: any) => { if (f < em) return null; const k = ip(f, [em, em + 5], [1.5, 1], Easing.in(Easing.quad)), LG = t.length * s * .76 + 60;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${k})`} filter="url(#recorte)"><rect x={-LG / 2} y={-s} width={LG} height={s * 2} rx={14} fill={CR} stroke={cor} strokeWidth={11} /><Txt y={s * .36} s={s} c={cor}>{t}</Txt></g>; };
const Tag = ({f, em, x, y, t, s = 44, cor = CR, c = L, r = -3}: any) => { const LG = t.length * s * .77 + 56;
  return <Pop f={f} em={em} x={x} y={y} r={r + sen(f / 11 + x) * 1.2}><g filter="url(#recorte)"><rect x={-LG / 2} y={-s * .9} width={LG} height={s * 1.8} rx={10} fill={cor} stroke={L} strokeWidth={7} /><Txt y={s * .36} s={s} c={c}>{t}</Txt></g></Pop>; };
const Estouro = ({f, em, x, y, r = 100, cor = CR}: any) => f < em || f > em + 14 ? null : <g transform={`translate(${x},${y})`}>{N(10).map((i) => <path key={i} d={`M0 ${-r - (f - em) * 8}v-60`} transform={`rotate(${i * 36})`} stroke={cor} strokeWidth={16 * (1 - (f - em) / 14)} strokeLinecap="round" />)}</g>;
const Bolha = ({f, em, x, y, w = 420, t, s = 52, cor = CR, c = L, bico = -1}: any) => <Pop f={f} em={em} x={x} y={y} r={sen(f / 13) * 1.5}><g filter="url(#recorte)"><path d={`M${bico * 80 - 30} 60 L${bico * 150} 140 L${bico * 80 + 30} 60z`} fill={cor} stroke={L} strokeWidth={7} /><rect x={-w / 2} y={-75} width={w} height={150} rx={60} fill={cor} stroke={L} strokeWidth={8} /><Txt y={s * .36} s={s} c={c}>{t}</Txt></g></Pop>;

/* ---------- elenco: sempre as mesmas cores ---------- */
const ELA = {roupa: RX, pele: '#b9794f', cabelo: '#3a2016', longo: true};
const MAE = {roupa: VD, pele: '#a86b45', cabelo: '#1f1412', longo: true};
const PAI = {roupa: AZ, pele: '#d49a70', cabelo: '#17100e', liso: true};
const MAD = {roupa: RS, pele: '#f6d9c8', cabelo: '#120c10', liso: true, longo: true};
const IRMA = {roupa: AMR, pele: '#c78a60', cabelo: '#3a2016', longo: true};
const IRMAO = {roupa: LR, pele: '#c78a60', cabelo: '#2b1a12'};
const TIA = {roupa: '#8c6b8f', pele: '#d49a70', cabelo: '#b9bcc4', oculos: true, cachecol: true};
const MUL = {roupa: '#5d7c46', pele: '#8a5536', cabelo: '#1c1416', longo: true};
const NAM = {roupa: '#6d7f92', pele: '#8a5536', cabelo: '#140d0c'};
// personagem com respiração, piscada e passo
const P = ({f, q, x, y = 1600, e = 1.1, anda = 0, fase = 0, ...p}: any) => <Gente {...q} {...p} x={x} y={y - (anda ? abs(sen(f / 3.5 + fase)) * 22 : 0) + sen(f / 9 + fase) * 5} e={e} pisca={(f + fase * 20) % 75 < 4} />;
const Nome = ({f, em, x, y, t, cor = AM}: any) => <Tag f={f} em={em} x={x} y={y} t={t} s={38} cor={cor} />;

/* ---------- objetos ---------- */
const Porta = ({x, y = 1560, aberta = 0}: any) => <g filter="url(#recorte)"><rect x={x - 180} y={y - 780} width={360} height={780} fill="#3a2a2a" stroke={L} strokeWidth={10} /><rect x={x - 165} y={y - 765} width={330 * (1 - aberta * .75)} height={765} fill="#c98a52" stroke={L} strokeWidth={8} /><circle cx={x - 165 + 280 * (1 - aberta * .75)} cy={y - 380} r={18} fill={AM} stroke={L} strokeWidth={5} /></g>;
const Sofa = ({x = 540, y = 1560, cor = '#b85c5c'}: any) => <g filter="url(#recorte)"><rect x={x - 420} y={y - 420} width={840} height={230} rx={60} fill={cor} stroke={L} strokeWidth={9} /><rect x={x - 470} y={y - 250} width={940} height={180} rx={50} fill={cor} stroke={L} strokeWidth={9} /><path d={`M${x - 400} ${y - 70} v60 M${x + 400} ${y - 70} v60`} stroke={L} strokeWidth={30} /></g>;
const Casa = ({x, y, e = 1, cor = '#e0a86b'}: any) => <g transform={`translate(${x},${y}) scale(${e})`} filter="url(#recorte)"><path d="M-170 0 V-200 L0 -340 L170 -200 V0z" fill={cor} stroke={L} strokeWidth={9} /><path d="M-200 -190 L0 -360 L200 -190" fill="none" stroke={VERM} strokeWidth={36} strokeLinejoin="round" /><rect x={-45} y={-120} width={90} height={120} fill={MD} stroke={L} strokeWidth={7} /></g>;
const Folha = ({x, y, e = 1, r = 0, titulo, linhas = [] as string[], cor = VERM}: any) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${e})`} filter="url(#recorte)"><rect x={-190} y={-220} width={380} height={440} rx={16} fill={CR} stroke={L} strokeWidth={9} /><rect x={-190} y={-220} width={380} height={100} rx={16} fill={cor} stroke={L} strokeWidth={9} /><Txt y={-152} s={48} c={CR}>{titulo}</Txt>{linhas.map((t, i) => <Txt key={i} y={-40 + i * 80} s={46}>{t}</Txt>)}</g>;
const Coracao = ({x, y, e = 1, racha = 0}: any) => <g transform={`translate(${x},${y}) scale(${e})`} filter="url(#recorte)">{racha === 0 ? <path d="M0 90 C-60 50 -120 0 -110 -55 C-100 -105 -35 -115 0 -60 C35 -115 100 -105 110 -55 C120 0 60 50 0 90z" fill={VERM} stroke={L} strokeWidth={8} /> : [-1, 1].map((l) => <g key={l} transform={`translate(${l * racha * 60},${racha * 20}) rotate(${l * racha * 18})`}><path d={l < 0 ? 'M0 90 C-60 50 -120 0 -110 -55 C-100 -105 -35 -115 0 -60 L-22 -20 L18 20 L-14 55z' : 'M0 90 C60 50 120 0 110 -55 C100 -105 35 -115 0 -60 L-22 -20 L18 20 L-14 55z'} fill={VERM} stroke={L} strokeWidth={8} strokeLinejoin="round" /></g>)}</g>;
const Moeda = ({x, y, e = 1}: any) => <g transform={`translate(${x},${y}) scale(${e})`} filter="url(#recorte)"><circle r={40} fill={AM} stroke={L} strokeWidth={7} /><Txt y={14} s={40}>$</Txt></g>;
const Fumaca = ({f, x, y}: any) => <g>{N(4).map((i) => { const t = ((f / 22 + i / 4) % 1); return <circle key={i} cx={x + sen(i * 3 + f / 9) * 30} cy={y - t * 150} r={18 + t * 30} fill="#fff" opacity={1 - t} stroke={L} strokeWidth={4} />; })}</g>;
const Estrela = ({x, y, e = 1, r = 0, cor = AM}: any) => <path transform={`translate(${x},${y}) rotate(${r}) scale(${e})`} d="M0 -50 L14 -16 L50 -14 L22 8 L31 44 L0 24 L-31 44 L-22 8 L-50 -14 L-14 -16z" fill={cor} stroke={L} strokeWidth={7} strokeLinejoin="round" />;
// nuvem de briga de desenho animado: nada de golpe visível
const Nuvem = ({f, x, y, e = 1}: any) => <g transform={`translate(${x},${y}) scale(${e})`}>
  <g filter="url(#recorte)">{N(11).map((i) => <circle key={i} cx={sen(i * 2.4 + f / 4) * (i % 3 ? 240 : 120)} cy={Math.cos(i * 1.7 + f / 5) * (i % 2 ? 180 : 90)} r={110 + sen(f / 3 + i) * 22} fill={i % 2 ? '#e9e4da' : CR} />)}</g>
  {N(6).map((i) => <Estrela key={i} x={Math.cos(i + f / 6) * 360} y={sen(i * 2 + f / 5) * 270} r={f * 9 + i * 40} e={.9} />)}
</g>;
const Pepino = ({x, y, r = 0}: any) => <g transform={`translate(${x},${y}) rotate(${r})`} filter="url(#recorte)"><circle r={42} fill="#b7d98a" stroke="#3f6b2f" strokeWidth={14} />{N(6).map((i) => <ellipse key={i} cx={Math.cos(i) * 18} cy={sen(i) * 18} rx={5} ry={8} fill={CR} />)}</g>;
const Pote = ({x, y, r = 0}: any) => <g transform={`translate(${x},${y}) rotate(${r})`} filter="url(#recorte)"><rect x={-55} y={-35} width={110} height={80} rx={16} fill="#f6b7cc" stroke={L} strokeWidth={7} /><rect x={-62} y={-60} width={124} height={32} rx={10} fill={CR} stroke={L} strokeWidth={7} /></g>;
const Curativo = ({x, y, r = 30}: any) => <g transform={`translate(${x},${y}) rotate(${r})`}><rect x={-34} y={-13} width={68} height={26} rx={12} fill="#e9c08f" stroke={L} strokeWidth={5} /><rect x={-11} y={-13} width={22} height={26} fill="#f6dcb4" /></g>;
const Fone = ({x, y, r = 0, e = 1}: any) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${e})`} filter="url(#recorte)"><rect x={-70} y={-130} width={140} height={260} rx={28} fill="#2d2a40" stroke={L} strokeWidth={8} /><rect x={-56} y={-104} width={112} height={200} rx={10} fill="#8fd8dc" /></g>;

/* 1 g1: fiscais */
const C1 = ({f}: F) => { const fi = m('fiscal'), fz = m('fiz'), sopro = sm(f, fz, fz + 14);
  return <Cena f={f} id="c1a" parede="#c9b6e4">
    {[[160, 720, 'FEIO!'], [900, 780, 'ABSURDO'], [230, 1010, 'JULGO!']].map(([x, y, t]: any, i) => <g key={i} transform={`translate(${(x < 540 ? -1 : 1) * sopro * 700},${-sopro * 250})`}><Bolha f={f} em={S.c1a + 4 + i * 7} x={x} y={y + sen(f / 6 + i) * 14} w={300} t={t} s={44} bico={x < 540 ? 1 : -1} /></g>)}
    <P f={f} q={ELA} x={540} e={1.4} humor={f >= fz ? 'feliz' : 'serio'} bE={f >= fz ? 60 : 20} bD={f >= fz ? 60 : 20} />
    <Selo f={f} em={fz + 4} x={540} y={640} t="NÃO ME ARREPENDO" s={52} cor={RX} />
    <Estouro f={f} em={fz} x={540} y={900} r={260} />
  </Cena>; };
/* 2 g2: a perseguição */
const C2 = ({f}: F) => { const ba = m('bateu'), la = m('laudo'), co = m('correr'), foge = sm(f, co - 10, co + 30);
  return <Cena f={f} id="c2a" parede="#f2b8a2" chao="#8a8f99">
    {N(6).map((i) => <rect key={i} x={((i * 260 - (f >= co - 10 ? f * 24 : 0)) % 1560 + 1560) % 1560 - 240} y={1720} width={130} height={26} fill={CR} />)}
    <P f={f} q={MAD} x={ip(f, [S.c2a, ba], [1200, 790]) + foge * 110} e={1.05} humor="choque" anda={f >= co - 10 ? 1 : 0} bE={140} bD={140} />
    <P f={f} q={ELA} x={240 + foge * 190} e={1.35} humor="serio" anda={f >= co - 10 ? 1 : 0} fase={2} bE={f >= ba ? 60 : 10} bD={f >= ba ? 110 : 10} />
    <Estouro f={f} em={ba} x={560} y={1150} r={90} cor={AM} />
    <Nome f={f} em={ba + 4} x={800} y={1690} t="MADRASTA" cor={CR} />
    <Pop f={f} em={la} x={830} y={690} r={-6 + sen(f / 10) * 3}><Folha x={0} y={0} e={.6} titulo="LAUDO" linhas={['transtorno', 'bipolar']} cor={AZ} /></Pop>
    <Selo f={f} em={co} x={340} y={1750} t="CORRE MUITO" s={56} />
  </Cena>; };
/* 3 g3: escudo */
const C3 = ({f}: F) => { const ir = m('irmaos'), pa = m('paciencia');
  return <Cena f={f} id="c3a" parede={f >= pa ? '#e8907f' : '#f4d79a'}>
    <Pop f={f} em={S.c3a + 4} x={540} y={1000} e={1 + sen(f / 6) * .04}><path d="M0 -330 C120 -270 240 -280 300 -300 C300 60 180 240 0 330 C-180 240 -300 60 -300 -300 C-240 -280 -120 -270 0 -330z" fill={AM} stroke={L} strokeWidth={12} filter="url(#recorte)" opacity={.85} /></Pop>
    <P f={f} q={ELA} x={540} y={1560} e={1.35} humor="serio" bE={85} bD={85} />
    <P f={f} q={IRMA} x={ip(f, [ir - 8, ir + 8], [-200, 240])} e={.85} fase={1} humor="neutro" />
    <P f={f} q={IRMAO} x={ip(f, [ir - 4, ir + 12], [1280, 850])} e={.75} fase={3} humor="neutro" />
    {f >= pa && <><Fumaca f={f} x={440} y={720} /><Fumaca f={f + 9} x={640} y={720} /></>}
    <Selo f={f} em={pa} x={540} y={1730} t="PACIÊNCIA: 0" s={58} />
  </Cena>; };
/* 4 c1: o começo */
const C4 = ({f}: F) => { const vo = m('voltar'), ju = m('juntou'), q4 = m('quatro'), fi = m('filhos');
  return <Cena f={f} id="c4a" parede="#b9d6ea">
    <Pop f={f} em={S.c4a + 3} x={200} y={680}><g filter="url(#recorte)"><circle r={110} fill={CR} stroke={L} strokeWidth={10} /><path d={`M0 0 L0 -75 M0 0 L55 0`} stroke={L} strokeWidth={12} strokeLinecap="round" transform={`rotate(${-sm(f, vo - 5, vo + 25) * 720})`} /></g></Pop>
    <Tag f={f} em={vo} x={640} y={660} t="ANOS ATRÁS" s={52} cor={AM} />
    <P f={f} q={MAE} x={ip(f, [ju - 14, ju], [180, 330])} e={1.05} humor="feliz" bD={f >= ju ? 50 : 10} />
    <g opacity={f >= ju - 16 ? 1 : 0}><P f={f} q={PAI} x={ip(f, [ju - 14, ju], [1200, 650])} e={1.1} fase={2} humor="feliz" bE={f >= ju ? 50 : 10} /></g>
    <Pop f={f} em={ju} x={490} y={860 + sen(f / 7) * 12}><Coracao x={0} y={0} e={.8} /></Pop>
    {f >= q4 - 10 && <P f={f} q={ELA} x={ip(f, [fi - 8, fi + 4], [500, 160])} e={.55} fase={1} humor="feliz" />}
    <Nome f={f} em={q4} x={230} y={1660} t="ELA, 4 ANOS" cor={CR} />
    {f >= fi && <><P f={f} q={IRMA} x={470} e={.5 * mola(f, fi)} fase={3} humor="feliz" /><P f={f} q={IRMAO} x={860} e={.45 * mola(f, fi + 8)} fase={4} humor="feliz" /></>}
    <Nome f={f} em={fi + 14} x={720} y={1660} t="+ 2 FILHOS" cor={CR} />
  </Cena>; };
/* 5 c2: a traição */
const C5 = ({f}: F) => { const dz = m('dez'), tr = m('traiu'), nv = m('novinha'), vai = sm(f, tr - 4, tr + 20), racha = sm(f, tr + 4, tr + 14);
  return <Cena f={f} id="c5a" parede="#e9b8b0">
    <P f={f} q={MAE} x={200} e={1.05} humor={f >= tr + 6 ? 'choque' : 'neutro'} />
    <P f={f} q={PAI} x={460 + vai * 300} e={1.1} fase={2} anda={vai > 0 && vai < 1 ? 1 : 0} humor="feliz" />
    <g opacity={f >= tr - 12 ? 1 : 0}><P f={f} q={MAD} x={ip(f, [tr - 12, tr], [1300, 920])} e={.98} fase={4} humor="feliz" bE={f >= nv ? 70 : 10} /></g>
    <Coracao x={400} y={760} e={1.1 * mola(f, S.c5a + 2)} racha={racha} />
    <P f={f} q={ELA} x={370} y={1660} e={.72} fase={1} humor={f >= tr + 10 ? 'choque' : 'neutro'} />
    <Nome f={f} em={dz} x={330} y={1710} t="ELA, 10 ANOS" cor={CR} />
    <Selo f={f} em={tr} x={810} y={620} t="TRAIU" s={90} />
    <Nome f={f} em={nv} x={850} y={800} t="A NOVINHA" />
  </Cena>; };
/* 6 c3: manicure */
const C6 = ({f}: F) => { const ma = m('manicure'), so = m('sozinha'), mo = m('morar'), se = m('semana');
  if (f < mo - 12) return <Cena f={f} id="c6a" parede="#f2d2a0">
    <P f={f} q={MAE} x={540} y={1500} e={1.2} humor={f >= so - 10 ? 'serio' : 'feliz'} bE={55 + sen(f / 3) * 8} bD={55 - sen(f / 3) * 8} />
    <g filter="url(#recorte)"><rect x={180} y={1270} width={720} height={60} rx={16} fill="#e0a86b" stroke={L} strokeWidth={8} /><path d="M240 1330 v260 M840 1330 v260" stroke={L} strokeWidth={34} />{[RS, VERM, RX, AZ].map((c, i) => <g key={i}><rect x={230 + i * 66} y={1210} width={44} height={62} rx={10} fill={c} stroke={L} strokeWidth={6} /><rect x={242 + i * 66} y={1178} width={20} height={36} fill={L} /></g>)}</g>
    <Tag f={f} em={ma} x={540} y={575} t="MANICURE" s={60} cor={RS} c={CR} />
    {N(3).map((i) => <Pop key={i} f={f} em={so - 12 + i * 5} x={650 + i * 90} y={1230 - i * 6}><Moeda x={0} y={0} /></Pop>)}
    <Selo f={f} em={so} x={540} y={1690} t="NÃO DAVA" s={62} />
  </Cena>;
  const k = sm(f, mo, se + 10);
  return <Cena f={f} id="c6a" parede="#bfe0c8" chao="#7fae6a">
    <Casa x={200} y={1300} e={1.05} cor="#e0a86b" /><Casa x={880} y={1300} e={1.05} cor="#9fc3e0" />
    <Tag f={f} em={mo - 8} x={200} y={780} t="MÃE" /><Tag f={f} em={mo - 4} x={880} y={780} t="PAI" />
    <P f={f} q={IRMA} x={280 + k * 480} e={.8} anda={1} humor="neutro" />
    <P f={f} q={IRMAO} x={130 + k * 420} e={.72} anda={1} fase={2} humor="neutro" />
    <Selo f={f} em={se} x={540} y={640} t="MÃE: SÓ FIM DE SEMANA" s={40} cor={AZ} />
  </Cena>; };
/* 7 u1: o xodó */
const C7 = ({f}: F) => { const im = m('implicancia'), cr = m('cresceu'), ab = m('abracar'), xo = m('xodo'), av = m('avo'), g = sm(f, cr, cr + 14);
  return <Cena f={f} id="c7a" parede={f >= cr && f < ab ? '#d6b0c0' : '#f4d79a'}>
    <Porta x={900} aberta={sm(f, ab, ab + 12)} />
    <P f={f} q={IRMAO} x={660} e={.68} fase={4} humor="feliz" />
    <P f={f} q={MAD} x={900} y={1540} e={.95} humor="serio" fase={3} />
    <Nome f={f} em={im} x={840} y={700} t="IMPLICÂNCIA" cor={CR} />
    <P f={f} q={PAI} x={400} e={1.1} humor="feliz" />
    <P f={f} q={IRMA} x={130} e={.66 + .16 * g} fase={1} humor="feliz" bE={f >= ab ? 100 + sen(f / 4) * 15 : 10} />
    {N(3).map((i) => <Pop key={i} f={f} em={ab + i * 8} x={80 + i * 90} y={840 - i % 2 * 50 + sen(f / 7 + i) * 14}><Coracao x={0} y={0} e={.45} /></Pop>)}
    <Selo f={f} em={xo} x={360} y={600} t="O XODÓ DELE" s={56} cor={RS} />
    <Tag f={f} em={av} x={430} y={1690} t="NOME DA AVÓ" s={50} cor={AM} />
  </Cena>; };
/* 8 u2 */
const C8 = ({f}: F) => { const se = m('senta'), ida = sm(f, se + 8, se + 26);
  return <Cena f={f} id="c8a" parede="#f4d79a">
    <Sofa x={540} />
    <P f={f} q={PAI} x={720 - ida * 60} e={1.1} humor="feliz" bE={f >= se + 20 ? 60 : 10} />
    <P f={f} q={IRMA} x={190 + ida * 170} e={.88} fase={1} humor="feliz" anda={ida > 0 && ida < 1 ? 1 : 0} bD={100} />
    <Pop f={f} em={se} x={320 + ida * 150} y={850} r={-8 + sen(f / 8) * 4}><g filter="url(#recorte)"><rect x={-110} y={-90} width={220} height={180} rx={10} fill={CR} stroke={L} strokeWidth={7} /><circle cx={50} cy={-40} r={28} fill={AM} /><path d="M-70 60 V0 L-30 -40 L10 0 V60z" fill={VERM} stroke={L} strokeWidth={5} /></g></Pop>
    <P f={f} q={IRMAO} x={940} e={.7} fase={3} humor="feliz" />
    <Nome f={f} em={S.c8a + 4} x={230} y={900} t="IRMÃ" cor={AMR} />
  </Cena>; };
/* 9 u3: o ciúme */
const C9 = ({f}: F) => { const ol = m('olha'), gr = m('gracinha');
  return <Cena f={f} id="c9a" parede="#d9899f" z={[1, 1.16]}>
    <P f={f} q={MAD} x={470} y={1900} e={1.9} humor="serio" lx={1} bD={f >= ol ? 100 + sen(f / 3) * 5 : 10} />
    <Fumaca f={f} x={260} y={860} /><Fumaca f={f + 11} x={680} y={860} />
    <Nome f={f} em={S.c9a + 3} x={250} y={640} t="MADRASTA" cor={CR} />
    <Selo f={f} em={gr} x={760} y={660} t="?!" s={100} />
    <Estouro f={f} em={gr} x={470} y={1000} r={330} />
  </Cena>; };
/* 10 u4 */
const C10 = ({f}: F) => { const ci = m('ciume'), sa = m('satisfacao'), entra = sm(f, sa - 22, sa - 4);
  return <Cena f={f} id="c10a" parede={f >= sa - 20 ? '#bfe0c8' : '#a9c77a'}>
    <P f={f} q={MAD} x={780} e={1.15} humor={f >= sa ? 'choque' : 'serio'} lx={-1} />
    <g opacity={entra > 0 ? 1 : 0}><P f={f} q={MAE} x={-200 + entra * 500} e={1.2} fase={2} anda={entra < 1 ? 1 : 0} humor="serio" bD={f >= sa ? 105 : 15} lx={1} /></g>
    <Pop f={f} em={ci} x={780} y={660} e={1 + sen(f / 5) * .05}><g filter="url(#recorte)"><ellipse rx={220} ry={95} fill="#8fbf4a" stroke={L} strokeWidth={9} /><Txt y={24} s={66} c={CR}>CIÚME</Txt></g></Pop>
    <Tag f={f} em={ci + 10} x={540} y={1690} t="DA PRÓPRIA ENTEADA" s={46} cor={AM} />
    <Selo f={f} em={sa} x={320} y={590} t="QUE HISTÓRIA É ESSA" s={34} cor={VD} />
  </Cena>; };
/* 11 u5 */
const C11 = ({f}: F) => { const lo = m('louca');
  return <Cena f={f} id="c11a" parede="#6fbdb0" z={[1.02, 1.14]}>
    {N(14).map((i) => <path key={i} d="M0 -520 v-220" transform={`translate(540,1100) rotate(${i * 26 + f})`} stroke={CR} strokeWidth={22} strokeLinecap="round" opacity={.6} />)}
    <P f={f} q={MAE} x={540} y={2030} e={1.85} humor={f >= lo - 10 ? 'choque' : 'serio'} bE={60 + sen(f / 2) * 10} bD={120 + sen(f / 2) * 10} />
    <Nome f={f} em={S.c11a + 2} x={240} y={640} t="MÃE" cor={CR} />
    <Selo f={f} em={lo} x={720} y={600} t="LOUCA?!" s={60} />
  </Cena>; };
/* 12 u6 */
const C12 = ({f}: F) => { const ex = m('exemplar');
  return <Cena f={f} id="c12a" parede="#b9c6da">
    <P f={f} q={PAI} x={540} e={1.4} humor="neutro" cabeca={sen(f / 8) * 6} bD={150 + sen(f / 2.5) * 8} lx={sen(f / 12)} />
    <Pop f={f} em={ex - 12} x={540} y={640 + sen(f / 7) * 12}><ellipse rx={130} ry={36} fill="none" stroke={AM} strokeWidth={22} filter="url(#recorte)" /></Pop>
    <Selo f={f} em={ex} x={540} y={1690} t="PAI EXEMPLAR?" s={60} cor={AZ} />
  </Cena>; };
/* 13 u7: mandou embora */
const C13 = ({f}: F) => { const re = m('rebelde'), cu = m('culpa'), ti = m('tia'), sai = sm(f, ti - 24, ti + 16);
  return <Cena f={f} id="c13a" parede="#b9c6da">
    <Porta x={850} aberta={sm(f, ti - 30, ti - 18)} />
    <P f={f} q={PAI} x={250} e={1.2} humor="serio" bD={f >= ti - 24 ? 95 : f >= cu ? 130 : 30} lx={1} />
    <P f={f} q={IRMA} x={560 + sai * 290} e={.88} anda={sai > 0 && sai < 1 ? 1 : 0} fase={1} humor="neutro" cabeca={8} ly={1} />
    <g transform={`translate(${680 + sai * 290},1500)`} filter="url(#recorte)"><rect x={-60} y={-70} width={120} height={140} rx={14} fill={VERM} stroke={L} strokeWidth={8} /><path d="M-25 -70 v-30 h50 v30" fill="none" stroke={L} strokeWidth={10} /></g>
    <Selo f={f} em={re} x={430} y={640} t="“REBELDE”" s={66} />
    <Tag f={f} em={cu} x={400} y={800} t="“CULPA DA MÃE”" s={42} cor={CR} />
    <Tag f={f} em={ti} x={540} y={1690} t="VAI PRA TIA" s={54} cor={AM} />
  </Cena>; };
/* 14 u8 */
const C14 = ({f}: F) => { const ir = m('irmao'), pn = m('pandemia'), dv = m('devolveu'), bo = m('bomba');
  if (f < pn - 16) { const k = sm(f, ir, ir + 50);
    return <Cena f={f} id="c14a" parede="#bfe0c8" chao="#7fae6a">
      <Casa x={860} y={1320} e={1.1} /><P f={f} q={MAE} x={860} e={.95} humor="feliz" bE={100 + sen(f / 5) * 20} />
      <P f={f} q={IRMAO} x={120 + k * 480} e={.9} anda={k < 1 ? 1 : 0} humor={k < 1 ? 'neutro' : 'feliz'} />
      <Tag f={f} em={ir} x={540} y={660} t="O IRMÃO VOLTOU" s={52} cor={AM} />
    </Cena>; }
  return <Cena f={f} id="c14a" parede="#c9b6e4">
    <Tag f={f} em={pn - 12} x={540} y={565} t="PANDEMIA" s={70} cor={VERM} c={CR} />
    <P f={f} q={TIA} x={ip(f, [pn - 14, dv], [-100, 270])} e={1.1} anda={f < dv ? 1 : 0} humor="serio" />
    <P f={f} q={IRMA} x={ip(f, [pn - 8, dv + 4], [20, 520])} e={.95} fase={2} anda={f < dv + 4 ? 1 : 0} />
    <P f={f} q={MAE} x={860} e={1.1} fase={3} humor={f >= bo ? 'choque' : 'feliz'} bE={f >= dv ? 80 : 10} />
    <Pop f={f} em={bo} x={560} y={830} r={sen(f / 2) * 8}><g filter="url(#recorte)"><circle r={90} fill="#2d2a40" stroke={L} strokeWidth={9} /><path d="M40 -75 q40 -60 80 -30" fill="none" stroke={L} strokeWidth={14} /><Estrela x={120} y={-108} e={.7} r={f * 20} cor={LR} /></g></Pop>
  </Cena>; };
/* 15 u9: a bomba */
const C15 = ({f}: F) => { const bi = m('bipolar'), lg = m('longe'), di = m('dinheiro'), me = m('medo');
  return <Cena f={f} id="c15a" parede="#e4c7e0">
    <P f={f} q={TIA} x={250} e={1.3} humor={f >= me ? 'choque' : 'serio'} bD={f >= me ? 20 : 95 + sen(f / 6) * 10} />
    <Nome f={f} em={S.c15a + 3} x={250} y={640} t="TIA" cor={CR} />
    {f < di - 8 && <><Pop f={f} em={S.c15a + 4} x={740} y={900} r={4}><Folha x={0} y={0} titulo="LAUDO" linhas={['madrasta', 'bipolar']} cor={AZ} /></Pop>
      {f >= lg - 10 && <><P f={f} q={IRMA} x={ip(f, [lg, lg + 24], [640, 1000])} e={.75} anda={1} humor="neutro" /><Tag f={f} em={lg} x={760} y={1690} t="MANDOU PRA LONGE" s={40} cor={AM} /></>}</>}
    {f >= di - 8 && f < me - 6 && <><Pop f={f} em={di - 8} x={760} y={1000}><g filter="url(#recorte)"><rect x={-200} y={-120} width={400} height={240} rx={14} fill={CR} stroke={L} strokeWidth={9} /><path d="M-200 -110 L0 30 L200 -110" fill="none" stroke={L} strokeWidth={9} /></g></Pop><Selo f={f} em={di} x={760} y={1200} t="SEM DINHEIRO" s={44} /></>}
    {f >= me - 6 && <><Pop f={f} em={me - 6} x={770} y={1300}><Casa x={0} y={0} e={1.2} cor="#7d6a86" /></Pop><Fumaca f={f} x={770} y={860} /><Selo f={f} em={me} x={700} y={660} t="MEDO" s={80} cor={RX} /></>}
  </Cena>; };
/* 16 v1: a ligação */
const C16 = ({f}: F) => { const an = m('ano'), li = m('liga');
  return <Cena f={f} id="c16a" parede="#bfd0f0">
    <Selo f={f} em={an - 6} x={540} y={640} t="2026" s={110} cor={AZ} />
        <Estouro f={f} em={li} x={550} y={1140} r={140} /><Estouro f={f} em={li + 14} x={550} y={1140} r={140} />
    <P f={f} q={PAI} x={800} e={1.1} humor="feliz" bE={92} />
    <g transform={`translate(${f >= li && f < li + 30 ? sen(f * 2.2) * 14 : 0},0)`}>{/* na mão do pai */}<Pop f={f} em={li - 4} x={550} y={1140} r={-14}><Fone x={0} y={0} e={.85} /></Pop></g>
    <Tag f={f} em={li + 8} x={540} y={1690} t="QUER VER OS FILHOS" s={44} cor={AM} />
  </Cena>; };
/* 17 v2: santo de ocasião */
const C17 = ({f}: F) => { const tr = m('tranquilo'), fi = m('filhinho'), de = m('deus');
  return <Cena f={f} id="c17a" parede="#fbe7b0">
    {N(12).map((i) => <path key={i} d="M0 -560 v-260" transform={`translate(540,1100) rotate(${i * 30 + f / 2})`} stroke={CR} strokeWidth={40} strokeLinecap="round" opacity={f >= de ? .8 : 0} />)}
    <P f={f} q={PAI} x={320} e={1.2} humor="feliz" bE={f >= de ? 120 : 20} />
    <P f={f} q={MAD} x={770} e={1.1} fase={2} humor="feliz" bD={35} />
    <Pop f={f} em={fi} x={640} y={1240 + sen(f / 6) * 8}><g filter="url(#recorte)"><ellipse rx={75} ry={105} fill="#9fd4e8" stroke={L} strokeWidth={8} /><circle cy={-55} r={50} fill="#eabb98" stroke={L} strokeWidth={7} /><circle cx={-16} cy={-60} r={7} fill={L} /><circle cx={16} cy={-60} r={7} fill={L} /></g></Pop>
    {[[320, 750], [770, 815]].map(([x, y], i) => <Pop key={i} f={f} em={de + i * 6} x={x} y={y + sen(f / 7 + i) * 10} r={i ? 16 : -14}><ellipse rx={105} ry={30} fill="none" stroke={AM} strokeWidth={20} filter="url(#recorte)" /></Pop>)}
    <Tag f={f} em={tr} x={540} y={640} t="“TUDO TRANQUILO”" s={48} cor={CR} />
    <Selo f={f} em={de + 16} x={540} y={1690} t="SEI..." s={70} cor={AZ} />
  </Cena>; };
/* 18 v3: três meses depois */
const C18 = ({f}: F) => { const co = m('conviver'), me = m('meses'), ba = m('bateu3'), pa = m('palido'), mc = m('marcada');
  if (f < me - 14) { const k = sm(f, S.c18a, me - 20);
    return <Cena f={f} id="c18a" parede="#bfe0c8" chao="#7fae6a">
      <Casa x={840} y={1320} e={1.2} cor="#9fc3e0" />
      <P f={f} q={IRMA} x={150 + k * 500} e={.95} anda={1} humor="feliz" /><P f={f} q={IRMAO} x={-40 + k * 500} e={.85} anda={1} fase={2} humor="feliz" />
      <Tag f={f} em={co} x={540} y={660} t="SAUDADE DO PAI" s={50} cor={AM} />
    </Cena>; }
  if (f < ba - 36) return <Cena f={f} id="c18a" parede="#c5b3dd">
    <Pop f={f} em={me - 12} x={540} y={1050} r={sen(f / 8) * 3}><Folha x={0} y={0} e={1.5} titulo="DEPOIS" linhas={['3', 'meses']} /></Pop>
  </Cena>;
  return <Cena f={f} id="c18a" parede="#d8c0b0">
    <Porta x={860} aberta={sm(f, ba + 4, ba + 16)} />
    <Estouro f={f} em={ba} x={860} y={1100} r={200} />
    <P f={f} q={MUL} x={230} e={1.15} humor="serio" bD={70} />
    <g filter="url(#recorte)"><ellipse cx={230} cy={1600 - 640 * 1.15} rx={150} ry={34} fill="#e8c86a" stroke={L} strokeWidth={8} /><path d={`M160 ${864} q70 -110 140 0z`} fill="#e8c86a" stroke={L} strokeWidth={8} /></g>
    <P f={f} q={IRMAO} x={480} e={.85} fase={2} humor="neutro" ly={1} />
    <P f={f} q={IRMA} x={720} e={.98} fase={1} humor="neutro" cabeca={10} ly={1} />
    {<><Curativo x={765} y={975} r={35} /><Curativo x={675} y={1125} r={-30} /></>}
    {f >= pa && <path d="M435 1150 q-14 22 0 32 q14 -10 0 -32z" transform={`translate(0,${(f * 3) % 60})`} fill="#7fc8e8" stroke={L} strokeWidth={4} />}
    <Tag f={f} em={pa} x={330} y={660} t="ASSUSTADO" s={46} cor={CR} />
    <Selo f={f} em={Math.min(mc, ba)} x={700} y={700} t="MACHUCADA" s={52} />
  </Cena>; };
/* 19 v4: a mulher conta */
const C19 = ({f}: F) => { const ju = m('corretivo') - 75, su = m('surtou'), ti = m('tirar'), ob = m('obrigar'), na = m('nao'), co = m('corretivo');
  const fim = f >= co - 14;
  return <Cena f={f} id="c19a" parede={fim ? '#5b5470' : '#e4d3b0'} chao={fim ? '#4a3a40' : MD}>
    <P f={f} q={MUL} x={150} y={1620} e={.62} humor="serio" bD={70 + sen(f / 7) * 25} />
    <g filter="url(#recorte)"><ellipse cx={150} cy={1620 - 640 * .62} rx={84} ry={19} fill="#e8c86a" stroke={L} strokeWidth={6} /><path d={`M110 ${1620 - 640 * .62 - 8} q40 -62 80 0z`} fill="#e8c86a" stroke={L} strokeWidth={6} /></g>
    <Tag f={f} em={S.c19a + 3} x={200} y={1720} t="ELA CONTOU" s={34} cor={CR} />
    {!fim && <>
      <P f={f} q={MAD} x={f >= ob - 6 ? 480 : 640} e={1.1} humor="serio" lx={f >= ob - 6 ? 1 : 0} bE={f >= su && f < ob - 6 ? 120 + sen(f / 2) * 25 : 15} bD={f >= ob - 6 ? 95 : f >= su ? 120 - sen(f / 2) * 25 : 15} />
      <Nome f={f} em={S.c19a + 3} x={f >= ob - 6 ? 420 : 640} y={800} t="MADRASTA" cor={CR} />
      {f >= su && f < ob - 6 && <><Fumaca f={f} x={520} y={760} /><Fumaca f={f + 8} x={760} y={760} /></>}
      {f < ob - 6 && <><Selo f={f} em={su} x={540} y={620} t="SURTOU" s={70} /><Tag f={f} em={ti} x={650} y={1720} t="CIÚME DE NOVO" s={40} cor={AM} /></>}
      {f >= ju && <><g opacity={sm(f, ju, ju + 6) * .92}><P f={f} q={{roupa: '#1d1a2b', pele: '#1d1a2b', cabelo: '#1d1a2b', longo: true}} x={ip(f, [ju, ju + 14], [960, 690])} e={1.05} fase={4} anda={f < ju + 14 ? 1 : 0} humor="neutro" /></g><Nome f={f} em={ju + 10} x={760} y={690} t="+ OUTRA MULHER" cor={CR} /></>}
      {f >= ob - 6 && <><P f={f} q={IRMA} x={850 + sm(f, ju, ju + 18) * 420} e={1} humor={f >= na ? 'serio' : 'neutro'} cabeca={f >= na ? sen(f / 3) * 10 : 0} bD={f >= na ? 120 : 10} /><Selo f={f} em={ob} x={540} y={600} t="TENTOU OBRIGAR" s={44} /><Selo f={f} em={na} x={800} y={1730} t="NÃO!" s={80} cor={OK} /></>}
    </>}
    {fim && <>
      <Porta x={800} />
      <P f={f} q={MAD} x={420} e={1.1} humor="serio" lx={1} />
      <g opacity={.9}><P f={f} q={{roupa: '#1d1a2b', pele: '#1d1a2b', cabelo: '#1d1a2b', longo: true}} x={660} e={1.05} fase={4} humor="neutro" filtro="url(#recorte)" /></g>
      <Nome f={f} em={co - 12} x={420} y={780} t="MADRASTA" cor={CR} /><Nome f={f} em={co - 8} x={760} y={690} t="+ OUTRA MULHER" cor={CR} />
      <Selo f={f} em={co} x={640} y={1730} t="“CORRETIVO”" s={50} />
    </>}
  </Cena>; };
/* 20 t1: a ida */
const C20 = ({f}: F) => { const ru = m('rumo'), di = m('direto'), na = m('namorado');
  if (f < di - 12) return <Cena f={f} id="c20a" parede={f >= ru ? '#d9574a' : '#e8a08f'} z={[1.02, 1.15]}>
    <g transform={`translate(${f >= ru ? sen(f * 2) * 8 : 0},0)`}><P f={f} q={ELA} x={540} y={1840} e={1.8} humor="serio" /></g>
    <Fumaca f={f} x={330} y={700} /><Fumaca f={f + 7} x={750} y={700} />
    <Selo f={f} em={ru} x={540} y={640} t="PERDEU O RUMO" s={56} />
  </Cena>;
  return <Cena f={f} id="c20a" parede="#9fd0ee" chao="#8a8f99" piso={1420}>
    {N(5).map((i) => <g key={i} transform={`translate(${((i * 320 - f * 16) % 1600 + 1600) % 1600 - 260},1420)`}><path d="M0 0 v-130" stroke={MD} strokeWidth={26} /><circle cy={-170} r={80} fill="#6faa5a" stroke={L} strokeWidth={8} /></g>)}
    {N(6).map((i) => <rect key={i} x={((i * 260 - f * 30) % 1560 + 1560) % 1560 - 240} y={1660} width={130} height={26} fill={CR} />)}
    <g transform={`translate(0,${sen(f / 2) * 6})`}>
      <P f={f} q={ELA} x={330} y={1480} e={.9} humor="serio" /><P f={f} q={MAE} x={580} y={1480} e={.82} fase={2} humor="serio" /><P f={f} q={NAM} x={800} y={1480} e={.85} fase={3} humor="serio" />
      <g filter="url(#recorte)"><path d="M110 1220 H940 L1010 1340 V1500 H80 V1320z" fill={VERM} stroke={L} strokeWidth={10} />{[270, 820].map((x) => <g key={x} transform={`translate(${x},1500) rotate(${f * 24})`}><circle r={85} fill="#2d2a40" stroke={L} strokeWidth={9} /><circle r={34} fill={CZ} /><path d="M-70 0 h140 M0 -70 v140" stroke={CZ} strokeWidth={12} /></g>)}</g>
    </g>
    <Tag f={f} em={na} x={540} y={660} t="ELA + MÃE + NAMORADO" s={40} cor={AM} />
  </Cena>; };
/* 21 t2 */
const C21 = ({f}: F) => { const ca = m('calma'), cr = m('crise'), re = m('resolvendo');
  return <Cena f={f} id="c21a" parede="#b9c6da">
    <Porta x={800} aberta={.9} />
    <P f={f} q={PAI} x={720} e={1.2} humor="neutro" bE={140 + sen(f / 4) * 10} bD={140 - sen(f / 4) * 10} />
    <P f={f} q={ELA} x={ip(f, [S.c21a, cr], [80, 270])} e={1.3} fase={2} anda={f < cr ? 1 : 0} humor="serio" lx={1} />
    <Selo f={f} em={ca} x={740} y={640} t="“CALMA”" s={66} cor={AZ} />
    <Tag f={f} em={cr} x={700} y={1800} t="“É O TRANSTORNO”" s={40} />
    <Tag f={f} em={re} x={540} y={1690} t="“JÁ TÔ RESOLVENDO”" s={44} cor={AM} />
  </Cena>; };
/* 22 t3: ela vê a madrasta */
const C22 = ({f}: F) => { const ca = m('cara');
  return <Cena f={f} id="c22a" parede="#d9a9b8" z={[1, 1.2]}>
    <P f={f} q={MAD} x={540} y={1960} e={1.8} humor={f >= ca ? 'choque' : 'neutro'} />
    <Estouro f={f} em={ca} x={540} y={1000} r={330} />
    <circle cx={540} cy={1000} r={ip(f, [ca, at('c22a', 1)], [1300, 760])} fill="none" stroke="#1d1a2b" strokeWidth={420} opacity={.8} />
    <Nome f={f} em={ca} x={540} y={575} t="ELA APARECEU" cor={CR} />
  </Cena>; };
/* 23 t4 */
const C23 = ({f}: F) => { const es = m('escureceu'), k = sm(f, S.c23a, es + 8);
  return <Cena f={f} id="c23a" parede="#3a1620" chao="#250d14" z={[1.05, 1.22]}>
    {N(12).map((i) => <path key={i} d={`M0 -430 v-${200 + (i % 3) * 110}`} transform={`translate(540,1100) rotate(${i * 30 + f * 2})`} stroke={VERM} strokeWidth={26} strokeLinecap="round" opacity={k} />)}
    <P f={f} q={ELA} x={540} y={1960} e={1.75} humor="frio" />
    <Fumaca f={f} x={340} y={680} /><Fumaca f={f + 7} x={740} y={680} />
  </Cena>; };
/* 24 t5: o dobro */
const C24 = ({f}: F) => { const db = m('dobro'), fo = m('foi'), av = sm(f, fo, fo + 14), g = sm(f, db - 6, db + 8);
  return <Cena f={f} id="c24a" parede="#f0b27a">
    <P f={f} q={MAD} x={800} e={.9} humor="choque" lx={-1} anda={f >= fo ? 1 : 0} bE={f >= fo ? 140 : 10} bD={f >= fo ? 140 : 10} />
    <P f={f} q={ELA} x={270 + av * 200} e={1.25 + .25 * g} fase={2} humor="serio" anda={av > 0 && av < 1 ? 1 : 0} bD={f >= fo ? 130 : 40} lx={1} />
    <Selo f={f} em={db} x={820} y={820} t="2x MAIOR" s={50} cor={RX} />
    <Estouro f={f} em={fo} x={620} y={1100} r={120} cor={AM} />
    <Tag f={f} em={fo} x={540} y={1690} t="SEM DÓ" s={60} cor={VERM} c={CR} />
  </Cena>; };
/* 25 t6: tratamento estético */
const C25 = ({f}: F) => { const tr = m('tratamento'), ur = m('urubu');
  return <Cena f={f} id="c25a" parede="#f7c6d6">
    <P f={f} q={ELA} x={270} y={1620 + sen(f / 7) * 60} e={1.4} humor="serio" />
    <P f={f} q={MAD} x={830} y={1500 - sen(f / 7) * 60} e={.9} fase={2} humor="choque" />
    <Nuvem f={f} x={540} y={1200} e={.85} />
    {N(8).map((i) => { const t = ((f - S.c25a) / 26 + i / 8) % 1, a = -2.9 + (i / 7) * 2.6, x = 540 + Math.cos(a) * t * 620, y = 1100 + sen(a) * t * 500 + t * t * 260;
      return i % 2 ? <Pepino key={i} x={x} y={y} r={f * 12 + i * 40} /> : <Pote key={i} x={x} y={y} r={f * 9 + i * 30} />; })}
    <Selo f={f} em={tr} x={540} y={620} t="TRATAMENTO VIP" s={58} cor={RS} />
    <Tag f={f} em={ur} x={540} y={1690} t="100% GRÁTIS" s={52} cor={AM} />
  </Cena>; };
/* 26 t7: o caos */
const C26 = ({f}: F) => { const de = m('defender'), me = m('meio'), ca = m('caos'), entra = sm(f, me - 12, me);
  return <Cena f={f} id="c26a" parede={f >= ca ? '#e8a05f' : '#b9c6da'}>
    <P f={f} q={PAI} x={ip(f, [S.c26a, S.c26a + 10], [900, 780]) + (f >= me ? sen(f / 2) * 18 : 0)} e={1.2} humor="choque" bE={100} anda={f < de ? 1 : 0} />
    <Pop f={f} em={de} x={650} y={1240} r={sen(f / 4) * 10}><g filter="url(#recorte)"><circle r={105} fill={CR} stroke={AM} strokeWidth={18} /><path d="M0 70 V-60 M0 -20 l-40 -30 M0 10 l42 -34 M0 40 l-36 -24" stroke="#c9a227" strokeWidth={14} strokeLinecap="round" /></g></Pop>
    <g opacity={entra > 0 ? 1 : 0}><P f={f} q={NAM} x={-150 + entra * 550 + (f >= me ? sen(f / 2) * 18 : 0)} e={1.25} fase={2} humor="serio" bD={105} anda={entra < 1 ? 1 : 0} /></g>
    {f >= ca && N(9).map((i) => { const t = ((f - ca) / 24 + i / 9) % 1, a = -3 + (i / 8) * 2.9, x = 540 + Math.cos(a) * t * 640, y = 900 + sen(a) * t * 380 + t * t * 500;
      return i % 3 === 0 ? <Estrela key={i} x={x} y={y} r={f * 14} /> : <g key={i} transform={`translate(${x},${y}) rotate(${f * 14 + i * 50})`} filter="url(#recorte)">{i % 3 === 1 ? <rect x={-55} y={-40} width={110} height={80} rx={20} fill={VERM} stroke={L} strokeWidth={8} /> : <path d="M-50 -20 h100 l-14 60 h-72z" fill={AZ} stroke={L} strokeWidth={8} />}</g>; })}
    <Tag f={f} em={de} x={650} y={660} t="“ALECRIM DOURADO”" s={38} cor={AM} />
    <Selo f={f} em={ca} x={540} y={1690} t="CAOS" s={90} />
  </Cena>; };
/* 27 t8: alma lavada */
const C27 = ({f}: F) => { const la = m('lavei'), co = m('combinando');
  return <Cena f={f} id="c27a" parede="#bfe6ee">
    {N(14).map((i) => { const t = ((f / 60 + R('b' + i)) % 1); return <circle key={i} cx={R('bx' + i, 60, 1020) + sen(f / 10 + i) * 20} cy={1550 - t * 950} r={R('br' + i, 16, 44)} fill="#fff" opacity={f >= la ? .75 : 0} stroke="#8cc6d8" strokeWidth={5} />; })}
    <P f={f} q={ELA} x={310} y={1670} e={1.3} humor="feliz" bE={40 + sen(f / 2.5) * 20} bD={40 - sen(f / 2.5) * 20} />
    <P f={f} q={MAD} x={800} e={1.05} fase={2} humor="choque" cabeca={sen(f / 6) * 9} />
    <Curativo x={845} y={1060} r={35} /><Curativo x={765} y={1105} r={-30} /><Curativo x={810} y={975} r={10} />
    {N(3).map((i) => <Estrela key={i} x={800 + Math.cos(f / 7 + i * 2.1) * 170} y={850 + sen(f / 7 + i * 2.1) * 50} e={.6} r={f * 8} />)}
    <Selo f={f} em={la} x={340} y={600} t="ALMA LAVADA" s={40} cor={OK} />
    <Tag f={f} em={co} x={760} y={700} t="COMBINOU" s={44} cor={AM} />
  </Cena>; };
/* 28 f1: a fuga */
const C28 = ({f}: F) => { const fu = m('fugiram'), es = m('estado'), pa = m('parentes'), x = ip(f, [fu - 10, at('c28a', 1)], [180, 760]);
  return <Cena f={f} id="c28a" parede="#9fd0ee" chao="#7fae6a" piso={1350}>
    <path d="M-20 1480 H1100" stroke="#8a8f99" strokeWidth={170} /><path d="M0 1480 H1080" stroke={CR} strokeWidth={16} strokeDasharray="80 60" strokeDashoffset={f * 8} />
    <Casa x={940} y={1340} e={.9} cor="#d9a9b8" />
    <g transform={`translate(${x},${1440 + sen(f / 2) * 5})`} filter="url(#recorte)"><rect x={-250} y={-330} width={340} height={300} rx={18} fill={CR} stroke={L} strokeWidth={10} /><path d="M90 -230 H230 L280 -130 V-30 H90z" fill={AZ} stroke={L} strokeWidth={10} />{[[135, '#d49a70'], [212, '#f6d9c8']].map(([cx, pele]: any, i) => <g key={i}><circle cx={cx} cy={-172} r={34} fill={pele} stroke={L} strokeWidth={5} /><path d={`M${cx - 32} -184 q32 -46 64 0`} fill="none" stroke="#120c10" strokeWidth={20} />{i === 1 && <path d={`M${cx + 32} -180 v52`} stroke="#120c10" strokeWidth={14} />}<circle cx={cx - 11} cy={-168} r={4} fill={L} /><circle cx={cx + 11} cy={-168} r={4} fill={L} /></g>)}{[-150, 180].map((cx) => <g key={cx} transform={`translate(${cx},-10) rotate(${f * 22})`}><circle r={62} fill="#2d2a40" stroke={L} strokeWidth={8} /><path d="M-50 0 h100 M0 -50 v100" stroke={CZ} strokeWidth={11} /></g>)}<Txt x={-80} y={-220} s={54}>TCHAU</Txt><Bebe x={-80} y={-110} e={.6} /></g>
    <Tag f={f} em={fu} x={330} y={650} t="FUGIRAM" s={62} cor={VERM} c={CR} />
    <Tag f={f} em={es} x={690} y={820} t="OUTRO ESTADO" s={46} cor={AM} />
    <Selo f={f} em={pa} x={540} y={1690} t="PERTO DOS PARENTES" s={38} cor={AZ} />
  </Cena>; };
/* 29 f2: o medo */
const C29 = ({f}: F) => { const ac = m('achar'), pe = m('perdida'), abre = sm(f, S.c29a + 4, ac);
  return <Cena f={f} id="c29a" parede="#54486b" chao="#3a2f45">
    <g filter="url(#recorte)"><rect x={200} y={640} width={680} height={760} fill="#1f2b4a" stroke={L} strokeWidth={14} /></g>
    <clipPath id="vao"><rect x={207} y={647} width={666} height={746} /></clipPath>
    <g clipPath="url(#vao)"><g transform={`translate(${sen(f / 2) * (f >= pe ? 9 : 3)},0)`}><P f={f} q={MAD} x={540} y={1720} e={1.3} humor="choque" lx={sen(f / 8)} /></g></g>
    <g filter="url(#recorte)"><path d={`M200 640 H${520 - abre * 150} Q${470 - abre * 150} 1000 ${520 - abre * 150} 1400 H200z`} fill={VERM} stroke={L} strokeWidth={9} /><path d={`M880 640 H${560 + abre * 150} Q${610 + abre * 150} 1000 ${560 + abre * 150} 1400 H880z`} fill={VERM} stroke={L} strokeWidth={9} /></g>
    <path d="M380 750 q-20 30 0 44 q20 -14 0 -44z" transform={`translate(0,${(f * 4) % 90})`} fill="#7fc8e8" stroke={L} strokeWidth={4} />
    <Selo f={f} em={pe} x={540} y={1690} t="APAVORADA" s={66} />
  </Cena>; };
/* 30 f3: a fofoca */
const C30 = ({f}: F) => { const fa = m('falando');
  return <Cena f={f} id="c30a" parede="#f4d79a">
    <P f={f} q={PAI} x={540} e={1.15} humor="neutro" bD={140} />
    {[[200, 900], [880, 820], [230, 1330], [860, 1300]].map(([x, y], i) => <g key={i}><Pop f={f} em={S.c30a + 3 + i * 5} x={x} y={y + sen(f / 5 + i) * 12} r={i % 2 ? 12 : -12}><Fone x={0} y={0} e={.8} /></Pop><Bolha f={f} em={fa + i * 5} x={x} y={y - 150} w={190} t="..." s={70} bico={x < 540 ? 1 : -1} /></g>)}
  </Cena>; };
const Bebe = ({x, y, e = 1}: any) => <g transform={`translate(${x},${y}) scale(${e})`} filter="url(#recorte)"><ellipse rx={75} ry={105} fill="#9fd4e8" stroke={L} strokeWidth={8} /><circle cy={-55} r={50} fill="#eabb98" stroke={L} strokeWidth={7} /><circle cx={-16} cy={-60} r={7} fill={L} /><circle cx={16} cy={-60} r={7} fill={L} /></g>;
/* 31 f4: a escolha */
const C31 = ({f}: F) => { const am = m('amo'), es = m('escolhi'), a = f >= es ? ip(f, [es, es + 12, es + 20], [0, 17, 13]) : sen(f / 8) * 2, r = a * Math.PI / 180;
  const ly = 880 - sen(r) * 330, ry = 880 + sen(r) * 330;
  return <Cena f={f} id="c31a" parede="#cfd6e6">
    <g filter="url(#recorte)"><path d="M540 880 V1560 M430 1560 H650" stroke={MD} strokeWidth={36} /><path d={`M210 ${ly} L870 ${ry}`} stroke={L} strokeWidth={26} strokeLinecap="round" /><circle cx={540} cy={880} r={34} fill={AM} stroke={L} strokeWidth={8} />{[[210, ly], [870, ry]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y} L${x - 170} ${y + 380} M${x} ${y} L${x + 170} ${y + 380}`} stroke={L} strokeWidth={8} /><path d={`M${x - 190} ${y + 380} h380 q-40 80 -190 80 q-150 0 -190 -80z`} fill={AM} stroke={L} strokeWidth={9} /></g>)}</g>
    <P f={f} q={IRMA} x={145} y={ly + 390} e={.48} humor="neutro" ly={1} /><P f={f} q={IRMAO} x={280} y={ly + 390} e={.44} fase={2} humor="neutro" ly={1} />
    <P f={f} q={MAD} x={825} y={ry + 390} e={.55} fase={4} humor="feliz" /><Bebe x={970} y={ry + 310} e={.75} />
    <Tag f={f} em={am} x={290} y={660} t="“AMO OS FILHOS”" s={38} />
    <Selo f={f} em={es} x={740} y={690} t="ESCOLHEU ELA" s={42} />
  </Cena>; };
/* 32 f5: o recado */
const C32 = ({f}: F) => { const pa = m('passe'), br = m('brasil'), lg = m('longe2');
  return <Cena f={f} id="c32a" parede="#f4d79a">
    {N(10).map((i) => <path key={i} d="M0 -560 v-240" transform={`translate(540,1200) rotate(${i * 36 + f / 2})`} stroke={CR} strokeWidth={44} strokeLinecap="round" opacity={.6} />)}
    <P f={f} q={MAE} x={860} y={1500} e={1.05} fase={3} humor="feliz" />
    <P f={f} q={ELA} x={540} e={1.38} humor={f >= br ? 'serio' : 'neutro'} bE={70} bD={70} />
    <P f={f} q={IRMA} x={260} e={.98} fase={1} humor="feliz" /><P f={f} q={IRMAO} x={830} y={1640} e={.82} fase={2} humor="feliz" />
    <Selo f={f} em={pa} x={540} y={555} t="LAUDO NÃO É PASSE LIVRE" s={38} />
    <Tag f={f} em={br} x={540} y={1710} t="O BRASIL É GRANDE" s={36} cor={CR} />
    <Tag f={f} em={lg} x={540} y={1825} t="MAS FICA LONGE" s={54} cor={VERM} c={CR} />
  </Cena>; };
/* 33 f6: e você? */
const C33 = ({f}: F) => { const vo = m('voce'), co = m('conta');
  return <Cena f={f} id="c33a" parede="#c9b6e4">
    <P f={f} q={ELA} x={330} e={1.4} humor="feliz" bD={f >= co ? 130 + sen(f / 4) * 12 : 60} lx={sen(f / 20)} />
    <Bolha f={f} em={vo} x={700} y={700} w={600} t="FARIA O MESMO?" s={50} />
    {['SIM!', 'NUNCA', 'DEPENDE'].map((t, i) => <Tag key={t} f={f} em={co + i * 6} x={820} y={1000 + i * 190} t={t} s={48} cor={[OK, VERM, AM][i]} c={i < 2 ? CR : L} />)}
  </Cena>; };

export const CENAS: Record<string, React.FC<F>> = {c1a: C1, c2a: C2, c3a: C3, c4a: C4, c5a: C5, c6a: C6, c7a: C7, c8a: C8, c9a: C9, c10a: C10, c11a: C11, c12a: C12, c13a: C13, c14a: C14, c15a: C15, c16a: C16, c17a: C17, c18a: C18, c19a: C19, c20a: C20, c21a: C21, c22a: C22, c23a: C23, c24a: C24, c25a: C25, c26a: C26, c27a: C27, c28a: C28, c29a: C29, c30a: C30, c31a: C31, c32a: C32, c33a: C33};
