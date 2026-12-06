import { useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import { getUsers } from '../services/api.js';
import UserCard from '../components/UserCard.jsx';
import Loader from '../components/Loader.jsx';
import Alert from '../components/Alert.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function Users() {
  const { data: users, loading, error } = useFetch(getUsers);
  const [search, setSearch] = useState('');

  const filtered = users.filter((u) =>
    `${u.name} ${u.email} ${u.company?.name}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <div className="page-header">
        <h1>Usuarios</h1>
        <input
          type="search"
          className="search"
          placeholder="Buscar por nombre, correo o empresa..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <Loader text="Cargando usuarios..." />}
      {error && <Alert type="error" message={`No se pudieron cargar los usuarios. ${error}`} />}
      {!loading && !error && filtered.length === 0 && <EmptyState message="No hay usuarios disponibles." />}

      <div className="grid">
        {filtered.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </section>
  );
}
