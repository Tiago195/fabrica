// gerado por gera.py (não editar cenas.tsx à mão)
import React from 'react';
import {Easing} from 'remotion';
import {W, H, L, VERM, AM, S, FALAS, ip, mola, N, R, Cam, Palco, Txt, fonte} from '@estilo/base';
import {duracao} from '@estilo/Pecas';
import {Gente} from '@estilo/Gente';

type F = {f: number};
const D = (k: string) => duracao(S, k), sen = Math.sin, abs = Math.abs;
const CR = '#fffaf0', VD = '#2f9e8f', AZ = '#2f6da8', MD = '#a8683f', RX = '#7a4f9e', CZ = '#9aa0ad', VERDE = '#cfeeb4';
const sm = (f: number, a: number, b: number) => ip(f, [a, b], [0, 1], Easing.inOut(Easing.quad));
const ELE = {roupa: AZ, pele: '#c98e66', cabelo: '#24160f'};
const ELA = {roupa: '#e2a62f', pele: '#a86b45', cabelo: '#2a1712', longo: true};
const AMIGA = {roupa: RX, pele: '#d49a70', cabelo: '#6b3a1e', longo: true};
const P = ({f, q, x, y = 1650, e = 1.1, fase = 0, pulo = 0, ...p}: any) => <Gente {...q} {...p} x={x} y={y - pulo * abs(sen(f / 4 + fase)) * 20 + sen(f / 9 + fase) * 5} e={e} pisca={(f + fase * 20) % 70 < 4} />;
const Pop = ({f, em, x, y, r = 0, e = 1, children}: any) => f < em ? null : <g transform={`translate(${x},${y}) rotate(${r}) scale(${mola(f, em) * e})`}>{children}</g>;
const Selo = ({f, em, x, y, t, s = 60, cor = VERM, r = -6}: any) => { if (f < em) return null; const k = ip(f, [em, em + 5], [1.5, 1], Easing.in(Easing.quad)), LG = t.length * s * .76 + 60;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${k})`} filter="url(#recorte)"><rect x={-LG / 2} y={-s} width={LG} height={s * 2} rx={14} fill={CR} stroke={cor} strokeWidth={11} /><Txt y={s * .36} s={s} c={cor}>{t}</Txt></g>; };
const Fone = ({x, y, r = 0, e = 1, tela = '#8fd8dc'}: any) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${e})`} filter="url(#recorte)"><rect x={-55} y={-100} width={110} height={200} rx={22} fill="#2d2a40" stroke={L} strokeWidth={7} /><rect x={-43} y={-80} width={86} height={150} rx={8} fill={tela} /></g>;
const Coracao = ({f, x, y, e = 1, racha = 0}: any) => <g transform={`translate(${x},${y}) scale(${e * (1 + sen(f / 5) * .06)})`} filter="url(#recorte)">{[-1, 1].map((l) => <path key={l} transform={`translate(${l * racha * 45},${racha * 18}) rotate(${l * racha * 18})`} d={l < 0 ? 'M0 90 C-60 50 -120 0 -110 -55 C-100 -105 -35 -115 0 -60 L-22 -20 L18 20 L-14 55z' : 'M0 90 C60 50 120 0 110 -55 C100 -105 35 -115 0 -60 L-22 -20 L18 20 L-14 55z'} fill={VERM} stroke={racha ? L : VERM} strokeWidth={8} strokeLinejoin="round" />)}</g>;
const Gota = ({x, y, e = 1}: any) => <path transform={`translate(${x},${y}) scale(${e})`} d="M0 -30 C14 -6 22 4 22 16 C22 30 12 38 0 38 C-12 38 -22 30 -22 16 C-22 4 -14 -6 0 -30z" fill="#7fc8e8" stroke={L} strokeWidth={5} />;
const Nuvem = ({f, x, y, e = 1, chuva = true, cor = '#6d6a80'}: any) => <g transform={`translate(${x + sen(f / 14) * 20},${y}) scale(${e})`}>{chuva && N(7).map((i) => <Gota key={i} x={-120 + i * 40} y={50 + ((f * 9 + i * 53) % 170)} e={.6} />)}<g filter="url(#recorte)">{[[-90, 10, 62], [-20, -30, 82], [70, -5, 70], [130, 25, 45], [0, 30, 75]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={cor} />)}</g></g>;
const Raio = ({x, y, e = 1}: any) => <path transform={`translate(${x},${y}) scale(${e})`} d="M10 -80 L-40 10 H-5 L-20 80 L45 -18 H8 L35 -80z" fill={AM} stroke={L} strokeWidth={8} strokeLinejoin="round" />;
const Interroga = ({x, y, s = 130, cor = AM}: any) => <g transform={`translate(${x},${y})`} filter="url(#recorte)"><circle r={s * .62} fill={CR} stroke={L} strokeWidth={8} /><Txt y={s * .34} s={s * .9} c={cor === AM ? VERM : cor}>?</Txt></g>;

/* objeto animado no meio, entre o balão e os dois */
const Obj = ({f, t, em}: any) => { const k = f - em, y = 930 + sen(f / 7) * 14;
  switch (t) {
    case 'copo': return <Pop f={f} em={em} x={540} y={y} r={sen(f / 5) * 14}><g filter="url(#recorte)"><path d="M-55 -80 L-40 60 H40 L55 -80z" fill="#d8eef2" stroke={L} strokeWidth={8} /><path d="M-46 -30 L-40 55 H40 L46 -30z" fill={AM} />{N(4).map((i) => <circle key={i} cx={-20 + i * 14} cy={40 - ((f * 3 + i * 30) % 90)} r={7} fill={CR} />)}</g></Pop>;
    case 'areia': return <Pop f={f} em={em} x={540} y={y + 40}><g filter="url(#recorte)"><path d="M-170 60 Q0 -130 170 60z" fill="#e8c86a" stroke={L} strokeWidth={8} /></g></Pop>;
    case 'duvida': return <>{[[455, 0], [545, 6], [630, 12]].map(([x, a], i) => <Pop key={i} f={f} em={em + a} x={x} y={y - (i % 2) * 70 + sen(f / 6 + i) * 20} r={sen(f / 8 + i) * 16}><Interroga x={0} y={0} s={100 + i * 14} /></Pop>)}</>;
    case 'piscina': return <g>{t === 'piscina' && <Pop f={f} em={em} x={540} y={y + 30}><g filter="url(#recorte)"><ellipse rx={170} ry={80} fill="#6fc6e8" stroke={L} strokeWidth={9} />{N(3).map((i) => <path key={i} d={`M${-110 + i * 60 + sen(f / 6 + i) * 20} ${-10 + i * 16} q30 -22 60 0`} fill="none" stroke={CR} strokeWidth={8} />)}</g></Pop>}</g>;
    case 'coracao': return <Coracao f={f} x={540} y={y} e={mola(f, em)} />;
    case 'racha': return <Coracao f={f} x={540} y={y} e={mola(f, em)} racha={sm(f, em + 10, em + 24)} />;
    case 'porta': return <Pop f={f} em={em} x={540} y={y}><g filter="url(#recorte)"><rect x={-80} y={-130} width={160} height={260} fill="#3a2a2a" stroke={L} strokeWidth={9} /><rect x={-72} y={-122} width={144 * (1 - .7 * sm(f, em + 8, em + 30))} height={244} fill="#c98a52" stroke={L} strokeWidth={7} /></g></Pop>;
    case 'tontura': return <g>{N(5).map((i) => <path key={i} transform={`translate(${540 + Math.cos(f / 6 + i * 1.26) * 140},${y + sen(f / 6 + i * 1.26) * 55}) scale(1.1) rotate(${f * 7})`} d="M0 -34 L9 -11 L34 -10 L15 6 L21 30 L0 16 L-21 30 L-15 6 L-34 -10 L-9 -11z" fill={AM} stroke={L} strokeWidth={6} />)}</g>;
    case 'hospital': case 'cruz': return <Pop f={f} em={em} x={540} y={y} e={1 + sen(f / 4) * .05}><g filter="url(#recorte)"><circle r={105} fill={CR} stroke={VD} strokeWidth={12} /><path d="M-22 -66 h44 v44 h44 v44 h-44 v44 h-44 v-44 h-44 v-44 h44z" fill={VD} /></g></Pop>;
    case 'chuva': return <Nuvem f={f} x={540} y={y - 40} e={mola(f, em)} />;
    case 'nuvem': return <Nuvem f={f} x={540} y={y - 40} e={mola(f, em) * 1.15} cor="#3d3650" chuva={false} />;
    case 'raios': return <>{[[430, -5], [650, 10], [545, 40]].map(([x, r], i) => <Pop key={i} f={f} em={em + i * 5} x={x} y={y + (i === 2 ? 70 : 0) + sen(f * 1.3 + i) * 7} r={r + sen(f / 3 + i) * 8}><g filter="url(#recorte)"><Raio x={0} y={0} /></g></Pop>)}</>;
    case 'dedo': return <Pop f={f} em={em} x={540 + sen(f / 4) * 25} y={y}><g filter="url(#recorte)"><path d="M-130 -30 h130 v-55 l130 85 l-130 85 v-55 h-130z" fill={CZ} stroke={L} strokeWidth={9} /></g></Pop>;
    case 'lagrimas': return <g>{N(8).map((i) => <Gota key={i} x={400 + i * 40} y={800 + ((f * 8 + i * 61) % 320)} e={.9} />)}</g>;
    case 'relogio': return <Pop f={f} em={em} x={540} y={y}><g filter="url(#recorte)"><circle r={105} fill={CR} stroke={L} strokeWidth={11} /><path d="M0 0 V-70" stroke={L} strokeWidth={11} strokeLinecap="round" transform={`rotate(${-k * 8})`} /><path d="M0 0 H48" stroke={L} strokeWidth={13} strokeLinecap="round" transform={`rotate(${-k})`} /></g></Pop>;
    case 'escudo': return <Pop f={f} em={em} x={540} y={y} e={1 + sen(f / 6) * .05}><path d="M0 -130 C50 -100 100 -110 125 -115 C125 30 80 100 0 140 C-80 100 -125 30 -125 -115 C-100 -110 -50 -100 0 -130z" fill={AM} stroke={L} strokeWidth={11} filter="url(#recorte)" /><Txt y={36} s={110}>!</Txt></Pop>;
    case 'flash': return <>{N(3).map((i) => { const a = (k + i * 14) % 42; return <g key={i} transform={`translate(${430 + i * 110},${y - (i % 2) * 50}) rotate(${(i - 1) * 10})`} opacity={a < 26 ? 1 : .25} filter="url(#recorte)"><rect x={-65} y={-75} width={130} height={150} fill={CR} stroke={L} strokeWidth={7} /><rect x={-50} y={-60} width={100} height={95} fill="#2d2a40" /><Txt y={12} s={70} c={CR}>?</Txt></g>; })}</>;
    case 'ambulancia': return <g transform={`translate(${ip(f, [em, em + 40], [-200, 540]) + sen(f / 3) * 5},${y + 20})`} filter="url(#recorte)"><path d="M-150 -90 H70 L150 -10 V70 H-150z" fill={CR} stroke={L} strokeWidth={9} /><path d="M-70 -50 h30 v30 h30 v30 h-30 v30 h-30 v-30 h-30 v-30 h30z" fill={VERM} /><rect x={-40} y={-125} width={60} height={32} rx={10} fill={f % 16 < 8 ? VERM : AZ} stroke={L} strokeWidth={6} />{[-85, 85].map((x) => <circle key={x} cx={x} cy={75} r={38} fill="#2d2a40" stroke={L} strokeWidth={7} />)}</g>;
    case 'lista': return <Pop f={f} em={em} x={540} y={y}><g filter="url(#recorte)"><rect x={-110} y={-130} width={220} height={260} rx={14} fill={CR} stroke={L} strokeWidth={8} />{N(4).map((i) => f > em + 8 + i * 12 && <g key={i} transform={`translate(0,${-80 + i * 56})`}><circle cx={-65} r={18} fill={VD} stroke={L} strokeWidth={5} /><path d="M-30 0 H70" stroke={L} strokeWidth={12} strokeLinecap="round" /></g>)}</g></Pop>;
    default: return null;
  } };

/* ---------- conversa ---------- */
const textoDe = (id: string) => (FALAS.find((l) => l.id === id) as any)?.g.flatMap((g: any) => g.p) ?? [];
const paginas = (p: any[], col: number) => { const L_: any[][] = [[]]; let n = 0; for (const w of p) { if (L_[L_.length - 1].length && n + w.t.length + 1 > col) { L_.push([]); n = 0; } L_[L_.length - 1].push(w); n += w.t.length + 1; } const G: any[][][] = []; const n_ = L_.length, por = n_ <= 6 ? n_ : Math.ceil(n_ / Math.ceil(n_ / 5)); for (let i = 0; i < n_; i += por) G.push(L_.slice(i, i + por)); return G; };
const Balao = ({f, p, eu, em, centro}: any) => { const G = paginas(p, 20); let g = 0; G.forEach((pg, i) => { if (i === 0 || f >= pg[0][0].em - 2) g = i; });
  const pg = G[g], nasce = g === 0 ? em : pg[0][0].em - 2, h = pg.length * 78 + 70, larg = Math.min(960, Math.max(440, Math.max(...pg.map((l) => l.map((w) => w.t).join(' ').length)) * 43 + 110));
  const cx = centro ? 540 : eu ? 40 + larg / 2 : 1040 - larg / 2, cy = Math.min(480, 710 - h / 2), k = .65 + .35 * mola(f, nasce), bico = eu ? -1 : 1;
  const B = centro ? bico * 60 - bico * (larg / 2 - 130) : 0;
  return <g transform={`translate(${cx},${cy + sen(f / 11) * 8}) rotate(${sen(f / 17) * 1.2}) scale(${k})`}><g filter="url(#recorte)">
    <path transform={`translate(${B},0)`} d={`M${bico * (larg / 2 - 190)} ${h / 2 - 10} L${bico * (larg / 2 - 130)} ${h / 2 + 95} L${bico * (larg / 2 - 70)} ${h / 2 - 10}z`} fill={eu ? VERDE : CR} stroke={L} strokeWidth={8} />
    <rect x={-larg / 2} y={-h / 2} width={larg} height={h} rx={52} fill={eu ? VERDE : CR} stroke={L} strokeWidth={9} /></g>
    {pg.map((l, i) => <text key={g + '-' + i} x={0} y={-h / 2 + 100 + i * 78} fontSize={56} textAnchor="middle" style={fonte} xmlSpace="preserve">{l.map((w: any, j: number) => { const pi = w.t.includes('PIII'); return <tspan key={j} fill={pi ? VERM : L} opacity={f >= w.em - 2 ? 1 : .12}>{(j ? ' ' : '') + w.t}</tspan>; })}</text>)}
  </g>; };
const Quarto = ({f}: F) => <g><rect x={-200} y={-200} width={740} height={2300} fill="#9db4d8" />{N(20).map((i) => <circle key={i} cx={(i % 3) * 180 + 60} cy={Math.floor(i / 3) * 190 + 80} r={13} fill="#fff" opacity={.18} />)}<g filter="url(#recorte)"><rect x={60} y={820} width={230} height={260} fill="#2b3a5e" stroke={CR} strokeWidth={14} /><circle cx={220} cy={890} r={32} fill={AM} /><path d="M175 820 V1080 M60 950 H290" stroke={CR} strokeWidth={10} /></g></g>;
const Hosp = ({f}: F) => <g><rect x={540} y={-200} width={740} height={2300} fill="#bfe3d6" />{N(20).map((i) => <circle key={i} cx={600 + (i % 3) * 180} cy={Math.floor(i / 3) * 190 + 120} r={13} fill="#fff" opacity={.4} />)}<g filter="url(#recorte)"><circle cx={920} cy={900} r={72} fill={CR} stroke={VD} strokeWidth={9} /><path d="M905 858 h30 v27 h27 v30 h-27 v27 h-30 v-27 h-27 v-30 h27z" fill={VD} /><path d="M1030 1620 V1060 M990 1620 h80 M995 1060 h70" stroke={L} strokeWidth={14} /><path d="M975 1080 h44 v80 q-22 26 -44 0z" fill="#dff1f7" stroke={L} strokeWidth={6} /></g></g>;
const Fundo = ({f, t}: any) => {
  const base = t === 'quarto' ? '#9db4d8' : t === 'hosp' ? '#bfe3d6' : t === 'textao' ? '#4b3d6e' : t === 'denuncia' ? '#e9d3a6' : '#222a4d';
  return <g><rect x={-200} y={-200} width={1480} height={2300} fill={base} />
    {t === 'quarto' && <g filter="url(#recorte)"><rect x={40} y={860} width={260} height={290} fill="#2b3a5e" stroke={CR} strokeWidth={14} /><circle cx={225} cy={940} r={36} fill={AM} /><path d="M170 860 V1150 M40 1005 H300" stroke={CR} strokeWidth={10} /><path d="M880 1500 v-330 M810 1500 h140" stroke={L} strokeWidth={16} /><path d="M800 1180 l40 -110 h80 l40 110z" fill={AM} stroke={L} strokeWidth={8} /></g>}
    {t === 'hosp' && <g filter="url(#recorte)">{N(5).map((i) => <path key={i} d={`M${700 + i * 90} 760 q${35 + sen(f / 20 + i) * 8} 430 0 900`} stroke="#93cdbb" strokeWidth={60} strokeLinecap="round" />)}<circle cx={150} cy={960} r={90} fill={CR} stroke={VD} strokeWidth={10} /><path d="M132 908 h36 v34 h34 v36 h-34 v34 h-36 v-34 h-34 v-36 h34z" fill={VD} /></g>}
    {t === 'textao' && <g>{N(14).map((i) => { const y = ((f * (3 + i % 3) + i * 157) % 2100) - 100, x = 60 + R('tx' + i, 0, 960); return <g key={i} transform={`translate(${x},${y}) rotate(${sen(f / 14 + i) * 25})`} filter="url(#recorte)"><rect x={-55} y={-70} width={110} height={140} fill={CR} /><path d="M-34 -38 H34 M-34 -10 H28 M-34 18 H34 M-34 46 H10" stroke={CZ} strokeWidth={10} strokeLinecap="round" /></g>; })}</g>}
    {t === 'denuncia' && <g filter="url(#recorte)">{[[150, 1050, -8], [930, 1000, 7], [120, 1450, 6], [950, 1430, -6]].map(([x, y, a], i) => <g key={i} transform={`translate(${x},${y + sen(f / 10 + i) * 8}) rotate(${a})`}><rect x={-110} y={-140} width={220} height={280} fill={CR} stroke={L} strokeWidth={6} /><circle cy={-140} r={20} fill={VERM} /><path d="M-70 -70 H70 M-70 -20 H60 M-70 30 H70 M-70 80 H30" stroke={CZ} strokeWidth={14} strokeLinecap="round" /></g>)}</g>}
    {t === 'noite' && <g>{N(2).map((i) => <circle key={i} cx={i * 1080} cy={900} r={520 + sen(f / 3) * 40} fill={i ? AZ : VERM} opacity={(Math.floor(f / 10) + i) % 2 ? .55 : .15} />)}{N(20).map((i) => <circle key={i} cx={R('ex' + i, 0, 1080)} cy={R('ey' + i, 100, 1300)} r={5 + sen(f / 6 + i) * 2} fill={CR} />)}</g>}
    {N(20).map((i) => <circle key={i} cx={(i % 4) * 300 + 80} cy={Math.floor(i / 4) * 340 + 60} r={12} fill="#fff" opacity={.14} />)}
    <g filter="url(#recorte)"><rect x={-200} y={1620} width={1480} height={500} fill={t === 'noite' ? '#3a3350' : MD} stroke={L} strokeWidth={8} /></g></g>;
};
/* celular preso na mão (coordenadas do boneco): braço a 35 graus */
const NaMao = ({l, tela}: any) => <g><Fone x={l * 188} y={-256} r={-l * 14} e={.7} tela={tela} /><circle cx={l * 158} cy={-222} r={25} fill={l > 0 ? ELE.pele : ELA.pele} /></g>;
const Chat = ({f, id, fala, eu, dele, dela, obj, selo, fundo}: any) => { const p = textoDe(fala), em = S[id], zoom = sm(f, em, em + D(id));
  const gesto = (on: boolean, fase: number) => on ? 70 + sen(f / 4 + fase) * 45 : 12;
  const ele = (x: number, y: number, e: number, on: boolean) => <P f={f} q={ELE} x={x} y={y} e={e} humor={dele} pulo={on ? .5 : 0} bD={35} bE={gesto(on, 0)} lx={1} cabeca={on ? sen(f / 9) * 4 : sen(f / 23) * 6} barriga={<NaMao l={1} tela={VERDE} />} />;
  const ela = (x: number, y: number, e: number, on: boolean) => <P f={f} q={ELA} x={x} y={y} e={e} fase={3} humor={dela} pulo={on ? .5 : 0} bE={35} bD={gesto(on, 2)} lx={-1} cabeca={on ? sen(f / 9) * 4 : sen(f / 23) * 6} barriga={<NaMao l={-1} tela={CR} />} />;
  const fim = selo && <Selo f={f} em={em + 14} x={540} y={1780} t={selo} s={56} cor={selo === 'EXAME' || selo === 'INTERNADA' ? VD : VERM} />;
  const ox = eu ? 890 : 190;
  return <Palco f={f - em} d={D(id)} z={fundo ? [1, 1.07] : [1, 1.035]} bg="#9db4d8" soco={false}>
    <Cam>
      {fundo ? <>
        <Fundo f={f} t={fundo} />
        {eu ? ele(470, 2230, 1.85, true) : ela(610, 2230, 1.85, true)}
        <g transform={`translate(${ox},1470) scale(.72) translate(-540,-930)`}><Obj f={f} t={obj} em={em + 6} /></g>
      </> : <>
        <g transform={`translate(${(eu ? 12 : -12) * zoom},0)`}>
          <Quarto f={f} /><Hosp f={f} />
          <path d={'M540 -200 ' + N(24).map((i) => `L${540 + (i % 2 ? 16 : -16) + sen(f / 10 + i) * 5} ${-100 + i * 90}`).join(' ')} fill="none" stroke={CR} strokeWidth={20} />
          <g filter="url(#recorte)"><rect x={-200} y={1620} width={1480} height={500} fill={MD} stroke={L} strokeWidth={8} /></g>
          {ele(250, eu ? 1670 : 1720, eu ? 1.18 : 1.0, eu)}
          {ela(830, eu ? 1720 : 1670, eu ? 1.0 : 1.18, !eu)}
        </g>
        <g transform="translate(540,930) scale(.72) translate(-540,-930)"><Obj f={f} t={obj} em={em + 6} /></g>
      </>}
      <Balao f={f} p={p} eu={eu} em={em} centro={!!fundo} />
      {fim}
    </Cam>
  </Palco>; };

/* ---------- narrador ---------- */
const Cena = ({f, id, parede, chao = MD, piso = 1580, children, z = [1, 1.09]}: any) =>
  <Palco f={f - S[id]} d={D(id)} z={z} bg={parede}><Cam>
    <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={parede} />
    {N(60).map((i) => <circle key={i} cx={(i % 6) * 200 + 60 + (Math.floor(i / 6) % 2) * 100} cy={Math.floor(i / 6) * 180 + 60} r={14} fill="#fff" opacity={.13} />)}
    <g filter="url(#recorte)"><rect x={-100} y={piso} width={W + 200} height={H - piso + 200} fill={chao} stroke={L} strokeWidth={8} /></g>
    {children}
  </Cam></Palco>;
const at = (id: string, k: number) => Math.round(S[id] + D(id) * k);
const Festa = ({f}: F) => <g>
  <path d="M0 640 Q270 760 540 660 Q810 760 1080 640" fill="none" stroke={L} strokeWidth={7} />
  {N(13).map((i) => <circle key={i} cx={40 + i * 83} cy={668 + sen(i * 1.4) * 34 + 30} r={22} fill={[AM, VERM, VD, RX][(i + Math.floor(f / 8)) % 4]} stroke={L} strokeWidth={5} />)}
  {N(6).map((i) => { const t = ((f / 40 + i / 6) % 1); return <g key={i} transform={`translate(${120 + i * 170 + sen(f / 7 + i) * 20},${1050 - t * 300})`} opacity={1 - t}><ellipse cx={0} cy={0} rx={22} ry={16} fill={CR} stroke={L} strokeWidth={5} /><path d="M18 0 v-60 l24 10" fill="none" stroke={CR} strokeWidth={9} /></g>; })}
</g>;
const Relogio = ({x, y, h, e = 1}: any) => <g transform={`translate(${x},${y}) scale(${e})`} filter="url(#recorte)"><circle r={130} fill={CR} stroke={L} strokeWidth={14} />{N(12).map((i) => <path key={i} d="M0 -108 v16" stroke={L} strokeWidth={8} transform={`rotate(${i * 30})`} />)}<path d="M0 0 V-60" stroke={L} strokeWidth={18} strokeLinecap="round" transform={`rotate(${h * 30})`} /><path d="M0 0 V-96" stroke={VERM} strokeWidth={10} strokeLinecap="round" transform={`rotate(${h * 360})`} /></g>;

const N1 = ({f, id}: any) => <Cena f={f} id={id} parede="#c9b6e4">
  <Selo f={f} em={S[id] + 4} x={540} y={660} t="RELATO ANÔNIMO" s={52} cor={RX} />
  <g transform={`translate(${ip(f, [S[id], at(id, .45)], [-300, 0])},0)`}><P f={f} q={ELA} x={330} humor="neutro" pulo={f < at(id, .45) ? 1 : 0} /></g>
  <P f={f} q={ELE} x={800} humor={f >= at(id, .45) ? 'choque' : 'neutro'} e={1.15} fase={2} lx={-1} />
  <Pop f={f} em={at(id, .35)} x={540} y={940} e={1 + sen(f / 4) * .06}><g filter="url(#recorte)"><circle r={95} fill={CR} stroke={VD} strokeWidth={12} /><path d="M-20 -60 h40 v40 h40 v40 h-40 v40 h-40 v-40 h-40 v-40 h40z" fill={VD} /></g></Pop>
  <Selo f={f} em={at(id, .7)} x={540} y={1760} t="28 ANOS" s={54} cor={AZ} />
</Cena>;
const N2 = ({f, id}: any) => <Cena f={f} id={id} parede="#2f3566" chao="#3f6b3f">
  <Festa f={f} />
  <P f={f} q={ELA} x={ip(f, [S[id], at(id, .5)], [90, 300])} humor="feliz" pulo={1} bD={90 + sen(f / 3) * 40} />
  <P f={f} q={AMIGA} x={ip(f, [S[id], at(id, .5)], [-140, 90])} humor="feliz" pulo={1} fase={2} e={1} />
  <P f={f} q={ELE} x={850} humor="neutro" e={1.05} fase={4} bE={40} /><Fone x={690} y={1360} r={-10} e={.9} />
  <Selo f={f} em={at(id, .65)} x={760} y={800} t="“TÁ BOM”" s={52} cor={AZ} />
</Cena>;
const N3 = ({f, id}: any) => { const h = ip(f, [at(id, .25), at(id, .8)], [9, 10]);
  return <Cena f={f} id={id} parede={f > at(id, .55) ? '#4a4f7d' : '#9db4d8'}>
    <Relogio x={540} y={800} h={h} e={1.25} />
    <P f={f} q={ELE} x={540} y={1760} e={1.05} humor={f > at(id, .55) ? 'choque' : 'neutro'} ly={-1} bD={f > at(id, .55) ? 150 : 20} />
    <Selo f={f} em={at(id, .12)} x={250} y={1090} t="VOLTO 9H" s={44} cor={VD} />
    <Selo f={f} em={at(id, .75)} x={840} y={1090} t="NADA" s={62} />
  </Cena>; };
const N4 = ({f, id}: any) => { const lig = at(id, .3), so = at(id, .68);
  return <Cena f={f} id={id} parede="#f2b8a2">
    <Pop f={f} em={S[id] + 4} x={300} y={730} r={-7 + sen(f / 9) * 3}><g filter="url(#recorte)"><rect x={-210} y={-120} width={420} height={240} rx={24} fill="#1d1a2b" stroke={CR} strokeWidth={9} /><Txt y={-34} s={52} c={CR}>VOUCHER</Txt><Txt y={36} s={62} c={VERDE}>UBER</Txt></g></Pop>
    <g transform={`translate(${ip(f, [S[id], at(id, .3)], [1300, 820])},740)`} filter="url(#recorte)"><path d="M-160 40 V-20 L-90 -30 L-50 -95 H70 L120 -30 L170 -15 V40z" fill="#3a4468" stroke={L} strokeWidth={9} />{[-85, 100].map((x) => <g key={x} transform={`translate(${x},45) rotate(${f * 20})`}><circle r={42} fill="#2d2a40" stroke={L} strokeWidth={7} /><path d="M-32 0 h64 M0 -32 v64" stroke={CZ} strokeWidth={9} /></g>)}</g>
    <P f={f} q={ELE} x={270} y={1740} humor={f > so ? 'frio' : 'serio'} bD={130} />
    <g transform={`translate(${f > lig && f < so ? sen(f * 2) * 7 : 0},0)`}><Fone x={470} y={1370} r={-14} /></g>
    <Pop f={f} em={lig} x={790} y={1180} r={sen(f / 5) * 8}><g filter="url(#recorte)"><circle r={130} fill="#2f3566" stroke={CR} strokeWidth={10} />{N(4).map((i) => <g key={i} transform={`translate(${-70 + i * 47},${sen(f / 3 + i * 2) * 30})`}><ellipse rx={18} ry={13} fill={AM} /><path d="M15 0 v-48" stroke={AM} strokeWidth={8} /></g>)}</g></Pop>
    <Selo f={f} em={so} x={680} y={960} t="“SÓ CURTINDO”" s={46} />
  </Cena>; };
const N5 = ({f, id}: any) => { const bravo = at(id, .35), nao = at(id, .82);
  return <Cena f={f} id={id} parede={f > bravo ? '#d9786a' : '#4a4f7d'}>
    <Relogio x={320} y={780} h={ip(f, [S[id], at(id, .3)], [10, 11]) + sm(f, at(id, .6), nao) * 1.5} />
    <Pop f={f} em={at(id, .1)} x={780} y={790}><g filter="url(#recorte)"><circle r={130} fill="#2f3566" stroke={CR} strokeWidth={10} />{N(3).map((i) => <circle key={i} cx={-60 + i * 60} cy={sen(f / 3 + i * 2) * 40} r={24} fill={[AM, VERM, VD][i]} />)}</g></Pop>
    <P f={f} q={ELE} x={540} y={1770} e={1.2} humor={f > bravo ? 'frio' : 'serio'} bE={f > bravo ? 60 + sen(f / 2) * 20 : 10} bD={f > bravo ? 60 - sen(f / 2) * 20 : 10} />
    {f > bravo && <><Nuvem f={f} x={800} y={1080} e={.55} chuva={false} cor="#3d3650" /><Raio x={850} y={1200 + sen(f) * 8} e={.8} /></>}
    <Selo f={f} em={bravo + 12} x={290} y={1070} t="“AMANHÃ”" s={50} cor={AZ} />
    <Selo f={f} em={nao} x={540} y={590} t="NÃO FOI EMBORA" s={50} />
  </Cena>; };
const N6 = ({f, id}: any) => { const msg = S[id] + 20, int = at(id, .45), conv = at(id, .75);
  return <Cena f={f} id={id} parede="#ffd9a0">
    <g transform={`translate(860,${ip(f, [S[id], at(id, .3)], [1000, 680])})`} filter="url(#recorte)"><circle r={100} fill={AM} stroke={CR} strokeWidth={12} />{N(8).map((i) => <path key={i} d="M0 -130 v-50" stroke={AM} strokeWidth={18} strokeLinecap="round" transform={`rotate(${i * 45 + f})`} />)}</g>
    <P f={f} q={ELE} x={260} y={1740} humor={f > msg ? 'choque' : 'neutro'} bD={110} />
    <g transform={`translate(${f > msg && f < msg + 20 ? sen(f * 2) * 9 : 0},0)`}><Fone x={640} y={1150} e={2.6} tela="#14303a" /></g>
    {N(5).map((i) => <Pop key={i} f={f} em={msg + i * 7} x={640} y={990 + i * 80}><rect x={-105} y={-32} width={210} height={62} rx={18} fill={CR} stroke={L} strokeWidth={5} /><path d={`M-80 -8 H${40 + (i % 3) * 20} M-80 12 H${(i % 2) * 40}`} stroke={L} strokeWidth={9} strokeLinecap="round" /></Pop>)}
    <Selo f={f} em={int} x={330} y={690} t="SE INTERNOU" s={54} cor={VD} />
    <Selo f={f} em={conv} x={640} y={1760} t="A CONVERSA" s={56} cor={RX} />
  </Cena>; };
const N7 = ({f, id}: any) => { const aj = at(id, .4), te = at(id, .72), a = f > te ? sen(f / 4) * 14 : f > aj ? -10 : sen(f / 6) * 4;
  return <Cena f={f} id={id} parede="#b9c6da">
    <g filter="url(#recorte)" transform={`rotate(${a} 540 850)`}><path d="M180 850 H900" stroke={L} strokeWidth={28} strokeLinecap="round" /><circle cx={180} cy={850} r={26} fill={VD} /><circle cx={900} cy={850} r={26} fill={VERM} /></g>
    <path d="M540 850 V960" stroke={L} strokeWidth={28} /><circle cx={540} cy={850} r={30} fill={AM} stroke={L} strokeWidth={8} />
    <Selo f={f} em={aj} x={270} y={690} t="AJUDAR?" s={58} cor={VD} /><Selo f={f} em={te} x={800} y={690} t="TERMINAR?" s={50} r={6} />
    <P f={f} q={ELE} x={540} y={1760} e={1.2} humor="serio" lx={sen(f / 9)} cabeca={sen(f / 9) * 9} bE={a * 3 + 60} bD={-a * 3 + 60} />
  </Cena>; };
const N8 = ({f, id}: any) => { const cu = at(id, .25), am = at(id, .55);
  return <Cena f={f} id={id} parede="#8a7ba8">
    <Nuvem f={f} x={540} y={760} e={1.2} chuva={f > cu} />
    {f < am && <><Raio x={260} y={900 + sen(f) * 10} /><Raio x={830} y={900 - sen(f) * 10} /></>}
    <P f={f} q={ELE} x={540} y={1770} e={1.15} humor={f > cu ? 'choque' : 'frio'} bE={f > cu ? 160 : 20} bD={f > cu ? 160 : 20} />
    <g transform={`translate(${ip(f, [am - 6, am + 8], [-320, 0])},0)`}>{f > am - 6 && <P f={f} q={{roupa: VD, pele: '#8a5536', cabelo: '#140d0c'}} x={170} y={1700} e={.85} humor="serio" bD={100 + sen(f / 3) * 25} fase={2} />}</g>
    <g transform={`translate(${ip(f, [am - 6, am + 8], [320, 0])},0)`}>{f > am - 6 && <P f={f} q={AMIGA} x={910} y={1700} e={.85} humor="serio" bE={100 - sen(f / 3) * 25} fase={5} />}</g>
    <Selo f={f} em={am + 10} x={540} y={915} t="“TERMINA LOGO”" s={54} />
  </Cena>; };
const N9 = ({f, id}: any) => { const q = S[id] + 3, aj = at(id, .45);
  return <Cena f={f} id={id} parede="#c9b6e4">
    {f < aj ? <><Selo f={f} em={q} x={540} y={650} t="O QUE VOCÊ FARIA?" s={46} cor={RX} />
      <P f={f} q={ELE} x={540} e={1.15} y={1760} humor="neutro" bE={70 + sen(f / 5) * 15} bD={70 - sen(f / 5) * 15} />
      {['TERMINA', 'AJUDA', 'OS DOIS'].map((t, i) => <Selo key={t} f={f} em={q + 10 + i * 7} x={200 + i * 340} y={850 + (i % 2) * 70} t={t} s={36} cor={[VERM, VD, AZ][i]} />)}</>
    : <><Pop f={f} em={aj} x={540} y={900} e={1 + sen(f / 6) * .025}><g filter="url(#recorte)"><rect x={-430} y={-260} width={860} height={520} rx={50} fill={CR} stroke={VD} strokeWidth={14} /><Txt y={-130} s={56}>PRECISA DE AJUDA?</Txt><Txt y={80} s={230} c={VD}>188</Txt><Txt y={190} s={44}>CVV · 24 HORAS · DE GRAÇA</Txt></g></Pop>
      <Coracao f={f} x={540} y={1370} /><P f={f} q={ELE} x={250} y={1760} e={.9} humor="neutro" /><P f={f} q={ELA} x={830} y={1760} e={.9} humor="neutro" fase={3} /></>}
  </Cena>; };

const C1 = ({f}: F) => <N1 f={f} id="c1a" />;
const C2 = ({f}: F) => <N2 f={f} id="c2a" />;
const C3 = ({f}: F) => <N3 f={f} id="c3a" />;
const C4 = ({f}: F) => <N4 f={f} id="c4a" />;
const C5 = ({f}: F) => <N5 f={f} id="c5a" />;
const C6 = ({f}: F) => <N6 f={f} id="c6a" />;
const C7 = ({f}: F) => <Chat f={f} id="c7a" fala="a1" eu={false} dele="serio" dela="neutro" obj="copo" selo="" fundo="" />;
const C8 = ({f}: F) => <Chat f={f} id="c8a" fala="a2" eu={false} dele="serio" dela="choque" obj="raios" selo="" fundo="" />;
const C9 = ({f}: F) => <Chat f={f} id="c9a" fala="a3" eu={false} dele="serio" dela="neutro" obj="" selo="" fundo="hosp" />;
const C10 = ({f}: F) => <Chat f={f} id="c10a" fala="a4" eu={true} dele="serio" dela="neutro" obj="duvida" selo="" fundo="quarto" />;
const C11 = ({f}: F) => <Chat f={f} id="c11a" fala="a5" eu={false} dele="frio" dela="neutro" obj="flash" selo="" fundo="" />;
const C12 = ({f}: F) => <Chat f={f} id="c12a" fala="a6" eu={false} dele="serio" dela="neutro" obj="piscina" selo="" fundo="" />;
const C13 = ({f}: F) => <Chat f={f} id="c13a" fala="a7" eu={false} dele="neutro" dela="choque" obj="coracao" selo="" fundo="" />;
const C14 = ({f}: F) => <Chat f={f} id="c14a" fala="a8" eu={true} dele="serio" dela="choque" obj="" selo="" fundo="quarto" />;
const C15 = ({f}: F) => <Chat f={f} id="c15a" fala="a9" eu={false} dele="serio" dela="neutro" obj="tontura" selo="" fundo="" />;
const C16 = ({f}: F) => <Chat f={f} id="c16a" fala="b1" eu={true} dele="frio" dela="choque" obj="racha" selo="" fundo="quarto" />;
const C17 = ({f}: F) => <Chat f={f} id="c17a" fala="b2" eu={false} dele="neutro" dela="neutro" obj="hospital" selo="" fundo="" />;
const C18 = ({f}: F) => <Chat f={f} id="c18a" fala="b3" eu={false} dele="choque" dela="neutro" obj="chuva" selo="ALERTA" fundo="hosp" />;
const C19 = ({f}: F) => <Chat f={f} id="c19a" fala="b4" eu={true} dele="serio" dela="choque" obj="" selo="" fundo="" />;
const C20 = ({f}: F) => <Chat f={f} id="c20a" fala="b5" eu={false} dele="serio" dela="serio" obj="chuva" selo="" fundo="" />;
const C21 = ({f}: F) => <Chat f={f} id="c21a" fala="b6" eu={true} dele="serio" dela="choque" obj="" selo="" fundo="" />;
const C22 = ({f}: F) => <Chat f={f} id="c22a" fala="b7" eu={false} dele="neutro" dela="neutro" obj="chuva" selo="" fundo="hosp" />;
const C23 = ({f}: F) => <Chat f={f} id="c23a" fala="b8" eu={true} dele="serio" dela="neutro" obj="" selo="" fundo="" />;
const C24 = ({f}: F) => <Chat f={f} id="c24a" fala="b9" eu={false} dele="serio" dela="neutro" obj="chuva" selo="" fundo="quarto" />;
const C25 = ({f}: F) => <Chat f={f} id="c25a" fala="c1" eu={true} dele="frio" dela="choque" obj="racha" selo="" fundo="" />;
const C26 = ({f}: F) => <Chat f={f} id="c26a" fala="c2" eu={false} dele="serio" dela="choque" obj="duvida" selo="" fundo="hosp" />;
const C27 = ({f}: F) => <Chat f={f} id="c27a" fala="c3" eu={false} dele="neutro" dela="neutro" obj="" selo="INTERNADA" fundo="hosp" />;
const C28 = ({f}: F) => <Chat f={f} id="c28a" fala="d1" eu={true} dele="serio" dela="neutro" obj="racha" selo="O TEXTÃO" fundo="" />;
const C29 = ({f}: F) => <Chat f={f} id="c29a" fala="d5" eu={true} dele="serio" dela="neutro" obj="racha" selo="" fundo="textao" />;
const C30 = ({f}: F) => <Chat f={f} id="c30a" fala="d6" eu={true} dele="serio" dela="neutro" obj="racha" selo="" fundo="textao" />;
const C31 = ({f}: F) => <Chat f={f} id="c31a" fala="d7" eu={true} dele="serio" dela="neutro" obj="racha" selo="" fundo="textao" />;
const C32 = ({f}: F) => <Chat f={f} id="c32a" fala="e1" eu={false} dele="neutro" dela="choque" obj="coracao" selo="" fundo="" />;
const C33 = ({f}: F) => <Chat f={f} id="c33a" fala="e2" eu={false} dele="serio" dela="neutro" obj="relogio" selo="" fundo="" />;
const C34 = ({f}: F) => <Chat f={f} id="c34a" fala="e3" eu={true} dele="frio" dela="choque" obj="" selo="" fundo="quarto" />;
const C35 = ({f}: F) => <Chat f={f} id="c35a" fala="e4" eu={false} dele="serio" dela="neutro" obj="duvida" selo="" fundo="" />;
const C36 = ({f}: F) => <Chat f={f} id="c36a" fala="e5" eu={true} dele="frio" dela="neutro" obj="raios" selo="" fundo="" />;
const C37 = ({f}: F) => <Chat f={f} id="c37a" fala="e6" eu={false} dele="serio" dela="choque" obj="lagrimas" selo="" fundo="hosp" />;
const C38 = ({f}: F) => <Chat f={f} id="c38a" fala="e7" eu={false} dele="neutro" dela="neutro" obj="chuva" selo="" fundo="" />;
const C39 = ({f}: F) => <Chat f={f} id="c39a" fala="f1" eu={true} dele="serio" dela="choque" obj="escudo" selo="DENÚNCIA" fundo="denuncia" />;
const C40 = ({f}: F) => <Chat f={f} id="c40a" fala="f2" eu={false} dele="serio" dela="choque" obj="duvida" selo="" fundo="" />;
const C41 = ({f}: F) => <Chat f={f} id="c41a" fala="f3" eu={true} dele="frio" dela="choque" obj="raios" selo="" fundo="denuncia" />;
const C42 = ({f}: F) => <Chat f={f} id="c42a" fala="f4" eu={false} dele="neutro" dela="neutro" obj="" selo="" fundo="hosp" />;
const C43 = ({f}: F) => <Chat f={f} id="c43a" fala="f5" eu={true} dele="neutro" dela="neutro" obj="duvida" selo="" fundo="" />;
const C44 = ({f}: F) => <Chat f={f} id="c44a" fala="f6" eu={false} dele="choque" dela="neutro" obj="flash" selo="" fundo="hosp" />;
const C45 = ({f}: F) => <Chat f={f} id="c45a" fala="f7" eu={false} dele="neutro" dela="choque" obj="ambulancia" selo="EXAME" fundo="noite" />;
const C46 = ({f}: F) => <Chat f={f} id="c46a" fala="f8" eu={true} dele="serio" dela="choque" obj="lista" selo="" fundo="" />;
const C47 = ({f}: F) => <Chat f={f} id="c47a" fala="f9" eu={false} dele="frio" dela="choque" obj="nuvem" selo="" fundo="" />;
const C48 = ({f}: F) => <Chat f={f} id="c48a" fala="g1" eu={true} dele="frio" dela="neutro" obj="raios" selo="" fundo="quarto" />;
const C49 = ({f}: F) => <Chat f={f} id="c49a" fala="g2" eu={false} dele="neutro" dela="neutro" obj="cruz" selo="" fundo="" />;
const C50 = ({f}: F) => <N7 f={f} id="c50a" />;
const C51 = ({f}: F) => <N8 f={f} id="c51a" />;
const C52 = ({f}: F) => <N9 f={f} id="c52a" />;

export const CENAS: Record<string, React.FC<F>> = {c1a: C1, c2a: C2, c3a: C3, c4a: C4, c5a: C5, c6a: C6, c7a: C7, c8a: C8, c9a: C9, c10a: C10, c11a: C11, c12a: C12, c13a: C13, c14a: C14, c15a: C15, c16a: C16, c17a: C17, c18a: C18, c19a: C19, c20a: C20, c21a: C21, c22a: C22, c23a: C23, c24a: C24, c25a: C25, c26a: C26, c27a: C27, c28a: C28, c29a: C29, c30a: C30, c31a: C31, c32a: C32, c33a: C33, c34a: C34, c35a: C35, c36a: C36, c37a: C37, c38a: C38, c39a: C39, c40a: C40, c41a: C41, c42a: C42, c43a: C43, c44a: C44, c45a: C45, c46a: C46, c47a: C47, c48a: C48, c49a: C49, c50a: C50, c51a: C51, c52a: C52};
