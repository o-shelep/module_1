export default function PageHeader({ title, subtitle, actions, badge }) {
  return (
    <div className="page-header">
      <div className="card-header-row">
        <div>
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {actions && <div style={{ display: 'flex', gap: '0.5rem' }}>{actions}</div>}
      </div>
      {badge && <div className="version-badge">{badge}</div>}
    </div>
  );
}
