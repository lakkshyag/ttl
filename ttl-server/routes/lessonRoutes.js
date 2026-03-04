const express = require('express');
const router = express.Router();
const Lesson = require('../models/Lesson');
const Course = require('../models/Course');

// GET single lesson or update if it doesnt exist
router.get('/:id', async (req, res) => {
  try {
    let lesson = await Lesson.findById(req.params.id);
    const course = await Course.findOne({ "modules.lessons": req.params.id });

    // If content is empty, generate it on the fly!
    if (lesson.content.length === 0) {
      const newContent = await aiService.generateLessonContent(course.title, lesson.title);
      
      // Save it so we don't have to generate it again next time
      lesson.content = newContent.content;
      await lesson.save();
    }

    res.json({ success: true, data: lesson });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;