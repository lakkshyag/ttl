const express = require('express');
const router = express.Router();
const { generateCourse, getCourseById } = require('../controllers/courseController');

// Define the POST route for generation
router.get('/:id', getCourseById);
router.post('/generate', generateCourse);

module.exports = router;