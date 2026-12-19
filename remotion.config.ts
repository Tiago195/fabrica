import {Config} from '@remotion/cli/config';
import path from 'path';
const video = process.env.FABRICA_VIDEO ?? 'estomago';
const tempos = process.env.FABRICA_TEMPOS ?? path.join(process.cwd(), 'saida', video, 'pt-BR', 'tempos.json');
// o código é sempre o mesmo; só estes dois caminhos mudam por vídeo e idioma
Config.overrideWebpackConfig((c) => ({...c, resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@video': path.join(process.cwd(), 'videos', video), '@tempos': tempos, '@estilo': path.join(process.cwd(), 'estilos', process.env.FABRICA_ESTILO ?? 'papel')}}}));
