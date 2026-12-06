import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="center not-found">
      <h1>404</h1>
      <p className="muted">La página que buscas no existe.</p>
      <Link to="/" className="btn">Ir al inicio</Link>
    </section>
  );
}
