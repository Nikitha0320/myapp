var express = require('express');
var router = express.Router();
const ctrlMain = require('../app_server/controllers/main');

router.get('/', ctrlMain.home);
router.get('/budget', ctrlMain.budget);
router.get('/expenses', ctrlMain.expenses);
router.get('/login', ctrlMain.login);

module.exports = router;