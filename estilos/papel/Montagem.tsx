import React from 'react';
import {AbsoluteFill, Img, random, staticFile, useCurrentFrame, Easing} from 'remotion';
import {W, H, DEITADO, L, C, S, CAMADA, MAPA, ip, Carimbo, Idioma, Etiqueta, marco, texto} from './base';
import {Legenda} from './Legenda';
type F = {f: number};
// camada de texto: joga fora todo ramo da cena que não leva texto, para o render por idioma ficar leve
const poda = (n: React.ReactNode): React.ReactNode => {
  if (Array.isArray(n)) { const r = n.map(poda); return r.some((x) => x !== null) ? r.map((x, i) => <React.Fragment key={i}>{x}</React.Fragment>) : null; }
  if (!React.isValidElement(n)) return null;
  const p = n.props as any; if (n.type === Idioma || n.type === Etiqueta || p['data-idioma']) return n;
  const filhos = poda(p.children); return filhos === null ? null : React.cloneElement(n as any, {}, filhos); };
const SoTexto: React.FC<{A: React.FC<F>; f: number}> = ({A, f}) => <>{poda((A as any)({f}))}</>;
const Cena: React.FC<{A: React.FC<F>; f: number; id: string}> = ({A, f, id}) => CAMADA === 'texto' ? <SoTexto key={id} A={A} f={f} /> : <A f={f} />;
const rasgo = (y: number, k: string) => 'polygon(' + Array.from({length: W / 30 + 1}, (_, i) => `${i * 30}px ${y + random(k + i) * 34 + Math.sin(i / 3) * 14}px`).join(',') + `,${W}px ${H + 80}px,0px ${H + 80}px)`;
const acima = (y: number, k: string) => 'polygon(0px -50px,' + Array.from({length: W / 30 + 1}, (_, i) => `${i * 30}px ${y + random(k + i) * 34 + Math.sin(i / 3) * 14}px`).join(',') + `,${W}px -50px)`;
export type Selo = {cena: string; em: string; texto: string; s?: number; cor?: string; y?: number};
// monta o filme: cenas em ordem, trocas (rasgo ou clarão), carimbos, textura e legenda
export const montaFilme = (o: {cenas: Record<string, React.FC<F>>; rasgos?: string[]; claroes?: string[]; selos?: Selo[]; semLegenda?: string[]}): React.FC => () => {
  const f0 = useCurrentFrame(), f = MAPA ? MAPA[f0] : f0, p = Math.floor(f / 5), C_ = Object.entries(o.cenas);
  let i = C_.length - 1; while (i > 0 && f < S[C_[i][0]]) i--;
  const [id, A] = C_[i], ini = S[id], r = (o.rasgos ?? []).includes(id) && f < ini + 11, Ant = r ? C_[i - 1][1] : null, y = ip(f, [ini, ini + 11], [H + 40, -100], Easing.inOut(Easing.quad));
  const selos = (c: string) => (o.selos ?? []).filter((s) => s.cena === c).map((s) => <Carimbo key={s.em} f={f} em={marco(s.em)} t={texto(s.texto)} s={s.s} cor={s.cor} y={s.y} />);
  return <AbsoluteFill style={{background: L, visibility: CAMADA === 'texto' ? 'hidden' : undefined}}>
    {Ant ? <><AbsoluteFill style={CAMADA === 'texto' ? {clipPath: acima(y - 36, 'a')} : undefined}><Cena A={Ant} id={C_[i - 1][0]} f={f} />{selos(C_[i - 1][0])}</AbsoluteFill><AbsoluteFill style={{background: C, clipPath: rasgo(y - 36, 'a')}} /><AbsoluteFill style={{clipPath: rasgo(y, 'b')}}><Cena A={A} id={id} f={f} /></AbsoluteFill></> : <><Cena A={A} id={id} f={f} />{selos(id)}</>}
    {CAMADA !== 'texto' && <>
    <Img src={staticFile(DEITADO ? 'grain-deitado.png' : 'grain.png')} style={{position: 'absolute', left: -20 + (p % 3) * 9 - 9, top: -20 + (p % 4) * 8 - 12, mixBlendMode: 'multiply', opacity: .6}} />
    <AbsoluteFill style={{background: 'radial-gradient(transparent 60%,rgba(40,25,30,.25))'}} />
    {(o.claroes ?? []).includes(id) && f < ini + 3 && <AbsoluteFill style={{background: '#fff', opacity: .55 * (1 - (f - ini) / 3)}} />}
    </>}
    <Legenda f={f0} sem={o.semLegenda} />
  </AbsoluteFill>; };
