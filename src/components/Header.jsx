import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { site, waLink } from '../site.js';
import { services, servicePath } from '../data/services.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => setOpen(false), [pathname, hash]);

  return (
    <header className="header">
      <div className="topbar">
        <div className="wrap topbar-in">
          <a href={site.mapLink} target="_blank" rel="noopener">{site.address}</a>
          <span>Open daily {site.hours}</span>
        </div>
      </div>
      <div className="wrap nav-in">
        <Link to="/" className="logo" aria-label={site.name}>
          <img src={site.logo} alt={site.name} width="180" height="60" fetchpriority="high" />
        </Link>
        <nav className={open ? 'nav open' : 'nav'} aria-label="Main">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/#about">About</Link></li>
            <li className="has-sub">
              <Link to="/#services">Services</Link>
              <ul className="sub">
                {services.map((s) => (
                  <li key={s.slug}><Link to={servicePath(s.slug)}>{s.title}</Link></li>
                ))}
              </ul>
            </li>
            <li><Link to="/#therapists">Therapists</Link></li>
            <li><Link to="/our-therapists/">Our Team</Link></li>
            <li><Link to="/#contacts">Contacts</Link></li>
          </ul>
        </nav>
        <div className="nav-cta">
          <a className="nav-phone" href={`tel:${site.phone}`} rel="nofollow">{site.phoneDisplay}</a>
          <a className="btn btn-sm" href={waLink()} target="_blank" rel="nofollow noopener">WhatsApp</a>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
