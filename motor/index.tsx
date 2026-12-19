import React from 'react';
import {Composition, registerRoot, staticFile, delayRender, continueRender} from 'remotion';
import {Filme} from '@video/filme';
import {S, MAPA, W, H} from '../estilos/papel/base';
const h = delayRender('fonte');
new FontFace('Archivo Black', `url(${staticFile('f.woff2')})`).load().then((x) => { (document.fonts as any).add(x); continueRender(h); });
registerRoot(() => <Composition id="Filme" component={Filme} durationInFrames={MAPA ? MAPA.length : S.fim + 90} fps={30} width={W} height={H} />);
