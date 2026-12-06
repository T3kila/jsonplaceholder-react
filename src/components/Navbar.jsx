import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo" onClick={close}>
          <span>{'{ }'}</span> PlaceholderApp
        </Link>
        <button className="navbar__toggle" aria-label="Abrir menú" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>
        <nav className={`navbar__links ${open ? 'is-open' : ''}`}>
          <NavLink to="/" end onClick={close}>Inicio</NavLink>
          <NavLink to="/usuarios" onClick={close}>Usuarios</NavLink>
          <NavLink to="/publicaciones" onClick={close}>Publicaciones</NavLink>
        </nav>
      </div>
    </header>
  );
}
