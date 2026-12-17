import { useId } from 'react';
import Tooltip from '../Tooltip/Tooltip';
import './FormField.css';

export default function FormField({
  label,
  name,
  as = 'input',
  type = 'text',
  options = [],
  placeholder,
  hint,
  error,
  required = false,
  ...rest
}) {
  const fieldId = useId();
  const errorId = `${fieldId}-error`;

  const commonProps = {
    id: fieldId,
    name,
    required,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
    className: `form-field__control ${error ? 'form-field__control--error' : ''}`,
    ...rest,
  };

  if (type === 'checkbox') {
    return (
      <div className="form-field form-field--checkbox">
        <label className="form-field__checkbox-label" htmlFor={fieldId}>
          <input type="checkbox" {...commonProps} className="form-field__checkbox" />
          <span>{label}</span>
        </label>
        {error && <span id={errorId} className="form-field__error">{error}</span>}
      </div>
    );
  }

  let control;
  if (as === 'select') {
    control = (
      <select {...commonProps}>
        <option value="">{placeholder ?? 'Selecione...'}</option>
        {options.map((option) => {
          const value = typeof option === 'string' ? option : option.value;
          const text = typeof option === 'string' ? option : option.label;
          return (
            <option key={value} value={value}>
              {text}
            </option>
          );
        })}
      </select>
    );
  } else if (as === 'textarea') {
    control = <textarea rows={4} placeholder={placeholder} {...commonProps} />;
  } else {
    control = <input type={type} placeholder={placeholder} {...commonProps} />;
  }

  return (
    <div className="form-field">
      <div className="form-field__label-row">
        <label htmlFor={fieldId} className="form-field__label">
          {label}
          {required && <span className="form-field__required" aria-hidden="true"> *</span>}
        </label>
        {hint && (
          <Tooltip text={hint}>
            <button type="button" className="form-field__hint" aria-label={`Ajuda: ${label}`}>
              ?
            </button>
          </Tooltip>
        )}
      </div>
      {control}
      {error && <span id={errorId} className="form-field__error">{error}</span>}
    </div>
  );
}
