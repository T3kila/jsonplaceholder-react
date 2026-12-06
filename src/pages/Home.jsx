import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="home">
      <div className="hero">
        <p className="hero__tag">React · React Router · Hooks · Fetch API</p>
        <h1>Explora usuarios y publicaciones de <span>JSONPlaceholder</span></h1>
        <p className="muted">
          Consulta la lista de usuarios, revisa sus publicaciones y administra posts:
          crea, edita y elimina con validación de formularios.
        </p>
        <div className="hero__actions">
          <Link to="/usuarios" className="btn">👥 Ver usuarios</Link>
          <Link to="/publicaciones" className="btn btn--outline">📝 Ver publicaciones</Link>
        </div>
      </div>

      <div className="features">
        <div className="card feature">
          <span>👥</span>
          <h3>Usuarios</h3>
          <p className="muted">Nombre, correo y empresa de cada usuario (GET /users).</p>
        </div>
        <div className="card feature">
          <span>📝</span>
          <h3>Publicaciones</h3>
          <p className="muted">Listado completo con creación, edición y eliminación (GET, POST, PUT, DELETE /posts).</p>
        </div>
        <div className="card feature">
          <span>🔎</span>
          <h3>Detalle por usuario</h3>
          <p className="muted">Publicaciones filtradas por autor (GET /posts?userId=).</p>
        </div>
      </div>
    </section>
  );
}
