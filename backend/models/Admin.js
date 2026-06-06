const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  username: String,
  surname: String,
  email: { type: String, unique: true },
  phone: String,
  password: String,
  role: String,
}, { timestamps: true });

// Add password hashing for Admin
adminSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

module.exports = mongoose.model('Admin', adminSchema, 'admins');
