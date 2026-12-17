import { useEffect } from 'react';
import Tooltip from '../Tooltip/Tooltip';
import './Alert.css';

const ICONS = {
  success: '✅',
  error: '❌',
  warning: '⚠️',
  info: 'ℹ️',
};

export default function Alert({ type = 'info', title, children, onClose, autoCloseMs }) {
  useEffect(() => {
    if (!autoCloseMs || !onClose) return undefined;
    const timer = setTimeout(onClose, autoCloseMs);
    return () => clearTimeout(timer);
  }, [autoCloseMs, onClose]);

  return (
    <div className={`alert alert--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <span className="alert__icon" aria-hidden="true">{ICONS[type]}</span>
      <div className="alert__content">
        {title && <strong className="alert__title">{title}</strong>}
        {children && <div className="alert__message">{children}</div>}
      </div>
      {onClose && (
        <Tooltip text="Fechar mensagem" position="left">
          <button type="button" className="alert__close" onClick={onClose} aria-label="Fechar mensagem">
            ×
          </button>
        </Tooltip>
      )}
    </div>
  );
}
