import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { createProduct, deleteProduct } from '../../api/api';
import { validateProductForm } from '../../utils/validation';
import appConfig from '../../config.json';
import Card       from '../ui/Card';
import FieldError from '../ui/FieldError';
import EmptyState from '../ui/EmptyState';

const v = appConfig.validation;
const CATEGORIES = ['Електроніка', 'Книги', 'Одяг', 'Спорт', 'Дім', 'Їжа', 'Інше'];

export default function ProductsTab({ products, purchases, onRefresh, flash }) {
  const [form,    setForm]    = useState({ name: '', category: '', price: '' });
  const [errors,  setErrors]  = useState({});
  const [touched, setTouched] = useState({});

  const inputCls = (field) => errors[field] ? 'input-error' : '';

  const onChange = (field, value) => {
    const updated = { ...form, [field]: value };
    setForm(updated);
    if (touched[field]) {
      const errs = validateProductForm(updated);
      setErrors(prev => ({ ...prev, [field]: errs[field] }));
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    const errs = validateProductForm(form);
    setErrors(errs);
    setTouched({ name: true, price: true });
    if (Object.keys(errs).length) return;
    try {
      await createProduct(form);
      setForm({ name: '', category: '', price: '' });
      setErrors({});
      setTouched({});
      flash('success', `Товар "${form.name.trim()}" додано успішно`);
      onRefresh();
    } catch (err) {
      flash('error', err.response?.data?.error || 'Помилка додавання товару');
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Видалити товар "${name}"?`)) return;
    try {
      await deleteProduct(id);
      flash('success', `Товар "${name}" видалено`);
      onRefresh();
    } catch (err) {
      flash('error', err.response?.data?.error || 'Помилка видалення');
    }
  };

  return (
    <>
      <Card title="Додати товар">
        <form onSubmit={handleAdd} noValidate>
          <div className="form-row">
            <div className="form-group">
              <label>Назва *</label>
              <input
                className={inputCls('name')}
                value={form.name}
                onChange={e => onChange('name', e.target.value)}
                onBlur={() => setTouched(t => ({ ...t, name: true }))}
                placeholder="Наприклад: Навушники Sony"
                maxLength={v.maxProductNameLength}
              />
              <FieldError msg={errors.name} />
            </div>

            <div className="form-group">
              <label>Категорія <span style={{ color: '#999', fontWeight: 400 }}>(необов'язково)</span></label>
              <input
                value={form.category}
                onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                placeholder="Електроніка, Книги, Одяг..."
                list="categories-list"
              />
              <datalist id="categories-list">
                {CATEGORIES.map(c => <option key={c} value={c} />)}
              </datalist>
              <span className="field-hint">Категорії допомагають краще фільтрувати товари</span>
            </div>
          </div>

          <div className="form-group" style={{ maxWidth: 220 }}>
            <label>Ціна (₴) <span style={{ color: '#999', fontWeight: 400 }}>(необов'язково)</span></label>
            <input
              type="number"
              min="0"
              step="0.01"
              className={inputCls('price')}
              value={form.price}
              onChange={e => onChange('price', e.target.value)}
              onBlur={() => setTouched(t => ({ ...t, price: true }))}
              placeholder="0.00"
            />
            <FieldError msg={errors.price} />
          </div>

          <button className="btn btn-primary" type="submit">
            <span className="icon-row"><Plus size={16} /> Додати товар</span>
          </button>
        </form>
      </Card>

      <Card title={`Всі товари (${products.length})`}>
        {products.length === 0 ? (
          <EmptyState><p>Товарів немає. Додайте перший або завантажте демо-дані.</p></EmptyState>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>#</th><th>Назва</th><th>Категорія</th><th>Ціна</th><th>Покупок</th><th></th></tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.name}</td>
                    <td><span className="badge badge-blue">{p.category || '—'}</span></td>
                    <td>{p.price ? `${Number(p.price).toFixed(2)} ₴` : <span style={{ color: '#bbb' }}>—</span>}</td>
                    <td>{purchases.filter(pu => pu.product_id === p.id).length}</td>
                    <td>
                      <button
                        className="btn btn-danger"
                        style={{ padding: '0.3rem 0.6rem' }}
                        title="Видалити товар"
                        onClick={() => handleDelete(p.id, p.name)}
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
