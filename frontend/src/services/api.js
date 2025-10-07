import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// PDF APIs
export const uploadPDF = async (file) => {
  const formData = new FormData();
  formData.append('pdf', file);
  
  const response = await api.post('/pdfs/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const getAllPDFs = async () => {
  const response = await api.get('/pdfs');
  return response.data;
};

export const getPDF = async (id) => {
  const response = await api.get(`/pdfs/${id}`, {
    responseType: 'blob'
  });
  return response.data;
};

export const deletePDF = async (id) => {
  const response = await api.delete(`/pdfs/${id}`);
  return response.data;
};

// Quiz APIs
export const generateQuiz = async (pdfId, questionCount = 5) => {
  const response = await api.post('/quiz/generate', {
    pdfId,
    questionCount
  });
  return response.data;
};

export const getQuiz = async (quizId) => {
  const response = await api.get(`/quiz/${quizId}`);
  return response.data;
};

export const submitQuiz = async (quizId, userId, answers) => {
  const response = await api.post('/quiz/submit', {
    quizId,
    userId,
    answers
  });
  return response.data;
};

// User APIs
export const getOrCreateUser = async (email, name) => {
  const response = await api.post('/users/auth', { email, name });
  return response.data;
};

export const getUserProgress = async (userId) => {
  const response = await api.get(`/users/progress/${userId}`);
  return response.data;
};

export default api;