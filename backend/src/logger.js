const fs   = require('fs');
const path = require('path');

let config;
try {
  config = require('../config.json');
} catch {
  config = { logging: { enabled: true, filePath: './logs/app.log' } };
}

const logFilePath = path.resolve(config.logging.filePath);
const logDir      = path.dirname(logFilePath);

// Створити директорію для логів, якщо не існує
try {
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }
} catch (e) {
  console.error('[Logger] Не вдалося створити директорію логів:', e.message);
}

function timestamp() {
  return new Date().toISOString();
}

function write(level, message) {
  if (!config.logging.enabled) return;
  const line = `[${timestamp()}] [${level.padEnd(7)}] ${message}\n`;
  fs.appendFile(logFilePath, line, (err) => {
    if (err) console.error('[Logger] Помилка запису:', err.message);
  });
}

const logger = {
  info(msg)  { console.log(`[INFO]    ${msg}`);  write('INFO',    msg); },
  warn(msg)  { console.warn(`[WARN]    ${msg}`); write('WARN',    msg); },
  error(msg) { console.error(`[ERROR]   ${msg}`);write('ERROR',   msg); },

  /** Логування HTTP-запитів */
  request(method, url, status, ms) {
    const msg = `${method.padEnd(6)} ${url} → ${status} (${ms}ms)`;
    console.log(`[REQUEST] ${msg}`);
    write('REQUEST', msg);
  },
};

module.exports = logger;
