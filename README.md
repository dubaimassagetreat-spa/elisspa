# elisspa.ae

React (Vite) site for elisspa.ae (Elis Spa, Al Satwa, Dubai), migrated from WordPress.
Every page is prerendered to static HTML at build time, so it can be hosted on Cloudflare Pages.

- Build command: `npm run build`
- Output directory: `dist`

## Where things live

- `src/site.js` — phone, WhatsApp, Telegram, Snapchat, address, opening hours
- `src/data/services.js` — services, prices, texts and SEO titles
- `src/data/team.js` — therapists
- `src/data/gallery.js` — gallery photos
- `src/data/legal.js` — Privacy Policy, Terms of Use, Cookie Policy
- `index.html` — Google Tag Manager GTM-K6RM48R and Google tag AW-759495496
- `public/_redirects` — 301 redirects carried over from WordPress (Yoast)
- `public/wp-content/uploads/` — images, same paths as on the old site

## Images

`node scripts/fetch-images.mjs` downloads the originals from the old site,
`node scripts/optimize-images.mjs` makes the resized `-w400/-w800` WebP copies used on the pages.
