/** Tarjeta reutilizable de publicación (con acciones opcionales). */
export default function PostCard({ post, authorName, onEdit, onDelete }) {
  return (
    <article className="card post-card">
      <div className="post-card__header">
        <span className="chip">#{post.id}</span>
        {authorName && <span className="chip chip--author">👤 {authorName}</span>}
      </div>
      <h3>{post.title}</h3>
      <p className="muted">{post.body}</p>

      {(onEdit || onDelete) && (
        <div className="post-card__actions">
          {onEdit && <button className="btn btn--small btn--outline" onClick={() => onEdit(post)}>✏ Editar</button>}
          {onDelete && <button className="btn btn--small btn--danger" onClick={() => onDelete(post)}>🗑 Eliminar</button>}
        </div>
      )}
    </article>
  );
}
