// Pixel Hoppers - Art Preview: writes list.json, the file list the page reads on GitHub Pages.
// Every .json under assets/ and in the map colour folder (Mau-Map-San-Co), each with a hash of its content
// (the page reads the files again when the list changes).
// The GitHub action .github/workflows/list.yml runs it on each push; by hand:  node build-list.mjs
import { readdirSync, readFileSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = dirname(fileURLToPath(import.meta.url));
const assets = join(root, 'assets');
const colorDirs = ['Mau-Map-San-Co'];
const items = [];
// (line ends dropped: the same file checked out on Windows or on GitHub gives the same hash)
const hash = (p) => createHash('sha1').update(readFileSync(p, 'utf8').replace(/\r/g, '')).digest('hex').slice(0, 12);

function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.toLowerCase().endsWith('.json')) items.push({ path: relative(assets, p).split('\\').join('/'), hash: hash(p) });
  }
}
if (existsSync(assets)) walk(assets);
for (const d of colorDirs) {
  const full = join(root, d);
  if (!existsSync(full)) continue;
  for (const name of readdirSync(full)) {
    const p = join(full, name);
    if (name.toLowerCase().endsWith('.json') && statSync(p).isFile()) items.push({ path: d + '/' + name, hash: hash(p), top: 1 });
  }
}
items.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
writeFileSync(join(root, 'list.json'), JSON.stringify(items, null, 1) + '\n');
console.log(`list.json: ${items.length} file`);
