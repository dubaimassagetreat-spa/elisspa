import { Link } from 'react-router-dom';
import { img, imgW, srcSet } from '../site.js';
import { teamGallery } from '../data/gallery.js';

export default function Team() {
  return (
    <>
      <section className="section wrap narrow center">
        <h1>Our Professional Spa Therapists | Elis Spa Dubai</h1>
        <p>Meet the experienced spa therapists at <strong>Elis Spa</strong>, where every massage and wellness treatment is delivered with professionalism, comfort, and personalised care. Explore <Link to="/"><strong>Elis Spa</strong></Link> to learn more about our services before your visit.</p>
      </section>
      <section className="section">
        <div className="gallery">
          {teamGallery.map((f, i) => (
            <a key={f} href={img(f)} target="_blank" rel="noopener">
              <img src={imgW(f, 400)} srcSet={srcSet(f)} sizes="(max-width: 600px) 100vw, (max-width: 1180px) 50vw, 25vw" width="400" height="400" alt={f.replace(/\.\w+$/, '').replace(/[_-]/g, ' ')} loading={i < 4 ? 'eager' : 'lazy'} decoding="async" />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
