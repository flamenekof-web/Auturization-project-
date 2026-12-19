import { useState } from 'react';
import { TextField } from './TextField';

interface PasswordFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
}

export function PasswordField({ id, label, value, onChange, error, placeholder }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      id={id}
      label={label}
      value={value}
      onChange={onChange}
      error={error}
      placeholder={placeholder}
      type={visible ? 'text' : 'password'}
      autoComplete="current-password"
      addon={
        <button
          type="button"
          className="password-toggle"
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? 'Скрыть' : 'Показать'}
        </button>
      }
    />
  );
}