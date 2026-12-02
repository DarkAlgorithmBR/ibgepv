import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const distRoot = resolve(projectRoot, 'dist');
let html = await readFile(resolve(distRoot, 'app.html'), 'utf8');

const cssTag = html.match(/<link[^>]+href="([^"]+\.css)"[^>]*>/i);
const jsTag = html.match(/<script type="module"[^>]*src="([^"]+\.js)"[^>]*><\/script>/i);
if (!cssTag || !jsTag) throw new Error('Vite build assets were not found in dist/app.html.');

const assetPath = (url) => resolve(distRoot, url.replace(/^\//, ''));
const [css, js] = await Promise.all([
  readFile(assetPath(cssTag[1]), 'utf8'),
  readFile(assetPath(jsTag[1]), 'utf8')
]);

const makeHtml = (fontPrefix) => {
  const localCss = css.replace(/url\(\/fonts\//g, `url(${fontPrefix}`);
  const inlineScript = `<script type="module">\n${js.replace(/<\/script/gi, '<\\/script')}\n</script>`;
  return html
    .replace(cssTag[0], () => `<style>\n${localCss}\n</style>`)
    .replace(jsTag[0], () => inlineScript)
    .replace(/<link rel="modulepreload"[^>]*>\s*/gi, '');
};

await Promise.all([
  writeFile(resolve(projectRoot, 'index.html'), makeHtml('./public/fonts/'), 'utf8'),
  writeFile(resolve(projectRoot, 'public', 'index.html'), makeHtml('./fonts/'), 'utf8'),
  writeFile(resolve(distRoot, 'index.html'), makeHtml('./fonts/'), 'utf8')
]);

// Keep local image URLs working when index.html is opened directly as a file.
const imageNames = [
  'mockup-atlas.png',
  'mockup-atlas-transparent.png',
    ...Array.from({ length: 20 }, (_, index) => `mapa-${String(index + 1).padStart(2, '0')}.png`),
  ...Array.from({ length: 4 }, (_, index) => `bonus-0${index + 1}.png`)
];
const localAssets = resolve(projectRoot, 'assets');
await mkdir(localAssets, { recursive: true });
await Promise.all(imageNames.map(name => copyFile(resolve(projectRoot, 'public', 'assets', name), resolve(localAssets, name))));
