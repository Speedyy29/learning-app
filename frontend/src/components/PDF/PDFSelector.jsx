import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';

const PDFSelector = ({ onPDFSelect, selectedPDF }) => {
  const [pdfs, setPdfs] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPDFs();
  }, []);

  const fetchPDFs = async () => {
    try {
      const data = await api.getPDFs();
      setPdfs(data.pdfs || []);
    } catch (error) {
      console.error('Error fetching PDFs:', error);
      // Use mock data for demo
      setPdfs([
        {
          _id: 'demo-pdf-1',
          originalName: 'NCERT Physics Class 11 (Demo)',
          pageCount: 250,
          uploadDate: '2025-10-07T10:00:00Z'
        },
        {
          _id: 'demo-pdf-2', 
          originalName: 'Mathematics Textbook (Demo)',
          pageCount: 180,
          uploadDate: '2025-10-06T15:30:00Z'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file');
      return;
    }

    setUploading(true);
    try {
      const data = await api.uploadPDF(file);
      await fetchPDFs(); // Refresh the list
      onPDFSelect(data.pdf); // Auto-select the uploaded PDF
      alert('PDF uploaded successfully!');
    } catch (error) {
      console.error('Error uploading PDF:', error);
      alert('Failed to upload PDF. Using demo mode with sample PDFs.');
      // Auto-select a demo PDF
      onPDFSelect({ id: 'demo-pdf-1', name: 'NCERT Physics Class 11 (Demo)' });
    } finally {
      setUploading(false);
      event.target.value = ''; // Reset file input
    }
  };

  // Styles defined inside component to avoid reference errors
  const cardStyle = {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '0.5rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  };

  const titleStyle = {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '1rem',
  };

  const uploadSectionStyle = {
    marginBottom: '1.5rem',
    padding: '1rem',
    backgroundColor: '#f9fafb',
    borderRadius: '0.5rem',
  };

  const uploadLabelStyle = {
    display: 'block',
    backgroundColor: uploading ? '#9ca3af' : '#2563eb',
    color: 'white',
    padding: '0.75rem 1rem',
    borderRadius: '0.375rem',
    cursor: uploading ? 'not-allowed' : 'pointer',
    textAlign: 'center',
    fontWeight: '500',
    marginBottom: '0.5rem',
  };

  const inputStyle = {
    display: 'none',
  };

  const helpTextStyle = {
    fontSize: '0.875rem',
    color: '#6b7280',
    textAlign: 'center',
    margin: 0,
  };

  const listStyle = {
    maxHeight: '300px',
    overflowY: 'auto',
  };

  const listTitleStyle = {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '0.75rem',
  };

  const loadingStyle = {
    textAlign: 'center',
    color: '#6b7280',
    fontStyle: 'italic',
    padding: '1rem',
  };

  const emptyStyle = {
    textAlign: 'center',
    color: '#6b7280',
    padding: '1rem',
    border: '2px dashed #d1d5db',
    borderRadius: '0.375rem',
  };

  const pdfItemStyle = {
    padding: '0.75rem',
    border: '1px solid #e5e7eb',
    borderRadius: '0.375rem',
    marginBottom: '0.5rem',
    cursor: 'pointer',
    transition: 'all 0.2s',
  };

  const selectedPdfItemStyle = {
    borderColor: '#2563eb',
    backgroundColor: '#dbeafe',
  };

  const pdfInfoStyle = {
    display: 'flex',
    flexDirection: 'column',
  };

  const pdfNameStyle = {
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: '0.25rem',
  };

  const pdfMetaStyle = {
    fontSize: '0.875rem',
    color: '#6b7280',
  };

  const selectedBadgeStyle = {
    fontSize: '0.75rem',
    color: '#059669',
    fontWeight: '600',
    marginTop: '0.5rem',
  };

  return (
    <div style={cardStyle}>
      <h3 style={titleStyle}>PDF Selector</h3>
      
      {/* Upload Section */}
      <div style={uploadSectionStyle}>
        <label htmlFor="pdf-upload" style={uploadLabelStyle}>
          {uploading ? '📤 Uploading...' : '📁 Upload New PDF'}
        </label>
        <input
          id="pdf-upload"
          type="file"
          accept=".pdf"
          onChange={handleFileUpload}
          disabled={uploading}
          style={inputStyle}
        />
        <p style={helpTextStyle}>Supported: PDF files only</p>
      </div>

      {/* PDF List */}
      <div style={listStyle}>
        <h4 style={listTitleStyle}>Available PDFs</h4>
        
        {loading ? (
          <p style={loadingStyle}>Loading PDFs...</p>
        ) : pdfs.length === 0 ? (
          <p style={emptyStyle}>No PDFs uploaded yet</p>
        ) : (
          pdfs.map(pdf => (
            <div
              key={pdf._id}
              style={{
                ...pdfItemStyle,
                ...(selectedPDF?.id === pdf._id ? selectedPdfItemStyle : {})
              }}
              onClick={() => onPDFSelect({ id: pdf._id, name: pdf.originalName })}
            >
              <div style={pdfInfoStyle}>
                <span style={pdfNameStyle}>{pdf.originalName}</span>
                <span style={pdfMetaStyle}>{pdf.pageCount} pages</span>
              </div>
              {selectedPDF?.id === pdf._id && (
                <div style={selectedBadgeStyle}>✓ Selected</div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PDFSelector;