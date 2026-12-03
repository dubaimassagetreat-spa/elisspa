import { site, img, imgW } from './site.js';
import { services, serviceBySlug, servicePath } from './data/services.js';
import { legal } from './data/legal.js';

const norm = (p) => {
  let path = p.split('?')[0].split('#')[0];
  if (!path.endsWith('/')) path += '/';
  return path;
};

// Every URL of the site, used for prerendering and the sitemap.
export const routes = [
  '/',
  '/our-therapists/',
  '/privacy-policy/',
  '/terms-of-use/',
  '/cookie-policy/',
  ...services.map((s) => servicePath(s.slug)),
];

export function getMeta(pathname) {
  const path = norm(pathname);
  const base = { canonical: site.url + path, image: site.url + site.ogImage, noindex: false };

  if (path === '/') return { ...base, title: site.homeTitle, description: site.description };
  if (path === '/our-therapists/')
    return {
      ...base,
      title: 'ElisSpa | Gallery of Our Dubai Massage Center',
      description:
        'Step inside ElisSpa Dubai! See our luxurious European massage rooms and serene spa ambiance. Get a visual taste of the best spa experience in Dubai',
    };

  const legalKey = path.replace(/\//g, '');
  if (legal[legalKey]) return { ...base, title: legal[legalKey].seoTitle, description: legal[legalKey].seoDesc };

  const m = path.match(/^\/services\/([^/]+)\/$/);
  const s = m && serviceBySlug(m[1]);
  if (s) return { ...base, title: s.seoTitle, description: s.seoDesc, image: site.url + img(s.img) };

  return { ...base, title: `Page not found - ${site.name}`, description: '', noindex: true };
}

const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function headTags(pathname) {
  const m = getMeta(pathname);
  const tags = [
    `<title>${esc(m.title)}</title>`,
    m.description && `<meta name="description" content="${esc(m.description)}" />`,
    m.noindex ? `<meta name="robots" content="noindex, follow" />` : `<link rel="canonical" href="${m.canonical}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:type" content="${norm(pathname) === '/' ? 'website' : 'article'}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    m.description && `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${m.canonical}" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:image" content="${m.image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].filter(Boolean);

  if (norm(pathname) === '/') {
    const hero = 'elis_spa_dubai.webp';
    tags.push(`<link rel="preload" as="image" href="${imgW(hero, 1280)}" imagesrcset="${imgW(hero, 800)} 800w, ${imgW(hero, 1280)} 1280w, ${imgW(hero, 1920)} 1920w" imagesizes="100vw" fetchpriority="high" />`);
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'DaySpa',
      name: site.brand,
      url: site.url + '/',
      image: site.url + site.ogImage,
      logo: site.url + site.logo,
      telephone: site.phone,
      email: site.email,
      priceRange: 'AED 300 - AED 1500',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'R floor, Courtyard by Marriott World Trade Center, Al Satwa',
        addressLocality: 'Dubai',
        addressCountry: 'AE',
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '10:00',
        closes: '01:00',
      },
      sameAs: [site.facebook, site.telegram],
    };
    tags.push(`<script type="application/ld+json">${JSON.stringify(ld)}</script>`);
  }
  return tags.join('\n    ');
}
