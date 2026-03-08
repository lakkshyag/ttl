const express = require('express');
const router = express.Router();
const { generateAudio } = require('../controllers/ttsControllers')
const { checkJwt } = require('../middlewares/auth');

router.post('/generate', checkJwt, generateAudio);

module.exports = router;