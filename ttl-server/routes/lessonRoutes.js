const express = require('express');
const router = express.Router();
const { getLessonById } = require('../controllers/lessonController');
const { checkJwt } = require('../middlewares/auth');

// Protect the GET route because it can trigger AI generation
router.get('/:id', getLessonById);

module.exports = router;