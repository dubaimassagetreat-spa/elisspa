import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Service from './pages/Service.jsx';
import Team from './pages/Team.jsx';
import Legal from './pages/Legal.jsx';
import NotFound from './pages/NotFound.jsx';
import { getMeta } from './meta.js';
import { waLink } from './site.js';

function useRouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const m = getMeta(pathname);
    document.title = m.title;
    const set = (sel, attr, value) => {
      const el = document.head.querySelector(sel);
      if (el && value) el.setAttribute(attr, value);
    };
    set('meta[name="description"]', 'content', m.description);
    set('link[rel="canonical"]', 'href', m.canonical);
    set('meta[property="og:title"]', 'content', m.title);
    set('meta[property="og:url"]', 'content', m.canonical);
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
}

export default function App() {
  useRouteEffects();
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services/:slug" element={<Service />} />
          <Route path="/our-therapists" element={<Team />} />
          <Route path="/privacy-policy" element={<Legal slug="privacy-policy" />} />
          <Route path="/terms-of-use" element={<Legal slug="terms-of-use" />} />
          <Route path="/cookie-policy" element={<Legal slug="cookie-policy" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <a className="wa-float" href={waLink()} target="_blank" rel="nofollow noopener" aria-label="WhatsApp">
        <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
          <path
            fill="currentColor"
            d="M16 4a12 12 0 0 0-10.4 18L4 28l6.2-1.6A12 12 0 1 0 16 4zm-4.3 6.2h1.5l1.1 2.8-.9 1.2a7 7 0 0 0 3.4 3.3l1.2-.9 2.8 1.2v1.4c0 .9-.9 1.6-1.9 1.5a10.4 10.4 0 0 1-8.6-8.6c-.1-1 .5-1.900 1.400-1.900z"
          />
        </svg>
      </a>
    </>
  );
}
