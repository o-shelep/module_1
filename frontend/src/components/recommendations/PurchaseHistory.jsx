import Card       from '../ui/Card';
import EmptyState from '../ui/EmptyState';

export default function PurchaseHistory({ userName, purchases }) {
  return (
    <Card title={`Куплені товари — ${userName}`}>
      {purchases.length === 0 ? (
        <EmptyState>
          <p>Цей користувач ще не має покупок.</p>
          <p>Рекомендації будуть базуватися лише на даних схожих користувачів.</p>
        </EmptyState>
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {purchases.map(p => (
            <span key={p.id} className="badge badge-green" style={{ fontSize: '0.85rem', padding: '0.3rem 0.8rem' }}>
              {p.product_name} <span className="stars">{'★'.repeat(p.rating)}</span>
            </span>
          ))}
        </div>
      )}
    </Card>
  );
}
