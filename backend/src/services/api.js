// Use environment variable for API URL, fallback to localhost for development
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

console.log('API Base URL:', API_BASE_URL); // Debug log

// Enhanced API service with better error handling and demo fallbacks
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
        throw new Error(`Upload failed: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error uploading PDF:', error);
      // Return demo data if upload fails
      return {
        pdf: {
          id: 'demo-pdf-' + Date.now(),
          filename: file.name,
          pageCount: Math.floor(Math.random() * 100) + 50
        }
      };
    }
  },

  getPDFs: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/pdfs`);
      
      if (!response.ok) {
        throw new Error(`Fetch failed: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching PDFs:', error);
      // Return demo data
      return {
        pdfs: [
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
        throw new Error(`Quiz generation failed: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error generating quiz:', error);
      // Return demo quiz
      return {
        quiz: {
          _id: 'demo-quiz-' + Date.now(),
          pdfId: pdfId,
          questions: [
            {
              _id: 'q1',
              type: 'MCQ',
              question: 'What is the formula for force according to Newton\'s second law?',
              options: ['F = ma', 'F = mv', 'F = mg', 'F = m/a'],
              correctAnswer: 'F = ma',
              explanation: 'Force equals mass times acceleration according to Newton\'s second law of motion.',
              topic: 'Physics',
              difficulty: 'easy'
            },
            {
              _id: 'q2',
              type: 'SAQ',
              question: 'Define velocity and how it differs from speed.',
              correctAnswer: 'Velocity is the speed of an object in a particular direction, making it a vector quantity, while speed is a scalar quantity that only measures how fast an object is moving.',
              explanation: 'Velocity includes both magnitude (speed) and direction, whereas speed only has magnitude.',
              topic: 'Physics',
              difficulty: 'medium'
            },
            {
              _id: 'q3',
              type: 'LAQ',
              question: 'Explain the concept of work done in physics and provide the formula.',
              correctAnswer: 'Work done is defined as the product of the force applied on an object and the displacement of the object in the direction of the force. The formula is W = F × d × cosθ, where θ is the angle between the force and displacement vectors.',
              explanation: 'Work is only done when a force causes displacement in its own direction. If force and displacement are perpendicular, no work is done.',
              topic: 'Physics',
              difficulty: 'hard'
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
        throw new Error(`Submission failed: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error submitting quiz:', error);
      // Return demo results
      return {
        result: {
          score: 3,
          totalQuestions: 3,
          percentage: '100.00',
          answers: answers.map((answer, index) => ({
            userAnswer: answer.userAnswer,
            isCorrect: true // Demo: mark all as correct
          }))
        }
      };
    }
  },

  // Progress endpoints
  getUserProgress: async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/progress/${userId}`);
      
      if (!response.ok) {
        throw new Error(`Progress fetch failed: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching progress:', error);
      // Return demo progress data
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
            date: new Date(Date.now() - 86400000).toISOString()
          },
          {
            id: '2',
            pdfName: 'Mathematics Textbook', 
            score: 3,
            totalQuestions: 5,
            percentage: '60.0',
            date: new Date(Date.now() - 172800000).toISOString()
          }
        ]
      };
    }
  }
};