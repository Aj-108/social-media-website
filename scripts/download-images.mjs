// Downloads every Stitch-hosted image into public/images and writes scripts/url-map.json
import fs from 'node:fs/promises';
import path from 'node:path';

const SRC = path.resolve(import.meta.dirname, '../../stitch_grow_with_us_agency_platform');
const OUT = path.resolve(import.meta.dirname, '../public/images');
const MAP = path.resolve(import.meta.dirname, 'url-map.json');
const EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' };

const found = new Map(); // url -> base file name
for (const dir of (await fs.readdir(SRC)).sort()) {
  const html = await fs.readFile(path.join(SRC, dir, 'code.html'), 'utf8').catch(() => null);
  if (!html) continue;
  let n = 0;
  for (const [url] of html.matchAll(/https:\/\/lh3\.googleusercontent\.com\/[^"'()\s<>]+/g)) {
    if (found.has(url)) continue;
    const page = dir.replace(/_page$/, '').replaceAll('_', '-');
    found.set(url, url.includes('/aida/') ? `brand-${found.size}` : `${page}-${++n}`);
  }
}

await fs.mkdir(OUT, { recursive: true });
const map = {};
const failed = [];
for (const [url, name] of found) {
  const res = await fetch(url.replaceAll('&amp;', '&'));
  const ext = EXT[res.headers.get('content-type')?.split(';')[0]];
  if (!res.ok || !ext) { failed.push([name, res.status]); continue; }
  await fs.writeFile(path.join(OUT, `${name}.${ext}`), Buffer.from(await res.arrayBuffer()));
  map[url] = `/images/${name}.${ext}`;
}
await fs.writeFile(MAP, JSON.stringify(map, null, 2));
console.log(`found ${found.size}, saved ${Object.keys(map).length}, failed`, failed);
