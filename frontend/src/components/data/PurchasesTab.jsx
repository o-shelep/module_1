import { useState } from 'react';
import { Plus, Trash2, Download } from 'lucide-react';
import { createPurchase, deletePurchase, exportData } from '../../api/api';
import { validatePurchaseForm } from '../../utils/validation';
import Card     from '../ui/Card';
import FieldError from '../ui/FieldError';
import EmptyState from '../ui/EmptyState';

export default function PurchasesTab({ users, products, purchases, onRefresh, flash }) {
  const [form,    setForm]    = useState({ user_id: '', product_id: '', rating: '5' });
  const [errors,  setErrors]  = useState({});
  const [touched, setTouched] = useState({});

  const inputCls = (field) => errors[field] ? 'input-error' : '';

  const handleAdd = async (e) => {
    e.preventDefault();
    const errs = validatePurchaseForm(form);
    setErrors(errs);
    setTouched({ user_id: true, product_id: true });
    if (Object.keys(errs).length) return;
    try {
      await createPurchase(form);
      setForm({ user_id: '', product_id: '', rating: '5' });
      setErrors({});
      setTouched({});
      flash('success', 'Покупку додано успішно');
      onRefresh();
    } catch (err) {
      flash('error', err.response?.data?.error || 'Помилка додавання покупки');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Видалити цю покупку?')) return;
    try {
      await deletePurchase(id);
      onRefresh();
    } catch (err) {
      flash('error', err.response?.data?.error || 'Помилка видалення');
    }
  };

  const exportActions = purchases.length > 0 && (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <button className="btn btn-export" onClick={() => exportData('csv')}>
        <span className="icon-row"><Download size={14} /> CSV</span>
      </button>
      <button className="btn btn-export" onClick={() => exportData('json')}>
        <span className="icon-row"><Download size={14} /> JSON</span>
      </button>
    </div>
  );

  return (
    <>
      <Card title="Додати покупку">
        <form onSubmit={handleAdd} noValidate>
          <div className="form-row">
            <div className="form-group">
              <label>Користувач *</label>
              <select
                className={inputCls('user_id')}
                value={form.user_id}
                onChange={e => {
                  setForm(f => ({ ...f, user_id: e.target.value }));
                  setTouched(t => ({ ...t, user_id: true }));
                  if (e.target.value) setErrors(er => ({ ...er, user_id: undefined }));
                }}
              >
                <option value="">— Оберіть користувача —</option>
                {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
              </select>
              <FieldError msg={errors.user_id} />
              {users.length === 0 && (
                <span className="field-hint">Спочатку додайте користувачів на вкладці «Користувачі»</span>
              )}
            </div>

            <div className="form-group">
              <label>Товар *</label>
              <select
                className={inputCls('product_id')}
                value={form.product_id}
                onChange={e => {
                  setForm(f => ({ ...f, product_id: e.target.value }));
                  setTouched(t => ({ ...t, product_id: true }));
                  if (e.target.value) setErrors(er => ({ ...er, product_id: undefined }));
                }}
              >
                <option value="">— Оберіть товар —</option>
                {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              <FieldError msg={errors.product_id} />
              {products.length === 0 && (
                <span className="field-hint">Спочатку додайте товари на вкладці «Товари»</span>
              )}
            </div>
          </div>

          <div className="form-group" style={{ maxWidth: 220 }}>
            <label>Оцінка (1–5 ★)</label>
            <select value={form.rating} onChange={e => setForm(f => ({ ...f, rating: e.target.value }))}>
              {[1,2,3,4,5].map(r => (
                <option key={r} value={r}>{'★'.repeat(r)}{'☆'.repeat(5-r)} ({r})</option>
              ))}
            </select>
            <span className="field-hint">Оцінка впливає на точність рекомендацій</span>
          </div>

          <button className="btn btn-primary" type="submit">
            <span className="icon-row"><Plus size={16} /> Додати покупку</span>
          </button>
        </form>
      </Card>

      <Card title={`Всі покупки (${purchases.length})`} actions={exportActions}>
        {purchases.length === 0 ? (
          <EmptyState>
            <p>Покупок немає.</p>
            <p>Додайте першу покупку або <strong>завантажте демо-дані</strong> на головній сторінці.</p>
          </EmptyState>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>#</th><th>Користувач</th><th>Товар</th>
                  <th>Категорія</th><th>Оцінка</th><th></th>
                </tr>
              </thead>
              <tbody>
                {purchases.map(p => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.user_name}</td>
                    <td>{p.product_name}</td>
                    <td><span className="badge badge-blue">{p.category}</span></td>
                    <td>
                      <span className="stars">{'★'.repeat(p.rating)}</span>
                      <span style={{ color: '#ccc' }}>{'★'.repeat(5 - p.rating)}</span>
                    </td>
                    <td>
                      <button
                        className="btn btn-danger"
                        style={{ padding: '0.3rem 0.6rem' }}
                        title="Видалити покупку"
                        onClick={() => handleDelete(p.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
