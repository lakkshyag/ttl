const express = require('express');
const router = express.Router();
const { searchYouTube } = require('../controllers/youtubeController');
const { checkJwt } = require('../middlewares/auth');

router.get('/search', checkJwt, searchYouTube);

module.exports = router;