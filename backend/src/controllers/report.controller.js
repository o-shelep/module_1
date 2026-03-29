const db     = require('../db');
const logger = require('../logger');
const config = require('../../config.json');
const { calcPrecisionAtN } = require('../collaborativeFilter');

const getAccuracy = async (req, res) => {
  const neighborK = Math.min(parseInt(req.query.k) || config.algorithm.defaultK, config.algorithm.maxNeighbors);
  try {
    const [purchases] = await db.query('SELECT user_id, product_id, rating FROM purchases');
    if (purchases.length < 5)
      return res.json({ error: 'Для оцінки точності потрібно щонайменше 5 покупок.' });

    const precisionAtN = calcPrecisionAtN(purchases, 10, neighborK);
    const [[stats]]    = await db.query(`
      SELECT
        (SELECT COUNT(*) FROM users)     AS users_count,
        (SELECT COUNT(*) FROM products)  AS products_count,
        (SELECT COUNT(*) FROM purchases) AS purchases_count
    `);
    logger.info(`Точність розрахована: K=${neighborK}`);
    res.json({ precisionAtN, stats, neighborK });
  } catch (err) {
    logger.error(`GET /api/accuracy: ${err.message}`);
    res.status(500).json({ error: 'Помилка розрахунку точності.' });
  }
};

const getStats = async (req, res) => {
  try {
    const [[stats]] = await db.query(`
      SELECT
        (SELECT COUNT(*) FROM users)     AS users_count,
        (SELECT COUNT(*) FROM products)  AS products_count,
        (SELECT COUNT(*) FROM purchases) AS purchases_count
    `);
    res.json(stats);
  } catch (err) {
    logger.error(`GET /api/stats: ${err.message}`);
    res.status(500).json({ error: 'Помилка отримання статистики.' });
  }
};

module.exports = { getAccuracy, getStats };
