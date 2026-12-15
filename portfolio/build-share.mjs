import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

const source = 'dist/og-image.png';
const hash = createHash('sha256').update(await readFile(source)).digest('hex').slice(0, 12);
const filename = `tilak-chowdary-${hash}.png`;
await copyFile(source, `dist/${filename}`);

// Give social crawlers a distinct image path even when they ignore query strings.
const html = (await readFile('dist/index.html', 'utf8'))
  .replaceAll(/og-image\.png(\?v=[\w-]+)?/g, filename);
await writeFile('dist/index.html', html);

// Serve the existing /home route with HTTP 200 and its own Open Graph URL.
const root = 'https://tilakchow.github.io/';
const home = html.replace(`property="og:url" content="${root}"`, `property="og:url" content="${root}home/"`);
if (home === html) throw new Error('Missing portfolio Open Graph URL');
await mkdir('dist/home', { recursive: true });
await writeFile('dist/home/index.html', home);
