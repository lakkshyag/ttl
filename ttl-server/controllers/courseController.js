const Course = require('../models/Course');
const Module = require('../models/Module');
const Lesson = require('../models/Lesson');
const aiService = require('../services/aiService');

// @desc    Get a single course with all its modules and lessons
// @route   GET /api/courses/:id
exports.getCourseById = async (req, res) => {
  try {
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
    const { topic, userId } = req.body;
    console.log("at generate course");

    // 1. Call AI Service
    const aiData = await aiService.generateCourseContent(topic);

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