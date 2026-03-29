import { useEffect, useState } from 'react';
import { getUsers, getRecommendations, getPurchases } from '../api/api';
import appConfig from '../config.json';
import PageHeader       from '../components/ui/PageHeader';
import Alert            from '../components/ui/Alert';
import ModelParamsCard  from '../components/recommendations/ModelParamsCard';
import PurchaseHistory  from '../components/recommendations/PurchaseHistory';
import RecList          from '../components/recommendations/RecList';

export default function RecommendationsPage() {
  const [users,         setUsers]         = useState([]);
  const [allPurchases,  setAllPurchases]  = useState([]);
  const [selectedUser,  setSelectedUser]  = useState('');
  const [topN,          setTopN]          = useState(5);
  const [k,             setK]             = useState(5);
  const [recs,          setRecs]          = useState(null);
  const [loading,       setLoading]       = useState(false);
  const [msg,           setMsg]           = useState(null);
  const [selectTouched, setSelectTouched] = useState(false);

  useEffect(() => {
    getUsers().then(r => setUsers(r.data)).catch(() =>
      setMsg({ type: 'error', text: "Не вдалося завантажити список користувачів." })
    );
    getPurchases().then(r => setAllPurchases(r.data)).catch(() => {});
  }, []);

  const userPurchases = selectedUser
    ? allPurchases.filter(p => p.user_id == selectedUser)
    : [];

  const currentUser = users.find(u => u.id == selectedUser);

  const handleUserChange = (val) => {
    setSelectedUser(val);
    setRecs(null);
    setSelectTouched(true);
  };

  const handleGetRecs = async () => {
    setSelectTouched(true);
    if (!selectedUser) return;
    setLoading(true);
    setMsg(null);
    try {
      const { data } = await getRecommendations(selectedUser, topN, k);
      setRecs(data.recommendations);
      if (data.message) setMsg({ type: 'info', text: data.message });
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.error || 'Помилка сервера. Спробуйте ще раз.' });
      setRecs(null);
    } finally {
      setLoading(false);
    }
  };

  const handleExportRecs = () => {
    if (!recs?.length) return;
    const payload = {
      exportedAt:      new Date().toISOString(),
      appVersion:      appConfig.app.version,
      user:            { id: selectedUser, name: currentUser?.name },
      parameters:      { topN, k },
      recommendations: recs,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = Object.assign(document.createElement('a'), {
      href: url,
      download: `recommendations_${currentUser?.name ?? selectedUser}_${Date.now()}.json`,
    });
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page">
      <PageHeader
        title="Рекомендації товарів"
        subtitle="Оберіть користувача та налаштуйте параметри моделі"
      />
      <Alert type={msg?.type}>{msg?.text}</Alert>

      <ModelParamsCard
        users={users}
        allPurchases={allPurchases}
        selectedUser={selectedUser}
        topN={topN}
        k={k}
        onUserChange={handleUserChange}
        onTopNChange={setTopN}
        onKChange={setK}
        onSubmit={handleGetRecs}
        loading={loading}
        selectTouched={selectTouched}
      />

      {selectedUser && (
        <PurchaseHistory userName={currentUser?.name} purchases={userPurchases} />
      )}

      {recs !== null && (
        <RecList recs={recs} userName={currentUser?.name} onExport={handleExportRecs} />
      )}
    </div>
  );
}
