// ==========================================================
// Servicio de acceso a la API JSONPlaceholder (usando fetch)
// Documentación: https://jsonplaceholder.typicode.com/guide/
// ==========================================================
const BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Función genérica para hacer peticiones y manejar errores HTTP.
 * @param {string} endpoint - Ruta de la API (ej. "/users").
 * @param {RequestInit} options - Opciones de fetch (method, body...).
 */
async function request(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: { 'Content-type': 'application/json; charset=UTF-8' },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Error ${response.status} al consultar ${endpoint}`);
  }

  // DELETE devuelve un objeto vacío
  return response.json();
}

// ----- Usuarios -----
export const getUsers = () => request('/users');
export const getUser = (id) => request(`/users/${id}`);

// ----- Publicaciones -----
export const getPosts = () => request('/posts');
export const getPostsByUser = (userId) => request(`/posts?userId=${userId}`);

export const createPost = (post) =>
  request('/posts', { method: 'POST', body: JSON.stringify(post) });

export const updatePost = (id, post) =>
  request(`/posts/${id}`, { method: 'PUT', body: JSON.stringify({ id, ...post }) });

export const deletePost = (id) => request(`/posts/${id}`, { method: 'DELETE' });
