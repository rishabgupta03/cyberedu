import React, { useState } from "react";
import axios from "axios";

const PasswordSecurity = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // const analyzePassword = async () => {
  //   setLoading(true);
  //   setResult(null); // Clear previous result while loading
  //   try {
  //     const response = await axios.post("http://localhost:5000/api/analyze", {
  //       username,
  //       password,
  //     });
  //     setResult(response.data);
  //   } catch (error) {
  //     console.error("Error analyzing password:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };


  const analyzePassword = async () => {
    setLoading(true);
    setResult(null);
  
    try {
      const response = await axios.post("http://localhost:5000/api/analyze", { username, password });
      setResult(response.data);
  
      // ✅ Save password report into database
      await axios.post("http://localhost:5000/api/password-reports", {
        username,
        strength: response.data.strength,
        securityChecks: response.data.securityChecks,
        recommendations: response.data.recommendations
      });
  
    } catch (error) {
      console.error("Error analyzing password:", error);
    } finally {
      setLoading(false);
    }
  };
  

  const getStrengthPercentage = (strength) => {
    switch (strength) {
      case "Very Weak":
        return 10;
      case "Weak":
        return 30;
      case "Moderate":
        return 60;
      case "Strong":
        return 100;
      default:
        return 0;
    }
  };

  const getStrengthColor = (strength) => {
    switch (strength) {
      case "Very Weak":
        return "#ef4444"; // red-500
      case "Weak":
        return "#facc15"; // yellow-400
      case "Moderate":
        return "#34d399"; // green-400
      case "Strong":
        return "#10b981"; // emerald-500
      default:
        return "#6b7280"; // gray-500
    }
  };

  return (
    
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center">
      <h1 className="text-3xl font-bold mt-10">Password Security Checker</h1>
      <p className="text-gray-400">Analyze your password strength</p>

      <div className="mt-6 w-1/2 space-y-4">
        <input
          type="text"
          className="w-full p-3 rounded bg-gray-800 text-white"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            className="w-full p-3 pr-12 rounded bg-gray-800 text-white"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span
            className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-400"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>

        <button
          onClick={analyzePassword}
          className="w-full p-3 bg-blue-500 hover:bg-blue-700 text-white rounded"
        >
          Analyze Password
        </button>

        {loading && (
          <p className="text-blue-300 text-center animate-pulse mt-2">
            Analyzing your password...
          </p>
        )}
      </div>

      {result && !loading && (
        <div className="mt-6 w-1/2">
          <h2 className="text-xl font-bold mb-2">Password Strength</h2>

          {/* Progress Bar */}
          <div className="w-full h-3 bg-gray-700 rounded relative">
            <div
              className="h-3 rounded transition-all duration-500"
              style={{
                width: `${getStrengthPercentage(result.strength)}%`,
                backgroundColor: getStrengthColor(result.strength),
              }}
            ></div>
          </div>
          <div className="flex justify-between text-sm text-gray-400 mt-1">
            <span>Very Weak</span>
            <span>Weak</span>
            <span>Moderate</span>
            <span>Strong</span>
          </div>

          {/* Strength Text */}
          <p
            className={`p-3 rounded mt-4 ${
              result.strength === "Strong"
                ? "bg-green-600"
                : result.strength === "Moderate"
                ? "bg-yellow-600"
                : "bg-red-600"
            }`}
          >
            {result.strength}
          </p>

          <h2 className="text-xl font-bold mt-4">Security Checks</h2>
          <ul className="bg-gray-800 p-4 rounded">
            {result.securityChecks.map((check, index) => (
              <li key={index} className="text-red-400">
                ⚠ {check}
              </li>
            ))}
          </ul>

          <h2 className="text-xl font-bold mt-4">Recommendations</h2>
          <ul className="bg-gray-800 p-4 rounded">
            {result.recommendations.map((rec, index) => (
              <li key={index} className="text-blue-400">
                ✔ {rec}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
    
  );
};

export default PasswordSecurity;