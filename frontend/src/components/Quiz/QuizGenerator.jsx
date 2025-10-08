import React, { useState } from 'react';
import { api } from '../../services/api';

const QuizGenerator = ({ pdfId, onQuizGenerated }) => {
  const [generating, setGenerating] = useState(false);
  const [questionCount, setQuestionCount] = useState(5);

  const handleGenerate = async () => {
    if (!pdfId) {
      alert('Please select a PDF first');
      return;
    }

    try {
      setGenerating(true);
      const data = await api.generateQuiz(pdfId, questionCount);
      onQuizGenerated(data.quiz);
      alert('Quiz generated successfully!');
    } catch (error) {
      console.error('Error generating quiz:', error);
      alert('Failed to generate quiz. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div style={cardStyle}>
      <div style={headerStyle}>
        <h3 style={titleStyle}>🎯 Quiz Generator</h3>
        <div style={iconStyle}>❓</div>
      </div>

      <div style={contentStyle}>
        <div style={settingStyle}>
          <label style={labelStyle}>Number of Questions:</label>
          <select
            value={questionCount}
            onChange={(e) => setQuestionCount(Number(e.target.value))}
            style={selectStyle}
            disabled={generating}
          >
            <option value={3}>3 Questions</option>
            <option value={5}>5 Questions</option>
            <option value={10}>10 Questions</option>
          </select>
        </div>

        <button
          onClick={handleGenerate}
          disabled={generating || !pdfId}
          style={buttonStyle}
        >
          {generating ? '⚡ Generating...' : '🚀 Generate Quiz'}
        </button>

        {!pdfId && (
          <p style={warningStyle}>
            Please select a PDF first to generate a quiz
          </p>
        )}

        <div style={infoStyle}>
          <p style={infoTextStyle}>
            <strong>Includes:</strong> MCQs, Short Answer, and Long Answer questions
          </p>
          <p style={infoTextStyle}>
            <strong>Source:</strong> AI-powered generation from PDF content
          </p>
        </div>
      </div>
    </div>
  );
};

const cardStyle = {
  background: 'white',
  padding: '1.5rem',
  borderRadius: '0.5rem',
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '1rem',
};

const titleStyle = {
  fontSize: '1.25rem',
  fontWeight: 'bold',
  color: '#1f2937',
  margin: 0,
};

const iconStyle = {
  fontSize: '1.5rem',
};

const contentStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const settingStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
};

const labelStyle = {
  fontWeight: '500',
  color: '#374151',
  fontSize: '0.875rem',
};

const selectStyle = {
  padding: '0.5rem',
  border: '1px solid #d1d5db',
  borderRadius: '0.375rem',
  fontSize: '0.875rem',
};

const buttonStyle = {
  backgroundColor: '#2563eb',
  color: 'white',
  padding: '0.75rem 1rem',
  border: 'none',
  borderRadius: '0.375rem',
  cursor: 'pointer',
  fontWeight: '500',
  fontSize: '0.875rem',
};

const warningStyle = {
  color: '#dc2626',
  fontSize: '0.875rem',
  textAlign: 'center',
  margin: 0,
  padding: '0.5rem',
  backgroundColor: '#fef2f2',
  borderRadius: '0.375rem',
};

const infoStyle = {
  backgroundColor: '#f0f9ff',
  padding: '0.75rem',
  borderRadius: '0.375rem',
  border: '1px solid #bae6fd',
};

const infoTextStyle = {
  fontSize: '0.75rem',
  color: '#0369a1',
  margin: '0.25rem 0',
  lineHeight: '1.4',
};

export default QuizGenerator;