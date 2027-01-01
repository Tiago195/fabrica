// gerado por gera.py (não editar cenas.tsx à mão)
import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {L, VERM, AM, S, FALAS, ip, mola, N, R, Cam, Txt, fonte} from '@estilo/base';
import {duracao} from '@estilo/Pecas';
import {Gente} from '@estilo/Gente';

type F = {f: number};
const sen = Math.sin, cos = Math.cos, abs = Math.abs;
const CR = '#fffaf0', VD = '#2f9e8f', AZ = '#2f6da8', RX = '#7a4f9e', CZ = '#9aa0ad', VERDE = '#cfeeb4', MD = '#a8683f';
const QUEM: any = {
  ele: {roupa: AZ, pele: '#c98e66', cabelo: '#24160f'},
  ela: {roupa: '#e2a62f', pele: '#a86b45', cabelo: '#2a1712', longo: true},
  amiga: {roupa: RX, pele: '#d49a70', cabelo: '#6b3a1e', longo: true},
  amigo: {roupa: VD, pele: '#8a5536', cabelo: '#140d0c'},
  medico: {roupa: '#f3f0ea', pele: '#c98e66', cabelo: '#555', jaleco: true, oculos: true},
  invest: {roupa: '#5b4a3a', pele: '#b9794f', cabelo: '#222', liso: true},
  mae: {roupa: '#8a3b5e', pele: '#a86b45', cabelo: '#9a9aa2', longo: true, oculos: true},
  menino: {roupa: '#555b73', pele: '#d9a47c', cabelo: '#111', liso: true},
};

/* ================= cenários (mundo 1080x1920, sobra para a câmera) ================= */
const Chao = ({cor, y = 1600}: any) => <g filter="url(#recorte)"><rect x={-900} y={y} width={2900} height={1300} fill={cor} stroke={L} strokeWidth={8} /></g>;
const Fundo = ({c}: any) => <rect x={-900} y={-900} width={2900} height={3700} fill={c} />;
const Env = ({t, f}: any) => {
  if (t === 'festa') return <g><Fundo c="#1e2250" />{N(40).map((i) => <circle key={i} cx={R('st' + i, -300, 1400)} cy={R('sy' + i, -200, 900)} r={3 + 3 * abs(sen(f / 7 + i))} fill={CR} />)}
    <g filter="url(#recorte)"><path d="M-200 1000 L120 780 L440 1000 V1600 H-200z" fill="#5a3f6e" stroke={L} strokeWidth={8} />{N(3).map((i) => <rect key={i} x={-120 + i * 180} y={1100} width={120} height={150} fill={(Math.floor(f / 6) + i) % 3 ? AM : '#ff7ac8'} stroke={L} strokeWidth={8} />)}</g>
    {N(3).map((i) => <path key={i} d={`M${200 + i * 340} -100 L${200 + i * 340 + sen(f / 11 + i * 2) * 420 - 130} 1600 h260z`} fill={['#ff4fa0', '#4fd8ff', AM][i]} opacity={.16} />)}
    <path d="M-200 560 Q270 760 540 600 Q810 760 1300 560" fill="none" stroke={CZ} strokeWidth={7} />{N(17).map((i) => <circle key={i} cx={-150 + i * 88} cy={645 + sen(i * 1.3) * 50} r={24} fill={[AM, VERM, VD, '#ff7ac8'][(i + Math.floor(f / 7)) % 4]} />)}
    <Chao cor="#3f6b3f" /><g filter="url(#recorte)"><ellipse cx={850} cy={1750} rx={420} ry={120} fill="#5cc4e8" stroke={CR} strokeWidth={18} /></g>{N(4).map((i) => <path key={i} d={`M${580 + i * 130 + sen(f / 8 + i) * 30} ${1720 + (i % 2) * 60} q40 -28 80 0`} fill="none" stroke={CR} strokeWidth={10} />)}
    {N(30).map((i) => <rect key={i} x={R('cf' + i, -100, 1150)} y={(f * (7 + i % 5) + i * 131) % 1700} width={18} height={30} rx={5} fill={[AM, VERM, VD, '#ff7ac8'][i % 4]} transform={`rotate(${sen(f / 5 + i) * 60} ${R('cf' + i, -100, 1150)} ${(f * (7 + i % 5) + i * 131) % 1700})`} />)}</g>;
  if (t === 'quarto' || t === 'manha') return <g><Fundo c={t === 'manha' ? '#ffd9a0' : '#46518a'} />{N(24).map((i) => <circle key={i} cx={(i % 6) * 240 - 100} cy={Math.floor(i / 6) * 240 + 140} r={13} fill="#fff" opacity={.14} />)}
    <g filter="url(#recorte)"><rect x={60} y={560} width={330} height={400} fill={t === 'manha' ? '#a9dcf2' : '#1b2145'} stroke={CR} strokeWidth={22} /><circle cx={290} cy={t === 'manha' ? 860 - sm(f % 900, 0, 60) * 180 : 660} r={55} fill={t === 'manha' ? AM : CR} /><path d="M225 560 V960 M60 760 H390" stroke={CR} strokeWidth={14} /></g>
    <g filter="url(#recorte)"><circle cx={860} cy={640} r={110} fill={CR} stroke={L} strokeWidth={12} /><path d="M860 640 V570" stroke={L} strokeWidth={14} strokeLinecap="round" transform={`rotate(${f * 2} 860 640)`} /><path d="M860 640 H930" stroke={VERM} strokeWidth={9} strokeLinecap="round" transform={`rotate(${f * 12} 860 640)`} />
      <path d="M700 1330 h480 v200 h-480z" fill="#6d7fc4" stroke={L} strokeWidth={9} /><path d="M700 1240 h480 v110 h-480z" fill={CR} stroke={L} strokeWidth={9} /></g><Chao cor={MD} /></g>;
  if (t === 'hosp') return <g><Fundo c="#bfe3d6" />{N(9).map((i) => <path key={i} d={`M${-220 + i * 85} 300 q${40 + sen(f / 18 + i) * 12} 650 0 1300`} stroke="#93cdbb" strokeWidth={62} fill="none" strokeLinecap="round" />)}
    <g filter="url(#recorte)"><rect x={640} y={520} width={420} height={260} rx={24} fill="#122a30" stroke={CR} strokeWidth={16} /><path d={'M665 660 ' + N(20).map((i) => { const k = (i + Math.floor(f / 2)) % 10; return `L${665 + i * 19.5} ${660 - (k === 3 ? 90 : k === 4 ? -45 : 0)}`; }).join(' ')} fill="none" stroke="#6dffa8" strokeWidth={9} />
      <circle cx={190} cy={640} r={95} fill={CR} stroke={VD} strokeWidth={13} /><path d="M172 585 h36 v37 h37 v36 h-37 v37 h-36 v-37 h-37 v-36 h37z" fill={VD} />
      <path d="M990 1600 V860 M945 870 h95" stroke={L} strokeWidth={14} /><path d="M915 885 h55 v110 q-28 30 -55 0z" fill="#e6f6fb" stroke={L} strokeWidth={7} /></g><circle cx={942} cy={1030 + (f * 6) % 120} r={9} fill="#7fc8e8" /><Chao cor="#d7c7b0" /></g>;
  if (t === 'rua') return <g><Fundo c="#18203f" />{N(11).map((i) => { const x = ((i * 260 - f * 16) % 2860 + 2860) % 2860 - 800, h = 350 + R('p' + i, 0, 500); return <g key={i}><rect x={x} y={1450 - h} width={220} height={h} fill="#323c6e" stroke={L} strokeWidth={6} />{N(8).map((j) => <rect key={j} x={x + 35 + (j % 2) * 100} y={1450 - h + 40 + Math.floor(j / 2) * 90} width={50} height={55} fill={(i + j) % 3 ? AM : '#1b2145'} />)}</g>; })}
    <Chao cor="#2b2b38" y={1450} />{N(9).map((i) => <rect key={i} x={((i * 300 - f * 42) % 2700 + 2700) % 2700 - 800} y={1640} width={170} height={26} fill={AM} />)}</g>;
  if (t === 'deleg') return <g><Fundo c="#d9bd8a" /><g filter="url(#recorte)"><rect x={90} y={420} width={900} height={640} rx={18} fill="#a9743f" stroke={L} strokeWidth={12} />{[[250, 600, -8], [540, 640, 5], [830, 590, -4], [350, 890, 6], [720, 900, -7]].map(([x, y, a], i) => <g key={i} transform={`translate(${x},${y + sen(f / 10 + i) * 6}) rotate(${a})`}><rect x={-95} y={-115} width={190} height={230} fill={CR} stroke={L} strokeWidth={6} /><circle cy={-115} r={18} fill={VERM} /><Txt y={10} s={110} c={CZ}>?</Txt></g>)}<path d="M250 600 L540 640 L830 590 M350 890 L540 640 L720 900" stroke={VERM} strokeWidth={7} fill="none" /></g><Chao cor="#6b4630" /></g>;
  const cores: any = {roxo: ['#4b3d6e', '#5d4d86'], verm: ['#9e2f2a', '#b8423a'], azul: ['#213a6b', '#2e4d8a'], preto: ['#171426', '#242038'], amar: ['#e8a93a', '#f2bd46'], verde: ['#2f7d6b', '#3b937f'], lilas: ['#b49bd6', '#c6b0e4']};
  const [a, b] = cores[t] ?? cores.roxo;
  return <g><Fundo c={a} />{N(18).map((i) => <path key={i} d="M0 0 L-130 -1900 H130z" fill={b} transform={`translate(540,960) rotate(${i * 20 + f * .9})`} />)}<Chao cor="rgba(0,0,0,.25)" /></g>;
};
const sm = (f: number, a: number, b: number) => ip(f, [a, b], [0, 1], Easing.inOut(Easing.quad));

/* ================= atores ================= */
const Fone = ({x, y, r = 0, e = 1, tela = '#8fd8dc'}: any) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${e})`} filter="url(#recorte)"><rect x={-55} y={-100} width={110} height={200} rx={22} fill="#2d2a40" stroke={L} strokeWidth={7} /><rect x={-43} y={-80} width={86} height={150} rx={8} fill={tela} /></g>;
const Gota = ({x, y, e = 1}: any) => <path transform={`translate(${x},${y}) scale(${e})`} d="M0 -30 C14 -6 22 4 22 16 C22 30 12 38 0 38 C-12 38 -22 30 -22 16 C-22 4 -14 -6 0 -30z" fill="#7fc8e8" stroke={L} strokeWidth={5} />;
/* a = {q, x, y, e, h (humor), p (pose), ate (x final se anda), chora} ; f = quadros desde o corte */
const Ator = ({a, f, g}: any) => { const q = QUEM[a.q], e = a.e ?? 1, p = a.p ?? 'fala', fase = (a.x % 7), y = a.y ?? 1620;
  const x = a.ate !== undefined ? ip(f, [0, a.dur ?? 55], [a.x, a.ate]) : a.x, anda = a.ate !== undefined && f < (a.dur ?? 55);
  let bE = 12, bD = 12, cab = sen(g / 17 + fase) * 4, h = a.h ?? 'neutro';
  if (p === 'fala') { bE = 30 + sen(g / 5 + fase) * 30; bD = 55 + sen(g / 4) * 40; cab = sen(g / 8) * 5; }
  if (p === 'alto') { bE = 155 + sen(g / 3) * 14; bD = 155 - sen(g / 3) * 14; }
  if (p === 'aponta') { bD = 92 + sen(g / 3) * 5; bE = 25; cab = -5; }
  if (p === 'apontaE') { bE = 92 + sen(g / 3) * 5; bD = 25; cab = 5; }
  if (p === 'abre') { bE = 70 + sen(g / 6) * 10; bD = 70 - sen(g / 6) * 10; }
  if (p === 'baixo') { bE = 4; bD = 4; cab = 13 + sen(g / 12) * 3; }
  if (p === 'nao') cab = sen(g / 2.6) * 13;
  if (p === 'fone') { bD = 35; bE = 30 + sen(g / 5) * 25; }
  if (p === 'danca') { bE = 110 + sen(g / 3 + fase) * 60; bD = 110 - sen(g / 3 + fase) * 60; cab = sen(g / 4 + fase) * 12; }
  if (p === 'cama') { bE = 20 + sen(g / 7) * 14; bD = 25 + sen(g / 6) * 18; }
  if (anda) { bE = 25 + sen(g / 3) * 30; bD = 25 - sen(g / 3) * 30; }
  const pulo = anda ? abs(sen(g / 3)) * 32 : p === 'danca' ? abs(sen(g / 4 + fase)) * 55 : sen(g / 10 + fase) * 5;
  const rot = anda ? sen(g / 3) * 4 : p === 'danca' ? sen(g / 6 + fase) * 7 : p === 'baixo' ? sen(g / 14) * 1.5 : sen(g / 19 + fase) * 1.2;
  const cama = p === 'cama';
  return <g>
    {cama && <g filter="url(#recorte)"><rect x={x - 300 * e} y={y - 620 * e} width={600 * e} height={600 * e} rx={50} fill="#dfe8ee" stroke={L} strokeWidth={9} /><rect x={x - 230 * e} y={y - 560 * e} width={460 * e} height={260 * e} rx={110} fill={CR} stroke={L} strokeWidth={7} /></g>}
    <g transform={`rotate(${rot} ${x} ${y})`}><Gente {...q} x={x} y={y - pulo} e={e} humor={h} bE={bE} bD={bD} cabeca={cab} lx={a.lx ?? 0} ly={p === 'baixo' || p === 'fone' ? .7 : 0} pisca={(g + fase * 13) % 62 < 4} barriga={p === 'fone' ? <g><Fone x={188} y={-256} r={-14} e={.72} tela={VERDE} /><circle cx={158} cy={-222} r={25} fill={q.pele} /></g> : undefined} /></g>
    {a.chora && N(6).map((i) => <Gota key={i} x={x + (i % 2 ? 1 : -1) * (46 + (i % 3) * 10) * e} y={y - 505 * e + ((g * 7 + i * 41) % 190) * e} e={e * .75} />)}
    {cama && <g filter="url(#recorte)"><path d={`M${x - 320 * e} ${y - 235 * e} Q${x} ${y - 285 * e - sen(g / 9) * 8} ${x + 320 * e} ${y - 235 * e} V${y + 70} H${x - 320 * e}z`} fill="#7fb7d6" stroke={L} strokeWidth={9} /><path d={`M${x - 320 * e} ${y - 180 * e} H${x + 320 * e}`} stroke={CR} strokeWidth={22} /></g>}
  </g>; };

/* ================= objetos ================= */
const Coracao = ({f, x, y, e = 1, racha = 0}: any) => <g transform={`translate(${x},${y}) scale(${e * (1 + sen(f / 4) * .07)})`} filter="url(#recorte)">{[-1, 1].map((l) => <path key={l} transform={`translate(${l * racha * 60},${racha * 25}) rotate(${l * racha * 22})`} d={l < 0 ? 'M0 90 C-60 50 -120 0 -110 -55 C-100 -105 -35 -115 0 -60 L-22 -20 L18 20 L-14 55z' : 'M0 90 C60 50 120 0 110 -55 C100 -105 35 -115 0 -60 L-22 -20 L18 20 L-14 55z'} fill={VERM} stroke={racha ? L : VERM} strokeWidth={8} strokeLinejoin="round" />)}</g>;
const Nuvem = ({f, x, y, e = 1}: any) => <g transform={`translate(${x + sen(f / 12) * 25},${y}) scale(${e})`}>{N(11).map((i) => <Gota key={i} x={-150 + i * 30} y={60 + ((f * 14 + i * 53) % 420)} e={.55} />)}<g filter="url(#recorte)">{[[-90, 10, 62], [-20, -30, 82], [70, -5, 70], [130, 25, 45], [0, 30, 75]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="#6d6a80" />)}</g></g>;
const Raio = ({x, y, e = 1, r = 0}: any) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${e})`} filter="url(#recorte)"><path d="M10 -80 L-40 10 H-5 L-20 80 L45 -18 H8 L35 -80z" fill={AM} stroke={L} strokeWidth={8} strokeLinejoin="round" /></g>;
const Foto = ({f, x, y, r, e = 1, i}: any) => <g transform={`translate(${x},${y + sen(f / 7 + i) * 26}) rotate(${r + sen(f / 11 + i) * 8}) scale(${e})`} filter="url(#recorte)"><rect x={-85} y={-100} width={170} height={200} fill={CR} stroke={L} strokeWidth={8} /><rect x={-66} y={-82} width={132} height={125} fill="#2d2a40" /><Txt y={10} s={90} c={CR}>?</Txt></g>;
const Selo = ({f, em, x, y, t, s = 60, cor = VERM, r = -6}: any) => { if (f < em) return null; const k = ip(f, [em, em + 5], [2, 1], Easing.in(Easing.quad)), LG = t.length * s * .76 + 60;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${k})`} filter="url(#recorte)"><rect x={-LG / 2} y={-s} width={LG} height={s * 2} rx={14} fill={CR} stroke={cor} strokeWidth={11} /><Txt y={s * .36} s={s} c={cor}>{t}</Txt></g>; };
const Carro = ({f, x, y, amb}: any) => <g transform={`translate(${x},${y + abs(sen(f / 2)) * 8})`} filter="url(#recorte)">{amb ? <><path d="M-300 -180 H140 L300 -20 V130 H-300z" fill={CR} stroke={L} strokeWidth={11} /><path d="M-140 -105 h60 v60 h60 v60 h-60 v60 h-60 v-60 h-60 v-60 h60z" fill={VERM} /><rect x={-80} y={-250} width={120} height={65} rx={18} fill={f % 12 < 6 ? VERM : AZ} stroke={L} strokeWidth={9} /><circle cx={-20} cy={-220} r={190} fill={f % 12 < 6 ? VERM : AZ} opacity={.25} /></> : <path d="M-300 70 V-40 L-170 -60 L-90 -180 H130 L220 -60 L310 -30 V70z" fill="#3a4468" stroke={L} strokeWidth={11} />}{[-170, 170].map((w) => <g key={w} transform={`translate(${w},${amb ? 140 : 80}) rotate(${f * 24})`}><circle r={72} fill="#2d2a40" stroke={L} strokeWidth={10} /><path d="M-55 0 h110 M0 -55 v110" stroke={CZ} strokeWidth={14} /></g>)}</g>;
/* objetos por nome; ficam no mundo, em volta de (x,y) */
const Obj = ({t, f, x = 540, y = 700}: any) => { const pop = mola(f, 3);
  switch (t) {
    case 'coracao': return <g transform={`translate(${x},${y}) scale(${pop})`}><Coracao f={f} x={0} y={0} e={1.3} /></g>;
    case 'racha': return <g transform={`translate(${x},${y}) scale(${pop})`}><Coracao f={f} x={0} y={0} e={1.4} racha={sm(f, 8, 20)} /></g>;
    case 'chuva': return <Nuvem f={f} x={x} y={y - 60} e={1.2 * pop} />;
    case 'raios': return <>{[[-190, 0, -12], [200, -30, 14], [20, -150, 30]].map(([a, b, r], i) => <Raio key={i} x={x + a + sen(f * 1.7 + i) * 9} y={y + b} r={r + sen(f / 3 + i) * 9} e={mola(f, 2 + i * 4) * 1.5} />)}</>;
    case 'duvida': return <>{[[-200, 20], [0, -110], [200, 30]].map(([a, b], i) => <g key={i} transform={`translate(${x + a},${y + b + sen(f / 6 + i) * 30}) rotate(${sen(f / 8 + i) * 18}) scale(${mola(f, 2 + i * 6)})`} filter="url(#recorte)"><circle r={80} fill={CR} stroke={L} strokeWidth={9} /><Txt y={42} s={120} c={VERM}>?</Txt></g>)}</>;
    case 'fotos': return <>{[[-330, 40, -14], [-160, -190, 9], [180, -170, -8], [340, 70, 13]].map(([a, b, r], i) => <Foto key={i} f={f} i={i} x={x + a} y={y + b} r={r} e={mola(f, i * 7)} />)}</>;
    case 'tonto': return <>{N(7).map((i) => <path key={i} transform={`translate(${x + cos(f / 6 + i * .9) * 270},${y + sen(f / 6 + i * .9) * 100}) scale(1.6) rotate(${f * 9})`} d="M0 -34 L9 -11 L34 -10 L15 6 L21 30 L0 16 L-21 30 L-15 6 L-34 -10 L-9 -11z" fill={AM} stroke={L} strokeWidth={6} />)}</>;
    case 'cruz': return <g transform={`translate(${x},${y}) scale(${pop * (1 + sen(f / 4) * .07)})`} filter="url(#recorte)"><circle r={120} fill={CR} stroke={VD} strokeWidth={14} /><path d="M-26 -76 h52 v50 h50 v52 h-50 v50 h-52 v-50 h-50 v-52 h50z" fill={VD} /></g>;
    case 'relogio': return <g transform={`translate(${x},${y}) scale(${pop})`} filter="url(#recorte)"><circle r={200} fill={CR} stroke={L} strokeWidth={18} />{N(12).map((i) => <path key={i} d="M0 -165 v26" stroke={L} strokeWidth={12} transform={`rotate(${i * 30})`} />)}<path d="M0 0 V-100" stroke={L} strokeWidth={24} strokeLinecap="round" transform={`rotate(${270 + f * .9})`} /><path d="M0 0 V-150" stroke={VERM} strokeWidth={14} strokeLinecap="round" transform={`rotate(${f * 14})`} /></g>;
    case 'notif': return <>{N(6).map((i) => f > i * 6 && <g key={i} transform={`translate(${x + (i % 2 ? 230 : -230)},${y - 330 + i * 130}) scale(${mola(f, i * 6)}) rotate(${i % 2 ? 4 : -4})`} filter="url(#recorte)"><rect x={-180} y={-55} width={360} height={110} rx={28} fill={CR} stroke={L} strokeWidth={7} /><circle cx={-125} r={28} fill="#e2a62f" /><path d="M-75 -15 H130 M-75 18 H70" stroke={L} strokeWidth={13} strokeLinecap="round" /></g>)}</>;
    case 'lista': return <g transform={`translate(${x},${y}) scale(${pop}) rotate(${sen(f / 9) * 3})`} filter="url(#recorte)"><rect x={-170} y={-210} width={340} height={420} rx={20} fill={CR} stroke={L} strokeWidth={11} />{N(5).map((i) => f > 5 + i * 9 && <g key={i} transform={`translate(0,${-140 + i * 72})`}><circle cx={-105} r={26} fill={VD} stroke={L} strokeWidth={6} /><path d="M-55 0 H110" stroke={L} strokeWidth={17} strokeLinecap="round" /></g>)}</g>;
    case 'nao': return <g transform={`translate(${x},${y}) scale(${pop}) rotate(${sen(f / 5) * 8})`} filter="url(#recorte)"><circle r={130} fill={CR} stroke={VERM} strokeWidth={34} /><path d="M-90 -90 L90 90" stroke={VERM} strokeWidth={34} /></g>;
    case 'exclama': return <g transform={`translate(${x},${y}) scale(${pop * (1 + sen(f / 3) * .1)})`} filter="url(#recorte)"><path d="M0 -170 L180 140 H-180z" fill={AM} stroke={L} strokeWidth={14} strokeLinejoin="round" /><Txt y={100} s={200}>!</Txt></g>;
    case 'voucher': return <g transform={`translate(${ip(f, [0, 12], [x + 900, x])},${y}) rotate(${-7 + sen(f / 6) * 5})`} filter="url(#recorte)"><rect x={-260} y={-150} width={520} height={300} rx={30} fill="#1d1a2b" stroke={CR} strokeWidth={11} /><Txt y={-40} s={70} c={CR}>VOUCHER</Txt><Txt y={70} s={90} c={VERDE}>UBER</Txt></g>;
    case 'ligando': return <g>{N(3).map((i) => { const k = ((f + i * 9) % 27) / 27; return <circle key={i} cx={x} cy={y} r={80 + k * 230} fill="none" stroke={CR} strokeWidth={18} opacity={1 - k} />; })}</g>;
    default: return null;
  } };

/* ================= montagens especiais (o mundo inteiro) ================= */
const Meta = ({t, f, g}: any) => {
  const ele = (o: any) => <Ator f={f} g={g} a={{q: 'ele', ...o}} />, ela = (o: any) => <Ator f={f} g={g} a={{q: 'ela', ...o}} />;
  if (t === 'ponte') { const d = sm(f, 6, 40) * 100; return <g><Env t="azul" f={g} />
    {[-1, 1].map((l) => <g key={l} transform={`translate(${l * d},${sm(f, 6, 40) * 40 * l}) rotate(${l * sm(f, 6, 40) * 4} ${540 + l * 300} 1400)`}><g filter="url(#recorte)"><path d={l < 0 ? 'M-100 1350 H540 L500 1420 L545 1480 L510 1560 H-100z' : 'M1180 1350 H540 L500 1420 L545 1480 L510 1560 H1180z'} fill={MD} stroke={L} strokeWidth={11} /></g>{l < 0 ? ele({x: 300, y: 1355, h: 'serio', p: 'baixo', lx: 1}) : ela({x: 780, y: 1355, h: 'choque', p: 'alto', lx: -1})}</g>)}
    <Coracao f={g} x={540} y={700} e={1.2} racha={sm(f, 10, 30)} /></g>; }
  if (t === 'muro') { const alt = sm(f, 4, 34) * 9; return <g><Env t="roxo" f={g} />{ele({x: 260, h: 'serio', p: 'nao', lx: 1})}{ela({x: 820, h: 'choque', p: 'alto', lx: -1, chora: true})}
    <g filter="url(#recorte)">{N(36).map((i) => { const lin = Math.floor(i / 4), col = i % 4; if (lin >= alt) return null; return <rect key={i} x={400 + col * 72 - (lin % 2) * 36} y={1540 - lin * 82} width={70} height={78} fill={(lin + col) % 2 ? '#b4552f' : '#c96a3f'} stroke={L} strokeWidth={6} />; })}</g></g>; }
  if (t === 'corda') { const p = sen(g / 7) * 70; return <g><Env t="verm" f={g} />{ele({x: 180 + p * .4, h: 'frio', p: 'aponta', e: .95})}{ela({x: 900 + p * .4, h: 'choque', p: 'apontaE', e: .95})}<path d={`M270 ${1240} Q540 ${1290 - abs(p)} 810 1240`} fill="none" stroke="#e8c86a" strokeWidth={24} strokeLinecap="round" /><Coracao f={g} x={540 + p} y={1240} e={1.25} racha={sm(f, 24, 44)} /></g>; }
  if (t === 'balanca') { const a = sen(g / 9) * 12; const px = (l: number) => 540 + l * 330 * cos(a * Math.PI / 180), py = (l: number) => 780 + l * 330 * sen(a * Math.PI / 180); return <g><Env t="lilas" f={g} />
    <g filter="url(#recorte)"><path d={`M${px(-1)} ${py(-1)} L${px(1)} ${py(1)}`} stroke={L} strokeWidth={34} strokeLinecap="round" /><path d="M540 780 V1500 M400 1500 H680" stroke={L} strokeWidth={34} strokeLinecap="round" /><circle cx={540} cy={780} r={40} fill={AM} stroke={L} strokeWidth={9} /></g>
    {[-1, 1].map((l) => <g key={l}><path d={`M${px(l)} ${py(l)} l-140 320 M${px(l)} ${py(l)} l140 320`} stroke={L} strokeWidth={8} /><ellipse cx={px(l)} cy={py(l) + 320} rx={170} ry={34} fill={AM} stroke={L} strokeWidth={9} />{l < 0 ? <Coracao f={g} x={px(l)} y={py(l) + 210} /> : <Coracao f={g} x={px(l)} y={py(l) + 210} racha={1} />}</g>)}
    <Selo f={f} em={4} x={230} y={560} t="AJUDAR" cor={VD} s={58} /><Selo f={f} em={16} x={830} y={560} t="TERMINAR" s={52} r={6} />
    {ele({x: 540, y: 1840, h: 'serio', p: 'nao', e: .85})}</g>; }
  if (t === 'amigos') return <g><Env t="roxo" f={g} />{ele({x: 540, y: 1600, h: 'choque', p: 'alto'})}{[['amigo', 130, -340, 'aponta', 0], ['amiga', 950, 1420, 'apontaE', 8]].map(([q, x, ini, p, em]: any, i) => <Ator key={i} f={f} g={g} a={{q, x: i ? 1500 : -400, ate: i ? 880 : 200, dur: 12 + em, h: 'serio', p, y: 1650, e: .95}} />)}
    <Selo f={f} em={14} x={270} y={640} t="TERMINA!" s={62} /><Selo f={f} em={24} x={820} y={760} t="TERMINA!" s={62} r={7} /><Selo f={f} em={34} x={540} y={520} t="TERMINA LOGO!" s={54} /></g>;
  if (t === 'uber') return <g transform="translate(0,-200)"><Env t="rua" f={g} /><Carro f={g} x={ip(f, [0, 20], [-400, 540])} y={1440} /><Obj t="voucher" f={f} x={540} y={720} /></g>;
  if (t === 'ambul') return <g transform="translate(0,-330)"><Env t="rua" f={g} /><Carro f={g} x={ip(f, [0, 30], [-300, 540]) + sen(g / 5) * 20} y={1360} amb /></g>;
  if (t === 'enquete') { const v = Math.floor(g / 16) % 2; return <g><Fundo c="#1d1a2b" />
    <rect x={-900} y={-900} width={1440} height={3700} fill="#c0392b" /><rect x={540} y={-900} width={1440} height={3700} fill="#2f8f5b" />
    {[['TERMINA', 320, 0], ['FICA', 760, 1]].map(([t_, x, i]: any) => <g key={i} transform={`translate(${x},640) scale(${mola(f, 2 + i * 8) * (v === i ? 1.04 : .9)}) rotate(${i ? 4 : -4})`} filter="url(#recorte)"><rect x={-200} y={-200} width={400} height={400} rx={48} fill={CR} stroke={L} strokeWidth={14} /><Coracao f={g} x={0} y={-50} e={1.1} racha={i ? 0 : 1} /><Txt y={155} s={t_ === 'FICA' ? 96 : 66}>{t_}</Txt></g>)}
    {ele({x: 540, y: 1780, e: 1.15, h: 'choque', p: 'abre', lx: v ? 1 : -1})}</g>; }
  return null;
};

/* tela de celular em primeira pessoa: a conversa chegando */
const Tela = ({f, g, q}: any) => { const meu = q === 'ele';
  return <g><Env t={meu ? 'azul' : 'verde'} f={g} /><g filter="url(#recorte)"><rect x={170} y={180} width={740} height={1560} rx={90} fill="#2d2a40" stroke={L} strokeWidth={14} /><rect x={205} y={270} width={670} height={1390} rx={36} fill="#efe6d6" /></g>
    <rect x={205} y={270} width={670} height={170} rx={36} fill="#2f7d6b" /><circle cx={300} cy={355} r={58} fill={QUEM[meu ? 'ela' : 'ele'].roupa} stroke={CR} strokeWidth={8} /><Txt x={390} y={378} s={62} c={CR} a="start">{meu ? 'ELA' : 'ELE'}</Txt>
    {N(7).map((i) => { const y = 560 + i * 165 - Math.min(f, 40) * 3, m = i % 2 === 0; return f > i * 4 - 12 && <g key={i} transform={`translate(${m ? 250 : 830 - 420},${y}) scale(${mola(f + 12, i * 4)})`}><rect width={420} height={125} rx={40} fill={m ? CR : VERDE} stroke={L} strokeWidth={6} /><path d={`M40 48 H${300 + (i * 47) % 90} M40 88 H${160 + (i * 83) % 190}`} stroke={CZ} strokeWidth={18} strokeLinecap="round" /></g>; })}
    <g transform="translate(260,1530)"><rect width={230} height={95} rx={46} fill={CR} stroke={L} strokeWidth={6} />{N(3).map((i) => <circle key={i} cx={65 + i * 52} cy={48 - abs(sen(g / 4 + i)) * 22} r={16} fill={CZ} />)}</g>
    <g filter="url(#recorte)"><ellipse cx={ip(f, [0, 14], [1300, 930])} cy={1500 + sen(g / 4) * 22} rx={105} ry={150} fill={QUEM[q].pele} stroke={L} strokeWidth={9} transform={`rotate(-30 930 1500)`} /></g></g>;
};

/* ================= planos e câmera ================= */
/* plano: {env, a: atores, o: [objeto, x, y], m: montagem, tela: quem, cam: tipo, alvo: índice do ator, selo} */
const camera = (p: any, i: number) => {
  const a = p.a?.[p.alvo ?? 0], e = a?.e ?? 1, y = a?.y ?? 1620, x = a ? (a.ate ?? a.x) : 540;
  const lado = i % 2 ? 1 : -1;
  switch (p.cam) {
    case 'olhos': return {x, y: y - 525 * e, z: [3.0 / e, 3.4 / e], r: [lado * 3, 0], ay: 690};
    case 'rosto': return {x, y: y - 520 * e, z: [2.0 / e, 2.3 / e], r: [lado * 4, lado * 1], ay: 700};
    case 'busto': return {x: x + lado * 20, y: y - 440 * e, z: [1.6 / e, 1.78 / e], r: [-lado * 2, 0], ay: 760};
    case 'baixo': return {x, y: y - 420 * e, z: [1.75 / e, 1.5 / e], r: [lado * 7, lado * 4], ay: 740};
    case 'corpo': return {x, y: y - 390 * e, z: [1.12, 1.32], r: [0, lado * 2], ay: 880};
    case 'pan': return {x: 540 - lado * 100, x2: 540 + lado * 100, y: 1130, z: [1.22, 1.22], r: [0, 0], ay: 900};
    case 'sobe': return {x: 540, y: 1260, y2: 1080, z: [1.6, 1.4], r: [0, 0], ay: 660};
    case 'zoomout': return {x: 540, y: 1000, z: [1.55, 1.02], r: [lado * 6, 0], ay: 960};
    default: return {x: 540, y: 1000, z: [1.0, 1.16], r: [-lado * 2, lado], ay: 960};
  }
};
const Mundo = ({p, i, f, g, d}: any) => { const c = camera(p, i), k = ip(f, [0, d], [0, 1]), soco = 1 + .22 * Math.exp(-f / 2.6);
  const z = ip(k, [0, 1], c.z) * soco, r = ip(k, [0, 1], c.r), x = c.x2 !== undefined ? ip(f, [0, d], [c.x, c.x2], Easing.inOut(Easing.quad)) : c.x, y = c.y2 !== undefined ? ip(f, [0, d], [c.y, c.y2], Easing.inOut(Easing.quad)) : c.y;
  const chicote = (i % 2 ? 1 : -1) * 260 * Math.exp(-f / 1.6);
  return <g transform={`translate(${540 + chicote + sen(g / 13) * 7},${c.ay + cos(g / 17) * 7}) scale(${z}) rotate(${r}) translate(${-x},${-y})`}>
    {p.m ? <Meta t={p.m} f={f} g={g} /> : p.tela ? <Tela f={f} g={g} q={p.tela} /> : <>
      <Env t={p.env} f={g} />
      {p.a?.map((a: any, j: number) => <Ator key={j} a={a} f={f} g={g} />)}
    </>}
  </g>; };

/* ================= legenda: grande, palavra por palavra, batendo ================= */
/* objeto e carimbo em coordenada de tela: sempre visíveis, acima da cabeça */
const Topo = ({p, f}: any) => { const perto = p.cam === 'rosto' || p.cam === 'olhos', x = p.o ? 540 + (p.o[1] - 540) * .6 : 540, y = perto ? 270 : 370, e = perto ? .72 : .9;
  return <g>{p.o && <g transform={`translate(${x},${y}) scale(${e}) translate(${-x},${-y})`}><Obj t={p.o[0]} f={f} x={x} y={y} /></g>}
    {p.selo && <Selo f={f} em={5} x={p.selo[1]} y={p.o ? 620 : perto ? 250 : 400} t={p.selo[0]} s={p.selo[3] ?? 58} cor={p.selo[4] ?? VERM} />}</g>; };
const textoDe = (id: string) => (FALAS.find((l) => l.id === id) as any)?.g.flatMap((g: any) => g.p) ?? [];
const FORTE = /(PIII|hospital|internad|internou|terminar|termina|fica|traiu|Traição|denúncia|ódio|medo|culpa|vítima|perdoa|ambulância|exame|verdade|odeio|nada|puto|puta|quebra|188)/i;
const grupos = (p: any[]) => { const G: any[][] = [[]]; for (const w of p) { const a = G[G.length - 1], n = a.reduce((s, x) => s + x.t.length + 1, 0); if (a.length && (a.length >= 4 || n + w.t.length > 19 || /[.?!:,]$/.test(a[a.length - 1].t))) G.push([]); G[G.length - 1].push(w); } return G; };
const Legenda = ({f, p, q}: any) => { const G = grupos(p); let g = 0; G.forEach((c, i) => { if (f >= c[0].em - 2) g = i; });
  const c = G[g], ditas = c.filter((w) => f >= w.em - 2), ult = ditas.length ? ditas[ditas.length - 1] : c[0];
  const total = c.map((w) => w.t).join(' ').length, linhas: any[][] = [[]]; for (const w of c) { const l = linhas[linhas.length - 1], n = l.reduce((s, x) => s + x.t.length + 1, 0); if (l.length && total > 11 && n + w.t.length > Math.max(10, Math.ceil(total / 2) + 1)) linhas.push([]); linhas[linhas.length - 1].push(w); }
  const maior = Math.max(...linhas.map((l) => l.map((w) => w.t).join(' ').length)), s = Math.min(112, 900 / (Math.max(maior, 4) * .74));
  const h = linhas.length * s * 1.14 + 70, larg = Math.min(1020, maior * s * .76 + 110), bate = 1 + .16 * Math.exp(-Math.max(0, f - ult.em + 2) / 2.2), entra = .55 + .45 * mola(f, c[0].em - 2);
  const nar = q === 'nar';
  return <g transform={`translate(540,1480) rotate(${(g % 2 ? 2.2 : -2.2)}) scale(${bate * entra})`}>
    {!nar && <g filter="url(#recorte)"><path d={`M${q === 'ele' ? -160 : 100} ${-h / 2 + 8} l${q === 'ele' ? -30 : 90} -80 l70 80z`} fill={q === 'ele' ? VERDE : CR} stroke={L} strokeWidth={9} /><rect x={-larg / 2} y={-h / 2} width={larg} height={h} rx={48} fill={q === 'ele' ? VERDE : CR} stroke={L} strokeWidth={11} />
      <g transform={`translate(${q === 'ele' ? -larg / 2 + 90 : larg / 2 - 90},${-h / 2 - 8}) rotate(-6)`}><rect x={-75} y={-36} width={150} height={72} rx={18} fill={q === 'ele' ? AZ : '#e2a62f'} stroke={L} strokeWidth={7} /><Txt y={17} s={46} c={CR}>{q === 'ele' ? 'ELE' : 'ELA'}</Txt></g></g>}
    {linhas.map((l, i) => <text key={g + '-' + i} x={0} y={-h / 2 + 35 + s * .88 + i * s * 1.14} fontSize={s} textAnchor="middle" style={{...fonte, paintOrder: 'stroke'}} stroke={nar ? L : 'none'} strokeWidth={nar ? s * .22 : 0} strokeLinejoin="round" xmlSpace="preserve">{l.map((w: any, j: number) => { const forte = FORTE.test(w.t), agora = w === ult; return <tspan key={j} opacity={f >= w.em - 2 ? 1 : 0} fill={nar ? (agora ? AM : forte ? '#ff6b55' : CR) : forte ? VERM : agora ? '#1f5fa8' : L}>{(j ? ' ' : '') + w.t}</tspan>; })}</text>)}
  </g>; };

/* ================= cena de uma fala ================= */
const Filme1 = ({f, id, fala, q, planos}: any) => { const p = textoDe(fala), em = S[id], D = duracao(S, id);
  const marcados = planos.every((x: any) => x.w !== undefined);
  const n = marcados ? planos.length : Math.max(D >= 36 && planos.length > 1 ? 2 : 1, Math.min(planos.length + 2, Math.round(D / 62)));
  const cortes = N(n).map((i) => { if (!i) return em; if (marcados) return Math.round(p[planos[i].w].em - 2); const alvo = em + D * i / n; const w = p.reduce((m: any, x: any) => abs(x.em - alvo) < abs(m.em - alvo) ? x : m, p[0]); return Math.round(w.em - 2); });
  let i = n - 1; while (i > 0 && f < cortes[i]) i--;
  const ini = cortes[i], d = (i + 1 < n ? cortes[i + 1] : em + D) - ini, plano = planos[i % planos.length], idx = parseInt(id.slice(1)) + i;
  /* tremor nas palavras fortes */
  let treme = 0; p.forEach((w: any) => { const k = f - w.em; if (k >= 0 && k < 12 && FORTE.test(w.t)) treme = Math.max(treme, 22 * Math.exp(-k / 3.5)); });
  const pii = p.some((w: any) => w.t.includes('PIII') && f >= w.em && f < w.em + 14);
  return <AbsoluteFill style={{background: L, overflow: 'hidden'}}><Cam>
    <g transform={`translate(${sen(f * 2.7) * treme},${cos(f * 3.3) * treme}) translate(540,960) scale(${1 + treme / 500}) translate(-540,-960)`}><Mundo p={plano} i={idx} f={Math.max(0, f - ini)} g={f} d={Math.max(1, d)} /></g>
    {!plano.m && !plano.tela && <Topo p={plano} f={Math.max(0, f - ini)} />}
    {pii && <rect x={0} y={0} width={1080} height={1920} fill="none" stroke={VERM} strokeWidth={60} opacity={.75} />}
    <Legenda f={f} p={p} q={q} />
  </Cam></AbsoluteFill>; };
