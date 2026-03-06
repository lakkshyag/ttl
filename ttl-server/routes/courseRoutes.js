const express = require('express');
const router = express.Router();
const { generateCourse, getCourseById, getUserCourses, deleteCourse } = require('../controllers/courseController');
const { checkJwt } = require('../middlewares/auth'); 

// Define the POST route for generation
router.post('/generate', checkJwt, generateCourse);
router.get('/my-courses', checkJwt, getUserCourses);

router.get('/:id', getCourseById);
router.delete('/:id', checkJwt, deleteCourse);

module.exports = router;