const mongoose = require('mongoose');

const PasswordReportSchema = new mongoose.Schema({
  username: { type: String, required: true },
  strength: { type: String, required: true },
  securityChecks: [{ type: String }],
  recommendations: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('PasswordReport', PasswordReportSchema);
