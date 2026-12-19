import type { StatusType } from '../types';

interface FormStatusProps {
  message: string;
  type: StatusType;
}

export function FormStatus({ message, type }: FormStatusProps) {
  return (
    <p className={message ? `form-status form-status--${type}` : 'form-status'} role="status" aria-live="polite">
      {message}
    </p>
  );
}