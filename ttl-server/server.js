const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const courseRoutes = require('./routes/courseRoutes');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Body parser middleware (allows us to accept JSON data in the body)
app.use(express.json());

// Enable CORS
app.use(cors());

app.use('/api/courses', courseRoutes);

// Basic health check route
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Welcome to the Text-to-Learn API' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});