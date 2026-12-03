// Site-wide settings. Change contact details here — they are used on every page.
export const site = {
  url: 'https://elisspa.ae',
  name: 'Elis Spa | European Massage Center in Dubai',
  brand: 'Elis Spa',
  homeTitle: 'ElisSpa | European Massage & Best Spa Experience in Dubai',
  description:
    'Experience the best European massage in Dubai at ElisSpa, a leading European massage center and Dubai massage centre for an unforgettable spa experience',
  phone: '+971508707137',
  phoneDisplay: '+971 50 870 7137',
  whatsapp: '971508707137',
  telegram: 'https://t.me/Elis_Spa',
  snapchat: 'https://snapchat.com/add/elissalon',
  facebook: 'https://www.facebook.com/profile.php?id=61578987595464',
  email: 'info@elisspa.ae',
  address: 'R floor, Courtyard by Marriott World Trade Center, Al Satwa, Dubai',
  mapLink: 'https://maps.app.goo.gl/n5dBcXtTnRFvxm8k7',
  mapEmbed:
    'https://maps.google.com/maps?q=Elis%20Spa%20Al%20Hassabi%20St%20-%20Al%20Satwa%20-%20Dubai&t=m&z=15&output=embed&iwloc=near',
  hours: '10:00 AM - 01:00 AM',
  uploads: '/wp-content/uploads/2025/07/',
  logo: '/wp-content/uploads/2025/07/elisspa_logo_new.svg',
  favicon: '/wp-content/uploads/2025/07/cropped-favicon-32x32.png',
  ogImage: '/wp-content/uploads/2025/07/double_relaxation_massage_dubai.webp',
};

export const waLink = (text = 'Hello, I would like to make an Appointment') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

// File names are relative to /wp-content/uploads/2025/07/ (same paths as on WordPress);
// a value starting with "/" is used as it is.
export const img = (file) => (file.startsWith('/') ? file : site.uploads + file);

// Resized copies made by scripts/optimize-images.mjs: name-w400.webp, name-w800.webp.
export const imgW = (file, w) => img(file).replace(/\.(webp|jpe?g|png)$/i, `-w${w}.webp`);
export const srcSet = (file, widths = [400, 800]) => widths.map((w) => `${imgW(file, w)} ${w}w`).join(', ');
