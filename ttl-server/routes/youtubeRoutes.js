const express = require('express');
const router = express.Router();
const { searchYouTube } = require('../controllers/youtubeController');
const { checkJwt } = require('../middlewares/auth');

// Matches the pattern: router.get('/path', middleware, controller)
router.get('/search', checkJwt, searchYouTube);

module.exports = router;