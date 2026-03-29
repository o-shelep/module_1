import { AlertCircle } from 'lucide-react';

export default function FieldError({ msg }) {
  if (!msg) return null;
  return (
    <span className="field-error">
      <span className="icon-row">
        <AlertCircle size={13} />
        {msg}
      </span>
    </span>
  );
}
