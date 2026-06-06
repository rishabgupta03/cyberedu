

// const express = require('express');
// const router = express.Router();
// const bcrypt = require('bcryptjs');

// const Admin = require('../models/Admin');
// const IT = require('../models/IT');
// const User = require('../models/User');



// const getModelByRole = (role) => {
//   const normalized = role.toLowerCase();
//   if (normalized === 'admin') return Admin;
//   if (normalized === 'it' || normalized === 'it team') return IT;
//   return User;
// };

// // --------- SIGNUP -------------
// router.post('/signup', async (req, res) => {
//   const { username, surname, email, phone, password, role } = req.body;


  

//   if (!username || !surname || !email || !phone || !password || !role) {
//     return res.status(400).json({ success: false, message: 'All fields are required' });
//   }


//   try {
//     const normalizedEmail = email.trim().toLowerCase();

//     // Ensure uniqueness across all collections
//     const allModels = [User, Admin, IT];
//     for (let model of allModels) {
//       const existing = await model.findOne({ email: normalizedEmail });
//       if (existing) {
//         return res.status(400).json({ success: false, message: 'Email already in use' });
//       }
//     }

//     const Model = getModelByRole(role);
 
//     const newUser = new Model({
//       username,
//       surname,
//       email: normalizedEmail,
//       phone,
//       password,
//       role: role === 'IT Team' ? 'IT' : role,
//     });




//     await newUser.save();
//     res.status(201).json({ success: true, message: `${role} signup successful` });

//   } catch (err) {
//     console.error('Signup Error:', err.message);
//     res.status(500).json({ success: false, message: 'Signup failed', error: err.message });
//   }
// });

// // ---------- LOGIN --------------

// router.post('/login', async (req, res) => {
//   const { email, password, role } = req.body;
//   console.log("Login requested:", { email, password, role });

//   try {
//     const Model = getModelByRole(role);
//     console.log("Model resolved to:", Model.modelName);

//     const user = await Model.findOne({ email: email.trim().toLowerCase() });
//     console.log("User found in DB:", user ? user.email : "Not Found");

//     if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' });

//     const isMatch = await bcrypt.compare(password, user.password);
//     console.log("Password match:", isMatch);





    

//     if (!isMatch) return res.status(401).json({ success: false, message: 'Invalid credentials' });

//     return res.status(200).json({
//       success: true,
//       message: 'Login successful',
//       role: user.role === 'IT' ? 'IT Team' : user.role,
//       username: user.username,
//       email: user.email
//     });

//   } catch (err) {
//     console.error("Login error:", err);
//     return res.status(500).json({ success: false, message: 'Login failed', error: err.message });
//   }
// });


// module.exports = router;


// const express = require('express');
// const router = express.Router();
// const bcrypt = require('bcryptjs');

// const Admin = require('../models/Admin');
// const IT = require('../models/IT');
// const User = require('../models/User');
// const { logEvent } = require('../controllers/auditLogController');

// const getModelByRole = (role) => {
//   const normalized = role.toLowerCase();
//   if (normalized === 'admin') return Admin;
//   if (normalized === 'it' || normalized === 'it team') return IT;
//   return User;
// };

// // --------- SIGNUP -------------
// router.post('/signup', async (req, res) => {
//   const { username, surname, email, phone, password, role } = req.body;

//   if (!username || !surname || !email || !phone || !password || !role) {
//     return res.status(400).json({ success: false, message: 'All fields are required' });
//   }

//   try {
//     const normalizedEmail = email.trim().toLowerCase();

//     const allModels = [User, Admin, IT];
//     for (let model of allModels) {
//       const existing = await model.findOne({ email: normalizedEmail });
//       if (existing) {
//         return res.status(400).json({ success: false, message: 'Email already in use' });
//       }
//     }

//     const Model = getModelByRole(role);
//     const newUser = new Model({
//       username,
//       surname,
//       email: normalizedEmail,
//       phone,
//       password,
//       role: role === 'IT Team' ? 'IT' : role,
//     });

//     await newUser.save();
//     await logEvent(newUser.email, 'Signup', req.ip, `${role} account created`);

//     res.status(201).json({ success: true, message: `${role} signup successful` });
//   } catch (err) {
//     console.error('Signup Error:', err.message);
//     res.status(500).json({ success: false, message: 'Signup failed', error: err.message });
//   }
// });

// // ---------- LOGIN --------------
// router.post('/login', async (req, res) => {
//   const { email, password, role } = req.body;
//   console.log("Login requested:", { email, password, role });

//   try {
//     const Model = getModelByRole(role);
//     console.log("Model resolved to:", Model.modelName);

//     const user = await Model.findOne({ email: email.trim().toLowerCase() });
//     console.log("User found in DB:", user ? user.email : "Not Found");

//     if (!user) {
//       await logEvent(email, 'Login Failed', req.ip, `${role} login attempt`);
//       return res.status(401).json({ success: false, message: 'Invalid credentials' });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     console.log("Password match:", isMatch);

//     if (!isMatch) {
//       await logEvent(email, 'Login Failed', req.ip, `${role} login attempt`);
//       return res.status(401).json({ success: false, message: 'Invalid credentials' });
//     }

//     await logEvent(user.email, 'Login Successful', req.ip, `${role} login`);

//     return res.status(200).json({
//       success: true,
//       message: 'Login successful',
//       role: user.role === 'IT' ? 'IT Team' : user.role,
//       username: user.username,
//       email: user.email
//     });
//   } catch (err) {
//     console.error("Login error:", err);
//     return res.status(500).json({ success: false, message: 'Login failed', error: err.message });
//   }
// });

// // --------- LOGOUT -------------
// router.post('/logout', async (req, res) => {
//   const { email, role } = req.body;
//   try {
//     await logEvent(email, 'Logout', req.ip, `${role} user logged out`);
//     res.status(200).json({ success: true, message: 'Logout successful' });
//   } catch (err) {
//     console.error('Logout error:', err);
//     res.status(500).json({ success: false, message: 'Logout failed' });
//   }
// });

// module.exports = router;

const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');

const Admin = require('../models/Admin');
const IT = require('../models/IT');
const User = require('../models/User');
const { logEvent } = require('../controllers/auditLogController');

const getModelByRole = (role) => {
  const normalized = role.toLowerCase();
  if (normalized === 'admin') return Admin;
  if (normalized === 'it' || normalized === 'it team') return IT;
  return User;
};

// --------- SIGNUP -------------
router.post('/signup', async (req, res) => {
  const { username, surname, email, phone, password, role } = req.body;

  if (!username || !surname || !email || !phone || !password || !role) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  try {
    const normalizedEmail = email.trim().toLowerCase();

    const allModels = [User, Admin, IT];
    for (let model of allModels) {
      const existing = await model.findOne({ email: normalizedEmail });
      if (existing) {
        return res.status(400).json({ success: false, message: 'Email already in use' });
      }
    }

    const Model = getModelByRole(role);
    const newUser = new Model({
      username,
      surname,
      email: normalizedEmail,
      phone,
      password,
      role: role === 'IT Team' ? 'IT' : role,
    });

    await newUser.save();
    const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').replace('::1', '127.0.0.1');
    await logEvent(newUser.email, 'Signup', ip, `${role} account created`);

    res.status(201).json({ success: true, message: `${role} signup successful` });
  } catch (err) {
    console.error('Signup Error:', err.message);
    res.status(500).json({ success: false, message: 'Signup failed', error: err.message });
  }
});

// ---------- LOGIN --------------
router.post('/login', async (req, res) => {
  const { email, password, role } = req.body;
  console.log("Login requested:", { email, password, role });

  try {
    const Model = getModelByRole(role);
    console.log("Model resolved to:", Model.modelName);

    const user = await Model.findOne({ email: email.trim().toLowerCase() });
    console.log("User found in DB:", user ? user.email : "Not Found");

    const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').replace('::1', '127.0.0.1');

    if (!user) {
      await logEvent(email, 'Login Failed', ip, `${role} login attempt`);
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("Password match:", isMatch);

    if (!isMatch) {
      await logEvent(email, 'Login Failed', ip, `${role} login attempt`);
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    await logEvent(user.email, 'Login Successful', ip, `${role} login`);

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      role: user.role === 'IT' ? 'IT Team' : user.role,
      username: user.username,
      email: user.email
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ success: false, message: 'Login failed', error: err.message });
  }
});

// --------- LOGOUT -------------
router.post('/logout', async (req, res) => {
  const { email, role } = req.body;
  const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').replace('::1', '127.0.0.1');
  try {
    await logEvent(email, 'Logout', ip, `${role} user logged out`);
    res.status(200).json({ success: true, message: 'Logout successful' });
  } catch (err) {
    console.error('Logout error:', err);
    res.status(500).json({ success: false, message: 'Logout failed' });
  }
});

module.exports = router;
