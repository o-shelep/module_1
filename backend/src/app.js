require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const config  = require('../config.json');
const logger  = require('./logger');
const requestLogger = require('./middleware/requestLogger');

const app = express();
app.use(cors());
app.use(express.json());
app.use(requestLogger);

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/users',           require('./routes/users.routes'));
app.use('/api/products',        require('./routes/products.routes'));
app.use('/api/purchases',       require('./routes/purchases.routes'));
app.use('/api/recommendations', require('./routes/recommendations.routes'));
app.use('/api',                 require('./routes/report.routes'));
app.use('/api/export',          require('./routes/export.routes'));
app.use('/api/seed',            require('./routes/seed.routes'));

// ─── 404 ──────────────────────────────────────────────────────────────────────
app.use((req, res) => {
  logger.warn(`404 Not Found: ${req.method} ${req.originalUrl}`);
  res.status(404).json({ error: `Маршрут ${req.originalUrl} не знайдено` });
});

// ─── Global error handler ─────────────────────────────────────────────────────
app.use((err, req, res, _next) => {
  logger.error(`Необроблена помилка: ${err.message}`);
  res.status(500).json({ error: 'Внутрішня помилка сервера.' });
});

// ─── Start ────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || config.server.defaultPort;
app.listen(PORT, () => {
  logger.info(`${config.app.name} v${config.app.version} запущено на порту ${PORT}`);
});
