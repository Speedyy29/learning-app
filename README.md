<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/8fa77208-d669-45a6-b888-1632149062e2" /># BeyondChats Learning Platform

A full-stack web application that helps students revise from their coursebooks using AI-powered quizzes and progress tracking.

## 🌟 Features

### Must-Have Features (Implemented)
- ✅ **PDF Upload & Selection**: Upload and select from multiple PDF coursebooks
- ✅ **PDF Viewer**: View PDFs with page navigation
- ✅ **AI Quiz Generator**: Generate MCQs, SAQs, and LAQs from PDF content using GPT-4
- ✅ **Quiz Taking Interface**: Clean, intuitive interface to take quizzes
- ✅ **Automatic Grading**: Instant feedback with explanations
- ✅ **Progress Tracking**: Dashboard showing strengths, weaknesses, and quiz history
- ✅ **Responsive Design**: Works on desktop, tablet, and mobile

### Technologies Used

**Frontend:**
- React 18 with Vite
- React Router for navigation
- Tailwind CSS for styling
- React-PDF for PDF viewing
- Axios for API calls
- Lucide React for icons

**Backend:**
- Node.js & Express
- MongoDB with Mongoose
- OpenAI API (GPT-4) for quiz generation
- Multer for file uploads
- PDF-Parse for text extraction

**Deployment:**
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## 🚀 Live Demo

**Live URL:** (https://beyondchats-learning.vercel.app/)

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account
- OpenAI API key

### Backend Setup

1. Clone the repository:
```bash
git clone <https://github.com/Speedyy29/learning-app>
cd beyondchats-learning-app/backend

Install dependencies:

bashnpm install

Create .env file:

envPORT=5000
MONGODB_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key

Start the server:

bashnpm run dev
Backend will run on http://localhost:5000
Frontend Setup

Navigate to frontend directory:

bashcd ../frontend

Install dependencies:

bashnpm install

Create .env file:

envVITE_API_URL=http://localhost:5000/api

Start the development server:

bashnpm run dev
Frontend will run on http://localhost:5173
📖 How to Use

Upload a PDF: Click "Upload New PDF" and select your textbook
Select PDF: Click on any uploaded PDF to select it
View PDF: Switch to the "PDF Viewer" tab to read your textbook
Generate Quiz: Use the Quiz Generator to create questions (choose number of questions)
Take Quiz: Switch to the "Quiz" tab and answer all questions
Submit: Click "Submit Quiz" to see your results with explanations
Track Progress: Visit the "Progress" page to see your performance over time

🏗️ Project Structure
beyondchats-learning-app/
├── backend/
│   ├── src/
│   │   ├── controllers/      # Request handlers
│   │   ├── models/           # MongoDB schemas
│   │   ├── routes/           # API routes
│   │   └── server.js         # Express app entry
│   ├── uploads/              # Uploaded PDF files
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── Layout/
│   │   │   ├── PDF/
│   │   │   ├── Quiz/
│   │   │   └── Progress/
│   │   ├── pages/           # Page components
│   │   ├── services/        # API service
│   │   └── App.jsx          # Main app component
│   └── package.json
└── README.md
