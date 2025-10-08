const cors = require('cors');

// Configure CORS for production
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:3000', 
    'https://your-frontend-domain.vercel.app' // Replace with your Vercel URL
  ],
  credentials: true
}));