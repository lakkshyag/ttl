const mongoose = require('mongoose');
const Lesson = require('../models/Lesson');
const Course = require('../models/Course');
const Module = require('../models/Module'); 
const aiService = require('../services/aiService');

exports.getLessonById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid Lesson ID format" });
    }

    const lesson = await Lesson.findById(req.params.id)
      .populate({
        path: 'module',
        populate: {
          path: 'course',
          populate: {
            path: 'modules',
            populate: {
              path: 'lessons',
              model: 'Lesson',
              select: 'title _id' 
            }
          }
        }
      });
    
    if (!lesson) return res.status(404).json({ error: "Lesson not found" });
  
    if (lesson.content && lesson.content.length > 0) {
      return res.json({ success: true, data: lesson });
    }

    if (!req.auth) {
      return res.status(401).json({ 
        success: false, 
        message: "Authentication required to generate this lesson.",
        needsAuth: true 
      });
    }

    const parentModule = await Module.findOne({ lessons: lesson._id });
    if (!parentModule) {
      console.error("Module not found for lesson:", lesson._id);
      return res.status(404).json({ error: "Parent module not found" });
    }

    // Check if content needs to be generated (JIT Generation)
    // We need the course title for context to make the AI smarter
    const course = await Course.findById(parentModule.course);    
    // Pass the tags/context from the course to the AI
    const contextStr = course.tags ? course.tags.join(", ") : course.title;

    const aiResponse = await aiService.generateLessonContent(
      course ? course.title : "General Topic", 
      lesson.title,
      contextStr,
    );

    lesson.content = aiResponse.content;
    lesson.audioScriptHinglish = aiResponse.audioScriptHinglish;
    await lesson.save();

    res.json({ success: true, data: lesson });
  } catch (err) {
    console.error("Lesson Controller Error:", err);
    res.status(500).json({ error: err.message });
  }
};