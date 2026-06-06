const express = require('express');
const bcrypt = require('bcrypt');
const router = express.Router();
const Admin = require('../models/Admin');
const IT = require('../models/IT');
const User = require('../models/User');

// GET all users
router.get('/', async (req, res) => {
  try {
    const admins = await Admin.find({}, '-password');
    const its = await IT.find({}, '-password');
    const users = await User.find({}, '-password');

    const allUsers = [
      ...admins.map(admin => ({ ...admin.toObject(), role: 'Admin' })),
      ...its.map(it => ({ ...it.toObject(), role: 'IT' })),
      ...users.map(user => ({ ...user.toObject(), role: 'User' })),
    ];

    res.json(allUsers);
  } catch (err) {
    console.error('Error fetching users', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
