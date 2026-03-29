import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ text = 'Завантаження...' }) {
  return (
    <div className="loading">
      <span className="icon-row">
        <Loader2 size={18} className="spin" />
        {text}
      </span>
    </div>
  );
}
