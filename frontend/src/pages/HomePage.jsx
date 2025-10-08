import React, { useState } from 'react';
import PDFSelector from '../components/PDF/PDFSelector';
import PDFViewer from '../components/PDF/PDFViewer';
import QuizGenerator from '../components/Quiz/QuizGenerator';
import QuizTaker from '../components/Quiz/QuizTaker';

const HomePage = () => {
  const [selectedPDF, setSelectedPDF] = useState(null);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [activeTab, setActiveTab] = useState('pdf');

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>Coursebook Revision</h1>
        <p style={subtitleStyle}>Upload your textbook and generate practice quizzes</p>
      </div>

      <div style={layoutStyle}>
        {/* Left Sidebar */}
        <div style={sidebarStyle}>
          <PDFSelector 
            onPDFSelect={setSelectedPDF} 
            selectedPDF={selectedPDF}
          />
          
          {selectedPDF && (
            <QuizGenerator
              pdfId={selectedPDF.id}
              onQuizGenerated={setCurrentQuiz}
            />
          )}
        </div>

        {/* Main Content */}
        <div style={contentStyle}>
          {selectedPDF ? (
            <>
              <div style={tabsStyle}>
                <button 
                  style={activeTab === 'pdf' ? activeTabStyle : tabStyle}
                  onClick={() => setActiveTab('pdf')}
                >
                  PDF Viewer
                </button>
                <button 
                  style={activeTab === 'quiz' ? activeTabStyle : tabStyle}
                  onClick={() => setActiveTab('quiz')}
                  disabled={!currentQuiz}
                >
                  Quiz {currentQuiz && '✓'}
                </button>
              </div>

              <div style={tabContentStyle}>
                {activeTab === 'pdf' && (
                  <PDFViewer pdfId={selectedPDF.id} />
                )}
                
                {activeTab === 'quiz' && currentQuiz && (
                  <QuizTaker 
                    quiz={currentQuiz} 
                    userId="demo-user" 
                  />
                )}
                
                {activeTab === 'quiz' && !currentQuiz && (
                  <div style={emptyStateStyle}>
                    <p>No quiz generated yet. Use the Quiz Generator to create one!</p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div style={emptyStateStyle}>
              <div style={emptyIconStyle}>📚</div>
              <h3>No PDF Selected</h3>
              <p>Select or upload a PDF from the left panel to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Styles
const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 1rem',
};

const headerStyle = {
  textAlign: 'center',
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

const layoutStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 2fr',
  gap: '2rem',
  alignItems: 'start',
};

const sidebarStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
};

const contentStyle = {
  minHeight: '500px',
};

const tabsStyle = {
  display: 'flex',
  borderBottom: '1px solid #e5e7eb',
  marginBottom: '1.5rem',
};

const tabStyle = {
  padding: '0.75rem 1.5rem',
  border: 'none',
  background: 'none',
  cursor: 'pointer',
  borderBottom: '2px solid transparent',
};

const activeTabStyle = {
  ...tabStyle,
  borderBottom: '2px solid #2563eb',
  color: '#2563eb',
};

const tabContentStyle = {
  padding: '1rem 0',
};

const emptyStateStyle = {
  textAlign: 'center',
  padding: '3rem',
  color: '#6b7280',
  background: 'white',
  borderRadius: '0.5rem',
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
};

const emptyIconStyle = {
  fontSize: '4rem',
  marginBottom: '1rem',
};

export default HomePage;