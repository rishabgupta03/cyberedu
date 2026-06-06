const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');


dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log("✅ MongoDB connected");
}).catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
});

// Routes
const authRoutes = require('./routes/authRoutes');
const passwordRoutes = require('./routes/passwordRoutes');
const passwordCrackerRoutes = require('./routes/passwordCrackerRoutes');
const fileScanRoutes = require('./routes/fileScanRoutes');
const userRoutes = require('./routes/userRoutes'); 

// Use routes
app.use('/api/users', userRoutes); 
const passwordReportRoutes = require('./routes/passwordReportRoutes');
app.use('/api/password-reports', passwordReportRoutes);
app.use('/api', fileScanRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/passwords', passwordRoutes);
app.use('/api/cracker', passwordCrackerRoutes);
app.use('/api', require('./routes/passwordRoutes'));
const crackedPasswordRoutes = require('./routes/crackedPasswordRoutes');
app.use('/api/crack-reports', crackedPasswordRoutes);
app.use('/api/audit-logs', require('./routes/auditLogRoutes'));



app.set('trust proxy', true); // ✅ ADD THIS


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
