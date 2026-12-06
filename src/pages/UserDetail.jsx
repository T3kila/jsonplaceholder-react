import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getPostsByUser, getUser } from '../services/api.js';
import PostCard from '../components/PostCard.jsx';
import Loader from '../components/Loader.jsx';
import Alert from '../components/Alert.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Carga usuario y sus publicaciones en paralelo cada vez que cambia el id
  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError('');

    Promise.all([getUser(id), getPostsByUser(id)])
      .then(([userData, postsData]) => {
        if (ignore) return;
        setUser(userData);
        setPosts(postsData);
      })
      .catch(() => {
        if (!ignore) setError('No se encontró el usuario o hubo un problema de conexión.');
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) return <Loader text="Cargando información del usuario..." />;

  if (error) {
    return (
      <section>
        <Alert type="error" message={error} />
        <Link to="/usuarios" className="btn">← Volver a usuarios</Link>
      </section>
    );
  }

  return (
    <section>
      <Link to="/usuarios" className="back-link">← Volver a usuarios</Link>

      <div className="card profile">
        <div className="avatar avatar--lg">{user.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}</div>
        <div>
          <h1>{user.name}</h1>
          <p className="muted">@{user.username} · ✉ {user.email} · 📞 {user.phone}</p>
          <p className="muted">🏢 {user.company?.name} — <em>{user.company?.catchPhrase}</em></p>
          <p className="muted">📍 {user.address?.city} · 🌐 {user.website}</p>
        </div>
      </div>

      <h2 className="section-title">Publicaciones de {user.name.split(' ')[0]} ({posts.length})</h2>

      {posts.length === 0 ? (
        <EmptyState message="Este usuario todavía no tiene publicaciones. ¡Vuelve más tarde!" />
      ) : (
        <div className="grid">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </section>
  );
}
