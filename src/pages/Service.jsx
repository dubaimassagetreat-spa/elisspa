import { Link, useParams } from 'react-router-dom';
import { serviceBySlug, services, servicePath } from '../data/services.js';
import { site, imgW, srcSet, waLink } from '../site.js';
import { Prices } from '../components/ServiceCard.jsx';
import { BookButton } from '../components/Forms.jsx';
import NotFound from './NotFound.jsx';

export default function Service() {
  const { slug } = useParams();
  const s = serviceBySlug(slug);
  if (!s) return <NotFound />;
  return (
    <>
      <section className="section wrap split service">
        <img
          className="rounded"
          src={imgW(s.img, 800)}
          srcSet={srcSet(s.img)}
          sizes="(max-width: 900px) 100vw, 560px"
          alt={s.alt}
          width="800"
          height="800"
          fetchpriority="high"
        />
        <div>
          <p className="eyebrow">Our Services</p>
          <h1>{s.title}</h1>
          <Prices prices={s.prices} />
          <div className="btn-row">
            <BookButton />
            <a className="btn btn-line" href={waLink(`Hello, I would like to book ${s.title}`)} target="_blank" rel="noopener">What's App</a>
            <a className="btn btn-line" href={`tel:${site.phone}`}>Call Us</a>
          </div>
        </div>
      </section>
      <section className="section wrap narrow prose">
        {s.body.map((b, i) => (typeof b === 'string' ? <p key={i}>{b}</p> : <h2 key={i}>{b.h2}</h2>))}
      </section>
      <section className="section wrap">
        <h2 className="eyebrow center">spa services</h2>
        <ul className="pill-list">
          {services.filter((x) => x.slug !== s.slug).map((x) => (
            <li key={x.slug}><Link to={servicePath(x.slug)}>{x.title}</Link></li>
          ))}
        </ul>
      </section>
    </>
  );
}
