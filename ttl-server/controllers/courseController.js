const Course = require('../models/Course');
const Module = require('../models/Module');
const Lesson = require('../models/Lesson');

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

    // 1. Create the Course (Main shell)
    const newCourse = new Course({
      title: `Mastering ${topic}`,
      description: `A deep dive into ${topic}.`,
      creator: userId || "guest_user",
      tags: [topic, 'Education']
    });
    await newCourse.save();

    // 2. Create a Mock Module
    const newModule = new Module({
      title: "Module 1: Getting Started",
      course: newCourse._id
    });
    await newModule.save();

    // 3. Create a Mock Lesson
    const newLesson = new Lesson({
      title: "Lesson 1: Introduction",
      content: ["This is a paragraph about " + topic, "Here is some code context"],
      module: newModule._id
    });
    await newLesson.save();

    // 4. Link everything back up (Normalization requirement)
    newModule.lessons.push(newLesson._id);
    await newModule.save();

    newCourse.modules.push(newModule._id);
    await newCourse.save();

    res.status(201).json({
      success: true,
      courseId: newCourse._id,
      message: "Course shell generated successfully"
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};