import { useCallback, useMemo, useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import { createPost, deletePost, getPosts, getUsers, updatePost } from '../services/api.js';
import PostCard from '../components/PostCard.jsx';
import PostForm from '../components/PostForm.jsx';
import Loader from '../components/Loader.jsx';
import Alert from '../components/Alert.jsx';
import EmptyState from '../components/EmptyState.jsx';

const PAGE_SIZE = 12;

export default function Posts() {
  const { data: posts, setData: setPosts, loading, error } = useFetch(getPosts);
  const { data: users } = useFetch(getUsers);

  const [editingPost, setEditingPost] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState({ type: 'success', message: '' });
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [authorFilter, setAuthorFilter] = useState('');

  const notify = (type, message) => setNotice({ type, message });
  const clearNotice = useCallback(() => setNotice((n) => ({ ...n, message: '' })), []);

  // Mapa id -> nombre para mostrar el autor de cada post
  const userNames = useMemo(
    () => Object.fromEntries(users.map((u) => [u.id, u.name])),
    [users]
  );

  const filteredPosts = authorFilter
    ? posts.filter((p) => p.userId === Number(authorFilter))
    : posts;

  // ----- Crear o editar -----
  const handleSubmit = async (formData) => {
    setSubmitting(true);
    try {
      if (editingPost) {
        // JSONPlaceholder solo conoce los posts 1-100; los creados localmente se actualizan en memoria
        const updated = editingPost.id <= 100
          ? await updatePost(editingPost.id, formData)
          : { ...formData, id: editingPost.id };
        setPosts((prev) => prev.map((p) => (p.id === editingPost.id ? { ...p, ...updated } : p)));
        notify('success', `✅ Publicación #${editingPost.id} editada correctamente.`);
        setEditingPost(null);
      } else {
        const created = await createPost(formData);
        // La API siempre devuelve id 101: se genera un id único para la lista local
        const newId = Math.max(100, ...posts.map((p) => p.id)) + 1;
        setPosts((prev) => [{ ...created, id: newId }, ...prev]);
        notify('success', `✅ Publicación "${created.title}" creada correctamente.`);
      }
      return true;
    } catch (err) {
      notify('error', `❌ No se pudo guardar la publicación. ${err.message}`);
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  // ----- Eliminar -----
  const handleDelete = async (post) => {
    const confirmed = window.confirm(`¿Eliminar la publicación "${post.title}"?`);
    if (!confirmed) return;

    try {
      if (post.id <= 100) await deletePost(post.id);
      setPosts((prev) => prev.filter((p) => p.id !== post.id));
      if (editingPost?.id === post.id) setEditingPost(null);
      notify('success', `🗑 Publicación #${post.id} eliminada correctamente.`);
    } catch (err) {
      notify('error', `❌ No se pudo eliminar la publicación. ${err.message}`);
    }
  };

  const handleEdit = (post) => {
    setEditingPost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section>
      <div className="page-header">
        <h1>Publicaciones</h1>
        <select
          className="search"
          value={authorFilter}
          onChange={(e) => {
            setAuthorFilter(e.target.value);
            setVisible(PAGE_SIZE);
          }}
          aria-label="Filtrar por autor"
        >
          <option value="">Todos los autores</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>{u.name}</option>
          ))}
        </select>
      </div>

      <Alert type={notice.type} message={notice.message} onClose={clearNotice} />

      <PostForm
        users={users}
        initialPost={editingPost}
        onSubmit={handleSubmit}
        onCancel={() => setEditingPost(null)}
        submitting={submitting}
      />

      <h2 className="section-title">Listado ({filteredPosts.length})</h2>

      {loading && <Loader text="Cargando publicaciones..." />}
      {error && <Alert type="error" message={`No se pudieron cargar las publicaciones. ${error}`} />}
      {!loading && !error && filteredPosts.length === 0 && (
        <EmptyState message="No hay publicaciones disponibles." />
      )}

      <div className="grid">
        {filteredPosts.slice(0, visible).map((post) => (
          <PostCard
            key={post.id}
            post={post}
            authorName={userNames[post.userId]}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {visible < filteredPosts.length && (
        <div className="center">
          <button className="btn btn--outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
            Cargar más
          </button>
        </div>
      )}
    </section>
  );
}
