import {montaFilme} from '@estilo/Montagem';
import {AM, VERM} from '@estilo/base';
import {CENAS} from './cenas';
export const Filme = montaFilme({cenas: CENAS, rasgos: ['r3a', 'r4a', 'r6a'], claroes: ['r1b', 'r3b', 'r4b'], selos: [
  {cena: 'r3b', em: 'vira', texto: 'titulo', s: 84, cor: AM, y: 1680},
]});
