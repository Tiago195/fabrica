import React from 'react';
import {Easing} from 'remotion';
import {W, H, L, C, GEL, VERM, AM, S, marco as m, ip, mola, N, R, Cam, Palco, Txt} from '@estilo/base';
import {duracao} from '@estilo/Pecas';
import {Gente} from '@estilo/Gente';

type F = {f: number};
const D = (k: string) => duracao(S, k), sen = Math.sin, abs = Math.abs;
const VD = '#2f9e8f', AZ = '#2f6da8', LR = '#e8893a', RX = '#7a4f9e', CR = '#fffaf0', CZ = '#9aa0ad', MD = '#a8683f', OK = '#4c9a4f';
/* legenda da fábrica em y 250-500: o desenho vive de y 540 a 1600 (chão até 1920) */

// momento k (0..1) da cena
const at = (id: string, k: number) => S[id] + D(id) * k;
const sm = (f: number, a: number, b: number) => ip(f, [a, b], [0, 1], Easing.inOut(Easing.quad));

/* ---------- base de cena ---------- */
const Cena = ({f, id, parede, chao = MD, piso = 1560, children, deco = true}: any) =>
  <Palco f={f - S[id]} d={D(id)} z={[1, 1.06]} bg={parede}>
    <Cam>
      <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={parede} />
      {N(60).map((i) => <circle key={i} cx={(i % 6) * 200 + 60 + (Math.floor(i / 6) % 2) * 100} cy={Math.floor(i / 6) * 180 + 60} r={14} fill="#fff" opacity={.16} />)}
      {deco && <g filter="url(#recorte)">
        <g transform={`rotate(${sen(f / 14) * 2} 140 560)`}><rect x={60} y={560} width={170} height={130} rx={8} fill={CR} stroke={L} strokeWidth={7} /><path d="M78 668 L125 610 L160 650 L182 628 L212 668z" fill={VD} /><circle cx={185} cy={592} r={16} fill={AM} /></g>
        <g transform={`translate(940,620) rotate(${sen(f / 19) * 3})`}><circle r={64} fill={CR} stroke={L} strokeWidth={8} /><path d={`M0 0 V-42 M0 0 L${34 * Math.cos(f / 30)} ${34 * sen(f / 30)}`} stroke={L} strokeWidth={8} strokeLinecap="round" /></g>
      </g>}
      <g filter="url(#recorte)"><rect x={-100} y={piso} width={W + 200} height={H - piso + 200} fill={chao} stroke={L} strokeWidth={8} />{N(7).map((i) => <path key={i} d={`M${i * 190 - 40} ${piso + 20} l-60 400`} stroke="rgba(0,0,0,.18)" strokeWidth={8} />)}</g>
      {children}
    </Cam>
  </Palco>;

const Pop = ({f, em, x, y, r = 0, e = 1, children}: any) => f < em ? null : <g transform={`translate(${x},${y}) rotate(${r}) scale(${mola(f, em) * e})`}>{children}</g>;
// carimbo que bate
const Selo = ({f, em, x, y, t, s = 64, cor = VERM, r = -8, fundo = CR}: any) => { if (f < em) return null; const k = ip(f, [em, em + 5], [1.5, 1], Easing.in(Easing.quad)), LG = t.length * s * .76 + 60;
  return <g transform={`translate(${x},${y}) rotate(${r}) scale(${k})`} filter="url(#recorte)"><rect x={-LG / 2} y={-s} width={LG} height={s * 2} rx={14} fill={fundo} stroke={cor} strokeWidth={11} /><Txt y={s * .36} s={s} c={cor}>{t}</Txt></g>; };
// etiqueta de papel com fita
const Tag = ({f, em, x, y, t, s = 48, cor = CR, c = L, r = -3}: any) => { const LG = t.length * s * .77 + 56;
  return <Pop f={f} em={em} x={x} y={y} r={r + sen(f / 11 + x) * 1.2}><g filter="url(#recorte)"><rect x={-LG / 2} y={-s * .9} width={LG} height={s * 1.8} rx={10} fill={cor} stroke={L} strokeWidth={7} /><rect x={-34} y={-s * .9 - 14} width={68} height={28} fill="#e9d9a8" opacity={.9} transform="rotate(-6)" /><Txt y={s * .36} s={s} c={c}>{t}</Txt></g></Pop>; };
// seta/rajada ao redor de um ponto
const Estouro = ({f, em, x, y, r = 100, cor = CR}: any) => f < em || f > em + 14 ? null : <g transform={`translate(${x},${y})`}>{N(10).map((i) => <path key={i} d={`M0 ${-r - (f - em) * 8}v-60`} transform={`rotate(${i * 36})`} stroke={cor} strokeWidth={16 * (1 - (f - em) / 14)} strokeLinecap="round" />)}</g>;
const Confete = ({f, em, x, y, n = 34, cor = VERM}: any) => { if (f < em) return null; const t = (f - em) / 30;
  return <g>{N(n).map((i) => { const a = R('ca' + i, -3.1, .0), v = R('cv' + i, 250, 700); const px = x + Math.cos(a) * v * t, py = y + sen(a) * v * t + 620 * t * t;
    return py > 1700 ? null : <rect key={i} x={-18} y={-11} width={36} height={22} fill={i % 4 ? cor : CR} stroke={L} strokeWidth={3} transform={`translate(${px},${py}) rotate(${i * 47 + f * (i % 2 ? 14 : -11)})`} />; })}</g>; };

/* ---------- peças do tema ---------- */
// guia do DAS: vermelho = INSS, azul = ICMS/ISS
const Guia = ({x, y, e = 1, r = 0, mes, inss = true, icms = true, rot = true}: any) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${e})`} filter="url(#recorte)">
  <rect x={-130} y={-170} width={260} height={340} rx={10} fill={CR} stroke={L} strokeWidth={7} />
  <Txt y={-112} s={44}>DAS</Txt>
  {mes && <Txt y={-68} s={34} c="#5a5566">{mes}</Txt>}
  {inss && <g><rect x={-108} y={-48} width={216} height={70} rx={8} fill={VERM} stroke={L} strokeWidth={5} />{rot && <Txt y={2} s={40} c={CR}>INSS</Txt>}</g>}
  {icms && <g><rect x={-108} y={32} width={216} height={62} rx={8} fill={AZ} stroke={L} strokeWidth={5} />{rot && <Txt y={76} s={32} c={CR}>ICMS/ISS</Txt>}</g>}
  {N(17).map((i) => <rect key={i} x={-104 + i * 12.4} y={112} width={i % 3 ? 5 : 9} height={40} fill={L} />)}
</g>;
const Cadeado = ({x, y, e = 1}: any) => <g transform={`translate(${x},${y}) scale(${e})`} filter="url(#recorte)"><path d="M-34 0 V-34 a34 34 0 0 1 68 0 V0" fill="none" stroke={L} strokeWidth={22} /><path d="M-34 0 V-34 a34 34 0 0 1 68 0 V0" fill="none" stroke={CZ} strokeWidth={10} /><rect x={-54} y={-6} width={108} height={88} rx={14} fill={AM} stroke={L} strokeWidth={8} /><circle cy={32} r={12} fill={L} /><path d="M0 34 V60" stroke={L} strokeWidth={9} /></g>;
const LU = {roupa: VD, pele: '#b9794f', cabelo: '#4a2618', longo: true};
const ZE = {roupa: LR, pele: '#8a5536', cabelo: '#1c1416', liso: true};
const Lu = (p: any) => <Gente {...LU} {...p} pisca={p.f % 70 < 4} y={p.y + sen(p.f / 8) * 5} />;
const Balcao = ({x = 540, y = 1420, w = 760, nome = 'MEI', toldo = true}: any) => <g filter="url(#recorte)">
  <rect x={x - w / 2} y={y} width={w} height={200} rx={12} fill="#c98a52" stroke={L} strokeWidth={8} />
  <rect x={x - w / 2 - 20} y={y - 24} width={w + 40} height={44} rx={10} fill="#e0a86b" stroke={L} strokeWidth={8} />
  <rect x={x - 130} y={y + 56} width={260} height={104} rx={12} fill={CR} stroke={L} strokeWidth={7} /><Txt x={x} y={y + 134} s={74}>{nome}</Txt>
</g>;
const Toldo = ({x = 540, y = 600, w = 860}: any) => <g filter="url(#recorte)">{N(8).map((i) => <path key={i} d={`M${x - w / 2 + i * w / 8} ${y} h${w / 8} v80 q${-w / 16} 46 ${-w / 8} 0z`} fill={i % 2 ? CR : VERM} stroke={L} strokeWidth={7} />)}</g>;
const Papelada = ({x, y, n = 8, f, e = 1}: any) => <g transform={`translate(${x},${y}) scale(${e})`}>{N(n).map((i) => <Guia key={i} x={sen(i * 2.3) * 22} y={-i * 34} e={.55} r={sen(i * 1.7) * 9 + sen(f / 9 + i) * .8} />)}</g>;
const Folhinha = ({x, y, e = 1, topo, big, cor = VERM, r = 0}: any) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${e})`} filter="url(#recorte)">
  <rect x={-160} y={-170} width={320} height={340} rx={16} fill={CR} stroke={L} strokeWidth={8} /><rect x={-160} y={-170} width={320} height={92} rx={16} fill={cor} stroke={L} strokeWidth={8} />
  <Txt y={-108} s={44} c={CR}>{topo}</Txt><Txt y={96} s={big.length > 2 ? 100 : 170}>{big}</Txt>
  {[-90, 90].map((k) => <rect key={k} x={k - 12} y={-196} width={24} height={56} rx={12} fill={CZ} stroke={L} strokeWidth={6} />)}
</g>;
// mês inteiro, com o dia marcado
const Mes = ({x, y, titulo, inicio, dias, f, marcado, em, cor = VERM}: any) => <g transform={`translate(${x},${y})`} filter="url(#recorte)">
  <rect x={-430} y={0} width={860} height={720} rx={18} fill={CR} stroke={L} strokeWidth={9} /><rect x={-430} y={0} width={860} height={120} rx={18} fill={VERM} stroke={L} strokeWidth={9} />
  <Txt y={84} s={60} c={CR}>{titulo}</Txt>
  {N(dias).map((i) => { const c = i + inicio, px = -360 + (c % 7) * 120, py = 200 + Math.floor(c / 7) * 108; return <g key={i}><Txt x={px} y={py + 16} s={46} c={i + 1 === marcado && f >= em ? cor : L}>{String(i + 1)}</Txt>
    {i + 1 === marcado && f >= em && <circle cx={px} cy={py} r={58} fill="none" stroke={cor} strokeWidth={13} strokeDasharray={365} strokeDashoffset={365 * (1 - sm(f, em, em + 10))} />}</g>; })}
</g>;
const Predio = ({x, y, t, cor = '#d8d2c4', e = 1}: any) => <g transform={`translate(${x},${y}) scale(${e})`} filter="url(#recorte)">
  <path d="M-180 -250 L0 -350 L180 -250z" fill={cor} stroke={L} strokeWidth={8} strokeLinejoin="round" />
  {[-130, -45, 45, 130].map((k) => <rect key={k} x={k - 24} y={-250} width={48} height={200} fill={CR} stroke={L} strokeWidth={7} />)}
  <rect x={-200} y={-60} width={400} height={110} fill={cor} stroke={L} strokeWidth={8} /><Txt y={14} s={t.length > 8 ? 40 : 52}>{t}</Txt>
</g>;
const Moeda = ({x, y, e = 1}: any) => <g transform={`translate(${x},${y}) scale(${e})`} filter="url(#recorte)"><circle r={50} fill={AM} stroke={L} strokeWidth={7} /><Txt y={18} s={48}>R$</Txt></g>;
const Envelope = ({x, y, e = 1, r = 0, cor = CR}: any) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${e})`} filter="url(#recorte)"><rect x={-90} y={-62} width={180} height={124} rx={8} fill={cor} stroke={L} strokeWidth={7} /><path d="M-86 -56 L0 14 L86 -56" fill="none" stroke={L} strokeWidth={7} /></g>;
const Note = ({x, y, e = 1, children}: any) => <g transform={`translate(${x},${y}) scale(${e})`} filter="url(#recorte)">
  <rect x={-330} y={-430} width={660} height={430} rx={24} fill="#3a3f55" stroke={L} strokeWidth={9} /><rect x={-298} y={-398} width={596} height={366} fill={CR} stroke={L} strokeWidth={5} />
  <path d="M-420 0 H420 L380 62 H-380z" fill={CZ} stroke={L} strokeWidth={8} strokeLinejoin="round" />{children}
</g>;
const Celular = ({x, y, e = 1, r = 0, children}: any) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${e})`} filter="url(#recorte)"><rect x={-150} y={-290} width={300} height={580} rx={44} fill="#2b2d3d" stroke={L} strokeWidth={9} /><rect x={-126} y={-244} width={252} height={488} rx={14} fill={GEL} />{children}</g>;

/* 1 gancho */
const C1 = ({f}: F) => { const sumir = m('sumir'), jan = m('janeiro'), taxa = m('taxa'), v = sm(f, sumir, sumir + 22);
  return <Cena f={f} id="c1a" parede="#8fd0c8">
    <Toldo />
    <Lu f={f} x={f < sumir ? 400 : 400} y={1560} e={1.2} humor={f < sumir ? 'choque' : 'feliz'} bE={f < taxa ? (f < sumir ? 20 : 130) : 150} bD={f < taxa ? (f < sumir ? 20 : 130) : 150} cabeca={f < sumir ? 8 + sen(f / 3) * 2 : 0} />
    <Balcao />
    {N(14).map((i) => { const k = sm(f, sumir + i * 2, sumir + i * 2 + 24); const px = 770 + sen(i * 2.3) * 30 + k * (R('px' + i, -700, 500)), py = 1340 - i * 44 - k * R('py' + i, 1800, 2400);
      return <Guia key={i} x={px} y={py + (v < .1 ? sen(f / 4 + i) * 2 : 0)} e={.62} r={sen(i * 1.7) * 9 + k * R('pr' + i, -200, 200)} />; })}
    <Estouro f={f} em={sumir} x={770} y={1100} r={150} />
    <Pop f={f} em={jan - 4} x={790} y={ip(f, [jan - 4, jan + 4], [500, 940], Easing.in(Easing.quad))} r={6 + sen(f / 10) * 2}><Folhinha x={0} y={0} topo="JAN 2027" big="1" /></Pop>
    <Selo f={f} em={taxa - 2} x={700} y={1240} t="R$ 0 DE TAXA" s={52} cor={OK} />
    <Tag f={f} em={at('c1a', .84)} x={330} y={700} t="SEM PEDIR NADA" s={44} cor={AM} />
  </Cena>; };

/* 2 pegadinha */
const C2 = ({f}: F) => { const toda = m('toda'), pg = m('pegadinha'), volta = m('devolta'), vai = sm(f, toda, toda + 18), vem = sm(f, volta, volta + 20), alerta = at('c2a', .72);
  return <Cena f={f} id="c2a" parede="#f0c27a">
    <Lu f={f} x={540} y={1700} e={1.05} humor={f < pg ? 'feliz' : 'choque'} bE={f < alerta ? 40 : 120} bD={f < alerta ? 40 : 70} lx={f < volta ? -1 : 1} />
    <Papelada x={190} y={1440} n={9} f={f} />
    <g transform={`translate(${vai * 0},${-vai * 1800 + vem * 1800})`}><g transform={`rotate(${vai * (1 - vem) * 30} 890 1200)`}><Papelada x={890} y={1440} n={9} f={f} /></g></g>
    <Tag f={f} em={toda} x={260} y={1650} t="ESSA FICA" s={44} cor={AZ} c={CR} />
    <Pop f={f} em={pg - 3} x={540} y={840} e={1.1}><g filter="url(#recorte)">
      <rect x={-260} y={-20} width={520} height={130} rx={14} fill="#d8a460" stroke={L} strokeWidth={9} />
      {[-190, 0, 190].map((k) => <path key={k} d={`M${k - 30} 10 q30 20 60 0 M${k - 20} 80 h40`} stroke="#a9743c" strokeWidth={7} fill="none" />)}
      <g transform="translate(150,35)"><path d="M-70 40 L70 40 L70 -50z" fill={AM} stroke={L} strokeWidth={8} strokeLinejoin="round" /><circle cx={30} cy={10} r={12} fill="#d99a22" /><circle cx={50} cy={-18} r={8} fill="#d99a22" /></g>
      {N(9).map((i) => <ellipse key={i} cx={-52 + i * 13} cy={45} rx={12} ry={40} fill="none" stroke="#6b7180" strokeWidth={9} />)}
      {(() => { const a = f < volta ? 0 : sm(f, volta, volta + 5); const h = -150 * (1 - 2 * a) * (a > .5 ? .35 : 1); return <path d={`M0 45 L${-200 + a * 400} ${45 + (a > .5 ? 10 : h)}  L${-200 + a * 400} ${100 + (a > .5 ? 0 : h)} L0 95`} fill="none" stroke={CZ} strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" />; })()}
    </g></Pop>
    <Tag f={f} em={pg + 4} x={540} y={640} t="PEGADINHA!" s={60} cor={VERM} c={CR} />
    {f >= volta && <path d={`M540 850 Q760 ${760 - vem * 80} 890 ${300 + vem * 900}`} fill="none" stroke={L} strokeWidth={8} strokeDasharray="22 16" strokeDashoffset={f * 6} />}
    <Selo f={f} em={alerta} x={720} y={1710} t="ATENÇÃO" s={70} />
  </Cena>; };

/* 3 lei */
const C3 = ({f}: F) => { const lei = m('lei'), inss = m('inss'), abre = sm(f, S.c3a, S.c3a + 18);
  return <Cena f={f} id="c3a" parede="#8aa7d6">
    <g transform={`translate(540,1040) scale(${.6 + .4 * abre},1) rotate(${sen(f / 20) * 1.2})`} filter="url(#recorte)">
      <path d="M-330 -470 H250 L330 -390 V470 H-330z" fill={CR} stroke={L} strokeWidth={9} strokeLinejoin="round" /><path d="M250 -470 V-390 H330z" fill="#d9ccae" stroke={L} strokeWidth={7} />
      {N(9).map((i) => <rect key={i} x={-260} y={-70 + i * 56} width={(i % 3 === 2 ? 330 : 520) * sm(f, at('c3a', .1) + i * 5, at('c3a', .1) + i * 5 + 8)} height={18} rx={9} fill="#cabfa6" />)}
    </g>
    <Pop f={f} em={lei - 3} x={540} y={720}><Txt s={52}>LEI COMPLEMENTAR</Txt><Txt y={150} s={160} c={VERM}>238</Txt></Pop>
    <Tag f={f} em={at('c3a', .36)} x={540} y={960} t="outubro de 2026" s={46} cor={AM} />
    <Pop f={f} em={at('c3a', .8)} x={880} y={1420} r={sen(f / 6) * 6}><Guia x={0} y={0} e={.6} icms={false} /></Pop>
    <Lu f={f} x={160} y={1780} e={.95} humor="feliz" bD={130 + sen(f / 7) * 8} lx={1} />
    <Selo f={f} em={inss - 2} x={590} y={1190} t="PERDOA INSS DO MEI" s={50} />
  </Cena>; };

/* 4 das */
const C4 = ({f}: F) => { const das = m('das'), den = m('dentro'), some = m('some'), jur = m('juros'), mul = m('multa'), abre = sm(f, den - 4, den + 8), sai = sm(f, some, some + 14);
  return <Cena f={f} id="c4a" parede="#f2d3a0">
    <Lu f={f} x={150} y={1780} e={.85} bD={115 + sen(f / 9) * 6} lx={1} humor={f < some ? 'neutro' : 'feliz'} />
    <Pop f={f} em={S.c4a} x={540} y={1050} r={sen(f / 16) * 1.5} e={2.15}><Guia x={0} y={0} mes="todo mês" inss={f < some} /></Pop>
    {f >= den - 4 && f < some && <rect x={300} y={943} width={480} height={160} fill="none" stroke={AM} strokeWidth={16} strokeDasharray="36 20" strokeDashoffset={f * 3} opacity={abre} />}
    {f >= some && <g transform={`translate(${540 + sai * 200},${1000 - sai * 330}) rotate(${sai * 18})`} opacity={f < jur + 26 ? 1 : 0}><g filter="url(#recorte)"><rect x={-232} y={-75} width={464} height={150} rx={14} fill={VERM} stroke={L} strokeWidth={8} /><Txt y={30} s={84} c={CR}>INSS</Txt></g></g>}
    <Confete f={f} em={some} x={540} y={1040} />
    <Confete f={f} em={jur + 24} x={740} y={680} />
    <Tag f={f} em={jur - 2} x={850} y={1330} t="+ JUROS" cor={VERM} c={CR} />
    <Tag f={f} em={mul - 2} x={800} y={1470} t="+ MULTA" cor={VERM} c={CR} r={4} />
    <Selo f={f} em={at('c4a', .9)} x={430} y={1530} t="SOME" s={76} cor={OK} />
  </Cena>; };

/* 5 quantos */
const POVO = [['#2f9e8f', '#b9794f'], ['#e8893a', '#8a5536'], ['#7a4f9e', '#e8b48f'], ['#2f6da8', '#d9a07a'], ['#c2415a', '#8a5536'], ['#4c9a4f', '#e8b48f']];
const C5 = ({f}: F) => { const g = m('gente'), mi = m('milhoes'), a = S.c5a;
  return <Cena f={f} id="c5a" parede="#b8d8f0" piso={1000} chao="#9fbf7a" deco={false}>
    {[0, 1, 2, 3].map((lin) => N(lin < 2 ? 6 : 5).map((i) => { const k = lin * 6 + i, em = lin === 3 && i === 2 ? a : a + (g - a + (mi - a) * .7) * (k / 24); const P = POVO[k % 6], e = .42 + lin * .1;
      const x = (lin < 2 ? 180 + i * 142 : 200 + i * 170) + (lin % 2) * 22, y = 1150 + lin * 180, pula = f > at('c5a', .72) ? abs(sen((f + k * 5) / 6)) * 34 : sen((f + k * 9) / 9) * 4;
      return f < em ? null : <Gente key={k} x={x} y={y - pula - (1 - mola(f, em)) * 200} e={e} roupa={P[0]} pele={P[1]} longo={k % 3 === 0} liso={k % 3 === 1} cabelo={k % 2 ? '#1c1416' : '#6b3a1f'} humor={f > at('c5a', .72) ? 'feliz' : 'neutro'} bE={f > at('c5a', .72) ? 150 : 12} bD={f > at('c5a', .72) ? 150 : 12} />; }))}
    <Tag f={f} em={mi - 2} x={540} y={660} t="≈ 4 MILHÕES" s={86} cor={AM} />
    <Tag f={f} em={mi + 10} x={540} y={820} t="de MEIs" s={52} />
    <Estouro f={f} em={mi} x={540} y={660} r={180} />
  </Cena>; };

/* 6 data */
const C6 = ({f}: F) => { const d = m('data'), ven = m('venceu'), ago = m('agosto');
  return <Cena f={f} id="c6a" parede="#e9b0a0" deco={false}>
    <Mes x={540} y={600 + (1 - mola(f, S.c6a)) * 120} titulo="OUTUBRO 2026" inicio={4} dias={31} f={f} marcado={13} em={d} />
    {f >= ven && N(12).map((i) => { const c = i + 4, px = 540 - 360 + (c % 7) * 120, py = 800 + Math.floor(c / 7) * 108; return <path key={i} d={`M${px - 30} ${py + 20} L${px + 30} ${py - 24}`} stroke={VERM} strokeWidth={12} strokeLinecap="round" opacity={f >= ven + i * 2 ? .55 : 0} />; })}
    <Tag f={f} em={ven + 6} x={470} y={1400} t="VENCEU ATÉ 13/10? ENTRA" s={34} cor={VERM} c={CR} />
    <Tag f={f} em={ago - 3} x={440} y={1540} t="MESES ATÉ AGOSTO" s={46} cor={AM} r={3} />
    <Pop f={f} em={ago + 8} x={915} y={1650} r={sen(f / 7) * 5}><Guia x={0} y={0} e={.75} mes="AGO" icms={false} /></Pop>
  </Cena>; };

/* 7 setembro */
const Cerca = ({x, y, h = 560}: any) => <g filter="url(#recorte)">{N(5).map((i) => <path key={i} d={`M${x - 20} ${y + i * h / 5} h40 v${h / 5 - 26} h-40z`} fill="#c98a52" stroke={L} strokeWidth={7} />)}<path d={`M${x} ${y - 30} V${y + h}`} stroke={L} strokeWidth={10} /></g>;
const C7 = ({f}: F) => { const st = m('setembro'), fora = m('fora'), passa = sm(f, at('c7a', .25), at('c7a', .25) + 26), cai = sm(f, fora - 8, fora + 4);
  return <Cena f={f} id="c7a" parede="#cfe0b0">
    <Cerca x={480} y={860} h={700} />
    <Tag f={f} em={S.c7a + 4} x={480} y={760} t="13/10" s={70} cor={VERM} c={CR} />
    <Tag f={f} em={S.c7a + 10} x={225} y={890} t="ENTRA" cor={OK} c={CR} />
    <Tag f={f} em={S.c7a + 14} x={780} y={890} t="FICA DE FORA" s={42} cor={CZ} />
    <Guia x={220} y={1280} e={.85} mes="AGO" r={-4 + sen(f / 10)} />
    <g transform={`translate(${200 + passa * 570},${1220 - sen(passa * Math.PI) * 330 + cai * 60})`}><Guia x={0} y={0} e={f < st ? .85 : 1.05} mes="SETEMBRO" r={passa * 8} />
      {f >= at('c7a', .45) && <g transform="translate(0,-230)"><Tag f={f} em={at('c7a', .45)} x={0} y={0} t="vence 20/10" s={44} cor={AM} /></g>}
      <Pop f={f} em={fora} x={110} y={-150}><Cadeado x={0} y={0} /></Pop></g>
    <Selo f={f} em={fora + 6} x={770} y={1500} t="NÃO PERDOADO" s={46} />
  </Cena>; };

/* 8 onde */
const Pasta = ({f, em, x, y, t, sel, children}: any) => { const on = f >= em; return <g transform={`translate(${x},${y}) scale(${on ? 1 + .12 * Math.exp(-(f - em) / 6) : .94}) rotate(${sen(f / 13 + x) * 1.2})`} opacity={on ? 1 : .55} filter="url(#recorte)">
  <path d="M-210 -170 H-60 L-30 -130 H210 V170 H-210z" fill="#e2b35d" stroke={L} strokeWidth={8} strokeLinejoin="round" />
  {on && <g transform={`translate(0,${-ip(f, [em, em + 8], [0, 60])})`}>{React.Children.map(children, (c: any) => c && c.type === Guia ? React.cloneElement(c, {inss: f < sel}) : c)}</g>}
  <rect x={-210} y={-40} width={420} height={210} fill="#f0c878" stroke={L} strokeWidth={8} /><Txt y={50} s={t.length > 9 ? 40 : 52}>{t}</Txt>
  <Confete f={f} em={sel} x={0} y={-140} n={12} />
  <Selo f={f} em={sel} x={0} y={122} t="INSS PERDOADO" s={30} cor={OK} r={-4} />
</g>; };
const C8 = ({f}: F) => { const p = m('perdoada');
  return <Cena f={f} id="c8a" parede="#c5b3dd" deco={false}>
    <Pasta f={f} em={m('receita')} x={290} y={790} t="NA RECEITA" sel={p}><Guia x={0} y={-90} e={.5} /></Pasta>
    <Pasta f={f} em={m('ativa')} x={790} y={790} t="DÍVIDA ATIVA" sel={p + 2}><Guia x={0} y={-90} e={.5} r={8} /><Tag f={f} em={m('ativa') + 5} x={70} y={-150} t="!" cor={VERM} c={CR} /></Pasta>
    <Pasta f={f} em={m('protestada')} x={290} y={1230} t="PROTESTADA" sel={p + 4}><Guia x={0} y={-90} e={.5} r={-8} /><Selo f={f} em={m('protestada') + 4} x={30} y={-140} t="PROTESTO" s={32} /></Pasta>
    <Pasta f={f} em={m('parcelada')} x={790} y={1230} t="PARCELADA" sel={p + 6}>{[-90, 0, 90].map((k, i) => <Guia key={k} x={k} y={-90 - i * 8} e={.36} r={k / 12} rot={false} inss={f < p + 6} />)}</Pasta>
    <Lu f={f} x={540} y={1800} e={.7} humor={f < p ? 'neutro' : 'feliz'} bE={f < p ? 20 : 150} bD={f < p ? 20 : 150} />
  </Cena>; };

/* 9 fica */
const C9 = ({f}: F) => { const icms = m('icms'), iss = m('iss'), cont = m('continuam'), voa = sm(f, at('c9a', .12), at('c9a', .12) + 22);
  const Preso = ({x, em, t, sub}: any) => <Pop f={f} em={em - 3} x={x} y={1120}><g filter="url(#recorte)"><rect x={-175} y={-110} width={350} height={220} rx={14} fill={AZ} stroke={L} strokeWidth={8} /><Txt y={20} s={88} c={CR}>{t}</Txt><Txt y={80} s={38} c={CR}>{sub}</Txt></g>
    <Pop f={f} em={em + 6} x={0} y={-112}><circle r={34} fill={VERM} stroke={L} strokeWidth={7} /><circle cx={-10} cy={-10} r={9} fill={CR} /></Pop></Pop>;
  return <Cena f={f} id="c9a" parede="#a9cfe0" deco={false}>
    <g transform={`translate(${540 + voa * 700},${780 - voa * 1000}) rotate(${voa * 40})`}><g filter="url(#recorte)"><rect x={-180} y={-70} width={360} height={140} rx={14} fill={VERM} stroke={L} strokeWidth={8} /><Txt y={28} s={76} c={CR}>INSS</Txt></g></g>
    {f < icms - 3 && <Guia x={540} y={1100} e={1.5} inss={f < at('c9a', .12)} />}
    <Confete f={f} em={at('c9a', .12) + 14} x={740} y={640} n={20} />
    <Preso x={290} em={icms} t="ICMS" sub="do estado" />
    <Preso x={790} em={iss} t="ISS" sub="da cidade" />
    <Pop f={f} em={icms + 8} x={290} y={1540}><Predio x={0} y={0} t="ESTADO" e={.72} /></Pop>
    <Pop f={f} em={iss + 8} x={790} y={1540}><Predio x={0} y={0} t="CIDADE" e={.72} cor="#e8c9a0" /></Pop>
    <Selo f={f} em={cont} x={540} y={880} t="CONTINUA" s={82} />
    <Selo f={f} em={at('c9a', .86)} x={540} y={680} t="NÃO PERDOADOS" s={50} cor={AZ} />
  </Cena>; };

/* 10 depois */
const C10 = ({f}: F) => { const out = m('outubro'), pag = m('pagou'), cen = m('centavo');
  if (f < pag - 8) return <Cena f={f} id="c10a" parede="#d9c6a8">
    <Balcao y={1360} w={920} nome="MEI" />
    {['OUT', 'NOV', 'DEZ'].map((t, i) => { const em = S.c10a + i * 7; return <Pop key={t} f={f} em={em} x={230 + i * 310} y={1080} r={(i - 1) * 5 + sen(f / 9 + i)}><Guia x={0} y={0} e={1.05} mes={t} /><Pop f={f} em={out + i * 4} x={100} y={-190}><Cadeado x={0} y={0} /></Pop></Pop>; })}
    <Tag f={f} em={out} x={540} y={700} t="DEPOIS DE 13/10" s={56} cor={AM} />
    <Selo f={f} em={at('c10a', .25)} x={540} y={1720} t="NÃO PERDOADO" s={70} />
  </Cena>;
  const k = sm(f, pag - 6, pag + 14), puxa = f >= pag + 18 ? abs(sen((f - pag) / 5)) : 0;
  return <Cena f={f} id="c10a" parede="#b7b0c9">
    <g filter="url(#recorte)"><rect x={520} y={850} width={460} height={620} rx={30} fill="#6b7390" stroke={L} strokeWidth={10} /><rect x={565} y={900} width={370} height={520} rx={20} fill="#8b93ad" stroke={L} strokeWidth={8} />
      <g transform={`translate(750,1180) rotate(${f < cen ? k * 360 : 360})`}><circle r={90} fill={CZ} stroke={L} strokeWidth={9} /><path d="M-90 0 H90 M0 -90 V90" stroke={L} strokeWidth={12} /></g><rect x={680} y={950} width={140} height={24} rx={10} fill={L} /></g>
    {N(6).map((i) => { const t = sm(f, pag - 6 + i * 3, pag + 8 + i * 3); return t >= 1 ? null : <Moeda key={i} x={300 + t * 450} y={1150 - sen(t * Math.PI) * 380 - (1 - t) * i * 12 + t * -200} />; })}
    <Lu f={f} x={260 + puxa * 26} y={1600} e={1.15} humor={f < cen ? 'neutro' : 'choque'} bD={90 + puxa * 15} bE={25 - puxa * 10} lx={1} />
    <Tag f={f} em={pag} x={540} y={620} t="O QUE VOCÊ JÁ PAGOU" s={46} />
    <Selo f={f} em={cen - 2} x={750} y={1050} t="NÃO VOLTA" s={60} />
  </Cena>; };

/* 11 automatico */
const Engr = ({x, y, r, a, cor}: any) => <g transform={`translate(${x},${y}) rotate(${a})`} filter="url(#recorte)">{N(8).map((i) => <rect key={i} x={-20} y={-r - 26} width={40} height={44} fill={cor} stroke={L} strokeWidth={7} transform={`rotate(${i * 45})`} />)}<circle r={r} fill={cor} stroke={L} strokeWidth={8} /><circle r={r * .32} fill={CR} stroke={L} strokeWidth={7} /></g>;
const C11 = ({f}: F) => { const nao = m('nao'), jus = m('justica'), des = m('desistir'), ped = m('pedido');
  if (f < jus - 14) return <Cena f={f} id="c11a" parede="#bfe0c8">
    <Engr x={720} y={900} r={130} a={f * 4} cor={AM} /><Engr x={900} y={1110} r={80} a={-f * 6.2} cor={LR} />
    {N(3).map((i) => { const t = ((f - S.c11a) / 34 + i / 3) % 1; return <g key={i} opacity={t > .92 ? 0 : 1}><Guia x={760 - t * 100} y={780 + t * 600} e={.55 * (1 - t * .3)} icms={false} r={t * 60} /></g>; })}
    <Lu f={f} x={290} y={1600} e={1.2} humor="feliz" copo={f > nao ? .5 + sen(f / 9) * .5 : 0} />
    <Selo f={f} em={nao} x={340} y={640} t="NÃO PRECISA" s={56} cor={OK} />
    <Tag f={f} em={at('c11a', .2)} x={700} y={1400} t="AUTOMÁTICO" s={48} cor={AM} />
  </Cena>;
  const bate = f >= jus ? ip(f, [jus, jus + 5, jus + 10], [-60, 0, -20]) : -60, rasga = sm(f, des, des + 10);
  return <Cena f={f} id="c11a" parede="#d9a9a0" deco={false}>
    <Tag f={f} em={jus - 12} x={540} y={620} t="EXCEÇÃO: AÇÃO NA JUSTIÇA" s={40} cor={VERM} c={CR} />
    <Gente {...ZE} x={270} y={1610 + sen(f / 8) * 5} e={1.15} humor={f < ped ? 'serio' : 'neutro'} bD={f >= ped ? 95 : f >= des ? 130 : 40} bE={f >= des && f < ped ? 130 : 20} />
    <Tag f={f} em={jus - 8} x={270} y={720} t="SEU ZÉ" s={40} />
    <g filter="url(#recorte)"><rect x={520} y={1410} width={500} height={60} rx={10} fill="#e0a86b" stroke={L} strokeWidth={8} /><path d="M560 1470 v160 M980 1470 v160" stroke={L} strokeWidth={34} /><rect x={840} y={1380} width={130} height={36} rx={8} fill={MD} stroke={L} strokeWidth={7} /></g>
    <g transform={`translate(${720 + rasga * 50},1220) rotate(${rasga * 14})`} filter="url(#recorte)"><path d="M0 -190 H170 V190 H0 l20 -50 l-30 -60 l25 -70 l-30 -60 l20 -70z" fill="#c2415a" stroke={L} strokeWidth={8} /></g>
    <g transform={`translate(${720 - rasga * 50},1220) rotate(${-rasga * 14})`} filter="url(#recorte)"><path d="M0 -190 H-170 V190 H0 l20 -50 l-30 -60 l25 -70 l-30 -60 l20 -70z" fill="#c2415a" stroke={L} strokeWidth={8} /></g>
    <g transform={`translate(${720},1190)`} opacity={1 - rasga}><Txt s={80} c={CR}>AÇÃO</Txt></g>
    <g transform={`translate(900,${1350 - ip(f, [jus - 6, jus, jus + 6, jus + 12], [200, 200, 0, 0])})`} filter="url(#recorte)"><path d="M20 -20 L150 -130" stroke={L} strokeWidth={36} strokeLinecap="round" /><path d="M20 -20 L150 -130" stroke="#c98a52" strokeWidth={20} strokeLinecap="round" /><rect x={-90} y={-55} width={150} height={85} rx={20} fill={MD} stroke={L} strokeWidth={8} /></g>
    <Tag f={f} em={des} x={720} y={1540} t="DESISTIR" s={52} cor={AM} />
    <Pop f={f} em={ped - 3} x={ip(f, [ped, ped + 12], [760, 610])} y={1190}><g filter="url(#recorte)"><rect x={-90} y={-120} width={180} height={240} rx={10} fill={CR} stroke={L} strokeWidth={7} /><Txt y={-60} s={32}>PEDIDO</Txt>{N(4).map((i) => <path key={i} d={`M-60 ${-20 + i * 34} h120`} stroke={CZ} strokeWidth={11} />)}</g></Pop>
  </Cena>; };

/* 12 parcelamento */
const C12 = ({f}: F) => { const enc = m('encerrado'), mis = m('misturado'), dez = m('dezembro');
  const Carne = ({x, y, misto, t}: any) => <g filter="url(#recorte)" transform={`translate(${x},${y})`}><rect x={-160} y={-190} width={320} height={380} rx={14} fill={CR} stroke={L} strokeWidth={8} /><Txt y={-130} s={38}>PARCELAS</Txt>{N(4).map((i) => <g key={i}><rect x={-130} y={-95 + i * 68} width={misto ? 130 : 260} height={50} fill={VERM} stroke={L} strokeWidth={5} />{misto && <rect x={10} y={-95 + i * 68} width={120} height={50} fill={AZ} stroke={L} strokeWidth={5} />}</g>)}</g>;
  if (f < dez - 16) { const corta = sm(f, mis, mis + 16); return <Cena f={f} id="c12a" parede="#e8d29a" deco={false}>
    <Tag f={f} em={S.c12a - 20} x={540} y={620} t="E O PARCELAMENTO?" s={50} />
    <Pop f={f} em={S.c12a - 20} x={290} y={950}><Carne x={0} y={0} /></Pop>
    <Tag f={f} em={S.c12a - 20} x={290} y={720} t="só INSS" s={40} cor={VERM} c={CR} />
    <g transform={`translate(290,${950})`}><Pop f={f} em={enc} x={0} y={0}><rect x={-200} y={-35} width={400} height={70} fill={OK} stroke={L} strokeWidth={7} transform="rotate(-24)" /><g transform="rotate(-24)"><Txt y={18} s={48} c={CR}>ENCERRADO</Txt></g></Pop></g>
    <Pop f={f} em={at('c12a', .34)} x={790} y={950}><g transform={`translate(${corta * 26},0) rotate(${corta * 4})`}><Carne x={0} y={0} misto /></g></Pop>
    <Tag f={f} em={at('c12a', .34) + 6} x={790} y={720} t="misturado" s={40} cor={AZ} c={CR} />
    <Pop f={f} em={mis + 14} x={790} y={1420}><g filter="url(#recorte)"><rect x={-120} y={-130} width={240} height={270} rx={24} fill="#4a5070" stroke={L} strokeWidth={8} /><rect x={-90} y={-100} width={180} height={62} fill="#cfe8c0" stroke={L} strokeWidth={5} />{N(9).map((i) => <circle key={i} cx={-60 + (i % 3) * 60} cy={6 + Math.floor(i / 3) * 46} r={17} fill={(Math.floor(f / 3) % 9) === i ? AM : CR} />)}</g></Pop>
    {f >= mis && <g transform={`translate(795,${ip(f, [mis, mis + 24], [720, 1100])})`} filter="url(#recorte)"><path d={`M-14 0 L${-40 - abs(sen(f / 2)) * 26} 90 M14 0 L${40 + abs(sen(f / 2)) * 26} 90`} stroke={CZ} strokeWidth={22} strokeLinecap="round" /><circle cx={-40} cy={-34} r={30} fill="none" stroke={L} strokeWidth={16} /><circle cx={40} cy={-34} r={30} fill="none" stroke={L} strokeWidth={16} /><path d="M-24 -10 L14 6 M24 -10 L-14 6" stroke={L} strokeWidth={14} /></g>}
    <Tag f={f} em={mis + 18} x={420} y={1580} t="RECEITA RECALCULA" s={38} cor={AM} />
  </Cena>; }
  return <Cena f={f} id="c12a" parede="#e8d29a">
    <Folhinha x={540} y={880} e={1.35} topo="DEZEMBRO" big="31" r={sen(f / 9) * 2} />
    <Tag f={f} em={dez} x={600} y={1220} t="PARCELAS: PAGUE ATÉ" s={44} cor={AM} />
    <Tag f={f} em={dez + 6} x={600} y={1340} t="31/12/2026" s={76} cor={VERM} c={CR} />
    <Lu f={f} x={170} y={1800} e={.85} bD={140 + sen(f / 4) * 14} lx={1} />
    <Moeda x={870 + sen(f / 8) * 10} y={1480 - abs(sen(f / 9)) * 60} e={1.3} />
  </Cena>; };

/* 13 condicao */
const MESES = [['JAN', 'FEV'], ['FEV', 'MAR'], ['MAR', 'ABR'], ['ABR', 'MAI'], ['MAI', 'JUN'], ['JUN', 'JUL']];
const C13 = ({f}: F) => { const imp = m('importante'), jan = m('jan'), jun = m('jun'), seis = m('seis'), v = m('vinte');
  return <Cena f={f} id="c13a" parede="#9fd3c7" deco={false} piso={1640}>
    <Tag f={f} em={imp - 8} x={540} y={620} t="CONTINUA MEI?" s={60} cor={VERM} c={CR} />
    <Tag f={f} em={imp + 16} x={540} y={740} t="PAGUE EM DIA" s={52} cor={AM} />
    {MESES.map(([a, b], i) => { const em = Math.min(jan + (jun - jan) * i / 5, S.c13a + 36 + i * 9), x = 220 + (i % 3) * 320, y = 940 + Math.floor(i / 3) * 310;
      return <Pop key={a} f={f} em={em} x={x} y={y} r={sen(f / 11 + i) * 1.5}><g filter="url(#recorte)"><rect x={-135} y={-135} width={270} height={270} rx={16} fill={CR} stroke={L} strokeWidth={8} /><rect x={-135} y={-135} width={270} height={80} rx={16} fill={VD} stroke={L} strokeWidth={8} /><Txt y={-80} s={42} c={CR}>{'mês ' + a}</Txt><Txt y={16} s={38} c="#5a5566">vence em</Txt><Txt y={90} s={64}>{b}</Txt></g>
        <Pop f={f} em={seis + i * 4} x={105} y={105}><circle r={40} fill={AM} stroke={L} strokeWidth={7} /><Txt y={18} s={48}>{String(i + 1)}</Txt></Pop></Pop>; })}
    <Tag f={f} em={at('c13a', .72)} x={300} y={1500} t="de 2027" s={50} />
    <Pop f={f} em={v - 4} x={780} y={1560} r={6 + sen(f / 6) * 4}><Folhinha x={0} y={0} e={.68} topo="DIA" big="20" /></Pop>
    <Tag f={f} em={v} x={560} y={1760} t="normalmente dia 20" s={42} cor={AM} />
  </Cena>; };

/* 14 atraso */
const C14 = ({f}: F) => { const atr = m('atrasou'), can = m('cancelado'), vol = m('volta'), nv = at('c14a', .68);
  return <Cena f={f} id="c14a" parede="#d98f86">
    <Lu f={f} x={420} y={1710} e={1.12} humor={f < can ? 'neutro' : 'choque'} bE={f < vol ? 25 : 140} bD={f < vol ? 25 : 140} cabeca={f < vol + 12 ? 0 : 9} />
    {f < vol && <g transform={`rotate(${sen(f / 3) * 4} 790 900)`}><Guia x={790} y={900} e={1} mes="ATRASADO" /></g>}
    {N(11).map((i) => { const t = sm(f, vol + i * 2, vol + i * 2 + 9); return f < vol + i * 2 ? null : <Guia key={i} x={760 + sen(i * 2.3) * 40} y={300 + t * (1180 - i * 46)} e={.66} r={sen(i * 1.7) * 11} />; })}
    <Tag f={f} em={atr} x={320} y={600} t="ATRASOU?" s={70} cor={AM} />
    <Selo f={f} em={can} x={540} y={730} t="PERDÃO CANCELADO" s={54} />
    <Tag f={f} em={vol + 6} x={540} y={860} t="A DÍVIDA VOLTA" s={50} cor={VERM} c={CR} />
    <g transform="translate(150,1560)" filter="url(#recorte)">
      <g transform={`rotate(${-12 + sen(f / 10) * 2})`}><path d="M-70 -90 H-6 l-14 40 l20 40 l-18 50 H-70z M6 -90 H70 V60 H0 l18 -52 l-20 -40z" fill={CR} stroke={L} strokeWidth={7} /></g>
      <path d="M-100 0 H100 L76 170 H-76z" fill={CZ} stroke={L} strokeWidth={8} />{[-40, 0, 40].map((k) => <path key={k} d={`M${k} 24 L${k * .8} 146`} stroke={L} strokeWidth={8} />)}</g>
    <Tag f={f} em={nv} x={460} y={1790} t="PARCELAMENTO NÃO VOLTA" s={40} />
  </Cena>; };

/* 15 alarme */
const Relogio = ({x, y, f, toca}: any) => <g transform={`translate(${x},${y}) rotate(${toca ? sen(f * 2.2) * 7 : 0})`} filter="url(#recorte)">
  {[-80, 80].map((k) => <circle key={k} cx={k} cy={-95} r={48} fill={AM} stroke={L} strokeWidth={8} />)}<path d="M-80 90 L-110 140 M80 90 L110 140" stroke={L} strokeWidth={18} strokeLinecap="round" />
  <circle r={125} fill={VERM} stroke={L} strokeWidth={9} /><circle r={96} fill={CR} stroke={L} strokeWidth={6} /><path d="M0 0 V-66 M0 0 L44 26" stroke={L} strokeWidth={12} strokeLinecap="round" />
</g>;
const C15 = ({f}: F) => { const deb = m('debito'), ala = m('alarme'), bol = m('boletos'), dia = m('dia');
  return <Cena f={f} id="c15a" parede="#f1c9a0" deco={false}>
    <Lu f={f} x={250} y={1610} e={1.1} humor="feliz" bD={f >= deb - 6 ? 108 + sen(f / 5) * 5 : 20} lx={1} />
    <Pop f={f} em={deb - 8} x={700} y={1000}><g filter="url(#recorte)"><rect x={-260} y={-110} width={520} height={220} rx={24} fill={CR} stroke={L} strokeWidth={8} /><Txt y={-30} s={40}>DÉBITO AUTOMÁTICO</Txt>
      <rect x={-90} y={8} width={180} height={76} rx={38} fill={f >= deb + 6 ? OK : CZ} stroke={L} strokeWidth={7} /><circle cx={-52 + sm(f, deb, deb + 8) * 104} cy={46} r={30} fill={CR} stroke={L} strokeWidth={6} /></g></Pop>
    <Pop f={f} em={ala - 4} x={850} y={720}><Relogio x={0} y={0} f={f} toca={f < ala + 30} /></Pop>
    <Balcao y={1475} w={1000} nome="MEI" toldo={false} />
    {MESES.map(([a], i) => { const x = 140 + i * 160, em = S.c15a + 4 + i * 4; return <Pop key={a} f={f} em={em} x={x} y={1360 + sen(f / 8 + i) * 8}><Guia x={0} y={0} e={.52} mes={a} />
      <Pop f={f} em={bol + i * 4} x={20} y={66}><circle r={40} fill={OK} stroke={L} strokeWidth={7} /><path d="M-18 0 l12 14 l24 -28" fill="none" stroke={CR} strokeWidth={12} strokeLinecap="round" /></Pop></Pop>; })}
    <Selo f={f} em={dia} x={420} y={680} t="6 EM DIA" s={64} cor={OK} />
  </Cena>; };

/* 16 fechou */
const C16 = ({f}: F) => { const fe = m('fechou'), meses = m('meses'), ret = m('retroativa'), ex = Math.max(at('c16a', .6), m('meses') + 36);
  const Loja = () => <g filter="url(#recorte)"><rect x={520} y={820} width={440} height={720} fill="#c9b8a0" stroke={L} strokeWidth={9} /><rect x={590} y={1060} width={300} height={480} fill="#8a6a52" stroke={L} strokeWidth={8} />{N(7).map((i) => <path key={i} d={`M590 ${1100 + i * 62} h300`} stroke={L} strokeWidth={6} />)}</g>;
  if (f < ex - 6) return <Cena f={f} id="c16a" parede="#b9c4d8" deco={false}>
    <Loja /><Toldo x={740} y={820} w={470} />
    <Pop f={f} em={fe - 4} x={740} y={1180} r={-6 + sen(f / 10) * 3}><g filter="url(#recorte)"><rect x={-170} y={-70} width={340} height={140} rx={14} fill={CR} stroke={L} strokeWidth={8} /><Txt y={-6} s={46}>MEI</Txt><Txt y={50} s={46}>BAIXADO</Txt></g></Pop>
    <Gente {...ZE} x={270} y={1600 + sen(f / 8) * 5} e={1.15} humor={f < fe + 30 ? 'serio' : 'feliz'} bD={f < fe + 30 ? 20 : 145} />
    <Tag f={f} em={S.c16a + 3} x={300} y={750} t="SEU ZÉ FECHOU" s={38} />
    {(() => { const k = sm(f, fe + 30, fe + 50); return <g opacity={1 - k}><Guia x={930} y={1430 - k * 500} e={.6} r={k * 90} icms={false} /></g>; })()}
    <Confete f={f} em={fe + 46} x={900} y={950} n={22} />
    <Selo f={f} em={fe + 40} x={600} y={620} t="TAMBÉM É PERDOADO" s={44} cor={OK} />
    <Tag f={f} em={meses - 20} x={450} y={880} t="regra dos 6 meses" s={38} cor={AM} />
    {f >= meses && <path d="M230 930 L670 835" stroke={VERM} strokeWidth={18} strokeLinecap="round" strokeDasharray={460} strokeDashoffset={460 * (1 - sm(f, meses, meses + 8))} />}
    <Tag f={f} em={meses + 8} x={350} y={1010} t="NÃO PRECISA" s={42} cor={OK} c={CR} />
  </Cena>;
  const volta = sm(f, ret - 14, ret + 16);
  return <Cena f={f} id="c16a" parede="#d9a9a0" deco={false}>
    <Tag f={f} em={ex - 4} x={540} y={620} t="EXCEÇÃO" s={70} cor={VERM} c={CR} />
    <Folhinha x={760} y={950} topo="BAIXA" big={['JUN', 'MAI', 'ABR', 'MAR', 'FEV', 'JAN'][Math.max(0, Math.min(5, Math.floor((f - ret + 18) / 6)))]} r={sen(f / 3) * (1 - volta) * 6} />
    <path d="M960 760 C860 640 640 660 600 830" fill="none" stroke={L} strokeWidth={20} strokeDasharray={500} strokeDashoffset={500 * (1 - volta)} />
    {volta > .95 && <path d="M560 780 L600 850 L650 790z" fill={L} />}
    <Gente {...ZE} x={240} y={1600 + sen(f / 8) * 5} e={1.15} humor={f < ret ? 'neutro' : 'choque'} bD={60} />
    <g filter="url(#recorte)"><rect x={440} y={1260} width={560} height={50} rx={25} fill={CR} stroke={L} strokeWidth={7} /><rect x={440 + (1 - volta) * 400} y={1260} width={160 + volta * 400} height={50} rx={25} fill={VERM} stroke={L} strokeWidth={7} /></g>
    <Tag f={f} em={ex + 8} x={720} y={1370} t="período da dívida" s={38} />
    <Selo f={f} em={ret} x={700} y={1140} t="DESENQUADRADO" s={50} />
    <Tag f={f} em={ret + 10} x={710} y={1490} t="com data retroativa" s={38} cor={AM} />
    <Selo f={f} em={at('c16a', .9)} x={540} y={1700} t="SEM PERDÃO" s={56} />
  </Cena>; };

/* 17 aposenta */
const Carteira = ({x, y, f, e = 1}: any) => <g transform={`translate(${x},${y}) scale(${e})`} filter="url(#recorte)">
  <rect x={-260} y={-230} width={520} height={460} rx={24} fill="#3f6b8f" stroke={L} strokeWidth={9} /><rect x={-230} y={-140} width={460} height={340} rx={12} fill={CR} stroke={L} strokeWidth={6} /><Txt y={-168} s={42} c={CR}>TEMPO DE INSS</Txt>
  {N(12).map((i) => { const px = -165 + (i % 4) * 110, py = -80 + Math.floor(i / 4) * 105; return i === 6 ? <g key={i}><rect x={px - 44} y={py - 40} width={88} height={80} rx={8} fill={AM} opacity={.4 + .3 * sen(f / 5)} /><rect x={px - 44} y={py - 40} width={88} height={80} rx={8} fill="none" stroke={L} strokeWidth={7} strokeDasharray="18 12" strokeDashoffset={f * 2} /><Txt x={px} y={py + 24} s={66} c={VERM}>?</Txt></g>
    : <g key={i} opacity={f >= S.c17a + 4 + i * 3 ? 1 : 0}><rect x={px - 44} y={py - 40} width={88} height={80} rx={8} fill={OK} stroke={L} strokeWidth={6} /><path d={`M${px - 20} ${py} l14 16 l28 -32`} fill="none" stroke={CR} strokeWidth={11} strokeLinecap="round" /></g>; })}
</g>;
const C17 = ({f}: F) => { const apo = m('aposentadoria'), gar = m('garantiu'), inf = m('informar');
  if (f < inf - 22) return <Cena f={f} id="c17a" parede="#b8a8d0" deco={false}>
    <Tag f={f} em={S.c17a + 4} x={540} y={620} t="QUASE NINGUÉM FALA" s={46} cor={AM} />
    <Pop f={f} em={S.c17a} x={660} y={1000}><Carteira x={0} y={0} f={f} /></Pop>
    <Lu f={f} x={230} y={1620} e={1.05} humor={f < gar ? 'neutro' : 'serio'} bD={100 + sen(f / 10) * 8} lx={1} />
    <Tag f={f} em={apo - 3} x={660} y={1330} t="CONTA PRA APOSENTADORIA?" s={32} />
    <Selo f={f} em={gar} x={660} y={1480} t="NINGUÉM GARANTIU" s={40} />
  </Cena>;
  const k = sm(f, inf - 6, inf + 34);
  return <Cena f={f} id="c17a" parede="#b8d0e0" deco={false}>
    <Predio x={260} y={1460} t="RECEITA" e={1.05} /><Predio x={820} y={1460} t="INSS" e={1.05} cor="#c9d8b8" />
    <Envelope x={260 + k * 560} y={1040 - sen(k * Math.PI) * 330 + k * 30} r={k * 12} e={1.1} />
    <Tag f={f} em={inf} x={540} y={640} t="A RECEITA AVISA O INSS" s={40} />
    <Pop f={f} em={at('c17a', .84)} x={820} y={900} r={sen(f / 4) * 6}><g filter="url(#recorte)"><circle r={90} fill={CR} stroke={L} strokeWidth={9} /><Txt y={44} s={130} c={VERM}>?</Txt></g></Pop>
    <Tag f={f} em={at('c17a', .88)} x={650} y={1620} t="o INSS ainda vai dizer" s={38} cor={AM} />
  </Cena>; };

/* 18 regra */
const C18 = ({f}: F) => { const paga = m('paga'), con = m('contador'), a = ip(f, [paga - 4, paga + 8, paga + 14], [0, -16, -13]), bal = a + sen(f / 9);
  if (f < con - 24) { const rad = -bal * Math.PI / 180, ex = 540 - 310 * Math.cos(rad), ey = 900 - 310 * sen(rad), dx = 540 + 310 * Math.cos(rad), dy = 900 + 310 * sen(rad);
    const Prato = ({x, y, children}: any) => <g><path d={`M${x} ${y} l-120 230 M${x} ${y} l120 230`} stroke={L} strokeWidth={8} /><g transform={`translate(${x},${y + 230})`}>{children}<path d="M-150 0 H150 Q120 74 0 74 Q-120 74 -150 0z" fill={AM} stroke={L} strokeWidth={8} /></g></g>;
    return <Cena f={f} id="c18a" parede="#e5d3b0" deco={false}>
      <Tag f={f} em={S.c18a + 4} x={540} y={620} t="REGRA GERAL" s={66} cor={AZ} c={CR} />
      <g filter="url(#recorte)"><path d="M540 880 V1500" stroke={L} strokeWidth={46} /><path d="M540 880 V1500" stroke={MD} strokeWidth={28} /><path d="M390 1530 H690 L640 1470 H440z" fill={MD} stroke={L} strokeWidth={8} />
        <path d={`M${ex} ${ey} L${dx} ${dy}`} stroke={L} strokeWidth={30} strokeLinecap="round" />
        <Prato x={dx} y={dy}>{N(3).map((i) => <Pop key={i} f={f} em={paga - 8 + i * 4} x={-50 + i * 50} y={-44}><Moeda x={0} y={0} /></Pop>)}</Prato>
        <Prato x={ex} y={ey}><g transform="translate(0,-90)"><Guia x={0} y={0} e={.5} icms={false} /></g><Pop f={f} em={paga + 8} x={70} y={-160}><Txt s={130} c={VERM}>?</Txt></Pop></Prato>
      </g>
      <Tag f={f} em={paga} x={780} y={1560} t="CONTA O PAGO" s={40} cor={OK} c={CR} />
      <Tag f={f} em={paga + 14} x={270} y={1560} t="perdoado: ?" s={40} />
    </Cena>; }
  return <Cena f={f} id="c18a" parede="#c3e0d0">
    <Lu f={f} x={290} y={1600} e={1.15} humor={f < at('c18a', .9) ? 'neutro' : 'feliz'} bD={70 + sen(f / 7) * 12} lx={1} />
    <Gente x={790} y={1600 + sen(f / 9 + 2) * 5} e={1.15} roupa={AZ} pele="#e8b48f" cabelo="#6b6470" liso oculos humor="feliz" bE={con + 8 < f ? 110 + sen(f / 6) * 8 : 40} lx={-1} />
    <Tag f={f} em={con - 16} x={790} y={720} t="CONTADOR" s={46} cor={AM} />
    <Pop f={f} em={con} x={540 + sen(f / 10) * 30} y={1010}><g filter="url(#recorte)"><circle r={90} fill="rgba(200,235,245,.85)" stroke={L} strokeWidth={14} /><path d="M62 66 L130 134" stroke={L} strokeWidth={34} strokeLinecap="round" /><Txt y={30} s={90}>?</Txt></g></Pop>
    <Tag f={f} em={at('c18a', .82)} x={400} y={660} t="OU O INSS" s={46} />
  </Cena>; };

/* 19 conferir */
const C19 = ({f}: F) => { const reg = m('regularize'), ec = m('ecac'), troca = ec - 20;
  return <Cena f={f} id="c19a" parede="#a8c0d8">
    <Tag f={f} em={S.c19a + 4} x={540} y={620} t="A PARTIR DE JANEIRO" s={48} cor={AM} />
    <Lu f={f} x={175} y={1660} e={.9} humor={f < ec ? 'neutro' : 'feliz'} bD={95 + sen(f / 3) * 6} lx={1} />
    <Note x={690} y={1360} e={.84}>
      {f < troca ? <g><rect x={-298} y={-398} width={596} height={80} fill={AZ} /><Pop f={f} em={reg - 4} x={0} y={-250}><Txt s={60}>REGULARIZE</Txt></Pop><Pop f={f} em={reg + 8} x={0} y={-160}><Txt s={40} c="#5a5566">dívida ativa</Txt></Pop></g>
        : <g><rect x={-298} y={-398} width={596} height={80} fill={VD} /><Pop f={f} em={troca} x={0} y={-250}><Txt s={84}>e-CAC</Txt></Pop><Pop f={f} em={troca + 10} x={0} y={-160}><Txt s={40} c="#5a5566">serviços da Receita</Txt></Pop></g>}
      {N(3).map((i) => <rect key={i} x={-240} y={-128 + i * 32} width={480 * sm(f, (f < troca ? reg : ec) + i * 6, (f < troca ? reg : ec) + i * 6 + 10)} height={16} rx={8} fill={CZ} />)}
    </Note>
  </Cena>; };

/* 20 espera */
const C20 = ({f}: F) => { const dez = m('dez'), dec = m('declaracao'), a = S.c20a;
  if (f < dec - 18) { const dia = Math.max(1, Math.min(10, 1 + Math.floor((f - a) / Math.max(1, (dez - 12 - a) / 9))));
    return <Cena f={f} id="c20a" parede="#f0d0b8" deco={false}>
      <Folhinha x={620} y={920} e={1.4} topo="JAN 2027" big={String(dia)} cor={dia === 10 ? OK : VERM} r={sen(f / 2.5) * (dia < 10 ? 2 : 0)} />
      <g filter="url(#recorte)"><rect x={360} y={1270} width={540} height={70} rx={35} fill={CR} stroke={L} strokeWidth={8} /><rect x={372} y={1282} width={516 * ip(f, [a, dez], [.08, 1])} height={46} rx={23} fill={OK} /></g>
      <Tag f={f} em={a + 6} x={600} y={1770} t="o sistema atualizando..." s={36} />
      <Lu f={f} x={190} y={1640} e={1} humor={f < dez ? 'neutro' : 'feliz'} bD={f >= dez ? 145 : 30} lx={1} />
      <Selo f={f} em={dez} x={540} y={620} t="ESPERE ATÉ DIA 10" s={50} cor={OK} />
    </Cena>; }
  return <Cena f={f} id="c20a" parede="#d8c8e8" deco={false}>
    <g transform={`translate(650,1100) rotate(${sen(f / 14)})`} filter="url(#recorte)"><rect x={-280} y={-400} width={560} height={800} rx={26} fill="#c98a52" stroke={L} strokeWidth={9} /><rect x={-240} y={-340} width={480} height={700} fill={CR} stroke={L} strokeWidth={6} /><rect x={-90} y={-430} width={180} height={66} rx={16} fill={CZ} stroke={L} strokeWidth={7} />
      <Txt y={-250} s={52}>DECLARAÇÃO</Txt><Txt y={-180} s={52}>ANUAL DO MEI</Txt>
      {N(4).map((i) => <Pop key={i} f={f} em={dec + 2 + i * 6} x={(i % 2 ? 14 : -14)} y={230 - i * 100} r={(i % 2 ? 4 : -4)}><rect x={-200} y={-55} width={400} height={110} rx={10} fill="#f3e2b8" stroke={L} strokeWidth={6} /><Txt y={20} s={52} c={VERM}>ATRASADA</Txt></Pop>)}
    </g>
    <Lu f={f} x={170} y={1640} e={.95} bD={120 + sen(f / 8) * 8} lx={1} />
    <Selo f={f} em={dec} x={540} y={620} t="CONTINUA OBRIGATÓRIA" s={44} />
    <Tag f={f} em={at('c20a', .85)} x={620} y={1580} t="inclusive as atrasadas" s={40} cor={AM} />
  </Cena>; };

/* 21 golpe */
const Golpista = ({x, y, f, e = 1}: any) => <g transform={`translate(${x},${y + sen(f / 7) * 6}) scale(${e})`} filter="url(#recorte)">
  <path d="M-200 0 Q-200 -330 0 -340 Q200 -330 200 0z" fill={RX} stroke={L} strokeWidth={9} /><path d="M-130 -290 Q-140 -500 0 -520 Q140 -500 130 -290 Q70 -230 0 -230 Q-70 -230 -130 -290z" fill={RX} stroke={L} strokeWidth={9} />
  <ellipse cy={-350} rx={88} ry={96} fill="#2a1f38" /><path d="M-52 -372 l40 14 M52 -372 l-40 14" stroke={AM} strokeWidth={14} strokeLinecap="round" /><path d="M-44 -310 Q0 -280 44 -312" fill="none" stroke={AM} strokeWidth={10} strokeLinecap="round" />
</g>;
const Balao = ({x, y, t, cor = CR}: any) => <g transform={`translate(${x},${y})`} filter="url(#recorte)"><path d={`M${-t.length * 20 - 30} -60 H${t.length * 20 + 30} V60 H-20 L-70 110 L-60 60 H${-t.length * 20 - 30}z`} fill={cor} stroke={L} strokeWidth={8} strokeLinejoin="round" /><Txt y={16} s={44}>{t}</Txt></g>;
const C21 = ({f}: F) => { const gol = m('golpe'), pix = m('pix'), sen_ = m('senha'), ofi = m('oficial'), corta = sm(f, pix + 24, pix + 32);
  if (f < ofi - 34) return <Cena f={f} id="c21a" parede="#8d7fae" chao="#4d4368" deco={false}>
    <Golpista x={790} y={1560} f={f} e={1.2} />
    <Celular x={610 + sen(f / 4) * 8} y={1330} e={.36} r={-10}><circle r={60} fill={VERM} /><Txt y={24} s={70} c={CR}>!</Txt></Celular>
    {N(3).map((i) => { const t = ((f - S.c21a) / 40 + i / 3) % 1; return <Envelope key={i} x={590 - t * 200} y={1220 - sen(t * Math.PI) * 180 + t * 40} e={.45} r={-20 + t * 30} cor={AM} />; })}
    <Lu f={f} x={260} y={1600} e={1.05} humor="serio" bD={f >= sen_ ? 140 : 40} lx={1} />
    {f < sen_ + 14 && <Selo f={f} em={gol} x={540} y={620} t="GOLPE!" s={90} />}
    <Pop f={f} em={pix - 8} x={540 + sen(f / 6) * 8} y={720}>{[-1, 1].map((l) => <g key={l} transform={`translate(${l * corta * 90},${corta * 40}) rotate(${l * corta * 16})`}><g style={{clipPath: l < 0 ? 'inset(-50% 50% -50% -50%)' : 'inset(-50% -50% -50% 50%)', transformBox: 'fill-box'} as any}><Balao x={0} y={0} t="PIX PRA LIBERAR" /></g></g>)}</Pop>
    <Tag f={f} em={pix + 8} x={540} y={1800} t="É GRÁTIS E AUTOMÁTICO" s={36} cor={OK} c={CR} />
    {f >= sen_ - 8 && <g><path d={`M720 1000 Q560 940 440 ${ip(f, [sen_ - 8, sen_ + 8], [960, 1200])}`} fill="none" stroke={CR} strokeWidth={7} /><g transform={`translate(440,${ip(f, [sen_ - 8, sen_ + 8], [960, 1200])})`}><path d="M0 0 v60 a34 34 0 1 1 -64 -10" fill="none" stroke={L} strokeWidth={20} /><path d="M0 0 v60 a34 34 0 1 1 -64 -10" fill="none" stroke={CZ} strokeWidth={9} /></g></g>}
    <Tag f={f} em={sen_} x={430} y={1690} t="senha: ****" s={46} cor={AM} />
    <Selo f={f} em={sen_ + 14} x={540} y={620} t="É GOLPE" s={90} />
  </Cena>;
  const url = 'regularize.pgfn.gov.br', n = Math.floor(ip(f, [ofi - 30, ofi + 8], [0, url.length]));
  return <Cena f={f} id="c21a" parede="#bfe0c8">
    <Tag f={f} em={ofi - 30} x={540} y={620} t="DIGITE VOCÊ MESMO" s={50} cor={AM} />
    <Lu f={f} x={175} y={1700} e={.9} humor="feliz" bD={95 + sen(f / 1.6) * 7} lx={1} />
    <Note x={690} y={1340} e={.84}><rect x={-270} y={-290} width={540} height={96} rx={48} fill="#fff" stroke={L} strokeWidth={7} /><Txt x={-238} y={-228} s={32} a="start">{url.slice(0, n)}</Txt>{Math.floor(f / 8) % 2 === 0 && <path d={`M${-236 + n * 21} -270 v56`} stroke={L} strokeWidth={6} />}<Pop f={f} em={ofi + 8} x={0} y={-110}><circle r={58} fill={OK} stroke={L} strokeWidth={8} /><path d="M-28 0 l20 22 l40 -46" fill="none" stroke={CR} strokeWidth={16} strokeLinecap="round" /></Pop></Note>
    <Selo f={f} em={ofi} x={620} y={800} t="SITE OFICIAL" s={56} cor={OK} />
  </Cena>; };

/* 22 bonus */
const C22 = ({f}: F) => { const o = m('oitenta'), c1 = m('cento10'), c4 = m('cento40'), emp = m('empregados');
  if (f < emp - 30) { const h = f < o ? 0 : f < c1 ? 81 * sm(f, o, o + 8) : f < c4 ? 81 + 29 * sm(f, c1, c1 + 8) : 110 + 30 * sm(f, c4, c4 + 8);
    const Barra = ({x, v, ano, em, cor}: any) => <g>{f >= em && <g filter="url(#recorte)"><rect x={x - 105} y={1500 - v * 5.2 * sm(f, em, em + 10)} width={210} height={v * 5.2 * sm(f, em, em + 10)} fill={cor} stroke={L} strokeWidth={8} /></g>}<Tag f={f} em={em + 6} x={x} y={1500 - v * 5.2 - 70} t={v + ' mil'} s={52} /><Tag f={f} em={em} x={x} y={1560} t={ano} s={40} cor={AM} /></g>;
    return <Cena f={f} id="c22a" parede="#f3d9a8" piso={1500} deco={false}>
      <Tag f={f} em={S.c22a + 4} x={540} y={600} t="LIMITE POR ANO" s={54} cor={AZ} c={CR} />
      <Barra x={220} v={81} ano="antes" em={Math.min(o, S.c22a - 14)} cor={CZ} /><Barra x={540} v={110} ano="2027" em={c1} cor={VD} /><Barra x={860} v={140} ano="2028" em={c4} cor={OK} />
      <Pop f={f} em={S.c22a + 10} x={160} y={800 + sen(f / 9) * 14}><Moeda x={0} y={0} e={1.3} /></Pop>
    </Cena>; }
  const entra = sm(f, emp - 10, emp + 18);
  return <Cena f={f} id="c22a" parede="#8fd0c8" deco={false}>
    <Toldo />
    <Gente x={250} y={1590 + sen(f / 8) * 5} e={1} roupa={RX} pele="#e8b48f" cabelo="#c9952f" longo humor="feliz" bD={130 + sen(f / 6) * 8} />
    <Gente x={1250 - entra * 420} y={1590 - abs(sen(f / 4)) * 16 * (1 - entra)} e={1} roupa="#c2415a" pele="#8a5536" cabelo="#1c1416" humor="feliz" bE={f > emp + 18 ? 130 + sen(f / 6) * 8 : 20} />
    <Lu f={f} x={540} y={1570} e={1.15} humor="feliz" />
    <Balcao y={1400} w={900} />
    <Selo f={f} em={emp} x={540} y={790} t="1 → 2 EMPREGADOS" s={50} cor={OK} />
  </Cena>; };

/* 23 fim */
const C23 = ({f}: F) => { const r1 = m('resumo1'), r2 = m('resumo2'), r3 = m('resumo3'), man = m('manda'), a = S.c23a;
  if (f < r2 - 30) return <Cena f={f} id="c23a" parede="#c5b3dd" deco={false}>
    <Pop f={f} em={a - 12} x={540} y={1150}><Guia x={0} y={0} e={2} icms={false} inss={f < r1} /></Pop>
    <Confete f={f} em={r1} x={540} y={1150} />
    <Tag f={f} em={a + 4} x={540} y={660} t="INSS até 13/10/2026" s={52} cor={VERM} c={CR} />
    <Selo f={f} em={r1} x={540} y={1620} t="SOME" s={96} cor={OK} />
  </Cena>;
  const ini3 = Math.min(r3 - 34, r2 + 34);
  if (f < ini3) return <Cena f={f} id="c23a" parede="#a9cfe0" deco={false}>
    <Pop f={f} em={r2 - 32} x={540} y={1100}><g filter="url(#recorte)"><rect x={-340} y={-210} width={680} height={420} rx={24} fill={AZ} stroke={L} strokeWidth={10} /><Txt y={44} s={122} c={CR}>ICMS/ISS</Txt></g>
      <Pop f={f} em={r2 - 6} x={0} y={-214}><circle r={60} fill={VERM} stroke={L} strokeWidth={9} /><circle cx={-18} cy={-18} r={15} fill={CR} /></Pop></Pop>
    <Selo f={f} em={r2} x={540} y={1540} t="FICAM" s={110} />
  </Cena>;
  if (f < man - 12) return <Cena f={f} id="c23a" parede="#e8d29a" deco={false}>
    <g filter="url(#recorte)"><rect x={90} y={720} width={900} height={760} rx={24} fill={CR} stroke={L} strokeWidth={10} /><rect x={90} y={720} width={900} height={150} rx={24} fill={VD} stroke={L} strokeWidth={10} /><Txt x={540} y={820} s={66} c={CR}>BOLETOS DE 2027</Txt>
      {MESES.map(([mes], i) => <g key={mes} transform={`translate(${260 + (i % 3) * 280},${1050 + Math.floor(i / 3) * 280})`}><rect x={-110} y={-110} width={220} height={220} rx={16} fill="#eee3c8" stroke={L} strokeWidth={7} /><Txt y={-46} s={52}>{mes}</Txt><Pop f={f} em={ini3 + 8 + i * 4} x={0} y={30}><path d="M-52 0 l36 40 l72 -84" fill="none" stroke={OK} strokeWidth={28} strokeLinecap="round" /></Pop></g>)}</g>
    <Selo f={f} em={ini3 + 30} x={540} y={1570} t="PAGOS EM DIA" s={68} cor={OK} />
  </Cena>;
  const k = sm(f, man, man + 30);
  return <Cena f={f} id="c23a" parede="#8fd0c8" deco={false}>
    <Lu f={f} x={250} y={1620} e={1.15} humor="feliz" bD={f < man + 6 ? 150 : 110 + sen(f / 4) * 25} lx={1} />
    <Gente {...ZE} x={830} y={1620 + sen(f / 9) * 5} e={1.15} humor={f > man + 30 ? 'feliz' : 'neutro'} bE={55} lx={-1} />
    <Celular x={560} y={1250} e={.42} r={-8}>{f >= man + 30 && <g><circle r={70} fill={VERM} stroke={L} strokeWidth={8} /><path d="M-22 -36 L40 0 L-22 36z" fill={CR} /></g>}</Celular>
    <g opacity={k < 1 ? 1 : 0}><g transform={`translate(${390 + k * 170},${1000 - sen(k * Math.PI) * 300 + k * 250}) rotate(${-10 + k * 40})`} filter="url(#recorte)"><path d="M-90 -30 L100 0 L-90 40 L-50 6z" fill={CR} stroke={L} strokeWidth={8} strokeLinejoin="round" /></g></g>
    <Estouro f={f} em={man + 30} x={560} y={1250} r={140} />
    <Tag f={f} em={man + 4} x={540} y={640} t="MANDA PRO SEU AMIGO MEI" s={40} cor={AM} />
  </Cena>; };

/* 24 urgente: o prazo de 31/12 */
const C24 = ({f}: F) => { const pz = m('prazo'), pg = m('pgmei'), ap = m('apurado'), per = m('registrado'), ge = m('gerar'), en = m('entrega');
  if (f < pg - 10) return <Cena f={f} id="c24a" parede="#e8a08f" deco={false}>
    <Tag f={f} em={S.c24a + 4} x={540} y={620} t="ATENÇÃO: TEM PRAZO" s={50} cor={AM} />
    <Pop f={f} em={S.c24a - 10} x={755} y={1040} r={sen(f / 9) * 3}><g filter="url(#recorte)"><rect x={-250} y={-260} width={500} height={520} rx={26} fill={CR} stroke={L} strokeWidth={10} /><rect x={-250} y={-260} width={500} height={140} rx={26} fill={VERM} stroke={L} strokeWidth={10} /><Txt y={-166} s={60} c={CR}>DEZEMBRO</Txt><Txt y={150} s={230}>31</Txt></g></Pop>
    <Estouro f={f} em={pz} x={755} y={1090} r={300} />
    <Lu f={f} x={250} y={1620} e={1.15} humor="serio" bD={110 + sen(f / 5) * 12} />
  </Cena>;
  if (f < en - 8) { const sim = f >= ge + 8;
    return <Cena f={f} id="c24a" parede="#a9cfe0" deco={false}>
      <Tag f={f} em={pg - 8} x={270} y={620} t="PGMEI" s={60} cor={AZ} c={CR} />
      <Tag f={f} em={pg + 36} x={720} y={620} t="ATÉ 31/12/2026" s={46} cor={VERM} c={CR} r={3} />
      <g filter="url(#recorte)"><rect x={140} y={730} width={800} height={600} rx={28} fill={CR} stroke={L} strokeWidth={10} />
        <Txt x={340} y={820} s={46}>MÊS</Txt><Txt x={720} y={820} s={46}>APURADO</Txt><path d="M170 850 h740" stroke={L} strokeWidth={7} />
        {['FEV', 'MAR', 'ABR'].map((mes, i) => { const nao = i === 1, y = 940 + i * 140, k = nao && f >= ap && !sim ? 1 + abs(sen((f - ap) / 5)) * .12 : 1;
          return <g key={mes}><Txt x={340} y={y + 20} s={60}>{mes}</Txt><g transform={`translate(720,${y}) scale(${k})`}><rect x={-120} y={-55} width={240} height={110} rx={18} fill={nao && !sim ? VERM : OK} stroke={L} strokeWidth={7} /><Txt y={22} s={62} c={CR}>{nao && !sim ? 'NÃO' : 'SIM'}</Txt></g></g>; })}
        {f < ap && <rect x={180} y={1018} width={720} height={126} rx={24} fill="none" stroke={AM} strokeWidth={10 + abs(sen(f / 7)) * 8} />}
      </g>
      <Selo f={f} em={per} x={540} y={1400} t={sim ? 'AGORA ENTRA' : 'NÃO É PERDOADO'} s={56} cor={sim ? OK : VERM} />
      <Pop f={f} em={ge - 6} x={540} y={1595} e={f >= ge && f < ge + 8 ? .9 : 1}><g filter="url(#recorte)"><rect x={-340} y={-62} width={680} height={124} rx={62} fill={VD} stroke={L} strokeWidth={9} /><Txt y={20} s={52} c={CR}>APURAR / GERAR DAS</Txt></g></Pop>
      <Estouro f={f} em={ge} x={720} y={1080} r={150} />
    </Cena>; }
  const some = sm(f, m('semela') - 6, m('semela') + 8);
  return <Cena f={f} id="c24a" parede="#e8d29a" deco={false}>
    <Tag f={f} em={en - 4} x={540} y={620} t="FALTA DECLARAÇÃO?" s={52} cor={AM} />
    <Pop f={f} em={en - 6} x={ip(f, [m('semela') - 6, m('semela') + 8], [540, 330])} y={1090}><g filter="url(#recorte)"><rect x={-200} y={-270} width={400} height={540} rx={20} fill={MD} stroke={L} strokeWidth={9} /><rect x={-168} y={-225} width={336} height={470} rx={8} fill={CR} stroke={L} strokeWidth={6} /><rect x={-70} y={-300} width={140} height={60} rx={12} fill={CZ} stroke={L} strokeWidth={7} /><Txt y={-140} s={38}>DECLARAÇÃO</Txt><Txt y={-92} s={38}>ANUAL</Txt>{N(5).map((i) => <path key={i} d={`M-120 ${-20 + i * 52} h240`} stroke={CZ} strokeWidth={14} />)}</g></Pop>
    <Selo f={f} em={en + 6} x={ip(f, [m('semela') - 6, m('semela') + 8], [540, 330])} y={1300} t="ENTREGA" s={64} cor={OK} />
    <Pop f={f} em={m('semela')} x={790} y={1090}><Guia x={0} y={0} e={1.25} /></Pop>
    <g opacity={some}><path d="M545 1090 h60 m-28 -30 l32 30 l-32 30" fill="none" stroke={L} strokeWidth={18} strokeLinecap="round" /></g>
    <Tag f={f} em={m('semela') + 6} x={540} y={1520} t="DEPOIS GERA O DAS" s={46} cor={VD} c={CR} />
  </Cena>; };

export const CENAS: Record<string, React.FC<F>> = {c1a: C1, c2a: C2, c3a: C3, c4a: C4, c5a: C5, c6a: C6, c7a: C7, c8a: C8, c9a: C9, c10a: C10, c11a: C11, c24a: C24, c12a: C12, c13a: C13, c14a: C14, c15a: C15, c16a: C16, c17a: C17, c18a: C18, c19a: C19, c20a: C20, c21a: C21, c22a: C22, c23a: C23};
