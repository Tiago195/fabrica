import {montaFilme} from '@estilo/Montagem';
import {AM, GEL, VERM} from '@estilo/base';
import {CENAS} from './cenas';
export const Filme = montaFilme({cenas: CENAS, rasgos: ['c3d', 'c3j', 'c3o'], claroes: ['c3h'], selos: [
  {cena: 'c3c', em: 'protege', texto: 'gosma1', s: 92, cor: GEL, y: 765},
  {cena: 'c3j', em: 'azulejo', texto: 'rejunte', s: 110, cor: AM, y: 440},
  {cena: 'c3m', em: 'obra', texto: 'reforma', s: 92, cor: '#f0a03a', y: 735},
]});
