// const express = require('express');
// const router = express.Router();
// const { spawn } = require('child_process');
// const fs = require('fs');
// const path = require('path');

// const JAVA_FOLDER = "D:\\Safe gaurd web\\SecureFileScannerBackend";
// const SCAN_HISTORY_FILE = path.join(JAVA_FOLDER, "scan-history.log");
// const BATCH_FILE = "run_server.bat";

// router.post('/file-scan', async (req, res) => {
//   const { filePath } = req.body;
//   if (!filePath) return res.status(400).json({ error: "File path is required." });

//   try {
//     const bat = spawn('cmd.exe', ['/c', BATCH_FILE], {
//       cwd: JAVA_FOLDER,
//       env: { ...process.env, FILE_PATH: filePath },
//       shell: true
//     });

//     let output = "";

//     bat.stdout.on('data', data => {
//       output += data.toString();
//     });

//     bat.stderr.on('data', data => {
//       output += data.toString();
//     });

//     bat.on('close', () => {
//       let history = "";
//       if (fs.existsSync(SCAN_HISTORY_FILE)) {
//         history = fs.readFileSync(SCAN_HISTORY_FILE, "utf8");
//       }
//       res.json({ scanOutput: output, scanHistory: history });
//       console.log("📤 Sending scanOutput back to frontend:\n", fullOutput);

//     });

//   } catch (err) {
//     console.error("Error running scan:", err);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// });

// module.exports = router;


const express = require('express');
const router = express.Router();
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const JAVA_FOLDER = "D:\\Safe gaurd web\\SecureFileScannerBackend";
const SCAN_HISTORY_FILE = path.join(JAVA_FOLDER, "scan-history.log");
const BATCH_FILE = "run_server.bat";

router.post('/file-scan', async (req, res) => {
  const { filePath } = req.body;
  if (!filePath) return res.status(400).json({ error: "File path is required." });

  try {
    const bat = spawn('cmd.exe', ['/c', BATCH_FILE], {
      cwd: JAVA_FOLDER,
      env: { ...process.env, FILE_PATH: filePath },
      shell: true
    });

    let output = "";

    bat.stdout.on('data', data => {
      output += data.toString();
    });

    bat.stderr.on('data', data => {
      output += data.toString();
    });

    bat.on('close', () => {
      let history = "";
      if (fs.existsSync(SCAN_HISTORY_FILE)) {
        history = fs.readFileSync(SCAN_HISTORY_FILE, "utf8");
      }

      res.json({
        scanOutput: output,
        scanHistory: history
      });

      console.log("📤 Sent scanOutput to frontend:");
      console.log(output);
    });

  } catch (err) {
    console.error("❌ Error running scan:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
