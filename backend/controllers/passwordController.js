
exports.analyzePassword = (req, res) => {
  const { password, username = "guest" } = req.body;

  if (!password) {
    return res.status(400).json({ error: "Password is required" });
  }

  const javaDir = path.join(__dirname, "../java");
  const javaFile = path.join(javaDir, "PasswordStrengthChecker.java");

  exec(`javac ${javaFile}`, (compileErr) => {
    if (compileErr) {
      console.error("Compilation error:", compileErr);
      return res.status(500).json({ error: "Java compilation failed" });
    }

    exec(`java -cp ${javaDir} PasswordStrengthChecker "${username}" "${password}"`, (execErr, stdout, stderr) => {
      if (execErr) {
        console.error("Execution error:", execErr);
        return res.status(500).json({ error: "Java execution failed" });
      }

      try {
        const output = JSON.parse(stdout);
        const checks = output.securityChecks
          ? output.securityChecks.split(";").filter((s) => s.trim() !== "")
          : [];

        return res.json({
          strength: output.strength,
          securityChecks: checks,
          recommendations: [output.recommendations],
        });
      } catch (err) {
        console.error("Output parsing error:", err);
        return res.status(500).json({ error: "Failed to parse Java output." });
      }
    });
  });
};


// const { exec } = require("child_process");
// const path = require("path");

// exports.analyzePassword = (req, res) => {
//   const { password, username = "guest" } = req.body;

//   const javaFilePath = path.join(__dirname, "../java/PasswordStrengthChecker.java");
//   const javaClassDir = path.join(__dirname, "../java");

//   // Step 1: Compile the Java file
//   exec(`javac ${javaFilePath}`, (compileErr) => {
//     if (compileErr) {
//       console.error("Java compilation error:", compileErr);
//       return res.status(500).json({ error: "Java file compilation failed." });
//     }

//     // Step 2: Run the compiled Java program
//     exec(`java -cp ${javaClassDir} PasswordStrengthChecker ${username} "${password}"`, (execErr, stdout, stderr) => {
//       if (execErr) {
//         console.error("Execution error:", execErr);
//         return res.status(500).json({ error: "Java file execution failed." });
//       }

//       try {
//         const output = JSON.parse(stdout);

//         const checks = output.securityChecks
//           ? output.securityChecks.split(";").filter((s) => s.trim() !== "")
//           : [];

//         return res.json({
//           strength: output.strength,
//           securityChecks: checks,
//           recommendations: [output.recommendations],
//         });
//       } catch (err) {
//         console.error("Output parsing error:", err);
//         return res.status(500).json({ error: "Failed to parse Java output." });
//       }
//     });
//   });
// };

// const { exec } = require('child_process');
// const path = require('path');

// exports.crackPassword = (req, res) => {
//   const { password, method } = req.body;
  
//   const javaFilePath = path.join(__dirname, "../java/OptimizedPasswordCracker.java");
//   const javaClassDir = path.join(__dirname, "../java");

//   // Compile Java file
//   exec(`javac ${javaFilePath}`, (compileErr) => {
//     if (compileErr) {
//       console.error("Compilation error:", compileErr);
//       return res.status(500).json({ error: "Java compilation failed" });
//     }

//     // Run Java program with method and password as arguments
//     exec(`java -cp ${javaClassDir} OptimizedPasswordCracker "${method}" "${password}"`, 
//       (execErr, stdout, stderr) => {
//         if (execErr) {
//           console.error("Execution error:", execErr);
//           return res.status(500).json({ error: "Java execution failed" });
//         }

//         try {
//           const result = JSON.parse(stdout);
//           return res.json(result);
//         } catch (parseErr) {
//           console.error("Parse error:", parseErr);
//           return res.status(500).json({ error: "Failed to parse results" });
//         }
//       }
//     );
//   });
// };


// const { exec } = require('child_process');
// const path = require('path');
// const fs = require('fs');

// exports.crackPassword = (req, res) => {
//   const { password, method } = req.body;

//   const javaFilePath = path.join(__dirname, "../java/OptimizedPasswordCracker.java");
//   const javaClassDir = path.join(__dirname, "../java");
//   const inputPath = path.join(javaClassDir, "temp_input.txt");

//   // Save password to file
//   fs.writeFileSync(inputPath, password);

//   // Compile the Java file
//   exec(`javac ${javaFilePath}`, (compileErr) => {
//     if (compileErr) {
//       console.error("Compilation error:", compileErr);
//       return res.status(500).json({ error: "Java compilation failed" });
//     }

//     // Execute Java program, reading from the temp_input.txt
//     exec(`java -cp ${javaClassDir} OptimizedPasswordCracker < ${inputPath}`, (execErr, stdout, stderr) => {
//       fs.unlinkSync(inputPath); // Delete temp file

//       if (execErr) {
//         console.error("Execution error:", execErr);
//         return res.status(500).json({ error: "Java execution failed", stderr });
//       }

//       res.json({ output: stdout.trim() });
//     });
//   });
// };





// const { exec } = require('child_process');
// const path = require('path');

// exports.crackPassword = (req, res) => {
//   const { password } = req.body;

//   if (!password) {
//     return res.status(400).json({ success: false, message: 'Password is required' });
//   }

//   const javaClassDir = path.join(__dirname, '../java');
//   const javaCommand = `java -cp "${javaClassDir}" OptimizedPasswordCracker "${password}"`;

//   exec(javaCommand, (error, stdout, stderr) => {
//     if (error) {
//       console.error('Java execution error:', error);
//       return res.status(500).json({
//         success: false,
//         message: 'Java execution failed',
//         error: stderr || error.message
//       });
//     }

//     // ✅ Send raw Java output without parsing as JSON
//     return res.status(200).json({
//       success: true,
//       output: stdout.trim()
//     });
//   });
// };



const { exec } = require("child_process");
const path = require("path");

// exports.analyzePassword = (req, res) => {
//   const { password, username = "guest" } = req.body;

//   if (!password) {
//     return res.status(400).json({ error: "Password is required" });
//   }

//   const javaDir = path.join(__dirname, "../java");
//   const javaFile = path.join(javaDir, "PasswordStrengthChecker.java");

//   // Step 1: Compile Java program
//   exec(`javac ${javaFile}`, (compileErr) => {
//     if (compileErr) {
//       console.error("Compilation error:", compileErr);
//       return res.status(500).json({ error: "Java compilation failed" });
//     }

//     // Step 2: Execute Java program
//     exec(`java -cp ${javaDir} PasswordStrengthChecker "${username}" "${password}"`, (execErr, stdout, stderr) => {
//       if (execErr) {
//         console.error("Execution error:", execErr);
//         return res.status(500).json({ error: "Java execution failed" });
//       }

//       try {
//         return res.json({ output: stdout });

//       } 
//       catch (parseError) {
//         console.error("Parsing error:", parseError);
//         return res.status(500).json({ error: "Failed to parse Java output", raw: stdout });
//       }
//     });
//   });
// };