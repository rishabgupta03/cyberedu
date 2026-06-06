const express = require('express');
const router = express.Router();
const PasswordReport = require('../models/PasswordReport');

// POST: Save password report
router.post('/', async (req, res) => {
  try {
    const { username, strength, securityChecks, recommendations } = req.body;
    const newReport = new PasswordReport({ username, strength, securityChecks, recommendations });
    await newReport.save();
    res.status(201).json({ message: 'Password report saved!' });
  } catch (error) {
    console.error('Error saving report:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET: Fetch all password reports
router.get('/', async (req, res) => {
  try {
    const reports = await PasswordReport.find().sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    console.error('Error fetching reports:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
