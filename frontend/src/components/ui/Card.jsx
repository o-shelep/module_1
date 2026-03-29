export default function Card({ title, actions, children }) {
  const hasHeader = title || actions;
  return (
    <div className="card">
      {hasHeader && (
        <div className="card-header-row">
          {title && <h2>{title}</h2>}
          {actions && <div>{actions}</div>}
        </div>
      )}
      {children}
    </div>
  );
}
