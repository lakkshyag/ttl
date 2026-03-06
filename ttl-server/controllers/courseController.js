const mongoose = require('mongoose');
const Course = require('../models/Course');
const Module = require('../models/Module');
const Lesson = require('../models/Lesson');
const aiService = require('../services/aiService');

// @desc    Get a single course with all its modules and lessons
// @route   GET /api/courses/:id
exports.getCourseById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid Course ID format" });
    }

    const course = await Course.findById(req.params.id).populate({
      path: 'modules',
      populate: {
        path: 'lessons',
        model: 'Lesson'
      }
    });

    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    res.status(200).json({ success: true, data: course });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.generateCourse = async (req, res) => {
  try {
    const { topic } = req.body;
    const userId = req.auth.payload.sub;
    
    // 1. Call AI Service
    const aiData = await aiService.generateSyllabus(topic);

    // 2. Create Course Shell
    const newCourse = await Course.create({
      title: aiData.title,
      description: aiData.description,
      creator: userId || "guest_user",
      tags: [topic]
    });

    // 3. Loop through modules and lessons
    for (const moduleData of aiData.modules) {
      const newModule = await Module.create({
        title: moduleData.title,
        course: newCourse._id
      });

      for (const lessonData of moduleData.lessons) {
        const newLesson = await Lesson.create({
          title: lessonData.title,
          content: lessonData.content,
          isEnriched: true,
          module: newModule._id
        });
        
        // Push lesson ID to module
        newModule.lessons.push(newLesson._id);
      }
      await newModule.save();

      // Push module ID to course
      newCourse.modules.push(newModule._id);
    }
    await newCourse.save();

    res.status(201).json({
      success: true,
      data: newCourse
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "AI Generation failed." });
  }
};

exports.getUserCourses = async (req, res) => {
  try {    
    const userId = req.auth.payload.sub; // This comes from the JWT
    const courses = await Course.find({ creator: userId }).sort({ createdAt: -1 });
    res.json({ success: true, data: courses });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

exports.deleteCourse = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid Course ID format" });
    }

    const userId = req.auth.payload.sub;
    const courseId = req.params.id;

    // Ensure the course belongs to the person trying to delete it
    const course = await Course.findOne({ _id: courseId, creator: userId });
    if (!course) return res.status(404).json({ error: "Course not found or unauthorized" });

    // Cleanup logic: Find all modules for this course
    const modules = await Module.find({ course: courseId });
    const moduleIds = modules.map(m => m._id);

    // Delete all lessons belonging to those modules
    await Lesson.deleteMany({ module: { $in: moduleIds } });
    // Delete the modules
    await Module.deleteMany({ course: courseId });
    // Finally delete the course
    await course.deleteOne();

    res.json({ success: true, message: "Course and all related content deleted." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};