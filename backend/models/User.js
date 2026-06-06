// const mongoose = require('mongoose');
// const bcrypt = require('bcryptjs');

// const userSchema = new mongoose.Schema({
//   username: {
//     type: String,
//     required: [true, 'Username is required'],
//   },
//   surname: {
//     type: String,
//     required: [true, 'Surname is required'],
//   },
//   phone: {
//     type: String,
//     required: [true, 'Phone number is required'],
//   },
//   email: {
//     type: String,
//     required: [true, 'Email is required'],
//     unique: true,
//     lowercase: true, // Add this for case-insensitive matching
//   },
//   password: {
//     type: String,
//     required: [true, 'Password is required'],
//   },
//   role: {
//     type: String,
//     enum: ['User', 'Admin', 'IT'], // Changed 'IT Team' to 'IT' for consistency
//     default: 'User',
//   }
// }, { timestamps: true });

// // Hash password before saving
// userSchema.pre('save', async function (next) {
//   if (!this.isModified('password')) return next();
//   this.password = await bcrypt.hash(this.password, 10);
//   next();
// });

// module.exports = mongoose.model('User', userSchema, 'users');

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
  },
  surname: {
    type: String,
    required: [true, 'Surname is required'],
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true, 
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
  },
  role: {
    type: String,
    enum: ['User', 'Admin', 'IT'], 
    default: 'User',
  }
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

module.exports = mongoose.model('User', userSchema, 'users');