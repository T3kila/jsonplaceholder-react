import { Link } from 'react-router-dom';

/** Tarjeta reutilizable con nombre, correo y empresa del usuario. */
export default function UserCard({ user }) {
  const initials = user.name.split(' ').map((n) => n[0]).slice(0, 2).join('');

  return (
    <article className="card user-card">
      <div className="avatar">{initials}</div>
      <h3>{user.name}</h3>
      <p className="muted">✉ {user.email}</p>
      <p className="muted">🏢 {user.company?.name}</p>
      <Link to={`/usuarios/${user.id}`} className="btn btn--small">Ver publicaciones</Link>
    </article>
  );
}
