
const { exec } = require('child_process');
const path = require('path');
const CrackedPasswordReport = require('../models/CrackedPasswordReport');

module.exports = {
  analyzePassword: (req, res) => {
    res.json({ message: 'Analyze endpoint placeholder.' });
  },

  crackPassword: (req, res) => {
    const { username = 'guest', password, method } = req.body;

    if (!password || !method) {
      return res.status(400).json({ error: 'Password and method are required' });
    }

    const javaFilePath = path.join(__dirname, '../java/OptimizedPasswordCracker.java');
    const javaClassDir = path.join(__dirname, '../java');

    exec(`javac "${javaFilePath}"`, (compileErr) => {
      if (compileErr) {
        console.error('Compilation error:', compileErr);
        return res.status(500).json({ error: 'Java compilation failed' });
      }

      const command = `java -cp "${javaClassDir}" OptimizedPasswordCracker "${method}" "${password}"`;
      exec(command, async (execErr, stdout, stderr) => {
        if (execErr) {
          console.error('Execution error:', execErr);
          return res.status(500).json({ error: 'Java execution failed', details: stderr });
        }

        let result = 'Unknown';
        const lowerOutput = stdout.toLowerCase();

        if (lowerOutput.includes('too short')) result = 'Short';
        else if (lowerOutput.includes('weak password')) result = 'Weak';
        else if (lowerOutput.includes('password cracked')) result = 'Cracked';
        else if (lowerOutput.includes('strong password')) result = 'Strong';

        try {
          await CrackedPasswordReport.create({ username, password, result });
        } catch (saveErr) {
          console.error('Error saving to DB:', saveErr);
        }

        return res.json({ output: stdout.trim(), result });
      });
    });
  }
};

// module.exports = {
//   analyzePassword: (req, res) => {
//     res.json({ message: 'Analyze endpoint placeholder.' });
//   },

//   crackPassword: (req, res) => {
//     const { password, method } = req.body;
//     const { exec } = require('child_process');
//     const path = require('path');

//     if (!password || !method) {
//       return res.status(400).json({ error: 'Password and method are required' });
//     }

//     const javaFilePath = path.join(__dirname, '../java/OptimizedPasswordCracker.java');
//     const javaClassDir = path.join(__dirname, '../java');

//     exec(`javac "${javaFilePath}"`, (compileErr) => {
//       if (compileErr) {
//         console.error('Compilation error:', compileErr);
//         return res.status(500).json({ error: 'Java compilation failed' });
//       }

//       const command = `java -cp "${javaClassDir}" OptimizedPasswordCracker "${method}" "${password}"`;
//       exec(command, (execErr, stdout, stderr) => {
//         if (execErr) {
//           console.error('Execution error:', execErr);
//           return res.status(500).json({ error: 'Java execution failed', details: stderr });
//         }

//         return res.json({ output: stdout });
//       });
//     });
//   }
// };
