import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Button.css';

const RIPPLE_DURATION_MS = 600;

export default function Button({
  children,
  to,
  variant = 'primary',
  size = 'md',
  icon,
  isLoading = false,
  fullWidth = false,
  type = 'button',
  disabled = false,
  className = '',
  onClick,
  ...rest
}) {
  const [ripples, setRipples] = useState([]);

  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth && 'btn--full',
    isLoading && 'btn--loading',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  function handleClick(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const diameter = Math.max(rect.width, rect.height);
    const ripple = {
      id: Date.now(),
      size: diameter,
      x: event.clientX - rect.left - diameter / 2,
      y: event.clientY - rect.top - diameter / 2,
    };

    setRipples((current) => [...current, ripple]);
    setTimeout(() => {
      setRipples((current) => current.filter((item) => item.id !== ripple.id));
    }, RIPPLE_DURATION_MS);

    onClick?.(event);
  }

  const content = (
    <>
      {isLoading ? (
        <span className="btn__spinner" aria-hidden="true" />
      ) : (
        icon && <span className="btn__icon" aria-hidden="true">{icon}</span>
      )}
      <span className="btn__label">{children}</span>
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="btn__ripple"
          style={{ width: ripple.size, height: ripple.size, left: ripple.x, top: ripple.y }}
        />
      ))}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={handleClick} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      onClick={handleClick}
      {...rest}
    >
      {content}
    </button>
  );
}
