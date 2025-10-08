import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';

const ProgressDashboard = ({ userId }) => {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProgress();
  }, [userId]);

  const fetchProgress = async () => {
    try {
      // For demo, we'll use a mock user ID
      const demoUserId = userId || 'demo-user-123';
      const data = await api.getUserProgress(demoUserId);
      setProgress(data);
    } catch (error) {
      console.error('Error fetching progress:', error);
      // Use mock data for demo
      setProgress(getMockProgress());
    } finally {
      setLoading(false);
    }
  };

  const getMockProgress = () => {
    return {
      user: {
        name: 'Demo Student',
        email: 'demo@student.com'
      },
      stats: {
        totalAttempts: 8,
        averageScore: '72.5',
        strengths: [
          { topic: 'Physics', score: '85.0' },
          { topic: 'Mathematics', score: '78.5' }
        ],
        weaknesses: [
          { topic: 'Chemistry', score: '45.0' },
          { topic: 'Biology', score: '52.5' }
        ]
      },
      recentAttempts: [
        {
          id: '1',
          pdfName: 'NCERT Physics Class 11',
          score: 4,
          totalQuestions: 5,
          percentage: '80.0',
          date: '2025-10-07T10:30:00Z'
        },
        {
          id: '2', 
          pdfName: 'Mathematics Textbook',
          score: 3,
          totalQuestions: 5,
          percentage: '60.0',
          date: '2025-10-06T15:45:00Z'
        }
      ]
    };
  };

  if (loading) {
    return (
      <div style={loadingStyle}>
        <div style={spinnerStyle}></div>
        <p>Loading your progress...</p>
      </div>
    );
  }

  if (!progress) {
    return (
      <div style={emptyStateStyle}>
        <p>No progress data available. Complete some quizzes to see your progress!</p>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      {/* Stats Overview */}
      <div style={statsGridStyle}>
        <div style={statCardStyle}>
          <div style={statContentStyle}>
            <div>
              <h3 style={statNumberStyle}>{progress.stats.totalAttempts}</h3>
              <p style={statLabelStyle}>Total Quizzes</p>
            </div>
            <div style={statIconStyle}>📊</div>
          </div>
        </div>

        <div style={statCardStyle}>
          <div style={statContentStyle}>
            <div>
              <h3 style={statNumberStyle}>{progress.stats.averageScore}%</h3>
              <p style={statLabelStyle}>Average Score</p>
            </div>
            <div style={statIconStyle}>🎯</div>
          </div>
        </div>

        <div style={statCardStyle}>
          <div style={statContentStyle}>
            <div>
              <h3 style={statNumberStyle}>{progress.stats.strengths.length}</h3>
              <p style={statLabelStyle}>Strengths</p>
            </div>
            <div style={statIconStyle}>💪</div>
          </div>
        </div>

        <div style={statCardStyle}>
          <div style={statContentStyle}>
            <div>
              <h3 style={statNumberStyle}>{progress.stats.weaknesses.length}</h3>
              <p style={statLabelStyle}>Areas to Improve</p>
            </div>
            <div style={statIconStyle}>📚</div>
          </div>
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div style={analysisGridStyle}>
        <div style={analysisCardStyle}>
          <div style={analysisHeaderStyle}>
            <span style={strengthIconStyle}>💪</span>
            <h3 style={analysisTitleStyle}>Your Strengths</h3>
          </div>
          {progress.stats.strengths.length === 0 ? (
            <p style={emptyTextStyle}>Keep practicing to identify strengths!</p>
          ) : (
            <div style={topicsListStyle}>
              {progress.stats.strengths.map((strength, index) => (
                <div key={index} style={topicItemStyle}>
                  <span style={topicNameStyle}>{strength.topic}</span>
                  <span style={strengthScoreStyle}>{strength.score}%</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={analysisCardStyle}>
          <div style={analysisHeaderStyle}>
            <span style={weaknessIconStyle}>🎯</span>
            <h3 style={analysisTitleStyle}>Areas to Improve</h3>
          </div>
          {progress.stats.weaknesses.length === 0 ? (
            <p style={emptyTextStyle}>Great job! No weak areas identified.</p>
          ) : (
            <div style={topicsListStyle}>
              {progress.stats.weaknesses.map((weakness, index) => (
                <div key={index} style={topicItemStyle}>
                  <span style={topicNameStyle}>{weakness.topic}</span>
                  <span style={weaknessScoreStyle}>{weakness.score}%</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Quiz Attempts */}
      <div style={recentCardStyle}>
        <h3 style={recentTitleStyle}>Recent Quiz Attempts</h3>
        {progress.recentAttempts.length === 0 ? (
          <p style={emptyTextStyle}>No quiz attempts yet. Start learning!</p>
        ) : (
          <div style={attemptsListStyle}>
            {progress.recentAttempts.map((attempt) => (
              <div key={attempt.id} style={attemptItemStyle}>
                <div style={attemptInfoStyle}>
                  <h4 style={attemptNameStyle}>{attempt.pdfName}</h4>
                  <p style={attemptDateStyle}>
                    {new Date(attempt.date).toLocaleDateString()}
                  </p>
                </div>
                <div style={attemptScoreStyle}>
                  <span style={scoreStyle}>
                    {attempt.score}/{attempt.totalQuestions}
                  </span>
                  <span style={{
                    ...percentageStyle,
                    color: getPercentageColor(attempt.percentage)
                  }}>
                    {attempt.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const getPercentageColor = (percentage) => {
  const percent = parseFloat(percentage);
  if (percent >= 80) return '#059669';
  if (percent >= 60) return '#d97706';
  return '#dc2626';
};

// Styles
const containerStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
};

const statsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '1rem',
};

const statCardStyle = {
  background: 'white',
  padding: '1.5rem',
  borderRadius: '0.5rem',
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
};

const statContentStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const statNumberStyle = {
  fontSize: '2rem',
  fontWeight: 'bold',
  color: '#2563eb',
  margin: '0 0 0.25rem 0',
};

const statLabelStyle = {
  fontSize: '0.875rem',
  color: '#6b7280',
  margin: 0,
};

const statIconStyle = {
  fontSize: '2rem',
  opacity: 0.7,
};

const analysisGridStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '1.5rem',
};

const analysisCardStyle = {
  background: 'white',
  padding: '1.5rem',
  borderRadius: '0.5rem',
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
};

const analysisHeaderStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
  marginBottom: '1rem',
};

const analysisTitleStyle = {
  fontSize: '1.25rem',
  fontWeight: '600',
  color: '#1f2937',
  margin: 0,
};

const strengthIconStyle = {
  fontSize: '1.5rem',
};

const weaknessIconStyle = {
  fontSize: '1.5rem',
};

const topicsListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
};

const topicItemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '0.75rem',
  backgroundColor: '#f9fafb',
  borderRadius: '0.375rem',
};

const topicNameStyle = {
  fontWeight: '500',
  color: '#374151',
};

const strengthScoreStyle = {
  fontWeight: '600',
  color: '#059669',
};

const weaknessScoreStyle = {
  fontWeight: '600',
  color: '#dc2626',
};

const recentCardStyle = {
  background: 'white',
  padding: '1.5rem',
  borderRadius: '0.5rem',
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
};

const recentTitleStyle = {
  fontSize: '1.25rem',
  fontWeight: '600',
  color: '#1f2937',
  margin: '0 0 1rem 0',
};

const attemptsListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
};

const attemptItemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1rem',
  border: '1px solid #e5e7eb',
  borderRadius: '0.5rem',
};

const attemptInfoStyle = {
  flex: 1,
};

const attemptNameStyle = {
  fontSize: '1rem',
  fontWeight: '500',
  color: '#1f2937',
  margin: '0 0 0.25rem 0',
};

const attemptDateStyle = {
  fontSize: '0.875rem',
  color: '#6b7280',
  margin: 0,
};

const attemptScoreStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  gap: '0.25rem',
};

const scoreStyle = {
  fontSize: '1rem',
  fontWeight: '600',
  color: '#374151',
};

const percentageStyle = {
  fontSize: '0.875rem',
  fontWeight: '600',
};

const loadingStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '3rem',
  color: '#6b7280',
};

const spinnerStyle = {
  width: '2rem',
  height: '2rem',
  border: '2px solid #e5e7eb',
  borderTop: '2px solid #2563eb',
  borderRadius: '50%',
  animation: 'spin 1s linear infinite',
  marginBottom: '1rem',
};

const emptyStateStyle = {
  textAlign: 'center',
  padding: '3rem',
  color: '#6b7280',
  background: 'white',
  borderRadius: '0.5rem',
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
};

const emptyTextStyle = {
  color: '#6b7280',
  fontStyle: 'italic',
  margin: 0,
};

// Add CSS animation
const styleSheet = document.styleSheets[0];
const keyframes = `
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;
styleSheet.insertRule(keyframes, styleSheet.cssRules.length);

export default ProgressDashboard;