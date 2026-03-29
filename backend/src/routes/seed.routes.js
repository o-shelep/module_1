const router = require('express').Router();
const ctrl   = require('../controllers/seed.controller');

router.post('/', ctrl.seedDemo);

module.exports = router;
