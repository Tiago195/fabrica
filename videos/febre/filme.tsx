import {montaFilme} from '@estilo/Montagem';
import {AM, GEL, VERM, AC} from '@estilo/base';
import {CENAS} from './cenas';
export const Filme = montaFilme({cenas: CENAS, rasgos: ['c3a', 'c6a', 'c7a'], claroes: ['c1b', 'c2b', 'c7b'], selos: [
  {cena: 'c1b', em: 'treme', texto: 'fogo_e_frio', s: 74, cor: GEL},
  {cena: 'c2b', em: 'liga', texto: 'proposito', s: 74, y: 1530},
  {cena: 'c3a', em: 'castelo', texto: 'invasao', s: 88, cor: '#e2705c', y: 1560},
  {cena: 'c4b', em: 'tremer', texto: 'tremer_esquenta', s: 66, cor: '#f0a03a', y: 1560},
  {cena: 'c5b', em: 'soldados', texto: 'turbinados', s: 58, cor: GEL, y: 1590},
  {cena: 'c6c', em: 'medico', texto: 'medico', s: 80, cor: GEL, y: 1540},
  {cena: 'c7b', em: 'nobel', texto: 'nobel', s: 66, y: 1480},
]});
