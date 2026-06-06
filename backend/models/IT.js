const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

const itSchema = new mongoose.Schema({
  username: String,
  surname: String,
  email: { type: String, unique: true },
  phone: String,
  password: String,
  role: String,
}, { timestamps: true });

// Add password hashing for IT
itSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

module.exports = mongoose.model('IT', itSchema, 'its');