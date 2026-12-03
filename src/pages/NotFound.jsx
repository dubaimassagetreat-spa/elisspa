import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section wrap narrow center">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist or has been moved.</p>
      <Link className="btn" to="/">Back to Home</Link>
    </section>
  );
}
