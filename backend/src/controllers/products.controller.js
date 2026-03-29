const db     = require('../db');
const logger = require('../logger');
const { validateProduct } = require('../middleware/validate');

const getAll = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM products ORDER BY id');
    res.json(rows);
  } catch (err) {
    logger.error(`GET /api/products: ${err.message}`);
    res.status(500).json({ error: 'Помилка сервера. Спробуйте пізніше.' });
  }
};

const create = async (req, res) => {
  const { name, category, price } = req.body || {};
  const validErr = validateProduct(name, price);
  if (validErr) return res.status(400).json({ error: validErr });
  try {
    const parsedPrice = (price !== '' && price !== undefined && price !== null)
      ? parseFloat(price) : null;
    const [result] = await db.query(
      'INSERT INTO products (name, category, price) VALUES (?, ?, ?)',
      [name.trim(), category ? category.trim() : null, parsedPrice]
    );
    logger.info(`Додано товар: ${name.trim()} (id=${result.insertId})`);
    res.status(201).json({ id: result.insertId, name: name.trim(), category, price });
  } catch (err) {
    logger.error(`POST /api/products: ${err.message}`);
    res.status(500).json({ error: 'Не вдалося створити товар.' });
  }
};

const remove = async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: 'Невірний ідентифікатор' });
  try {
    await db.query('DELETE FROM products WHERE id = ?', [id]);
    logger.info(`Видалено товар id=${id}`);
    res.json({ success: true });
  } catch (err) {
    logger.error(`DELETE /api/products/${id}: ${err.message}`);
    res.status(500).json({ error: 'Не вдалося видалити товар.' });
  }
};

module.exports = { getAll, create, remove };
