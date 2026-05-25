const QuizSession = require('../models/QuizSession');
const Question = require('../models/Question');
const User = require('../models/User');

const startQuiz = async (req, res) => {
  try {
    const { count = 10, category = 'Physics' } = req.body;
    const limit = Math.min(parseInt(count), 20);

    const filter = { category };
    const questions = await Question.aggregate([
      { $match: filter },
      { $sample: { size: limit } }
    ]);

    if (questions.length === 0) {
      return res.status(404).json({ success: false, message: 'No questions found for this category' });
    }

    const questionIds = questions.map(q => q._id);

    const session = await QuizSession.create({
      user: req.user._id,
      questions: questionIds,
      totalQuestions: questions.length,
      category
    });

    res.status(201).json({
      success: true,
      session: {
        id: session._id,
        totalQuestions: session.totalQuestions,
        category: session.category,
        status: session.status
      },
      questions: questions.map(q => ({
        _id: q._id,
        question: q.question,
        options: q.options,
        answer: q.answer,
        explanation: q.explanation,
        category: q.category,
        difficulty: q.difficulty
      }))
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const submitQuiz = async (req, res) => {
  try {
    const { sessionId, answers, timeTaken } = req.body;

    const session = await QuizSession.findOne({
      _id: sessionId,
      user: req.user._id,
      status: 'in_progress'
    });

    if (!session) {
      return res.status(404).json({ success: false, message: 'Quiz session not found or already completed' });
    }

    const questionIds = session.questions;
    const questions = await Question.find({ _id: { $in: questionIds } });

    const questionMap = {};
    questions.forEach(q => { questionMap[q._id.toString()] = q; });

    let score = 0;
    const processedAnswers = [];
    const wrongAnswers = [];

    answers.forEach(ans => {
      const question = questionMap[ans.questionId];
      if (!question) return;

      const isCorrect = ans.selectedAnswer === question.answer;
      if (isCorrect) score++;

      processedAnswers.push({
        question: question._id,
        selectedAnswer: ans.selectedAnswer,
        isCorrect
      });

      if (!isCorrect) {
        wrongAnswers.push({
          question: question.question,
          yourAnswer: question.options[ans.selectedAnswer],
          correctAnswer: question.options[question.answer],
          explanation: question.explanation
        });
      }
    });

    const percentage = (score / session.totalQuestions) * 100;
    let grade;
    if (percentage >= 90) grade = 'A+';
    else if (percentage >= 80) grade = 'A';
    else if (percentage >= 70) grade = 'B';
    else if (percentage >= 60) grade = 'C';
    else grade = 'D';

    session.answers = processedAnswers;
    session.score = score;
    session.timeTaken = timeTaken || 0;
    session.percentage = percentage;
    session.grade = grade;
    session.status = 'completed';
    await session.save();

    await User.findByIdAndUpdate(req.user._id, {
      $inc: {
        quizzesTaken: 1,
        totalScore: score,
        totalQuestions: session.totalQuestions
      }
    });

    res.json({
      success: true,
      result: {
        sessionId: session._id,
        score,
        totalQuestions: session.totalQuestions,
        percentage,
        grade,
        timeTaken: session.timeTaken,
        wrongAnswers
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getQuizHistory = async (req, res) => {
  try {
    const sessions = await QuizSession.find({
      user: req.user._id,
      status: 'completed'
    })
      .sort({ createdAt: -1 })
      .limit(20)
      .select('score totalQuestions percentage grade category timeTaken createdAt');

    res.json({ success: true, count: sessions.length, history: sessions });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getQuizSession = async (req, res) => {
  try {
    const session = await QuizSession.findOne({
      _id: req.params.id,
      user: req.user._id
    }).populate('questions', 'question options answer explanation category difficulty');

    if (!session) {
      return res.status(404).json({ success: false, message: 'Session not found' });
    }

    res.json({ success: true, session });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getLeaderboard = async (req, res) => {
  try {
    const users = await User.find({ quizzesTaken: { $gt: 0 } })
      .sort({ totalScore: -1 })
      .limit(20)
      .select('username quizzesTaken totalScore totalQuestions');

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      username: user.username,
      quizzesTaken: user.quizzesTaken,
      totalScore: user.totalScore,
      totalQuestions: user.totalQuestions,
      avgPercentage: user.totalQuestions > 0
        ? ((user.totalScore / user.totalQuestions) * 100).toFixed(1)
        : '0.0'
    }));

    res.json({ success: true, leaderboard });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  startQuiz,
  submitQuiz,
  getQuizHistory,
  getQuizSession,
  getLeaderboard
};
