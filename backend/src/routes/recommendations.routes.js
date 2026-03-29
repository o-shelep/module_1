const router = require('express').Router();
const ctrl   = require('../controllers/recommendations.controller');

router.get('/:userId', ctrl.getForUser);

module.exports = router;
