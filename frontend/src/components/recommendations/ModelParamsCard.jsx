import { Search, Loader2, AlertCircle } from 'lucide-react';
import Card      from '../ui/Card';
import FieldError from '../ui/FieldError';

export default function ModelParamsCard({
  users, allPurchases, selectedUser, topN, k,
  onUserChange, onTopNChange, onKChange, onSubmit,
  loading, selectTouched,
}) {
  return (
    <Card title="Параметри моделі">
      <div className="form-row">
        <div className="form-group">
          <label>Користувач *</label>
          <select
            className={selectTouched && !selectedUser ? 'input-error' : ''}
            value={selectedUser}
            onChange={e => onUserChange(e.target.value)}
          >
            <option value="">— Оберіть користувача —</option>
            {users.map(u => (
              <option key={u.id} value={u.id}>
                {u.name} ({allPurchases.filter(p => p.user_id === u.id).length} покупок)
              </option>
            ))}
          </select>
          {selectTouched && !selectedUser && (
            <FieldError msg="Оберіть користувача для отримання рекомендацій" />
          )}
          {users.length === 0 && (
            <span className="field-hint">Немає користувачів — перейдіть у «Дані» і додайте їх</span>
          )}
        </div>

        <div className="form-group">
          <label>Кількість рекомендацій (Top-N)</label>
          <select value={topN} onChange={e => onTopNChange(+e.target.value)}>
            {[3, 5, 7, 10].map(n => <option key={n} value={n}>{n} товарів</option>)}
          </select>
          <span className="field-hint">Скільки товарів показати у результаті</span>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Кількість сусідів K (KNN)</label>
          <select value={k} onChange={e => onKChange(+e.target.value)}>
            {[2, 3, 5, 7, 10].map(n => <option key={n} value={n}>{n} сусідів</option>)}
          </select>
          <span className="field-hint">Більше сусідів — точніше, але повільніше</span>
        </div>

        <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
          <button
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={onSubmit}
            disabled={loading}
          >
            <span className="icon-row">
              {loading ? <Loader2 size={16} className="spin" /> : <Search size={16} />}
              {loading ? 'Обчислення...' : 'Отримати рекомендації'}
            </span>
          </button>
        </div>
      </div>
    </Card>
  );
}
