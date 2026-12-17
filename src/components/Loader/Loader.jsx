import './Loader.css';

export default function Loader({ message = 'Carregando...' }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader__paw" aria-hidden="true">🐾</span>
      <span className="loader__spinner" aria-hidden="true" />
      <p className="loader__message">{message}</p>
    </div>
  );
}
