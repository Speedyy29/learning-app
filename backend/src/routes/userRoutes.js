const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/auth', userController.getOrCreateUser);
router.get('/progress/:userId', userController.getUserProgress);

module.exports = router;