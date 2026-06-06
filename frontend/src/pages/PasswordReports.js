// import React, { useState, useEffect } from "react";
// import axios from "axios";


// const PasswordReports = () => {
//   const [reports, setReports] = useState([]);

//   useEffect(() => {
//     fetchReports();
//   }, []);

//   const fetchReports = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/api/password-reports');
//       setReports(res.data);
//     } catch (error) {
//       console.error('Error fetching reports:', error);
//     }
//   };

//   return (
//     <div className="p-6 bg-[#0f172a] text-white min-h-screen">
//       <h1 className="text-3xl font-bold mb-6">Password Reports</h1>

//       <div className="overflow-x-auto rounded-lg bg-[#1e293b]">
//         <table className="min-w-full text-left">
//           <thead className="text-gray-400">
//             <tr>
//               <th className="py-3 px-6">Username</th>
//               <th className="py-3 px-6">Strength</th>
//               <th className="py-3 px-6">Security Checks</th>
//               <th className="py-3 px-6">Recommendations</th>
//               <th className="py-3 px-6">Checked At</th>
//             </tr>
//           </thead>
//           <tbody>
//             {reports.map((report, index) => (
//               <tr key={index} className="border-t border-gray-700 hover:bg-gray-800">
//                 <td className="py-3 px-6">{report.username}</td>
//                 <td className="py-3 px-6">{report.strength}</td>
//                 <td className="py-3 px-6">
//                   <ul>
//                     {report.securityChecks.map((check, i) => (
//                       <li key={i} className="text-red-400">⚠ {check}</li>
//                     ))}
//                   </ul>
//                 </td>
//                 <td className="py-3 px-6">
//                   <ul>
//                     {report.recommendations.map((rec, i) => (
//                       <li key={i} className="text-blue-400">✔ {rec}</li>
//                     ))}
//                   </ul>
//                 </td>
//                 <td className="py-3 px-6">{new Date(report.createdAt).toLocaleString()}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default PasswordReports;


import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Sidebar = () => (
  <div className="w-64 bg-[#111827] text-white flex flex-col min-h-screen p-4">
    <h1 className="text-2xl font-bold mb-6 text-blue-400">SecureAdmin</h1>
    <nav className="space-y-4">
      <Link className="block hover:bg-gray-700 p-2 rounded" to="/admin-dashboard">Dashboard</Link>
      <Link className="block hover:bg-gray-700 p-2 rounded" to="/user-management">User Management</Link>
      <Link className="block hover:bg-gray-700 p-2 rounded bg-gray-700" to="/password-reports">Password Reports</Link>
      <Link className="block hover:bg-gray-700 p-2 rounded" to="/audit-logs">Audit Logs</Link>
      <Link className="block hover:bg-gray-700 p-2 rounded" to="/settings">Settings</Link>
    </nav>
  </div>
);

const PasswordReports = () => {
  const [activeTab, setActiveTab] = useState('weak');
  const [weakReports, setWeakReports] = useState([]);
  const [crackedAttempts, setCrackedAttempts] = useState([]);

  useEffect(() => {
    fetchWeakReports();
    fetchCrackedAttempts();
  }, []);

  const fetchWeakReports = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/password-reports');
      setWeakReports(res.data);
    } catch (error) {
      console.error('Error fetching weak reports:', error);
    }
  };

  const fetchCrackedAttempts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/crack-reports');
      setCrackedAttempts(res.data);
    } catch (error) {
      console.error('Error fetching cracked attempts:', error);
    }
  };

  return (
    <div className="flex bg-[#0f172a] min-h-screen text-white">
      <Sidebar />
      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6">Password Reports</h1>

        {/* Toggle Tabs */}
        <div className="flex space-x-4 mb-6">
          <button
            className={`px-4 py-2 rounded ${activeTab === 'weak' ? 'bg-gray-700' : 'bg-gray-800'} hover:bg-gray-600`}
            onClick={() => setActiveTab('weak')}
          >
            Weak Passwords
          </button>
          <button
            className={`px-4 py-2 rounded ${activeTab === 'cracked' ? 'bg-gray-700' : 'bg-gray-800'} hover:bg-gray-600`}
            onClick={() => setActiveTab('cracked')}
          >
            Cracked Password Attempts
          </button>
        </div>

        {/* Weak Passwords Table */}
        {activeTab === 'weak' && (
          <div className="overflow-x-auto rounded-lg bg-[#1e293b]">
            <h2 className="text-lg font-semibold px-6 py-4">Weak Password Reports</h2>
            <p className="px-6 text-gray-400">
              The following users have passwords that have been flagged by our PasswordStrengthChecker as weak or vulnerable.
            </p>
            <table className="min-w-full text-left mt-4">
              <thead className="text-gray-400">
                <tr>
                  <th className="py-3 px-6">Username</th>
                  <th className="py-3 px-6">Strength</th>
                  <th className="py-3 px-6">Security Checks</th>
                  <th className="py-3 px-6">Recommendations</th>
                  <th className="py-3 px-6">Checked At</th>
                </tr>
              </thead>
              <tbody>
                {weakReports.map((report, index) => (
                  <tr key={index} className="border-t border-gray-700 hover:bg-gray-800">
                    <td className="py-3 px-6">{report.username}</td>
                    <td className="py-3 px-6">
                      <span className={`px-2 py-1 rounded text-xs ${
                        report.strength === 'Strong' ? 'bg-green-500' :
                        report.strength === 'Moderate' ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}>
                        {report.strength}
                      </span>
                    </td>
                    <td className="py-3 px-6">
                      <ul>
                        {report.securityChecks.map((check, i) => (
                          <li key={i} className="text-red-400">⚠ {check}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="py-3 px-6">
                      <ul>
                        {report.recommendations.map((rec, i) => (
                          <li key={i} className="text-blue-400">✔ {rec}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="py-3 px-6">{new Date(report.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Cracked Password Attempts Table */}
        {activeTab === 'cracked' && (
          <div className="overflow-x-auto rounded-lg bg-[#1e293b]">
            <h2 className="text-lg font-semibold px-6 py-4">Cracked Password Attempts</h2>
            <p className="px-6 text-gray-400">
              List of passwords that have been cracked recently using our OptimizedPasswordCracker tool.
            </p>
            <table className="min-w-full text-left mt-4">
              <thead className="text-gray-400">
                <tr>
                  <th className="py-3 px-6">Username</th>
                  <th className="py-3 px-6">Cracked Password</th>
                  <th className="py-3 px-6">Cracked At</th>
                </tr>
              </thead>
              <tbody>
                {crackedAttempts.map((attempt, index) => (
                  <tr key={index} className="border-t border-gray-700 hover:bg-gray-800">
                    <td className="py-3 px-6">{attempt.username}</td>
                    <td className="py-3 px-6">{attempt.password}</td>
                    <td className="py-3 px-6">{new Date(attempt.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
};

export default PasswordReports;





