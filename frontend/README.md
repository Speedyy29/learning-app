# BeyondChats Learning Platform

A full-stack web application for students to upload PDF textbooks and generate AI-powered quizzes for revision.

## 🚀 Features

### Must-Have Features (Implemented)
- ✅ PDF Upload & Selection
- ✅ PDF Viewer with navigation
- ✅ AI-Powered Quiz Generation (MCQ, SAQ, LAQ)
- ✅ Interactive Quiz Taking Interface
- ✅ Automatic Scoring with Explanations
- ✅ Progress Tracking Dashboard
- ✅ Responsive Design

### Tech Stack
- **Frontend**: React, Vite, CSS-in-JS
- **Backend**: Node.js, Express, MongoDB
- **AI**: OpenAI GPT-4 for quiz generation
- **Deployment**: Vercel (Frontend), Render (Backend)

## 🛠️ Setup Instructions

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Add your MongoDB URI and OpenAI API key to .env
npm run dev