/* global process, console */
// Share card (og:image, 1200 × 630) for the landing, drawn as HTML with Geist
// and captured with headless Chrome. The PNG is committed in public/og/, so the
// CI build does not need Chrome. Run again after changing the hero copy:
// `node scripts/og-card.mjs`.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = resolve(import.meta.dirname, '..');
const CHROME =
  process.env.CHROME ||
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const url = (p) => pathToFileURL(join(ROOT, p)).href;
const font = (w, f) =>
  `@font-face { font-family: 'Geist'; font-weight: ${w}; src: url('${url(`node_modules/geist/dist/fonts/geist-sans/${f}`)}') format('woff2'); }`;

const html = `<!doctype html><html><head><meta charset='utf-8'><style>
${font(400, 'Geist-Regular.woff2')}
${font(600, 'Geist-SemiBold.woff2')}
${font(700, 'Geist-Bold.woff2')}
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body { background: #09090b; color: #fafafa; font-family: 'Geist', sans-serif; position: relative; }
.glow { position: absolute; width: 900px; height: 900px; right: -320px; top: -360px; border-radius: 50%;
  background: radial-gradient(closest-side, rgba(34, 197, 94, 0.2), rgba(34, 197, 94, 0)); }
.dots { position: absolute; inset: 0; background-image: radial-gradient(#1f1f23 1.5px, transparent 1.5px); background-size: 28px 28px;
  mask-image: linear-gradient(90deg, transparent 10%, #000 70%); }
.wrap { position: absolute; inset: 0; padding: 64px 72px; display: flex; flex-direction: column; }
.brand { display: flex; align-items: center; gap: 16px; font-weight: 600; font-size: 34px; }
.brand img { width: 56px; height: 56px; }
.pill { margin-top: auto; align-self: flex-start; display: flex; align-items: center; gap: 10px; font-size: 22px; color: #a1a1aa;
  border: 1px solid #27272a; background: #18181b; border-radius: 999px; padding: 8px 18px; }
.pill i { width: 10px; height: 10px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 12px #22c55e; }
h1 { margin-top: 22px; font-weight: 700; font-size: 86px; line-height: 1.02; letter-spacing: -0.04em; }
h1 span { color: #22c55e; }
p { margin-top: 22px; font-size: 29px; line-height: 1.35; color: #a1a1aa; max-width: 900px; }
</style></head><body><div class='dots'></div><div class='glow'></div><div class='wrap'>
<div class='brand'><img src='${url('public/favicon.svg')}' alt=''>waHub</div>
<span class='pill'><i></i>WhatsApp + AI agents</span>
<h1>The new way to automate <span>WhatsApp.</span></h1>
<p>Connect any number, configure an AI agent and let waHub handle conversations and capture leads.</p>
</div></body></html>`;

const file = join(mkdtempSync(join(tmpdir(), 'og-')), 'wahub.html');
writeFileSync(file, html);
const out = join(ROOT, 'public/og/wahub.png');
execFileSync(
  CHROME,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--allow-file-access-from-files',
    '--force-device-scale-factor=1',
    '--virtual-time-budget=3000',
    '--window-size=1200,630',
    `--screenshot=${out}`,
    pathToFileURL(file).href,
  ],
  { stdio: 'ignore' },
);
console.log('ok', out);
