const fs     = require('fs');
const path   = require('path');
const db     = require('../db');
const logger = require('../logger');
const config = require('../../config.json');

const exportAll = async (req, res) => {
  const format = (req.query.format || 'json').toLowerCase();
  try {
    const [users]    = await db.query('SELECT * FROM users ORDER BY id');
    const [products] = await db.query('SELECT * FROM products ORDER BY id');
    const [purchases] = await db.query(`
      SELECT p.id, p.rating, p.created_at,
             u.id AS user_id,  u.name  AS user_name,
             pr.id AS product_id, pr.name AS product_name, pr.category, pr.price
      FROM purchases p
      JOIN users    u  ON p.user_id    = u.id
      JOIN products pr ON p.product_id = pr.id
      ORDER BY p.created_at DESC
    `);

    const report = {
      exportedAt: new Date().toISOString(),
      appName:    config.app.name,
      appVersion: config.app.version,
      stats: { users: users.length, products: products.length, purchases: purchases.length },
      users, products, purchases,
    };

    const exportDir = path.resolve(config.export.defaultPath);
    if (!fs.existsSync(exportDir)) fs.mkdirSync(exportDir, { recursive: true });
    const filename = `export_${Date.now()}`;

    if (format === 'csv') {
      const header = 'id,user_id,user_name,product_id,product_name,category,price,rating,created_at';
      const rows   = purchases.map(p =>
        [p.id, p.user_id, `"${p.user_name}"`, p.product_id, `"${p.product_name}"`,
         `"${p.category || ''}"`, p.price || '', p.rating, p.created_at].join(',')
      );
      const csv = [header, ...rows].join('\n');
      fs.writeFileSync(path.join(exportDir, `${filename}.csv`), csv, 'utf8');
      logger.info(`Дані експортовано у CSV: ${filename}.csv`);
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}.csv"`);
      return res.send(csv);
    }

    const json = JSON.stringify(report, null, 2);
    fs.writeFileSync(path.join(exportDir, `${filename}.json`), json, 'utf8');
    logger.info(`Дані експортовано у JSON: ${filename}.json`);
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}.json"`);
    res.send(json);
  } catch (err) {
    logger.error(`GET /api/export: ${err.message}`);
    res.status(500).json({ error: 'Помилка експорту даних.' });
  }
};

module.exports = { exportAll };
