const { recommend, calcPrecisionAtN } = require('./collaborativeFilter');

const basePurchases = [
  { user_id: 1, product_id: 1, rating: 5 },
  { user_id: 1, product_id: 2, rating: 4 },
  { user_id: 2, product_id: 1, rating: 5 },
  { user_id: 2, product_id: 2, rating: 4 },
  { user_id: 2, product_id: 3, rating: 3 },
  { user_id: 3, product_id: 4, rating: 5 },
  { user_id: 3, product_id: 5, rating: 4 },
];

describe('recommend()', () => {
  test('повертає порожній масив для користувача без покупок', () => {
    const result = recommend(99, basePurchases, 5, 5);
    expect(result).toEqual([]);
  });

  test('не рекомендує вже куплені товари', () => {
    const result = recommend(1, basePurchases, 5, 5);
    const pids = result.map(r => r.productId);
    expect(pids).not.toContain(1);
    expect(pids).not.toContain(2);
  });

  test('рекомендує товар 3 для user 1 (схожий на user 2)', () => {
    const result = recommend(1, basePurchases, 5, 5);
    expect(result.length).toBeGreaterThan(0);
    expect(result[0].productId).toBe(3);
  });

  test('повертає не більше topN рекомендацій', () => {
    const result = recommend(1, basePurchases, 5, 1);
    expect(result.length).toBeLessThanOrEqual(1);
  });

  test('score є числом з округленням до 3 знаків', () => {
    const result = recommend(1, basePurchases, 5, 5);
    result.forEach(r => {
      expect(typeof r.score).toBe('number');
      expect(r.score.toString().split('.')[1]?.length ?? 0).toBeLessThanOrEqual(3);
    });
  });

  test('повертає порожній масив якщо немає схожих сусідів', () => {
    const result = recommend(3, basePurchases, 5, 5);
    expect(result).toEqual([]);
  });

  test('повертає порожній масив при порожньому списку покупок', () => {
    const result = recommend(1, [], 5, 5);
    expect(result).toEqual([]);
  });
});

describe('calcPrecisionAtN()', () => {
  const purchases = [
    { user_id: 1, product_id: 1, rating: 5 },
    { user_id: 1, product_id: 2, rating: 4 },
    { user_id: 1, product_id: 3, rating: 3 },
    { user_id: 2, product_id: 1, rating: 5 },
    { user_id: 2, product_id: 2, rating: 4 },
    { user_id: 2, product_id: 3, rating: 3 },
  ];

  test('повертає масив довжиною maxN', () => {
    const result = calcPrecisionAtN(purchases, 5, 3);
    expect(result.length).toBe(5);
  });

  test('кожен елемент має поля n, precision, hits, total', () => {
    const result = calcPrecisionAtN(purchases, 3, 3);
    result.forEach(r => {
      expect(r).toHaveProperty('n');
      expect(r).toHaveProperty('precision');
      expect(r).toHaveProperty('hits');
      expect(r).toHaveProperty('total');
    });
  });

  test('precision знаходиться в діапазоні [0, 1]', () => {
    const result = calcPrecisionAtN(purchases, 5, 3);
    result.forEach(r => {
      expect(r.precision).toBeGreaterThanOrEqual(0);
      expect(r.precision).toBeLessThanOrEqual(1);
    });
  });

  test('n відповідає індексу (1..maxN)', () => {
    const result = calcPrecisionAtN(purchases, 5, 3);
    result.forEach((r, i) => {
      expect(r.n).toBe(i + 1);
    });
  });

  test('precision=0 та hits=0 при порожньому наборі покупок', () => {
    const result = calcPrecisionAtN([], 3, 3);
    result.forEach(r => {
      expect(r.precision).toBe(0);
      expect(r.hits).toBe(0);
    });
  });

  test('Precision@N зростає або залишається стабільною зі збільшенням N', () => {
    const result = calcPrecisionAtN(purchases, 5, 3);
    for (let i = 1; i < result.length; i++) {
      expect(result[i].precision).toBeGreaterThanOrEqual(result[i - 1].precision);
    }
  });
});
