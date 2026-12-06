import { useEffect } from 'react';

/**
 * Mensaje reutilizable (success | error | info).
 * Si recibe onClose se oculta solo después de unos segundos.
 */
export default function Alert({ type = 'info', message, onClose }) {
  useEffect(() => {
    if (!message || !onClose) return undefined;
    const timer = setTimeout(onClose, 3500);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className={`alert alert--${type}`} role="alert">
      <span>{message}</span>
      {onClose && (
        <button className="alert__close" onClick={onClose} aria-label="Cerrar mensaje">✕</button>
      )}
    </div>
  );
}
