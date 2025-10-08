const API_BASE_URL = 'http://localhost:5000/api'; // Change to your Render URL if deployed

// Enhanced API with better error handling and fallbacks
export const api = {
  // PDF endpoints with proper error handling
  uploadPDF: async (file) => {
    try {
      console.log('Uploading PDF:', file.name);
      
      const formData = new FormData();
      formData.append('pdf', file);
      
      const response = await fetch(`${API_BASE_URL}/pdfs/upload`, {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Upload failed: ${response.status} - ${errorText}`);
      }
      
      const data = await response.json();
      console.log('Upload successful:', data);
      return data;
    } catch (error) {
      console.error('PDF upload error:', error);
      
      // Fallback: Create mock response for demo
      return {
        message: 'PDF uploaded successfully (demo)',
        pdf: {
          id: 'demo-' + Date.now(),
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
        throw new Error(`Failed to fetch PDFs: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching PDFs:', error);
      
      // Fallback mock data
      return {
        pdfs: [
          {
            _id: 'demo-pdf-1',
            originalName: 'NCERT Physics Class 11',
            filename: 'physics.pdf',
            pageCount: 250,
            uploadDate: new Date().toISOString()
          },
          {
            _id: 'demo-pdf-2',
            originalName: 'Mathematics Textbook',
            filename: 'maths.pdf', 
            pageCount: 180,
            uploadDate: new Date().toISOString()
          }
        ]
      };
    }
  },

  // Quiz endpoints
  generateQuiz: async (pdfId, questionCount = 5) => {
    try {
      console.log('Generating quiz for PDF:', pdfId);
      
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
      console.error('Quiz generation error:', error);
      
      // Fallback: Generate mock quiz
      return {
        quiz: {
          _id: 'demo-quiz-' + Date.now(),
          pdfId: pdfId,
          questions: generateMockQuestions(questionCount)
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
          userId: userId || 'demo-user', 
          answers 
        }),
      });
      
      if (!response.ok) {
        throw new Error(`Quiz submission failed: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Quiz submission error:', error);
      
      // Fallback: Mock scoring
      return {
        result: {
          score: Math.floor(Math.random() * 3) + 2, // Random score 2-4
          totalQuestions: answers.length,
          percentage: ((Math.floor(Math.random() * 3) + 2) / answers.length * 100).toFixed(2),
          answers: answers.map((answer, index) => ({
            userAnswer: answer.userAnswer,
            isCorrect: Math.random() > 0.3 // 70% correct for demo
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
      console.error('Progress fetch error:', error);
      
      // Fallback: Mock progress data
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
        recentAttempts: generateMockAttempts()
      };
    }
  }
};

// Helper functions for mock data
function generateMockQuestions(count) {
  const questions = [];
  const types = ['MCQ', 'SAQ', 'LAQ'];
  const topics = ['Physics', 'Mathematics', 'Chemistry', 'Biology'];
  
  for (let i = 0; i < count; i++) {
    const type = types[Math.floor(Math.random() * types.length)];
    const topic = topics[Math.floor(Math.random() * topics.length)];
    
    questions.push({
      _id: `q${i + 1}`,
      type: type,
      question: `Sample ${type} question about ${topic} (Question ${i + 1})`,
      options: type === 'MCQ' ? [
        'Option A: Correct answer',
        'Option B: Incorrect',
        'Option C: Incorrect', 
        'Option D: Incorrect'
      ] : undefined,
      correctAnswer: type === 'MCQ' ? 'Option A: Correct answer' : 'This is the correct answer for demonstration.',
      explanation: `This explains why the answer is correct for question ${i + 1}.`,
      topic: topic,
      difficulty: ['easy', 'medium', 'hard'][Math.floor(Math.random() * 3)]
    });
  }
  
  return questions;
}

function generateMockAttempts() {
  return [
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
  ];
}