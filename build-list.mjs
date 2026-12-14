// Pixel Hoppers - Art Preview: writes list.json, the file list the page reads on a web host (no server.ps1 there).
// Same content as server.ps1's GET /list: every .json under assets/ and the map colour folder (Mau-Map-San-Co).
// Run before each deploy:  node build-list.mjs   (Netlify / Vercel / GitHub Pages run it as the build step)
import { readdirSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const assets = join(root, 'assets');
const colorDirs = ['Mau-Map-San-Co'];
const items = [];

function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.toLowerCase().endsWith('.json')) items.push({ path: relative(assets, p).split('\\').join('/'), time: Math.round(statSync(p).mtimeMs) });
  }
}
if (existsSync(assets)) walk(assets);
for (const d of colorDirs) {
  const full = join(root, d);
  if (!existsSync(full)) continue;
  for (const name of readdirSync(full)) {
    const p = join(full, name);
    if (name.toLowerCase().endsWith('.json') && statSync(p).isFile()) items.push({ path: d + '/' + name, time: Math.round(statSync(p).mtimeMs), top: 1 });
  }
}
items.sort((a, b) => a.path.localeCompare(b.path));
writeFileSync(join(root, 'list.json'), JSON.stringify(items));
console.log(`list.json: ${items.length} file`);
