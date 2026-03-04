// controllers/lessonController.js
const Lesson = require('../models/Lesson');
const Course = require('../models/Course');
const aiService = require('../services/aiService');

exports.getLessonById = async (req, res) => {
  try {

    console.log("gettin lesson by id: ");
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) return res.status(404).json({ error: "Lesson not found" });

    console.log("getting lesson by id: ");


    // Check if content needs to be generated (JIT Generation)
    if (!lesson.content || lesson.content.length === 0) {
      // We need the course title for context to make the AI smarter
      const course = await Course.findOne({ "modules.lessons": lesson._id });
      
      const aiResponse = await aiService.generateLessonContent(
        course ? course.title : "General Topic", 
        lesson.title
      );

      lesson.content = aiResponse.content;
      await lesson.save();
    }

    res.json({ success: true, data: lesson });
  } catch (err) {
    console.error("Lesson Controller Error:", err);
    res.status(500).json({ error: err.message });
  }
};