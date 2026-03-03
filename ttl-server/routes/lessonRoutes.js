const express = require('express');
const router = express.Router();
const Lesson = require('../models/Lesson');

// GET single lesson by ID
router.get('/:id', async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) return res.status(404).json({ message: "Lesson not found" });
    res.json({ success: true, data: lesson });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;