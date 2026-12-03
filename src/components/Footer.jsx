import { Link } from 'react-router-dom';
import { site } from '../site.js';
import { services, servicePath } from '../data/services.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <img className="footer-logo" src={site.logo} alt={site.name} width="180" height="60" loading="lazy" />
          <div className="socials">
            <a href={site.facebook} target="_blank" rel="nofollow noopener">Facebook</a>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="nofollow noopener">WhatsApp</a>
            <a href={site.telegram} target="_blank" rel="nofollow noopener">Telegram</a>
          </div>
        </div>
        <div>
          <p className="footer-h">Quick Links</p>
          <ul>
            <li><Link to="/#about">About</Link></li>
            <li><Link to="/#services">Services</Link></li>
            <li><Link to="/#therapists">Therapists</Link></li>
            <li><Link to="/#gallery">Gallery</Link></li>
            <li><Link to="/privacy-policy/">Privacy Policy</Link></li>
            <li><Link to="/terms-of-use/">Terms of Use</Link></li>
            <li><Link to="/cookie-policy/">Cookie Policy</Link></li>
          </ul>
        </div>
        <div>
          <p className="footer-h">Massages</p>
          <ul>
            {services.map((s) => (
              <li key={s.slug}><Link to={servicePath(s.slug)}>{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-h">Contacts</p>
          <ul className="contact-list">
            <li><a href={`tel:${site.phone}`}>{site.phoneDisplay}</a></li>
            <li><a href={site.mapLink} target="_blank" rel="noopener">{site.address}</a></li>
            <li>{site.hours}</li>
          </ul>
        </div>
      </div>
      <p className="copyright">Elis SPA Dubai · © {new Date().getFullYear()} - All Rights Reserved</p>
    </footer>
  );
}
