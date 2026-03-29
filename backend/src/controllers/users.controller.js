const db     = require('../db');
const logger = require('../logger');
const { validateUser } = require('../middleware/validate');

const getAll = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM users ORDER BY id');
    res.json(rows);
  } catch (err) {
    logger.error(`GET /api/users: ${err.message}`);
    res.status(500).json({ error: 'Помилка сервера. Спробуйте пізніше.' });
  }
};

const create = async (req, res) => {
  const { name, email } = req.body || {};
  const validErr = validateUser(name, email);
  if (validErr) return res.status(400).json({ error: validErr });
  try {
    const [result] = await db.query(
      'INSERT INTO users (name, email) VALUES (?, ?)',
      [name.trim(), email ? email.trim() : null]
    );
    logger.info(`Додано користувача: ${name.trim()} (id=${result.insertId})`);
    res.status(201).json({ id: result.insertId, name: name.trim(), email });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY')
      return res.status(409).json({ error: 'Користувач із таким email вже існує.' });
    logger.error(`POST /api/users: ${err.message}`);
    res.status(500).json({ error: 'Не вдалося створити користувача.' });
  }
};

const remove = async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: 'Невірний ідентифікатор' });
  try {
    await db.query('DELETE FROM users WHERE id = ?', [id]);
    logger.info(`Видалено користувача id=${id}`);
    res.json({ success: true });
  } catch (err) {
    logger.error(`DELETE /api/users/${id}: ${err.message}`);
    res.status(500).json({ error: 'Не вдалося видалити користувача.' });
  }
};

module.exports = { getAll, create, remove };
