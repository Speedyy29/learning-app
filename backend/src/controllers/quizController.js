const OpenAI = require('openai');
const Quiz = require('../models/Quiz');
const PDF = require('../models/PDF');
const QuizAttempt = require('../models/QuizAttempt');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Generate Quiz
exports.generateQuiz = async (req, res) => {
  try {
    const { pdfId, questionCount = 5, difficulty = 'medium' } = req.body;

    const pdf = await PDF.findById(pdfId);
    if (!pdf) {
      return res.status(404).json({ error: 'PDF not found' });
    }

    // Take a sample of the PDF content (to stay within token limits)
    const contentSample = pdf.textContent.substring(0, 8000);

    const prompt = `Based on the following educational content, generate ${questionCount} quiz questions.
    
Content:
${contentSample}

Generate a mix of:
- 60% MCQs (Multiple Choice Questions with 4 options)
- 25% SAQs (Short Answer Questions)
- 15% LAQs (Long Answer Questions)

For each question, provide:
1. Question type (MCQ/SAQ/LAQ)
2. Question text
3. For MCQs: 4 options (A, B, C, D)
4. Correct answer
5. Detailed explanation
6. Topic/subject area
7. Difficulty level (easy/medium/hard)

Return ONLY a valid JSON array with this exact structure:
[
  {
    "type": "MCQ",
    "question": "Question text here",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": "Option A",
    "explanation": "Explanation here",
    "topic": "Topic name",
    "difficulty": "medium"
  }
]`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are an expert educator who creates high-quality quiz questions. Always return valid JSON only."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 3000
    });

    const responseText = completion.choices[0].message.content.trim();
    
    // Extract JSON from response (remove markdown code blocks if present)
    let jsonText = responseText;
    if (responseText.includes('```json')) {
      jsonText = responseText.split('```json')[1].split('```')[0].trim();
    } else if (responseText.includes('```')) {
      jsonText = responseText.split('```')[1].split('```')[0].trim();
    }

    const questions = JSON.parse(jsonText);

    // Save quiz to database
    const quiz = new Quiz({
      pdfId: pdfId,
      questions: questions
    });

    await quiz.save();

    res.status(201).json({
      message: 'Quiz generated successfully',
      quiz: quiz
    });

  } catch (error) {
    console.error('Error generating quiz:', error);
    res.status(500).json({ 
      error: 'Failed to generate quiz',
      details: error.message 
    });
  }
};

// Get Quiz
exports.getQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate('pdfId', 'originalName');
    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found' });
    }
    res.json({ quiz });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch quiz' });
  }
};

// Submit Quiz Attempt
exports.submitQuiz = async (req, res) => {
  try {
    const { quizId, userId, answers } = req.body;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found' });
    }

    // Grade the quiz
    let correctCount = 0;
    const gradedAnswers = answers.map((answer, index) => {
      const question = quiz.questions[index];
      const isCorrect = answer.userAnswer.trim().toLowerCase() === 
                        question.correctAnswer.trim().toLowerCase();
      
      if (isCorrect) correctCount++;

      return {
        questionId: question._id,
        userAnswer: answer.userAnswer,
        isCorrect: isCorrect
      };
    });

    const score = correctCount;
    const totalQuestions = quiz.questions.length;
    const percentage = (score / totalQuestions) * 100;

    // Save attempt
    const attempt = new QuizAttempt({
      userId: userId,
      quizId: quizId,
      answers: gradedAnswers,
      score: score,
      totalQuestions: totalQuestions,
      percentage: percentage
    });

    await attempt.save();

    res.status(201).json({
      message: 'Quiz submitted successfully',
      result: {
        score: score,
        totalQuestions: totalQuestions,
        percentage: percentage.toFixed(2),
        answers: gradedAnswers
      }
    });

  } catch (error) {
    console.error('Error submitting quiz:', error);
    res.status(500).json({ error: 'Failed to submit quiz' });
  }
};

// Get User's Quiz Attempts
exports.getUserAttempts = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const attempts = await QuizAttempt.find({ userId: userId })
      .populate('quizId')
      .sort('-createdAt');

    res.json({ attempts });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch attempts' });
  }
};