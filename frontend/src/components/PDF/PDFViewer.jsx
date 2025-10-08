import React, { useState } from 'react';

const PDFViewer = ({ pdfId }) => {
  const [currentPage, setCurrentPage] = useState(1);

  // For now, we'll show a placeholder since react-pdf has dependencies
  // We'll implement actual PDF viewing later or use iframe
  const pdfUrl = `http://localhost:5000/api/pdfs/${pdfId}`;

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h3 style={titleStyle}>PDF Viewer</h3>
        <div style={controlsStyle}>
          <button 
            style={buttonStyle}
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
          >
            ← Previous
          </button>
          <span style={pageInfoStyle}>Page {currentPage}</span>
          <button 
            style={buttonStyle}
            onClick={() => setCurrentPage(prev => prev + 1)}
          >
            Next →
          </button>
        </div>
      </div>

      <div style={viewerStyle}>
        <div style={placeholderStyle}>
          <div style={placeholderIcon}>📄</div>
          <h4 style={placeholderTitle}>PDF Content Viewer</h4>
          <p style={placeholderText}>
            PDF ID: {pdfId}
          </p>
          <p style={placeholderText}>
            For the demo, we're showing a placeholder. In production, this would display the actual PDF.
          </p>
          <a 
            href={pdfUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            style={downloadLinkStyle}
          >
            📥 Download PDF
          </a>
        </div>
      </div>
    </div>
  );
};

const containerStyle = {
  background: 'white',
  borderRadius: '0.5rem',
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  overflow: 'hidden',
};

const headerStyle = {
  padding: '1rem 1.5rem',
  borderBottom: '1px solid #e5e7eb',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const titleStyle = {
  fontSize: '1.25rem',
  fontWeight: 'bold',
  color: '#1f2937',
  margin: 0,
};

const controlsStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
};

const buttonStyle = {
  backgroundColor: '#f3f4f6',
  color: '#374151',
  padding: '0.5rem 1rem',
  border: '1px solid #d1d5db',
  borderRadius: '0.375rem',
  cursor: 'pointer',
  fontSize: '0.875rem',
};

const pageInfoStyle = {
  fontSize: '0.875rem',
  color: '#6b7280',
  fontWeight: '500',
};

const viewerStyle = {
  height: '600px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const placeholderStyle = {
  textAlign: 'center',
  padding: '2rem',
  color: '#6b7280',
};

const placeholderIcon = {
  fontSize: '4rem',
  marginBottom: '1rem',
};

const placeholderTitle = {
  fontSize: '1.5rem',
  color: '#374151',
  marginBottom: '1rem',
};

const placeholderText = {
  marginBottom: '0.5rem',
  lineHeight: '1.5',
};

const downloadLinkStyle = {
  display: 'inline-block',
  backgroundColor: '#2563eb',
  color: 'white',
  padding: '0.75rem 1.5rem',
  borderRadius: '0.375rem',
  textDecoration: 'none',
  fontWeight: '500',
  marginTop: '1rem',
};

export default PDFViewer;