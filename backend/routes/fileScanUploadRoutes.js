// const express = require('express');
// const multer = require('multer');
// const path = require('path');
// const { exec, spawn } = require('child_process');
// const fs = require('fs');

// const router = express.Router();

// // Set up Multer for file upload
// const upload = multer({ dest: "D:\\Safe gaurd web\\SecureFileScannerBackend\\uploads" });

// // Paths
// const JAVA_FOLDER = "D:\\Safe gaurd web\\SecureFileScannerBackend";
// const SCAN_HISTORY_FILE = path.join(JAVA_FOLDER, "scan-history.log");

// // POST /api/file-scan-upload
// router.post('/file-scan-upload', upload.single('file'), (req, res) => {
//   if (!req.file) {
//     return res.status(400).json({ error: "No file uploaded" });
//   }

//   const uploadedFilePath = req.file.path;

//   // STEP 1: Compile Java first (optional if you need to recompile every time)
//   exec('run_server.bat', { cwd: JAVA_FOLDER }, (batchError, batchStdout, batchStderr) => {
//     if (batchError) {
//       console.error('Batch compilation failed:', batchStderr);
//       return res.status(500).json({ error: 'Compilation failed' });
//     }

//     // STEP 2: Run Java TestFileUploader with the uploaded file path
//     const testUploader = spawn('java', ['-cp', '.', 'TestFileUploader', uploadedFilePath], {
//       cwd: JAVA_FOLDER,
//       shell: true
//     });

//     let uploaderOutput = "";

//     testUploader.stdout.on('data', (data) => {
//       uploaderOutput += data.toString();
//     });

//     testUploader.stderr.on('data', (data) => {
//       uploaderOutput += data.toString();
//     });

//     testUploader.on('close', (code) => {
//       console.log(`TestFileUploader exited with code ${code}`);

//       let scanHistory = "";
//       if (fs.existsSync(SCAN_HISTORY_FILE)) {
//         scanHistory = fs.readFileSync(SCAN_HISTORY_FILE, "utf8");
//       }

//       res.json({
//         scanOutput: uploaderOutput,
//         scanHistory: scanHistory
//       });
//     });
//   });
// });

// module.exports = router;
