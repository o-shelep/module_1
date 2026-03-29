import { Download } from 'lucide-react';
import Card       from '../ui/Card';
import Badge      from '../ui/Badge';
import EmptyState from '../ui/EmptyState';

export default function RecList({ recs, userName, onExport }) {
  const maxScore = recs.length > 0 ? recs[0].score : 1;

  const exportBtn = recs.length > 0 && (
    <button className="btn btn-export" onClick={onExport}>
      <span className="icon-row"><Download size={14} /> Зберегти JSON</span>
    </button>
  );

  return (
    <Card title={`Рекомендовані товари${userName ? ` для ${userName}` : ''}`} actions={exportBtn}>
      {recs.length === 0 ? (
        <EmptyState>
          <p>Недостатньо даних для формування рекомендацій.</p>
          <p>Спробуйте зменшити K або додати більше покупок на сторінці «Дані».</p>
        </EmptyState>
      ) : (
        <div className="rec-list">
          {recs.map((r, i) => (
            <div className="rec-item" key={r.productId}>
              <div className="rec-rank">{i + 1}</div>
              <div className="rec-info">
                <div className="rec-name">{r.name}</div>
                <div className="rec-meta">
                  <Badge text={r.category} />
                  {r.price && (
                    <span style={{ marginLeft: '0.5rem' }}>{Number(r.price).toFixed(2)} ₴</span>
                  )}
                </div>
                <div className="score-bar-wrap">
                  <div className="score-bar" style={{ width: `${(r.score / maxScore) * 100}%` }} />
                </div>
              </div>
              <div className="rec-score" title="Показник релевантності">
                {r.score.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
