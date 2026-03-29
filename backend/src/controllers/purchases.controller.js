const db     = require('../db');
const logger = require('../logger');
const { validatePurchase } = require('../middleware/validate');

const getAll = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.id, p.rating, p.created_at,
             u.id AS user_id,  u.name  AS user_name,
             pr.id AS product_id, pr.name AS product_name, pr.category
      FROM purchases p
      JOIN users    u  ON p.user_id    = u.id
      JOIN products pr ON p.product_id = pr.id
      ORDER BY p.created_at DESC
    `);
    res.json(rows);
  } catch (err) {
    logger.error(`GET /api/purchases: ${err.message}`);
    res.status(500).json({ error: 'Помилка сервера. Спробуйте пізніше.' });
  }
};

const create = async (req, res) => {
  const { user_id, product_id, rating } = req.body || {};
  const validErr = validatePurchase(user_id, product_id, rating);
  if (validErr) return res.status(400).json({ error: validErr });
  try {
    const [result] = await db.query(
      'INSERT INTO purchases (user_id, product_id, rating) VALUES (?, ?, ?)',
      [parseInt(user_id), parseInt(product_id), parseInt(rating) || 5]
    );
    logger.info(`Додано покупку: user=${user_id} product=${product_id} rating=${rating || 5}`);
    res.status(201).json({ id: result.insertId, user_id, product_id, rating });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY')
      return res.status(409).json({ error: 'Ця покупка вже існує для даного користувача.' });
    if (err.code === 'ER_NO_REFERENCED_ROW_2')
      return res.status(400).json({ error: 'Вказаний користувач або товар не існує.' });
    logger.error(`POST /api/purchases: ${err.message}`);
    res.status(500).json({ error: 'Не вдалося додати покупку.' });
  }
};

const remove = async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: 'Невірний ідентифікатор' });
  try {
    await db.query('DELETE FROM purchases WHERE id = ?', [id]);
    logger.info(`Видалено покупку id=${id}`);
    res.json({ success: true });
  } catch (err) {
    logger.error(`DELETE /api/purchases/${id}: ${err.message}`);
    res.status(500).json({ error: 'Не вдалося видалити покупку.' });
  }
};

module.exports = { getAll, create, remove };
