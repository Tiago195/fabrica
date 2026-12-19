// recebe uma lista de trabalhos e usa um navegador só para todos
import {readFileSync, mkdirSync, rmSync, renameSync} from 'fs';
import {openBrowser, selectComposition, renderMedia, renderFrames} from '@remotion/renderer';
const P = JSON.parse(readFileSync(process.argv[2], 'utf8')), nav = process.env.FABRICA_NAVEGADOR || undefined;
const concurrency = 1; // quem divide o trabalho é o camadas.py
const b = await openBrowser('chrome', {browserExecutable: nav, logLevel: 'error'});
const base = {serveUrl: P.site, puppeteerInstance: b, browserExecutable: nav, logLevel: 'error'};
const composition = await selectComposition({...base, id: 'Filme'});
for (const t of P.trabalhos) {
  const t0 = Date.now();
  if (t.tipo === 'video') { const tmp = t.saida.replace(/\.mp4$/, '.tmp.mp4'); await renderMedia({...base, composition, codec: 'h264', crf: P.crf, x264Preset: 'veryfast', jpegQuality: 95, colorSpace: 'bt709', muted: true, scale: P.escala, frameRange: t.quadros, outputLocation: tmp, concurrency}); renameSync(tmp, t.saida); }
  else { rmSync(t.saida, {recursive: true, force: true}); mkdirSync(t.saida, {recursive: true}); await renderFrames({...base, composition, imageFormat: 'png', scale: P.escala, frameRange: t.quadros, outputDir: t.saida, inputProps: {}, concurrency, onStart: () => undefined, onFrameUpdate: () => undefined, muted: true}); }
  console.log(`  ${t.nome}: ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
await b.close({silent: true}); process.exit(0);
