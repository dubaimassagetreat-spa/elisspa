import { legal } from '../data/legal.js';

export default function Legal({ slug }) {
  const page = legal[slug];
  return (
    <section className="section wrap narrow legal">
      <h1>{page.h1}</h1>
      <div dangerouslySetInnerHTML={{ __html: page.html }} />
    </section>
  );
}
