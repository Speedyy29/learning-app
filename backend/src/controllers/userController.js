const User = require('../models/User');
const QuizAttempt = require('../models/QuizAttempt');

// Create or Get User
exports.getOrCreateUser = async (req, res) => {
  try {
    const { email, name } = req.body;

    let user = await User.findOne({ email });

    if (!user) {
      user = new User({ email, name: name || 'Student' });
      await user.save();
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get/create user' });
  }
};

// Get User Progress
exports.getUserProgress = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const attempts = await QuizAttempt.find({ userId: userId })
      .populate({
        path: 'quizId',
        populate: { path: 'pdfId', select: 'originalName' }
      })
      .sort('-createdAt')
      .limit(10);

    // Calculate statistics
    const totalAttempts = await QuizAttempt.countDocuments({ userId: userId });
    
    let totalScore = 0;
    let totalQuestions = 0;

    attempts.forEach(attempt => {
      totalScore += attempt.score;
      totalQuestions += attempt.totalQuestions;
    });

    const averageScore = totalQuestions > 0 ? (totalScore / totalQuestions) * 100 : 0;

    // Analyze strengths and weaknesses (simplified)
    const topicPerformance = {};
    
    for (const attempt of attempts) {
      if (attempt.quizId && attempt.quizId.questions) {
        attempt.quizId.questions.forEach((question, index) => {
          const topic = question.topic || 'General';
          const userAnswer = attempt.answers[index];
          
          if (!topicPerformance[topic]) {
            topicPerformance[topic] = { correct: 0, total: 0 };
          }
          
          topicPerformance[topic].total++;
          if (userAnswer && userAnswer.isCorrect) {
            topicPerformance[topic].correct++;
          }
        });
      }
    }

    const strengths = [];
    const weaknesses = [];

    Object.keys(topicPerformance).forEach(topic => {
      const perf = topicPerformance[topic];
      const percentage = (perf.correct / perf.total) * 100;

      if (percentage >= 70) {
        strengths.push({ topic, score: percentage.toFixed(2) });
      } else if (percentage < 50) {
        weaknesses.push({ topic, score: percentage.toFixed(2) });
      }
    });

    res.json({
      user: {
        name: user.name,
        email: user.email
      },
      stats: {
        totalAttempts,
        averageScore: averageScore.toFixed(2),
        strengths,
        weaknesses
      },
      recentAttempts: attempts.map(a => ({
        id: a._id,
        pdfName: a.quizId?.pdfId?.originalName || 'Unknown',
        score: a.score,
        totalQuestions: a.totalQuestions,
        percentage: a.percentage.toFixed(2),
        date: a.completedAt
      }))
    });

  } catch (error) {
    console.error('Error fetching progress:', error);
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
};