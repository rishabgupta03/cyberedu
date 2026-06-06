const express = require('express');
const router = express.Router();
const CrackedPasswordReport = require('../models/CrackedPasswordReport');

router.post('/', async (req, res) => {
  try {
    const { username, password, result } = req.body;
    const report = new CrackedPasswordReport({ username, password, result });
    await report.save();
    res.status(201).json({ message: 'Password crack report saved!' });
  } catch (error) {
    console.error('Save error:', error);
    res.status(500).json({ error: 'Server error while saving report' });
  }
});

router.get('/', async (req, res) => {
  try {
    const reports = await CrackedPasswordReport.find().sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    console.error('Fetch error:', error);
    res.status(500).json({ error: 'Server error while fetching reports' });
  }
});

module.exports = router;
