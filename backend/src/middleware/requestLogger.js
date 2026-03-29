const logger = require('../logger');

module.exports = (req, res, next) => {
  req._startTime = Date.now();
  res.on('finish', () => {
    logger.request(req.method, req.originalUrl, res.statusCode, Date.now() - req._startTime);
  });
  next();
};
