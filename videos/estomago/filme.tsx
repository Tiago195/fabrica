import {montaFilme} from '@estilo/Montagem';
import {AC, GEL} from '@estilo/base';
import {CENAS} from './cenas';
export const Filme = montaFilme({cenas: CENAS, rasgos: ['s3a', 's5a'], claroes: ['s2b', 's2c', 's6c'], semLegenda: ['pergunta'], selos: [
  {cena: 's1b', em: 'corroi', texto: 'corroi_metal', cor: AC},
  {cena: 's3a', em: 'gosma', texto: 'armadura_gosma', s: 64, cor: GEL},
  {cena: 's4c', em: 'sem_fim', texto: 'reforma_sem_fim', s: 70},
  {cena: 's5b', em: 'bilhoes', texto: 'bilhoes', s: 62, cor: '#c792ff'},
  {cena: 's6b', em: 'descobrir', texto: 'bebeu_mesmo', s: 70, cor: AC},
]});
