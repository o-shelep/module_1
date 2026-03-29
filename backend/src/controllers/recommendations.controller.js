const db     = require('../db');
const logger = require('../logger');
const config = require('../../config.json');
const { recommend } = require('../collaborativeFilter');

const getForUser = async (req, res) => {
  const userId    = parseInt(req.params.userId);
  const topN      = Math.min(parseInt(req.query.topN) || config.algorithm.defaultTopN, config.algorithm.maxRecommendations);
  const neighborK = Math.min(parseInt(req.query.k)    || config.algorithm.defaultK,   config.algorithm.maxNeighbors);

  if (isNaN(userId)) return res.status(400).json({ error: 'Невірний ідентифікатор користувача' });

  try {
    const [purchases] = await db.query('SELECT user_id, product_id, rating FROM purchases');

    if (!purchases.length)
      return res.json({ recommendations: [], message: 'Немає даних про покупки. Завантажте демо-дані або додайте покупки.' });

    const recs = recommend(userId, purchases, neighborK, topN);

    if (!recs.length)
      return res.json({ recommendations: [], message: 'Недостатньо даних для формування рекомендацій. Додайте більше покупок.' });

    const productIds = recs.map(r => r.productId);
    const [products] = await db.query(
      'SELECT id, name, category, price FROM products WHERE id IN (?)',
      [productIds]
    );
    const productMap = Object.fromEntries(products.map(p => [p.id, p]));
    const enriched   = recs.map(r => ({ ...r, ...productMap[r.productId] }));

    logger.info(`Рекомендації для user=${userId}: topN=${topN}, K=${neighborK}, знайдено=${enriched.length}`);
    res.json({ recommendations: enriched });
  } catch (err) {
    logger.error(`GET /api/recommendations/${userId}: ${err.message}`);
    res.status(500).json({ error: 'Помилка обчислення рекомендацій.' });
  }
};

module.exports = { getForUser };
