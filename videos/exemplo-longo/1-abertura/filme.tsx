import {montaFilme} from '@estilo/Montagem';
import {CENAS} from './cenas';
export const Filme = montaFilme({cenas: CENAS, rasgos: ['c1b'], selos: [{cena: 'c1b', em: 'liga', texto: 'titulo', s: 70}]});
