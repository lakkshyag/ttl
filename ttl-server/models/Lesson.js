const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: [mongoose.Schema.Types.Mixed], required: true }, // For text, code, quizzes, etc.
  isEnriched: { type: Boolean, default: false },
  audioScriptHinglish: String, 
  audioUrl: String,
  module: { type: mongoose.Schema.Types.ObjectId, ref: "Module" }
});

module.exports = mongoose.model('Lesson', lessonSchema);