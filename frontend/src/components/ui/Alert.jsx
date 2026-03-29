import { AlertCircle, CheckCircle, Info } from 'lucide-react';

const ICONS = { success: CheckCircle, error: AlertCircle, info: Info };

export default function Alert({ type = 'info', children }) {
  if (!children) return null;
  const Icon = ICONS[type] || Info;
  return (
    <div className={`alert alert-${type}`}>
      <span className="icon-row">
        <Icon size={16} />
        {children}
      </span>
    </div>
  );
}
