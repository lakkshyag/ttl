const express = require('express');
const router = express.Router();
const { generateCourse, getCourseById } = require('../controllers/courseController');
const { checkJwt } = require('../middlewares/auth'); 

// Define the POST route for generation
router.get('/:id', getCourseById);
router.post('/generate', checkJwt, generateCourse);

module.exports = router;