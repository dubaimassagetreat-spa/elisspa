import { site, img, imgW, srcSet, waLink } from '../site.js';
import { services } from '../data/services.js';
import { team } from '../data/team.js';
import { homeGallery } from '../data/gallery.js';
import ServiceCard from '../components/ServiceCard.jsx';
import { BookButton, FeedbackForm } from '../components/Forms.jsx';

export function ContactList() {
  return (
    <ul className="contact-list">
      <li><a href={`tel:${site.phone}`}>Call Us: {site.phoneDisplay}</a></li>
      <li><a href={waLink()} target="_blank" rel="noopener">WhatsApp</a></li>
      <li><a href={site.snapchat} target="_blank" rel="noopener">Snapchat</a></li>
      <li><a href={site.telegram} target="_blank" rel="noopener">Telegram</a></li>
      <li><a href={site.mapLink} target="_blank" rel="noopener">{site.address}</a></li>
      <li>Open daily {site.hours}</li>
    </ul>
  );
}

const HERO = 'elis_spa_dubai.webp';

export default function Home() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-bg"
          src={imgW(HERO, 1280)}
          srcSet={srcSet(HERO, [800, 1280, 1920])}
          sizes="100vw"
          alt=""
          width="1920"
          height="1080"
          fetchpriority="high"
          decoding="sync"
        />
        <div className="hero-in wrap">
          <h1>European Massage Center<br />in Dubai</h1>
          <p className="hero-sub">Explore a wide range of globally-inspired spa rooms, uplifting aromas, soothing steam, and calming music.</p>
          <BookButton />
        </div>
      </section>

      <section className="section wrap narrow center" id="about">
        <p className="eyebrow">Welcome to SPA in Dubai</p>
        <h2>Welcome to The Best Massage &amp; Spa Experience in Dubai</h2>
        <p>Discover ElisSpa, a premier European massage center in Dubai, renowned for delivering the ultimate in health, wellness, and relaxation. We are dedicated to providing the best spa experience in Dubai, ensuring every visit revitalizes your mind, body, and soul.</p>
        <p>As a leading Dubai massage centre, our success is built on a team of professional masseuses. They are not only highly experienced and knowledgeable but also undergo continuous training to deliver exceptionally hospitable service. Their expertise ensures that every massage in Dubai you receive is tailored for maximum benefit.</p>
        <p>Our Europe spa Dubai offers a thoughtfully curated selection of services, ranging from standard therapies to unique treatments like our Lomi Lomi Massage. Whether you’re seeking deep relaxation, tension relief, or a complete rejuvenation, our diverse menu caters to all your needs. Experience the authentic touch and serene ambiance that sets ElisSpa apart.</p>
        <p>We invite you to embark on a journey of complete relaxation and peace in our conducive setting. For an unparalleled European massage in Dubai or any other spa treatment, contact us today to reserve your session with our specialized masseuses. We’re here to offer you an authentic and deeply satisfying experience.</p>
      </section>

      <section className="section wrap" id="services">
        <h2 className="eyebrow center">spa services</h2>
        <div className="grid">
          {services.map((s) => (
            <ServiceCard key={s.slug} s={s} />
          ))}
        </div>
        <p className="promo">-20% discount for the hotel guests during Ramadan month</p>
      </section>

      <section className="section wrap" id="therapists">
        <h2 className="eyebrow center">Massage in Dubai</h2>
        <h3 className="title">Our Professional Team</h3>
        <p className="lead center">Experience the healing touch and expertise of our exceptional therapists. Let them guide you on a transformative spa journey, where you can find solace, balance, and renewal. Our dedicated team of therapists is here to ensure that your time with us is truly unforgettable, leaving you feeling revitalized, refreshed, and ready to embrace a renewed sense of well-being.</p>
        <div className="team">
          {team.map((t) => (
            <article className="member" key={t.name}>
              <img src={imgW(t.img, 400)} srcSet={srcSet(t.img)} sizes="(max-width: 600px) 100vw, 300px" alt={`${t.name} — massage therapist at Elis Spa Dubai`} width="400" height="500" loading="lazy" decoding="async" />
              <h4>{t.name}</h4>
              <p>{t.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="gallery">
        <div className="gallery">
          {homeGallery.map((f) => (
            <a key={f} href={img(f)} target="_blank" rel="noopener">
              <img src={imgW(f, 400)} srcSet={srcSet(f)} sizes="(max-width: 600px) 50vw, 25vw" width="400" height="400" alt={f.replace(/\.\w+$/, '').replace(/[_-]/g, ' ')} loading="lazy" decoding="async" />
            </a>
          ))}
        </div>
      </section>

      <section className="section wrap split" id="contacts">
        <div>
          <h2 className="title-sm">Contacts</h2>
          <ContactList />
          <BookButton />
        </div>
        <iframe className="map" title="Elis Spa on the map" loading="lazy" src={site.mapEmbed} />
      </section>

      <section className="section wrap narrow">
        <h2 className="title">Submit Complaints &amp; Suggestions</h2>
        <FeedbackForm />
      </section>
    </>
  );
}
