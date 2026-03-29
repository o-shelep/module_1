import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Database, Plus, ChevronRight, Loader2 } from 'lucide-react';
import { getStats, seedData } from '../api/api';

export default function HomePage() {
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [msg, setMsg]         = useState(null);

  const loadStats = async () => {
    try {
      const { data } = await getStats();
      setStats(data);
    } catch {
      setMsg({ type: 'error', text: 'Не вдалося завантажити статистику. Перевірте підключення до сервера.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadStats(); }, []);

  const handleSeed = async () => {
    if (!window.confirm('Завантажити демо-дані? Поточні дані будуть замінені.')) return;
    setSeeding(true);
    setMsg(null);
    try {
      await seedData();
      setMsg({ type: 'success', text: 'Демо-дані успішно завантажено!' });
      loadStats();
    } catch (err) {
      setMsg({ type: 'error', text: 'Помилка завантаження даних: ' + (err.response?.data?.error || err.message) });
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Інтелектуальна система рекомендацій</h1>
        <p>Персоналізовані рекомендації товарів на основі колаборативної фільтрації (User-based CF)</p>
      </div>

      {msg && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}

      {loading ? (
        <div className="loading">
          <span className="icon-row">
            <Loader2 size={20} className="spin" />
            Завантаження...
          </span>
        </div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{stats?.users_count ?? 0}</div>
              <div className="stat-label">Користувачів</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats?.products_count ?? 0}</div>
              <div className="stat-label">Товарів</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats?.purchases_count ?? 0}</div>
              <div className="stat-label">Покупок</div>
            </div>
          </div>

          <div className="card">
            <h2>Як це працює?</h2>
            <ol style={{ paddingLeft: '1.2rem', lineHeight: '1.8' }}>
              <li>Збираємо дані про покупки та оцінки користувачів</li>
              <li>Будуємо матрицю «користувач — товар»</li>
              <li>Знаходимо K найближчих сусідів через косинусну схожість</li>
              <li>Рекомендуємо товари, які купили схожі користувачі</li>
            </ol>
          </div>

          <div className="card">
            <h2>Швидкий старт</h2>
            <p style={{ marginBottom: '1rem', color: '#555', fontSize: '0.9rem' }}>
              Завантажте демо-дані з 10 користувачами, 20 товарами та 50 покупками, щоб одразу побачити систему в дії.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button className="btn btn-success" onClick={handleSeed} disabled={seeding}>
                <span className="icon-row">
                  {seeding
                    ? <Loader2 size={16} className="spin" />
                    : <Database size={16} />}
                  {seeding ? 'Завантаження...' : 'Завантажити демо-дані'}
                </span>
              </button>
              <Link to="/data" className="btn btn-outline">
                <span className="icon-row">
                  <Plus size={16} />
                  Додати власні дані
                </span>
              </Link>
              <Link to="/recommendations" className="btn btn-primary">
                <span className="icon-row">
                  Переглянути рекомендації
                  <ChevronRight size={16} />
                </span>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
