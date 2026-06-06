const AuditLog = require('../models/AuditLog');

// Create new log entry
exports.logEvent = async (user, action, ip, details = '') => {
  try {
    await AuditLog.create({ user, action, ip, details });
  } catch (err) {
    console.error('Audit log save error:', err);
  }
};

// Return recent audit logs
exports.getAuditLogs = async (req, res) => {
  try {
    const logs = await AuditLog.find().sort({ timestamp: -1 }).limit(100);
    res.status(200).json(logs);
  } catch (err) {
    console.error('Fetch audit logs error:', err);
    res.status(500).json({ error: 'Failed to retrieve audit logs' });
  }
};
