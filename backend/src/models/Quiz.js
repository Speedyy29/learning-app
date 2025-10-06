const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  pdfId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'PDF',
    required: true
  },
  questions: [{
    type: {
      type: String,
      enum: ['MCQ', 'SAQ', 'LAQ'],
      required: true
    },
    question: {
      type: String,
      required: true
    },
    options: [String], // For MCQs
    correctAnswer: {
      type: String,
      required: true
    },
    explanation: String,
    topic: String,
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'medium'
    }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Quiz', quizSchema);