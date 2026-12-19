import {montaFilme} from '@estilo/Montagem';
import {AC, VERM} from '@estilo/base';
import {CENAS} from './cenas';
export const Filme = montaFilme({cenas: CENAS, rasgos: ['c1h'], claroes: ['c1f', 'c1i'], semLegenda: ['australia', 'come'], selos: [
  {cena: 'c1d', em: 'tudo', texto: 'bebeu', s: 92, cor: AC, y: 125},
  {cena: 'c1i', em: 'come', texto: 'nao_come', s: 68, cor: '#f0a03a', y: 120},
]});
