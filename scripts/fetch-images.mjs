// One-off helper: downloads the media used by the site from the old WordPress
// install into public/wp-content/uploads/, keeping the same paths.
// Run: node scripts/fetch-images.mjs   (then: node scripts/optimize-images.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { services } from '../src/data/services.js';
import { team } from '../src/data/team.js';
import { homeGallery, teamGallery } from '../src/data/gallery.js';

const origin = 'https://elisspa.ae';
const rel = (f) => (f.startsWith('/') ? f : '/wp-content/uploads/2025/07/' + f);

const files = new Set(
  [
    'elisspa_logo_new.svg', 'elis_spa_dubai_logo.png', 'elis_spa_dubai.webp', 'elisspa_backround_dark.webp',
    'cropped-favicon-32x32.png', 'cropped-favicon-180x180.png', 'cropped-favicon-192x192.png', 'cropped-favicon-270x270.png',
    ...services.map((s) => s.img),
    ...team.map((t) => t.img),
    ...homeGallery,
    ...teamGallery,
  ].map(rel)
);

let failed = 0;
for (const f of files) {
  const out = path.join('public', f);
  if (fs.existsSync(out)) continue;
  const res = await fetch(origin + f, {
    headers: { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36' },
  });
  const type = res.headers.get('content-type') || '';
  if (!res.ok || !type.startsWith('image/')) {
    failed++;
    console.log(`FAIL ${res.status} ${type} ${f}`);
    continue;
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
}
console.log(`${files.size - failed} of ${files.size} files present, ${failed} failed.`);
