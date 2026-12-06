# ⚛️ API JSONPlaceholder con React

Actividad individual – Módulo 4, Semana 12 (Kodigo WDFRT1).

Aplicación en **React + Vite** que consume la API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com).

## Vistas (react-router-dom)
| Ruta | Vista | API |
|---|---|---|
| `/` | Inicio con enlaces a Usuarios y Publicaciones | – |
| `/usuarios` | Nombre, correo y empresa + botón "Ver publicaciones" | `GET /users` |
| `/usuarios/:id` | Detalle por usuario con sus publicaciones (mensaje si no hay) | `GET /users/:id`, `GET /posts?userId=` |
| `/publicaciones` | Listado, crear, editar y eliminar publicaciones | `GET/POST/PUT/DELETE /posts` |

## Requisitos cumplidos
- Consumo de API con **fetch** (`src/services/api.js`).
- Hooks **useState** y **useEffect** (+ hook propio `useFetch`).
- Formularios con validación: no permite campos vacíos (título ≥ 5 y contenido ≥ 10 caracteres, autor obligatorio).
- Mensajes claros al **crear**, **editar**, **eliminar** y cuando **no hay datos**.
- Componentes reutilizables: `Navbar`, `UserCard`, `PostCard`, `PostForm`, `Alert`, `Loader`, `EmptyState`, `Footer`.
- Diseño responsive.

> Nota: JSONPlaceholder simula las escrituras (no guarda cambios reales), por eso la lista se actualiza en el estado local después de cada respuesta.

## Cómo ejecutarlo
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/ para producción
```

## Publicar en producción
- **Netlify**: arrastra `dist/` a https://app.netlify.com/drop (`public/_redirects` ya incluido).
- **Vercel**: importa el proyecto, build `npm run build`, salida `dist` (`vercel.json` ya incluido).
