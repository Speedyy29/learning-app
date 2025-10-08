import React, { useState } from 'react';
import { api } from '../../services/api';

const QuizTaker = ({ quiz, userId }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  React.useEffect(() => {
    if (quiz && quiz.questions) {
      setAnswers(new Array(quiz.questions.length).fill(''));
    }
  }, [quiz]);

  const handleAnswerChange = (value) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = value;
    setAnswers(newAnswers);
  };

  const goToNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const goToPrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = async () => {
    const unanswered = answers.some(answer => !answer || answer.trim() === '');
    if (unanswered) {
      if (!window.confirm('Some questions are unanswered. Submit anyway?')) {
        return;
      }
    }

    try {
      setSubmitting(true);
      const formattedAnswers = answers.map((answer, index) => ({
        userAnswer: answer || 'Not answered'
      }));

      const data = await api.submitQuiz(quiz._id, userId || 'demo-user', formattedAnswers);
      setResults(data.result);
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting quiz:', error);
      alert('Failed to submit quiz. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!quiz || !quiz.questions) {
    return (
      <div style={cardStyle}>
        <p style={placeholderStyle}>No quiz available</p>
      </div>
    );
  }

  if (submitted && results) {
    return (
      <div style={cardStyle}>
        <div style={resultsHeaderStyle}>
          <div style={trophyStyle}>🏆</div>
          <h3 style={resultsTitleStyle}>Quiz Complete!</h3>
          <p style={resultsSubtitleStyle}>Here are your results</p>
        </div>

        <div style={scoreCardStyle}>
          <div style={scoreItemStyle}>
            <div style={scoreNumberStyle}>{results.score}</div>
            <div style={scoreLabelStyle}>Correct</div>
          </div>
          <div style={scoreItemStyle}>
            <div style={scoreNumberStyle}>{results.totalQuestions}</div>
            <div style={scoreLabelStyle}>Total</div>
          </div>
          <div style={scoreItemStyle}>
            <div style={{...scoreNumberStyle, color: '#059669'}}>
              {results.percentage}%
            </div>
            <div style={scoreLabelStyle}>Score</div>
          </div>
        </div>

        <div style={reviewSectionStyle}>
          <h4 style={reviewTitleStyle}>Review Answers</h4>
          {quiz.questions.map((question, index) => {
            const userAnswer = results.answers[index];
            const isCorrect = userAnswer?.isCorrect;

            return (
              <div
                key={index}
                style={{
                  ...questionReviewStyle,
                  ...(isCorrect ? correctStyle : incorrectStyle)
                }}
              >
                <div style={questionHeaderStyle}>
                  <span style={questionNumberStyle}>Q{index + 1}</span>
                  <span style={questionTypeStyle}>{question.type}</span>
                  {isCorrect ? (
                    <span style={correctBadgeStyle}>✓ Correct</span>
                  ) : (
                    <span style={incorrectBadgeStyle}>✗ Incorrect</span>
                  )}
                </div>
                
                <p style={questionTextStyle}>{question.question}</p>

                {question.type === 'MCQ' && (
                  <div style={optionsStyle}>
                    {question.options.map((option, i) => (
                      <div
                        key={i}
                        style={{
                          ...optionStyle,
                          ...(option === question.correctAnswer ? correctOptionStyle : {})
                        }}
                      >
                        {option}
                      </div>
                    ))}
                  </div>
                )}

                <div style={answerComparisonStyle}>
                  <div style={answerItemStyle}>
                    <strong>Your Answer:</strong>{' '}
                    <span style={isCorrect ? correctTextStyle : incorrectTextStyle}>
                      {userAnswer?.userAnswer || 'Not answered'}
                    </span>
                  </div>
                  {!isCorrect && (
                    <div style={answerItemStyle}>
                      <strong>Correct Answer:</strong>{' '}
                      <span style={correctTextStyle}>{question.correctAnswer}</span>
                    </div>
                  )}
                </div>

                {question.explanation && (
                  <div style={explanationStyle}>
                    <strong>Explanation:</strong> {question.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button
          onClick={() => {
            setSubmitted(false);
            setCurrentQuestion(0);
            setAnswers(new Array(quiz.questions.length).fill(''));
            setResults(null);
          }}
          style={retryButtonStyle}
        >
          🔄 Take Quiz Again
        </button>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;

  return (
    <div style={cardStyle}>
      {/* Progress Bar */}
      <div style={progressContainerStyle}>
        <div style={progressInfoStyle}>
          <span>Question {currentQuestion + 1} of {quiz.questions.length}</span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
        <div style={progressBarStyle}>
          <div
            style={{
              ...progressFillStyle,
              width: `${progress}%`
            }}
          ></div>
        </div>
      </div>

      {/* Question */}
      <div style={questionContainerStyle}>
        <div style={questionHeaderStyle}>
          <span style={questionTypeBadgeStyle}>{question.type}</span>
          {question.difficulty && (
            <span style={difficultyStyle}>
              {question.difficulty}
            </span>
          )}
        </div>

        <h4 style={questionTextStyle}>{question.question}</h4>

        {/* Answer Input */}
        {question.type === 'MCQ' ? (
          <div style={optionsContainerStyle}>
            {question.options.map((option, index) => (
              <label
                key={index}
                style={{
                  ...optionLabelStyle,
                  ...(answers[currentQuestion] === option ? selectedOptionStyle : {})
                }}
              >
                <input
                  type="radio"
                  name={`question-${currentQuestion}`}
                  value={option}
                  checked={answers[currentQuestion] === option}
                  onChange={(e) => handleAnswerChange(e.target.value)}
                  style={radioStyle}
                />
                <span style={optionTextStyle}>{option}</span>
              </label>
            ))}
          </div>
        ) : (
          <textarea
            value={answers[currentQuestion] || ''}
            onChange={(e) => handleAnswerChange(e.target.value)}
            placeholder="Type your answer here..."
            rows={question.type === 'LAQ' ? 6 : 4}
            style={textareaStyle}
          />
        )}
      </div>

      {/* Navigation */}
      <div style={navigationStyle}>
        <button
          onClick={goToPrevious}
          disabled={currentQuestion === 0}
          style={navButtonStyle}
        >
          ← Previous
        </button>

        {currentQuestion === quiz.questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            disabled={submitting}
            style={submitButtonStyle}
          >
            {submitting ? '📤 Submitting...' : '✅ Submit Quiz'}
          </button>
        ) : (
          <button
            onClick={goToNext}
            style={navButtonStyle}
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
};

// Styles
const cardStyle = {
  background: 'white',
  padding: '1.5rem',
  borderRadius: '0.5rem',
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
};

const placeholderStyle = {
  textAlign: 'center',
  color: '#6b7280',
  fontStyle: 'italic',
};

const resultsHeaderStyle = {
  textAlign: 'center',
  marginBottom: '2rem',
};

const trophyStyle = {
  fontSize: '4rem',
  marginBottom: '1rem',
};

const resultsTitleStyle = {
  fontSize: '2rem',
  fontWeight: 'bold',
  color: '#1f2937',
  margin: '0 0 0.5rem 0',
};

const resultsSubtitleStyle = {
  fontSize: '1rem',
  color: '#6b7280',
  margin: 0,
};

const scoreCardStyle = {
  display: 'flex',
  justifyContent: 'space-around',
  marginBottom: '2rem',
  padding: '1.5rem',
  backgroundColor: '#f0f9ff',
  borderRadius: '0.5rem',
};

const scoreItemStyle = {
  textAlign: 'center',
};

const scoreNumberStyle = {
  fontSize: '2.5rem',
  fontWeight: 'bold',
  color: '#2563eb',
  margin: '0 0 0.25rem 0',
};

const scoreLabelStyle = {
  fontSize: '0.875rem',
  color: '#6b7280',
  fontWeight: '500',
};

const reviewSectionStyle = {
  marginBottom: '2rem',
};

const reviewTitleStyle = {
  fontSize: '1.25rem',
  fontWeight: '600',
  color: '#1f2937',
  marginBottom: '1rem',
};

const questionReviewStyle = {
  padding: '1.5rem',
  borderRadius: '0.5rem',
  marginBottom: '1rem',
};

const correctStyle = {
  backgroundColor: '#f0fdf4',
  border: '1px solid #bbf7d0',
};

const incorrectStyle = {
  backgroundColor: '#fef2f2',
  border: '1px solid #fecaca',
};

const questionHeaderStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
  marginBottom: '1rem',
};

const questionNumberStyle = {
  fontWeight: '600',
  color: '#374151',
};

const questionTypeStyle = {
  fontSize: '0.875rem',
  backgroundColor: '#e5e7eb',
  color: '#374151',
  padding: '0.25rem 0.5rem',
  borderRadius: '0.25rem',
};

const correctBadgeStyle = {
  fontSize: '0.875rem',
  color: '#059669',
  fontWeight: '600',
};

const incorrectBadgeStyle = {
  fontSize: '0.875rem',
  color: '#dc2626',
  fontWeight: '600',
};

const questionTextStyle = {
  fontSize: '1rem',
  color: '#1f2937',
  marginBottom: '1rem',
  lineHeight: '1.5',
};

const optionsStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  marginBottom: '1rem',
};

const optionStyle = {
  padding: '0.75rem',
  backgroundColor: '#f9fafb',
  borderRadius: '0.375rem',
  fontSize: '0.875rem',
};

const correctOptionStyle = {
  backgroundColor: '#d1fae5',
  color: '#065f46',
  fontWeight: '600',
};

const answerComparisonStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  marginBottom: '1rem',
};

const answerItemStyle = {
  fontSize: '0.875rem',
};

const correctTextStyle = {
  color: '#059669',
  fontWeight: '500',
};

const incorrectTextStyle = {
  color: '#dc2626',
  fontWeight: '500',
};

const explanationStyle = {
  fontSize: '0.875rem',
  color: '#6b7280',
  fontStyle: 'italic',
  padding: '0.75rem',
  backgroundColor: '#f9fafb',
  borderRadius: '0.375rem',
};

const retryButtonStyle = {
  backgroundColor: '#2563eb',
  color: 'white',
  padding: '0.75rem 1.5rem',
  border: 'none',
  borderRadius: '0.375rem',
  cursor: 'pointer',
  fontWeight: '500',
  width: '100%',
};

const progressContainerStyle = {
  marginBottom: '2rem',
};

const progressInfoStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '0.875rem',
  color: '#6b7280',
  marginBottom: '0.5rem',
};

const progressBarStyle = {
  width: '100%',
  height: '0.5rem',
  backgroundColor: '#e5e7eb',
  borderRadius: '0.25rem',
  overflow: 'hidden',
};

const progressFillStyle = {
  height: '100%',
  backgroundColor: '#2563eb',
  transition: 'width 0.3s ease',
};

const questionContainerStyle = {
  marginBottom: '2rem',
};

const questionTypeBadgeStyle = {
  display: 'inline-block',
  backgroundColor: '#dbeafe',
  color: '#1e40af',
  padding: '0.25rem 0.75rem',
  borderRadius: '1rem',
  fontSize: '0.75rem',
  fontWeight: '500',
  marginRight: '0.75rem',
};

const difficultyStyle = {
  display: 'inline-block',
  backgroundColor: '#fef3c7',
  color: '#92400e',
  padding: '0.25rem 0.75rem',
  borderRadius: '1rem',
  fontSize: '0.75rem',
  fontWeight: '500',
};

const optionsContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  marginTop: '1rem',
};

const optionLabelStyle = {
  display: 'flex',
  alignItems: 'center',
  padding: '1rem',
  border: '1px solid #e5e7eb',
  borderRadius: '0.5rem',
  cursor: 'pointer',
  transition: 'all 0.2s',
};

const selectedOptionStyle = {
  borderColor: '#2563eb',
  backgroundColor: '#eff6ff',
};

const radioStyle = {
  marginRight: '0.75rem',
};

const optionTextStyle = {
  fontSize: '0.875rem',
  color: '#374151',
};

const textareaStyle = {
  width: '100%',
  padding: '0.75rem',
  border: '1px solid #d1d5db',
  borderRadius: '0.375rem',
  fontSize: '0.875rem',
  resize: 'vertical',
  marginTop: '1rem',
  fontFamily: 'inherit',
};

const navigationStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const navButtonStyle = {
  backgroundColor: '#f3f4f6',
  color: '#374151',
  padding: '0.75rem 1.5rem',
  border: '1px solid #d1d5db',
  borderRadius: '0.375rem',
  cursor: 'pointer',
  fontSize: '0.875rem',
  fontWeight: '500',
};

const submitButtonStyle = {
  backgroundColor: '#059669',
  color: 'white',
  padding: '0.75rem 1.5rem',
  border: 'none',
  borderRadius: '0.375rem',
  cursor: 'pointer',
  fontSize: '0.875rem',
  fontWeight: '500',
};

export default QuizTaker;