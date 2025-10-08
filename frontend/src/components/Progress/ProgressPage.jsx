import React, { useState, useEffect } from 'react';
import ProgressDashboard from '../components/Progress/ProgressDashboard';

const ProgressPage = () => {
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    // Get user ID from localStorage or generate one
    let storedUserId = localStorage.getItem('userId');
    if (!storedUserId) {
      storedUserId = 'user_' + Date.now();
      localStorage.setItem('userId', storedUserId);
    }
    setUserId(storedUserId);
  }, []);

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>Your Learning Progress</h1>
        <p style={subtitleStyle}>
          Track your performance, strengths, and areas for improvement
        </p>
      </div>
      
      {userId ? (
        <ProgressDashboard userId={userId} />
      ) : (
        <div style={loadingStyle}>
          <p>Loading your progress dashboard...</p>
        </div>
      )}
    </div>
  );
};

const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 1rem',
};

const headerStyle = {
  marginBottom: '2rem',
};

const titleStyle = {
  fontSize: '2.5rem',
  color: '#1f2937',
  marginBottom: '0.5rem',
};

const subtitleStyle = {
  fontSize: '1.125rem',
  color: '#6b7280',
};

const loadingStyle = {
  textAlign: 'center',
  padding: '3rem',
  color: '#6b7280',
};

export default ProgressPage;