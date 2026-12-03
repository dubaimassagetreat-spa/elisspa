// Makes resized WebP copies next to each photo: name-w400.webp, name-w800.webp,
// and for the hero also -w1280 / -w1920. Run after fetch-images.mjs.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = 'public/wp-content/uploads';
const big = new Set(['elis_spa_dubai.webp', 'elisspa_backround_dark.webp']);
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);

let n = 0;
for (const f of walk(root)) {
  if (!/\.(webp|jpe?g|png)$/i.test(f) || /-w\d+\.webp$/.test(f) || /favicon|logo/.test(f)) continue;
  const widths = big.has(path.basename(f)) ? [800, 1280, 1920] : [400, 800];
  for (const w of widths) {
    const out = f.replace(/\.(webp|jpe?g|png)$/i, `-w${w}.webp`);
    if (fs.existsSync(out)) continue;
    await sharp(f).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 74 }).toFile(out);
    n++;
  }
}
console.log(`Wrote ${n} resized images.`);
