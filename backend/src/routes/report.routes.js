const router = require('express').Router();
const ctrl   = require('../controllers/report.controller');

router.get('/accuracy', ctrl.getAccuracy);
router.get('/stats',    ctrl.getStats);

module.exports = router;
