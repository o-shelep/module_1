import { useEffect } from 'react';
import { useFlash }      from '../hooks/useFlash';
import { useDataLoader } from '../hooks/useDataLoader';
import PageHeader   from '../components/ui/PageHeader';
import Alert        from '../components/ui/Alert';
import TabBar       from '../components/ui/TabBar';
import PurchasesTab from '../components/data/PurchasesTab';
import UsersTab     from '../components/data/UsersTab';
import ProductsTab  from '../components/data/ProductsTab';
import { useState } from 'react';

const TABS = ['Покупки', 'Користувачі', 'Товари'];

export default function DataPage() {
  const [tab, setTab]          = useState(0);
  const [msg, flash]           = useFlash();
  const { users, products, purchases, load } = useDataLoader();

  useEffect(() => {
    load().catch(() => flash('error', "Помилка завантаження даних. Перевірте з'єднання з сервером."));
  }, []);  // eslint-disable-line

  return (
    <div className="page">
      <PageHeader
        title="Управління даними"
        subtitle="Додайте покупки, користувачів та товари для навчання моделі"
      />
      <Alert type={msg?.type}>{msg?.text}</Alert>
      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      {tab === 0 && (
        <PurchasesTab
          users={users} products={products} purchases={purchases}
          onRefresh={load} flash={flash}
        />
      )}
      {tab === 1 && (
        <UsersTab
          users={users} purchases={purchases}
          onRefresh={load} flash={flash}
        />
      )}
      {tab === 2 && (
        <ProductsTab
          products={products} purchases={purchases}
          onRefresh={load} flash={flash}
        />
      )}
    </div>
  );
}
