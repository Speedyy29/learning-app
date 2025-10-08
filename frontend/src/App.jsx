import React, { useState, useEffect } from 'react';
import Navbar from './components/Layout/Navbar';
import HomePage from './pages/HomePage';
import ProgressPage from './pages/ProgressPage';
import './index.css';

function App() {
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    // Get or create user ID
    let storedUserId = localStorage.getItem('userId');
    if (!storedUserId) {
      storedUserId = 'user_' + Date.now();
      localStorage.setItem('userId', storedUserId);
    }
    setUserId(storedUserId);
  }, []);

  // Simple routing based on window location
  const currentPath = window.location.pathname;
  
  const renderPage = () => {
    switch(currentPath) {
      case '/progress':
        return <ProgressPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="app">
      <Navbar />
      <main style={mainStyle}>
        {renderPage()}
      </main>
    </div>
  );
}

const mainStyle = {
  flex: 1,
  padding: '2rem 0',
};

export default App;