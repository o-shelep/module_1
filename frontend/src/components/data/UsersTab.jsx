import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { createUser, deleteUser } from '../../api/api';
import { validateUserForm } from '../../utils/validation';
import appConfig from '../../config.json';
import Card       from '../ui/Card';
import FieldError from '../ui/FieldError';
import EmptyState from '../ui/EmptyState';

const v = appConfig.validation;

export default function UsersTab({ users, purchases, onRefresh, flash }) {
  const [form,    setForm]    = useState({ name: '', email: '' });
  const [errors,  setErrors]  = useState({});
  const [touched, setTouched] = useState({});

  const inputCls = (field) => errors[field] ? 'input-error' : '';

  const onChange = (field, value) => {
    const updated = { ...form, [field]: value };
    setForm(updated);
    if (touched[field]) {
      const errs = validateUserForm(updated);
      setErrors(prev => ({ ...prev, [field]: errs[field] }));
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    const errs = validateUserForm(form);
    setErrors(errs);
    setTouched({ name: true, email: true });
    if (Object.keys(errs).length) return;
    try {
      await createUser(form);
      setForm({ name: '', email: '' });
      setErrors({});
      setTouched({});
      flash('success', `Користувача "${form.name.trim()}" додано успішно`);
      onRefresh();
    } catch (err) {
      flash('error', err.response?.data?.error || 'Помилка додавання користувача');
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Видалити користувача "${name}"?\nВсі його покупки також будуть видалені.`)) return;
    try {
      await deleteUser(id);
      flash('success', `Користувача "${name}" видалено`);
      onRefresh();
    } catch (err) {
      flash('error', err.response?.data?.error || 'Помилка видалення');
    }
  };

  return (
    <>
      <Card title="Додати користувача">
        <form onSubmit={handleAdd} noValidate>
          <div className="form-row">
            <div className="form-group">
              <label>Ім'я *</label>
              <input
                className={inputCls('name')}
                value={form.name}
                onChange={e => onChange('name', e.target.value)}
                onBlur={() => setTouched(t => ({ ...t, name: true }))}
                placeholder="Наприклад: Олена Коваль"
                maxLength={v.maxNameLength}
              />
              <FieldError msg={errors.name} />
              <span className="field-hint">Від {v.minNameLength} до {v.maxNameLength} символів</span>
            </div>

            <div className="form-group">
              <label>Email <span style={{ color: '#999', fontWeight: 400 }}>(необов'язково)</span></label>
              <input
                type="email"
                className={inputCls('email')}
                value={form.email}
                onChange={e => onChange('email', e.target.value)}
                onBlur={() => setTouched(t => ({ ...t, email: true }))}
                placeholder="olena@example.com"
                maxLength={v.maxEmailLength}
              />
              <FieldError msg={errors.email} />
            </div>
          </div>

          <button className="btn btn-primary" type="submit">
            <span className="icon-row"><Plus size={16} /> Додати користувача</span>
          </button>
        </form>
      </Card>

      <Card title={`Всі користувачі (${users.length})`}>
        {users.length === 0 ? (
          <EmptyState><p>Користувачів немає. Додайте першого або завантажте демо-дані.</p></EmptyState>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>#</th><th>Ім'я</th><th>Email</th><th>Покупок</th><th></th></tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td>{u.id}</td>
                    <td>{u.name}</td>
                    <td>{u.email || <span style={{ color: '#bbb' }}>—</span>}</td>
                    <td>{purchases.filter(p => p.user_id === u.id).length}</td>
                    <td>
                      <button
                        className="btn btn-danger"
                        style={{ padding: '0.3rem 0.6rem' }}
                        title="Видалити користувача"
                        onClick={() => handleDelete(u.id, u.name)}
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
