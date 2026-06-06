const mongoose = require('mongoose');

const CrackedPasswordReportSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  result: {
    type: String, // e.g., "Strong", "Weak", "Short", "Cracked"
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('CrackedPasswordReport', CrackedPasswordReportSchema);
