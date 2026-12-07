// One-time import of photos/PDFs from the old WordPress site into public/.
// Usage: node scripts/import-media.mjs   (run from the repo root)
// Skips files that already exist. On macOS, shrinks large JPGs to max 1600px with `sips`.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const manifest = JSON.parse(fs.readFileSync(new URL('./media-manifest.json', import.meta.url)));
const MAX = 1600;
const hasSips = process.platform === 'darwin';
let ok = 0, skipped = 0, failed = [];

async function one({ src, dest }) {
  if (fs.existsSync(dest)) { skipped++; return; }
  try {
    const res = await fetch(encodeURI(src), { headers: { 'User-Agent': 'Mozilla/5.0 (site migration)' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const type = res.headers.get('content-type') || '';
    if (!/image|pdf|octet/.test(type)) throw new Error(`unexpected content-type ${type}`);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
    if (hasSips && /\.jpe?g$/i.test(dest)) {
      execFileSync('sips', ['-Z', String(MAX), dest], { stdio: 'ignore' });
    }
    ok++;
  } catch (e) { failed.push(`${src} -> ${e.message}`); }
}

const queue = [...manifest];
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await one(queue.shift()); }));
console.log(`downloaded ${ok}, already present ${skipped}, failed ${failed.length}`);
if (failed.length) console.log(failed.join('\n'));
