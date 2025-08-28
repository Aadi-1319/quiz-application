const express = require('express');
const router = express.Router();
const { getCategories, addCategories } = require('../controllers/homeController');

router.get('/get', getCategories);
router.post('/add', addCategories);

module.exports = router;
