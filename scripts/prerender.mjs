// Renders every route to static HTML so each page ships with its own
// content, <title> and meta tags (Cloudflare Pages serves them as-is).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render, routes, headTags } = await import(pathToFileURL(path.join(root, 'dist-server/entry-server.js')).href);

// Preload the two fonts used above the fold (body text and headings).
const fonts = fs.readdirSync(path.join(dist, 'assets'))
  .filter((f) => /^(lato-latin-400|montserrat-latin-500)-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
  .replace('<!--app-head-->', '<!--app-head-->\n    ' + fonts);
const page = (url) =>
  template.replace('<!--app-head-->', headTags(url)).replace('<!--app-html-->', render(url));

for (const url of routes) {
  const file = path.join(dist, url, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(url));
}
fs.writeFileSync(path.join(dist, '404.html'), page('/404-not-found/'));

const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  routes.map((u) => `  <url><loc>https://elisspa.ae${u}</loc></url>`).join('\n') +
  `\n</urlset>\n`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);

fs.rmSync(path.join(root, 'dist-server'), { recursive: true, force: true });
console.log(`Prerendered ${routes.length} pages + 404, sitemap.xml written.`);
