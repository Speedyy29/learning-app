const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    default: 'Student'
  },
  email: {
    type: String,
    unique: true,
    sparse: true
  },
  strengths: [{
    topic: String,
    score: Number
  }],
  weaknesses: [{
    topic: String,
    score: Number
  }],
  totalQuizzesTaken: {
    type: Number,
    default: 0
  },
  averageScore: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);