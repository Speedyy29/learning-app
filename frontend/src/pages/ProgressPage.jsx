import React from 'react';

const ProgressPage = () => {
  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>Your Learning Progress</h1>
        <p style={subtitleStyle}>Track your performance and improvements</p>
      </div>
      
      <div style={contentStyle}>
        <div style={cardStyle}>
          <h3>Progress Dashboard</h3>
          <p>This will show your quiz history, strengths, and weaknesses.</p>
          <p style={comingSoonStyle}>Coming Soon...</p>
        </div>
      </div>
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

const contentStyle = {
  display: 'grid',
  gap: '1.5rem',
};

const cardStyle = {
  background: 'white',
  padding: '2rem',
  borderRadius: '0.5rem',
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  textAlign: 'center',
};

const comingSoonStyle = {
  color: '#2563eb',
  fontWeight: 'bold',
  marginTop: '1rem',
};

export default ProgressPage;