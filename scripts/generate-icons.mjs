/**
 * Generates Proof's app icons and share image from the design tokens.
 *
 * The mark is a closed book with a paprika ribbon bookmark: ink on paper, the
 * same furniture as the ribbon on "Pick up where you left off". It is drawn once
 * as SVG and rendered to every raster size by Chromium, so re-running this
 * reproduces the files exactly and changing a token changes all of them.
 *
 * The mark sits inside the 80% safe circle that Android masks adaptive icons
 * to, so the maskable icon is the same file as the plain one.
 *
 *   node scripts/generate-icons.mjs
 */
import { chromium } from 'playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/* From src/index.css. */
const PAPER = '#FBF7F0';
const INK = '#1F1A17';
const INK_MUTED = '#6B6159';
const PAPRIKA = '#B5391F';
const LIGHT = { ground: PAPER, ink: INK, ribbon: PAPRIKA };
const DARK = { ground: '#16120F', ink: '#F1E9DC', ribbon: '#E26A4A' };
const MONO = { ground: null, ink: 'black', ribbon: 'black' };

/** The mark on a 64-unit grid. */
function mark({ ink, ribbon } = LIGHT) {
  return (
    `<rect x="16" y="14" width="32" height="38" rx="3" fill="none" stroke="${ink}" stroke-width="4"/>` +
    `<path d="M33 11h9v27l-4.5-4.5L33 38z" fill="${ribbon}"/>`
  );
}

function iconSvg(theme = LIGHT) {
  const ground = theme.ground ? `<rect width="64" height="64" fill="${theme.ground}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${ground}${mark(theme)}</svg>\n`;
}

async function fontFace(family, file, weight) {
  const data = await readFile(resolve(root, 'public/fonts', file));
  return `@font-face{font-family:'${family}';src:url(data:font/woff2;base64,${data.toString('base64')}) format('woff2');font-weight:${weight};}`;
}

/** The share card for links to the site: the mark, the name, one line. */
async function shareHtml() {
  const faces =
    (await fontFace('Fraunces', 'fraunces-latin-variable.woff2', '100 900')) +
    (await fontFace('Source Serif 4', 'source-serif-4-latin-variable.woff2', '200 900'));
  return `<!doctype html><html><head><style>${faces}
    html,body{margin:0;width:1200px;height:630px;background:${PAPER};}
    body{display:flex;align-items:center;gap:48px;padding:0 96px;box-sizing:border-box;}
    svg{width:220px;height:220px;flex:none;}
    h1{font:600 120px/1 'Fraunces';color:${INK};margin:0 0 20px;}
    p{font:400 36px/1.3 'Source Serif 4';color:${INK_MUTED};margin:0;}
  </style></head><body>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${mark()}</svg>
    <div><h1>Proof</h1><p>A cookbook and bake log for home bakers.</p></div>
  </body></html>`;
}

const browser = await chromium.launch();

async function render(html, width, height, file) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  await mkdir(dirname(resolve(root, file)), { recursive: true });
  await page.screenshot({ path: resolve(root, file), type: 'png' });
  await page.close();
  console.log(`${file}  ${width}x${height}`);
}

async function icon(size, file, theme = LIGHT) {
  const svg = iconSvg(theme).replace('<svg ', `<svg width="${size}" height="${size}" `);
  await render(`<!doctype html><body style="margin:0">${svg}</body>`, size, size, file);
}

try {
  // Capacitor's sources: `npm run icons:android` writes the Android launcher
  // icons and splash screens from these two.
  await icon(1024, 'assets/logo.png');
  await icon(1024, 'assets/logo-dark.png', DARK);
  await icon(512, 'public/pwa-512x512.png');
  await icon(192, 'public/pwa-192x192.png');
  await icon(180, 'public/apple-touch-icon.png');
  await render(await shareHtml(), 1200, 630, 'public/og.png');
} finally {
  await browser.close();
}

await writeFile(resolve(root, 'public/favicon.svg'), iconSvg());
console.log('public/favicon.svg');
await writeFile(resolve(root, 'public/masked-icon.svg'), iconSvg(MONO));
console.log('public/masked-icon.svg');
