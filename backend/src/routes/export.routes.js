const router = require('express').Router();
const ctrl   = require('../controllers/export.controller');

router.get('/', ctrl.exportAll);

module.exports = router;
