export default function Loader({ overlay = false }) {
  return (
    <div className={`loader${overlay ? ' overlay' : ''}`}>
      <div className="spinner" />
      <span>Завантаження...</span>
    </div>
  );
}
