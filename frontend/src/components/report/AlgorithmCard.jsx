import Card from '../ui/Card';

export default function AlgorithmCard() {
  return (
    <Card title="Опис алгоритму">
      <div style={{ lineHeight: '1.8', fontSize: '0.9rem', color: '#444' }}>
        <p><strong>User-based Collaborative Filtering</strong> — метод колаборативної фільтрації, що базується на схожості між користувачами.</p>
        <br />
        <p><strong>1. Матриця «користувач–товар»</strong> — будується на основі оцінок покупок. Кожен рядок — вектор оцінок одного користувача.</p>
        <br />
        <p><strong>2. Косинусна схожість</strong> між двома користувачами u і v:</p>
        <div style={{ background: '#f5f5f5', padding: '0.7rem 1rem', borderRadius: '8px', margin: '0.5rem 0', fontFamily: 'monospace' }}>
          sim(u,v) = (u · v) / (||u|| × ||v||)
        </div>
        <p><strong>3. KNN</strong> — обираємо K найбільш схожих користувачів (сусідів).</p>
        <br />
        <p><strong>4. Оцінка товару</strong> для рекомендації:</p>
        <div style={{ background: '#f5f5f5', padding: '0.7rem 1rem', borderRadius: '8px', margin: '0.5rem 0', fontFamily: 'monospace' }}>
          score(p) = Σ sim(u, v) × rating(v, p)
        </div>
        <p><strong>5. Leave-one-out CV</strong> — для оцінки точності видаляємо останню покупку кожного користувача та перевіряємо, чи з'явиться вона в топ-N рекомендаціях.</p>
      </div>
    </Card>
  );
}
