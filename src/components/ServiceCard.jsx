import { Link } from 'react-router-dom';
import { servicePath } from '../data/services.js';
import { imgW, srcSet } from '../site.js';
import { BookButton } from './Forms.jsx';

export function Prices({ prices }) {
  return (
    <div className="price-block">
      {prices.map((p) => (
        <div className="price-row" key={p.time}>
          <span className="price-time">{p.time}</span>
          <span className="price-value">{p.price}</span>
        </div>
      ))}
    </div>
  );
}

export default function ServiceCard({ s }) {
  const to = servicePath(s.slug);
  return (
    <article className="card">
      <Link to={to} className="card-img" aria-hidden="true" tabIndex={-1}>
        <img
          src={imgW(s.img, 400)}
          srcSet={srcSet(s.img)}
          sizes="(max-width: 600px) 100vw, (max-width: 1180px) 50vw, 400px"
          alt={s.alt}
          width="400"
          height="400"
          loading="lazy"
          decoding="async"
        />
      </Link>
      <div className="card-body">
        <h3><Link to={to}>{s.title}</Link></h3>
        <Prices prices={s.prices} />
        <p className="card-desc">{s.short}</p>
        <div className="card-actions">
          <Link className="link-more" to={to}>Show More</Link>
          <BookButton className="btn btn-sm">Book now</BookButton>
        </div>
      </div>
    </article>
  );
}
