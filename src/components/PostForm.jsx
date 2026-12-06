import { useEffect, useState } from 'react';

const empty = { title: '', body: '', userId: '' };

/** Valida el formulario; devuelve los errores encontrados. */
function validate(values) {
  const errors = {};
  if (!values.title.trim()) errors.title = 'El título no puede estar vacío.';
  else if (values.title.trim().length < 5) errors.title = 'El título debe tener al menos 5 caracteres.';
  if (!values.body.trim()) errors.body = 'El contenido no puede estar vacío.';
  else if (values.body.trim().length < 10) errors.body = 'El contenido debe tener al menos 10 caracteres.';
  if (!values.userId) errors.userId = 'Selecciona un autor.';
  return errors;
}

/**
 * Formulario reutilizable para crear y editar publicaciones.
 * - Si recibe `initialPost`, funciona en modo edición.
 */
export default function PostForm({ users, initialPost, onSubmit, onCancel, submitting }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const isEditing = Boolean(initialPost);

  // Carga los datos del post al entrar en modo edición
  useEffect(() => {
    setValues(
      initialPost
        ? { title: initialPost.title, body: initialPost.body, userId: String(initialPost.userId) }
        : empty
    );
    setErrors({});
  }, [initialPost]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return; // no se envía con campos vacíos

    const ok = await onSubmit({
      title: values.title.trim(),
      body: values.body.trim(),
      userId: Number(values.userId),
    });
    if (ok && !isEditing) setValues(empty);
  };

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2>{isEditing ? `Editar publicación #${initialPost.id}` : 'Nueva publicación'}</h2>

      <div className="form__group">
        <label htmlFor="userId">Autor</label>
        <select id="userId" name="userId" value={values.userId} onChange={handleChange}>
          <option value="">-- Selecciona un usuario --</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>{u.name}</option>
          ))}
        </select>
        {errors.userId && <small className="form__error">{errors.userId}</small>}
      </div>

      <div className="form__group">
        <label htmlFor="title">Título</label>
        <input id="title" name="title" value={values.title} onChange={handleChange} placeholder="Escribe un título" />
        {errors.title && <small className="form__error">{errors.title}</small>}
      </div>

      <div className="form__group">
        <label htmlFor="body">Contenido</label>
        <textarea id="body" name="body" rows="4" value={values.body} onChange={handleChange} placeholder="Escribe el contenido" />
        {errors.body && <small className="form__error">{errors.body}</small>}
      </div>

      <div className="form__actions">
        <button type="submit" className="btn" disabled={submitting}>
          {submitting ? 'Guardando...' : isEditing ? 'Guardar cambios' : 'Crear publicación'}
        </button>
        {isEditing && (
          <button type="button" className="btn btn--outline" onClick={onCancel}>Cancelar</button>
        )}
      </div>
    </form>
  );
}
