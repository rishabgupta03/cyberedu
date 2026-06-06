// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { FaSignOutAlt } from 'react-icons/fa';

// const Sidebar = () => (
//   <div className="w-64 bg-[#111827] text-white flex flex-col min-h-screen p-4">
//     <h1 className="text-2xl font-bold mb-6 text-blue-400">SecureAdmin</h1>
//     <nav className="space-y-4">
//       <Link className="block hover:bg-gray-700 p-2 rounded" to="/admin-dashboard">Dashboard</Link>
//       <Link className="block hover:bg-gray-700 p-2 rounded" to="/user-management">User Management</Link>
//       <Link className="block hover:bg-gray-700 p-2 rounded" to="/password-reports">Password Reports</Link>
//       <Link className="block bg-blue-600 p-2 rounded" to="/audit-logs">Audit Logs</Link>
//       <Link className="block hover:bg-gray-700 p-2 rounded" to="/settings">Settings</Link>
//     </nav>
//     <div className="mt-auto">
//       <button className="flex items-center text-red-400 hover:text-red-600 mt-10">
//         <FaSignOutAlt className="mr-2" /> Logout
//       </button>
//     </div>
//   </div>
// );

// const logs = [
//   { timestamp: '2023-10-22 08:45:12', user: 'john@example.com', action: 'Login Successful', ip: '192.168.1.105', details: 'Chrome on Windows', color: 'text-green-400' },
//   { timestamp: '2023-10-22 09:12:34', user: 'jane@example.com', action: 'Password Changed', ip: '192.168.1.110', details: 'Firefox on MacOS', color: 'text-blue-400' },
//   { timestamp: '2023-10-22 10:30:45', user: 'bob@example.com', action: 'Login Failed', ip: '192.168.1.120', details: 'Safari on iOS', color: 'text-red-400' },
//   { timestamp: '2023-10-22 11:15:22', user: 'bob@example.com', action: 'Login Failed', ip: '192.168.1.120', details: 'Safari on iOS', color: 'text-red-400' },
//   { timestamp: '2023-10-22 11:16:05', user: 'bob@example.com', action: 'Account Locked', ip: '192.168.1.120', details: 'Multiple failed attempts', color: 'text-red-400' },
//   { timestamp: '2023-10-22 12:30:18', user: 'emily@example.com', action: 'User Created', ip: '192.168.1.105', details: 'New user: michael@example.com', color: 'text-blue-400' },
//   { timestamp: '2023-10-22 13:45:30', user: 'sarah@example.com', action: 'Logout', ip: '192.168.1.115', details: 'Chrome on Windows', color: 'text-blue-400' }
// ];

// const AuditLogs = () => {
//   const [selectedTab, setSelectedTab] = useState('auth');

//   return (
//     <div className="flex bg-[#0f172a] min-h-screen text-white">
//       <Sidebar />
//       <div className="flex-1 p-6">
//         <h1 className="text-3xl font-bold mb-6">Audit Logs</h1>

//         {/* Tabs */}
//         <div className="flex space-x-4 mb-6">
//           <button
//             onClick={() => setSelectedTab('auth')}
//             className={`px-4 py-2 rounded ${selectedTab === 'auth' ? 'bg-blue-600' : 'bg-[#1e293b]'}`}
//           >
//             Authentication Activity
//           </button>
//           <button
//             onClick={() => setSelectedTab('security')}
//             className={`px-4 py-2 rounded ${selectedTab === 'security' ? 'bg-blue-600' : 'bg-[#1e293b]'}`}
//           >
//             Security Events
//           </button>
//         </div>

//         {/* Logs Table */}
//         {selectedTab === 'auth' && (
//           <div className="bg-[#1e293b] p-6 rounded-lg shadow-md">
//             <h2 className="text-lg font-semibold mb-4">Authentication Activity Logs</h2>
//             <p className="text-gray-400 text-sm mb-4">
//               Recent authentication activities including logins, logouts, and failed login attempts.
//             </p>
//             <div className="overflow-x-auto">
//               <table className="min-w-full text-sm">
//                 <thead className="text-gray-400 text-left">
//                   <tr>
//                     <th className="px-4 py-2">Timestamp</th>
//                     <th className="px-4 py-2">User</th>
//                     <th className="px-4 py-2">Action</th>
//                     <th className="px-4 py-2">IP Address</th>
//                     <th className="px-4 py-2">Details</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {logs.map((log, index) => (
//                     <tr key={index} className="border-t border-gray-700">
//                       <td className="px-4 py-2 whitespace-nowrap">{log.timestamp}</td>
//                       <td className="px-4 py-2 whitespace-nowrap">{log.user}</td>
//                       <td className={`px-4 py-2 whitespace-nowrap ${log.color}`}>{log.action}</td>
//                       <td className="px-4 py-2 whitespace-nowrap">{log.ip}</td>
//                       <td className="px-4 py-2 whitespace-nowrap">{log.details}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {selectedTab === 'security' && (
//           <div className="bg-[#1e293b] p-6 rounded-lg shadow-md">
//             <h2 className="text-lg font-semibold mb-4">Security Events</h2>
//             <p className="text-gray-400 text-sm mb-4">Security-related events will appear here.</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };


// export default AuditLogs;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSignOutAlt } from 'react-icons/fa';
import axios from 'axios';

const Sidebar = () => (
  <div className="w-64 bg-[#111827] text-white flex flex-col min-h-screen p-4">
    <h1 className="text-2xl font-bold mb-6 text-blue-400">SecureAdmin</h1>
    <nav className="space-y-4">
      <Link className="block hover:bg-gray-700 p-2 rounded" to="/admin-dashboard">Dashboard</Link>
      <Link className="block hover:bg-gray-700 p-2 rounded" to="/user-management">User Management</Link>
      <Link className="block hover:bg-gray-700 p-2 rounded" to="/password-reports">Password Reports</Link>
      <Link className="block bg-blue-600 p-2 rounded" to="/audit-logs">Audit Logs</Link>
      <Link className="block hover:bg-gray-700 p-2 rounded" to="/settings">Settings</Link>
    </nav>
    <div className="mt-auto">
      <button className="flex items-center text-red-400 hover:text-red-600 mt-10">
        <FaSignOutAlt className="mr-2" /> Logout
      </button>
    </div>
  </div>
);

const AuditLogs = () => {
  const [selectedTab, setSelectedTab] = useState('auth');
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/audit-logs');
        console.log('Logs from backend:', res.data); // ✅ Add this to debug
        setLogs(res.data);
      } catch (err) {
        console.error('Failed to load logs:', err);
      }
    };
    fetchLogs();
  }, []);

  const getActionColor = (action) => {
    if (/login failed/i.test(action)) return 'text-red-400';
    if (/logout|password changed/i.test(action)) return 'text-blue-400';
    if (/login successful|signup/i.test(action)) return 'text-green-400';
    return 'text-white';
  };

  return (
    <div className="flex bg-[#0f172a] min-h-screen text-white">
      <Sidebar />
      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6">Audit Logs</h1>

        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setSelectedTab('auth')}
            className={`px-4 py-2 rounded ${selectedTab === 'auth' ? 'bg-blue-600' : 'bg-[#1e293b]'}`}
          >
            Authentication Activity
          </button>
          <button
            onClick={() => setSelectedTab('security')}
            className={`px-4 py-2 rounded ${selectedTab === 'security' ? 'bg-blue-600' : 'bg-[#1e293b]'}`}
          >
            Security Events
          </button>
        </div>

        {selectedTab === 'auth' && (
          <div className="bg-[#1e293b] p-6 rounded-lg shadow-md">
            <h2 className="text-lg font-semibold mb-4">Authentication Activity Logs</h2>
            <p className="text-gray-400 text-sm mb-4">
              Recent authentication activities including logins, logouts, and failed login attempts.
            </p>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="text-gray-400 text-left">
                  <tr>
                    <th className="px-4 py-2">Timestamp</th>
                    <th className="px-4 py-2">User</th>
                    <th className="px-4 py-2">Action</th>
                    <th className="px-4 py-2">IP Address</th>
                    <th className="px-4 py-2">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((log, index) => (
                    <tr key={index} className="border-t border-gray-700">
                      <td className="px-4 py-2 whitespace-nowrap">{new Date(log.timestamp).toLocaleString()}</td>
                      <td className="px-4 py-2 whitespace-nowrap">{log.user}</td>
                      <td className={`px-4 py-2 whitespace-nowrap ${getActionColor(log.action)}`}>{log.action}</td>
                      <td className="px-4 py-2 whitespace-nowrap">{log.ip}</td>
                      <td className="px-4 py-2 whitespace-nowrap">{log.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {selectedTab === 'security' && (
          <div className="bg-[#1e293b] p-6 rounded-lg shadow-md">
            <h2 className="text-lg font-semibold mb-4">Security Events</h2>
            <p className="text-gray-400 text-sm mb-4">Security-related events will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuditLogs;
