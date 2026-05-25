const express = require('express');
const router = express.Router();
const {
  startQuiz,
  submitQuiz,
  getQuizHistory,
  getQuizSession,
  getLeaderboard
} = require('../controllers/quizController');
const { protect } = require('../middleware/auth');

router.get('/leaderboard', getLeaderboard);
router.post('/start', protect, startQuiz);
router.post('/submit', protect, submitQuiz);
router.get('/history', protect, getQuizHistory);
router.get('/session/:id', protect, getQuizSession);

module.exports = router;
