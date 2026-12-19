import {montaFilme} from '@estilo/Montagem';
import {AC, AM, GEL} from '@estilo/base';
import {CENAS} from './cenas';
export const Filme = montaFilme({cenas: CENAS, rasgos: ['c2g', 'c2j'], claroes: ['c2l'], semLegenda: ['proteina'], selos: [
  {cena: 'c2e', em: 'picam', texto: 'equipe', s: 78, cor: AC, y: 120},
  {cena: 'c2i', em: 'voce', texto: 'voce', s: 84, cor: AM, y: 130},
  {cena: 'c2l', em: 'gosma', texto: 'gosma', s: 100, cor: GEL, y: 765},
]});
