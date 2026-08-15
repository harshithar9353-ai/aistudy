const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  title: String,
  originalName: String,
  fileType: String,
  extractedText: String,
  shortSummary: String,
  detailedSummary: String,
  keyPoints: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Material', materialSchema);