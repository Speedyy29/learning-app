import React from 'react';

const Navbar = () => {
  return (
    <nav style={navbarStyle}>
      <div style={navContainerStyle}>
        <div style={logoStyle}>
          <h1>📚 BeyondChats Learning</h1>
        </div>
        <div style={navLinksStyle}>
          <a href="/" style={navLinkStyle}>Home</a>
          <a href="/progress" style={navLinkStyle}>Progress</a>
        </div>
      </div>
    </nav>
  );
};

const navbarStyle = {
  backgroundColor: '#2563eb',
  color: 'white',
  padding: '1rem 0',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
};

const navContainerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 1rem',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const logoStyle = {
  fontSize: '1.5rem',
  fontWeight: 'bold',
};

const navLinksStyle = {
  display: 'flex',
  gap: '2rem',
};

const navLinkStyle = {
  color: 'white',
  textDecoration: 'none',
  padding: '0.5rem 1rem',
  borderRadius: '0.375rem',
};

export default Navbar;