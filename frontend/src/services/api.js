const API_BASE_URL = 'http://localhost:5000/api';

// Enhanced API service with error handling
export const api = {
  // PDF endpoints
  uploadPDF: async (file) => {
    try {
      const formData = new FormData();
      formData.append('pdf', file);
      
      const response = await fetch(`${API_BASE_URL}/pdfs/upload`, {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error uploading PDF:', error);
      throw error;
    }
  },

  getPDFs: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/pdfs`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching PDFs:', error);
      // Return mock data for demo
      return {
        pdfs: [
          {
            _id: 'demo-pdf-1',
            originalName: 'NCERT Physics Class 11',
            pageCount: 250,
            uploadDate: '2025-10-07T10:00:00Z'
          },
          {
            _id: 'demo-pdf-2', 
            originalName: 'Mathematics Textbook',
            pageCount: 180,
            uploadDate: '2025-10-06T15:30:00Z'
          }
        ]
      };
    }
  },

  // Quiz endpoints
  generateQuiz: async (pdfId, questionCount = 5) => {
    try {
      const response = await fetch(`${API_BASE_URL}/quiz/generate`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          pdfId, 
          questionCount,
          difficulty: 'medium'
        }),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error generating quiz:', error);
      // Return mock quiz for demo
      return {
        quiz: {
          _id: 'demo-quiz-' + Date.now(),
          pdfId: pdfId,
          questions: [
            {
              _id: 'q1',
              type: 'MCQ',
              question: 'What is the formula for force?',
              options: ['F = ma', 'F = mv', 'F = mg', 'F = m/a'],
              correctAnswer: 'F = ma',
              explanation: 'Force equals mass times acceleration according to Newton\'s second law.',
              topic: 'Physics',
              difficulty: 'easy'
            },
            {
              _id: 'q2',
              type: 'SAQ',
              question: 'Define velocity.',
              correctAnswer: 'Velocity is the speed of an object in a particular direction.',
              explanation: 'Velocity is a vector quantity that includes both speed and direction.',
              topic: 'Physics',
              difficulty: 'medium'
            }
          ]
        }
      };
    }
  },

  submitQuiz: async (quizId, userId, answers) => {
    try {
      const response = await fetch(`${API_BASE_URL}/quiz/submit`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          quizId, 
          userId, 
          answers 
        }),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error submitting quiz:', error);
      // Return mock results for demo
      return {
        result: {
          score: 2,
          totalQuestions: 2,
          percentage: '100.00',
          answers: [
            { userAnswer: 'F = ma', isCorrect: true },
            { userAnswer: 'Velocity is the speed of an object in a particular direction.', isCorrect: true }
          ]
        }
      };
    }
  },

  // Progress endpoints
  getUserProgress: async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/progress/${userId}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching progress:', error);
      // Return mock progress data for demo
      return {
        user: {
          name: 'Demo Student',
          email: 'demo@student.com'
        },
        stats: {
          totalAttempts: Math.floor(Math.random() * 10) + 1,
          averageScore: (Math.random() * 30 + 60).toFixed(1),
          strengths: [
            { topic: 'Physics', score: (Math.random() * 20 + 75).toFixed(1) },
            { topic: 'Mathematics', score: (Math.random() * 20 + 70).toFixed(1) }
          ],
          weaknesses: [
            { topic: 'Chemistry', score: (Math.random() * 30 + 40).toFixed(1) },
            { topic: 'Biology', score: (Math.random() * 30 + 45).toFixed(1) }
          ]
        },
        recentAttempts: [
          {
            id: '1',
            pdfName: 'NCERT Physics Class 11',
            score: 4,
            totalQuestions: 5,
            percentage: '80.0',
            date: new Date(Date.now() - 86400000).toISOString() // 1 day ago
          },
          {
            id: '2',
            pdfName: 'Mathematics Textbook', 
            score: 3,
            totalQuestions: 5,
            percentage: '60.0',
            date: new Date(Date.now() - 172800000).toISOString() // 2 days ago
          }
        ]
      };
    }
  }
};