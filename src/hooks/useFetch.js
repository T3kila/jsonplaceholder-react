import { useEffect, useState } from 'react';

/**
 * Hook personalizado para cargar datos con useEffect + useState.
 * @param {Function} fetcher - Función que devuelve una promesa.
 * @param {Array} deps - Dependencias para volver a cargar.
 */
export default function useFetch(fetcher, deps = []) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false; // evita actualizar estado si el componente se desmonta
    setLoading(true);
    setError('');

    fetcher()
      .then((result) => {
        if (!ignore) setData(result);
      })
      .catch((err) => {
        if (!ignore) setError(err.message || 'No se pudo conectar con la API.');
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, setData, loading, error };
}
