const express = require('express');
const router = express.Router();

const {
  analyzePassword,
  crackPassword
} = require('../controllers/passwordCrackerController');

router.post('/analyze', analyzePassword);
router.post('/crack', crackPassword);

module.exports = router;
