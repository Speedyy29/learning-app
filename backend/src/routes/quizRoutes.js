const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');

router.post('/generate', quizController.generateQuiz);
router.get('/:id', quizController.getQuiz);
router.post('/submit', quizController.submitQuiz);
router.get('/attempts/:userId', quizController.getUserAttempts);

module.exports = router;