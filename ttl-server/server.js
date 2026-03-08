const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const courseRoutes = require('./routes/courseRoutes');
const lessonRoutes = require('./routes/lessonRoutes');
const youtubeRoutes = require('./routes/youtubeRoutes');
const ttsRoutes = require('./routes/ttsRoutes');

// Load env vars

// Connect to database
connectDB();

const app = express();

// Body parser middleware (allows us to accept JSON data in the body)
app.use(express.json());

// Enable CORS
app.use(cors({
  origin: process.env.CLIENT_URL, // Add this to Render Env Vars (e.g., https://your-app.vercel.app)
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use('/api/courses', courseRoutes);
app.use('/api/lessons', lessonRoutes);
app.use('/api/youtube', youtubeRoutes); // 
app.use('/api/tts', ttsRoutes);

// Basic health check route
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Welcome to the Text-to-Learn API' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});