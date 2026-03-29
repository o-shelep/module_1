import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { getAccuracy, getStats, getPurchases, exportData } from '../api/api';
import appConfig from '../config.json';
import PageHeader        from '../components/ui/PageHeader';
import StatsGrid         from '../components/ui/StatsGrid';
import AccuracyCard      from '../components/report/AccuracyCard';
import CategoryChart     from '../components/report/CategoryChart';
import UserActivityChart from '../components/report/UserActivityChart';
import AlgorithmCard     from '../components/report/AlgorithmCard';

export default function ReportPage() {
  const [accuracy,  setAccuracy]  = useState(null);
  const [stats,     setStats]     = useState(null);
  const [purchases, setPurchases] = useState([]);
  const [k,         setK]         = useState(5);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState(null);

  const load = async (neighborK) => {
    setLoading(true);
    setError(null);
    try {
      const [acc, st, pu] = await Promise.all([getAccuracy(neighborK), getStats(), getPurchases()]);
      if (acc.data.error) { setError(acc.data.error); setAccuracy(null); }
      else setAccuracy(acc.data);
      setStats(st.data);
      setPurchases(pu.data);
    } catch {
      setError("Помилка з'єднання з сервером. Перевірте, чи запущений бекенд.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(k); }, []); // eslint-disable-line

  const handleKChange = (newK) => { setK(newK); load(newK); };

  const handleExportReport = () => {
    const report = {
      exportedAt:  new Date().toISOString(),
      appName:     appConfig.app.name,
      appVersion:  appConfig.app.version,
      stats,
      algorithm:   { name: 'User-based CF', similarity: 'Cosine', evaluation: 'Leave-one-out CV', k },
      precisionAtN:         accuracy?.precisionAtN || [],
      categoryDistribution: categoryData,
      userActivity:         userData,
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = Object.assign(document.createElement('a'), {
      href: url,
      download: `report_k${k}_${Date.now()}.json`,
    });
    a.click();
    URL.revokeObjectURL(url);
  };

  // Derived data
  const categoryMap = {};
  purchases.forEach(p => { const c = p.category || 'Інше'; categoryMap[c] = (categoryMap[c] || 0) + 1; });
  const categoryData = Object.entries(categoryMap).sort((a, b) => b[1] - a[1]).map(([name, count]) => ({ name, count }));

  const userMap = {};
  purchases.forEach(p => { userMap[p.user_name] = (userMap[p.user_name] || 0) + 1; });
  const userData = Object.entries(userMap).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([name, count]) => ({ name, count }));

  const exportActions = (
    <>
      <button className="btn btn-export" onClick={handleExportReport} disabled={!accuracy}>
        <span className="icon-row"><Download size={14} /> Звіт JSON</span>
      </button>
      <button className="btn btn-export" onClick={() => exportData('csv')}>
        <span className="icon-row"><Download size={14} /> Дані CSV</span>
      </button>
    </>
  );

  return (
    <div className="page">
      <PageHeader
        title="Звіт роботи системи"
        subtitle="Точність моделі, статистика та аналіз даних"
        actions={exportActions}
        badge={`v${appConfig.app.version} · ${appConfig.app.name}`}
      />

      {stats && (
        <StatsGrid items={[
          { label: 'Користувачів', value: stats.users_count },
          { label: 'Товарів',      value: stats.products_count },
          { label: 'Покупок',      value: stats.purchases_count },
        ]} />
      )}

      <AccuracyCard accuracy={accuracy} loading={loading} error={error} k={k} onKChange={handleKChange} />
      <CategoryChart     data={categoryData} />
      <UserActivityChart data={userData} />
      <AlgorithmCard />
    </div>
  );
}
