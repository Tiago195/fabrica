import React from 'react';
import {W, S, GEL, marco, texto, ip, mola, Cam, Palco, Bacteria, Etiqueta} from '@estilo/base';
import {duracao, Raios, Chama, Castelo, Soldado, Brasas, Neve} from '@estilo/Pecas';
type F = {f: number};
/* cena 1 */
const c1a = ({f}: F) => <Palco f={f} d={duracao(S, 'c1a')} bg="#2f6f8f"><Raios f={f} a="#2f6f8f" b="#3d86a6" y={540} /><Cam><Neve f={f} /><Etiqueta f={f} em={marco('mostra')} x={W / 2} y={500} t={texto('titulo')} s={130} cor={GEL} /></Cam></Palco>;
/* cena 2 */
const c1b = ({f}: F) => <Palco f={f - S.c1b} d={duracao(S, 'c1b')} bg="#b5482f"><Raios f={f} a="#c5532f" b="#d9662f" y={600} /><Cam><Brasas f={f} /><Castelo x={960} y={900} e={.95} f={f} fogo={ip(f, [marco('liga'), marco('liga') + 20], [0, 1])} cara="medo" />{[220, 480, 1440, 1700].map((x, i) => <Soldado key={i} x={x} y={760} e={.8} f={f} s={i} />)}</Cam></Palco>;
export const CENAS = {c1a, c1b};
