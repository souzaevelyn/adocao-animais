import { cloneElement, isValidElement, useId } from 'react';
import './Tooltip.css';

export default function Tooltip({ text, position = 'top', children }) {
  const tooltipId = useId();

  const trigger = isValidElement(children)
    ? cloneElement(children, { 'aria-describedby': tooltipId })
    : children;

  return (
    <span className={`tooltip tooltip--${position}`}>
      {trigger}
      <span id={tooltipId} role="tooltip" className="tooltip__bubble">
        {text}
      </span>
    </span>
  );
}
