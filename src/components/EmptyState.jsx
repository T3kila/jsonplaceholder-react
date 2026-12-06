export default function EmptyState({ message = 'No hay datos disponibles.' }) {
  return (
    <div className="empty">
      <span>📭</span>
      <p>{message}</p>
    </div>
  );
}
