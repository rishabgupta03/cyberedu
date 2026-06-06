// import React, { useState } from "react";
// import axios from "axios";

// const FileScanner = () => {
//   const [filePath, setFilePath] = useState("");
//   const [scanOutput, setScanOutput] = useState("");
//   const [scanHistory, setScanHistory] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleScan = async () => {
//     if (!filePath.trim()) {
//       alert("⚠️ Please enter a valid file path (PDF or TXT)");
//       return;
//     }

//     setLoading(true);
//     setScanOutput("🔄 Scanning in progress...");
//     setScanHistory("");

//     // try {
//     //   const response = await axios.post("http://localhost:5000/api/file-scan", { filePath });

//     //   setScanOutput(response.data.scanOutput || "No scan output received.");
//     //   setScanHistory(response.data.scanHistory || "No scan history found.");
//     // } catch (error) {
//     //   console.error(error);
//     //   setScanOutput("❌ Error scanning file. Please try again.");
//     // }
//     try {
//         const response = await axios.post("http://localhost:5000/api/file-scan", { filePath });
//         console.log("✅ Response:", response.data);
//         setScanOutput(response.data.scanOutput || "No scan output.");
//         setScanHistory(response.data.scanHistory || "No history.");
//       } catch (error) {
//         console.error("❌ Axios error:", error);
//         if (error.response) {
//           console.log("❌ Server responded with:", error.response.data);
//         }
//         setScanOutput("❌ Error scanning file.");
//       }
      
      

//     setLoading(false);
    
//   };

//   return (
//     <div className="p-6 min-h-screen bg-gray-100">
//       <h1 className="text-2xl font-bold mb-6 text-center">🛡️ File Scanner</h1>

//       <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
//         <div className="mb-6">
//           <label htmlFor="filePath" className="block mb-2 text-gray-700 font-semibold">
//             File Path:
//           </label>
//           <input
//             id="filePath"
//             type="text"
//             className="border p-2 w-full rounded-md shadow-sm"
//             placeholder="Example: D:\Safe gaurd web\SecureFileScannerBackend\uploads\file.pdf"
//             value={filePath}
//             onChange={(e) => setFilePath(e.target.value)}
//           />
//         </div>

//         <div className="text-center">
//           <button
//             onClick={handleScan}
//             disabled={loading}
//             className={`px-6 py-2 rounded-md text-white transition ${
//               loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
//             }`}
//           >
//             {loading ? "Scanning..." : "Upload and Scan"}
//           </button>
//         </div>

//         <div className="mt-8">
//           <h2 className="text-lg font-semibold mb-2">📝 Scan Output:</h2>
//           <pre className="bg-gray-100 p-4 rounded-md overflow-x-auto max-h-64">
//             {scanOutput}
//           </pre>
//         </div>

//         <div className="mt-8">
//           <h2 className="text-lg font-semibold mb-2">📜 Scan History:</h2>
//           <pre className="bg-gray-100 p-4 rounded-md overflow-x-auto max-h-64">
//             {scanHistory}
//           </pre>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FileScanner;


import React, { useState } from "react";
import axios from "axios";

const FileScanner = () => {
  const [filePath, setFilePath] = useState("");
  const [scanOutput, setScanOutput] = useState("");
  const [scanHistory, setScanHistory] = useState([]);
  const [scanStatus, setScanStatus] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [loading, setLoading] = useState(false);

  const parseStatus = (output) => {
    if (/infected/i.test(output)) return "INFECTED";
    if (/clean/i.test(output)) return "CLEAN";
    return "UNKNOWN";
  };

  const parseRecommendation = (output) => {
    if (/infected/i.test(output)) return "Delete immediately";
    if (/clean/i.test(output)) return "File is safe. Always verify files from untrusted sources.";
    return "No recommendation.";
  };

  const handleScan = async () => {
    if (!filePath.trim()) {
      alert("⚠️ Please enter a valid file path (PDF or TXT)");
      return;
    }

    setLoading(true);
    setScanOutput("🔄 Scanning in progress...");
    setScanHistory([]);
    setScanStatus("");
    setRecommendation("");

    try {
      const response = await axios.post("http://localhost:5000/api/file-scan", { filePath });

      const rawOutput = response.data.scanOutput || "No scan output.";
      const status = parseStatus(rawOutput);
      const rec = parseRecommendation(rawOutput);
      const historyText = response.data.scanHistory || "";

      const historyLines = historyText.trim().split("\n").map(line => {
        const match = line.match(/HASH: (.*), FILE: (.*), RESULT: ({.*})/);
        if (!match) return null;
        const [, hash, file, json] = match;
        let result = {};
        try {
          result = JSON.parse(json);
        } catch (e) {}
        return {
          hash,
          file,
          status: result.status || "Unknown",
          recommendation: result.recommendation || "-"
        };
      }).filter(Boolean);

      setScanOutput(rawOutput);
      setScanStatus(status);
      setRecommendation(rec);
      setScanHistory(historyLines);
    } catch (error) {
      console.error(error);
      setScanOutput("❌ Error scanning file.");
    }

    setLoading(false);
  };

  const statusColor = scanStatus === "CLEAN" ? "bg-green-100 text-green-700" :
                      scanStatus === "INFECTED" ? "bg-red-100 text-red-700" :
                      "bg-gray-100 text-gray-700";

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <h1 className="text-3xl font-bold text-center mb-8">SecureFileScan</h1>

      {/* File Upload */}
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">File Upload</h2>
        <input
          type="text"
          placeholder="C:\\Users\\HP\\Downloads\\file.pdf"
          className="w-full border p-2 rounded-md shadow-sm"
          value={filePath}
          onChange={(e) => setFilePath(e.target.value)}
        />
        <p className="text-sm text-gray-500 mt-1">Supported file types: .pdf, .txt</p>

        <div className="text-center mt-4">
          <button
            onClick={handleScan}
            disabled={loading}
            className={`px-6 py-2 font-medium text-white rounded-md transition ${
              loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Scanning..." : "Upload & Scan"}
          </button>
        </div>
      </div>

      {/* Scan Results */}
      {scanOutput && (
        <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl font-semibold mb-4">Scan Results</h2>

          <div className={`p-4 rounded-md mb-4 font-semibold ${statusColor}`}>
            {scanStatus || "Unknown"} — {scanStatus === "CLEAN" ? "No threats found in the scanned file." : ""}
          </div>

          <div className="mb-4">
            <h3 className="font-semibold">Recommendation</h3>
            <p className="text-gray-700">{recommendation}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-1">Raw Scan Output</h3>
            <pre className="bg-gray-100 p-4 rounded-md overflow-x-auto max-h-64 whitespace-pre-wrap">
              {scanOutput}
            </pre>
          </div>
        </div>
      )}

      {/* Scan History */}
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Scan History</h2>
          <button
            className="text-sm text-blue-600 hover:underline"
            onClick={handleScan}
          >
            Refresh
          </button>
        </div>
        <div className="overflow-auto">
          <table className="min-w-full table-auto border border-gray-200">
            <thead className="bg-gray-100 text-sm">
              <tr>
                <th className="px-4 py-2 border">HASH</th>
                <th className="px-4 py-2 border">FILE</th>
                <th className="px-4 py-2 border">STATUS</th>
                <th className="px-4 py-2 border">RECOMMENDATION</th>
              </tr>
            </thead>
            <tbody>
              {scanHistory.map((item, i) => (
                <tr key={i} className="text-sm text-center">
                  <td className="px-2 py-1 border break-all">{item.hash}</td>
                  <td className="px-2 py-1 border">{item.file}</td>
                  <td className={`px-2 py-1 border font-semibold ${item.status === "INFECTED" ? "text-red-600" : "text-green-600"}`}>
                    {item.status}
                  </td>
                  <td className="px-2 py-1 border">{item.recommendation}</td>
                </tr>
              ))}
              {scanHistory.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-4 text-gray-500">No history available</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FileScanner;
