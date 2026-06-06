

import React from 'react';
import { Link } from 'react-router-dom';
import { FaSignOutAlt } from 'react-icons/fa';

const Sidebar = () => (
  <div className="w-64 bg-[#111827] text-white flex flex-col min-h-screen p-4">
    <h1 className="text-2xl font-bold mb-6 text-blue-400">CyberEduAdmin</h1>
    <nav className="space-y-4">
      <Link className="block hover:bg-gray-700 p-2 rounded" to="/admin-dashboard">Dashboard</Link>
      <Link className="block hover:bg-gray-700 p-2 rounded" to="/user-management">User Management</Link>
      <Link className="block hover:bg-gray-700 p-2 rounded" to="/password-reports">Password Reports</Link>
      <Link className="block hover:bg-gray-700 p-2 rounded" to="/audit-logs">Audit Logs</Link>
      <Link className="block hover:bg-gray-700 p-2 rounded" to="/settings">Settings</Link>
    </nav>
    <div className="mt-auto">
      <button className="flex items-center text-red-400 hover:text-red-600 mt-10">
        <FaSignOutAlt className="mr-2" /> Logout
      </button>
    </div>
  </div>
);

const AdminDashboard = () => (
  <div className="flex bg-[#0f172a] min-h-screen text-white">
    <Sidebar />
    <div className="flex-1 p-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard Overview</h1>

      {/* 5 Metric Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <div className="bg-[#1e293b] p-4 rounded-lg shadow-md">
          <p className="text-gray-400">Total Users</p>
          <h2 className="text-2xl font-bold">56</h2>
          <p className="text-green-400 text-xs mt-2">+12% from last month</p>
        </div>
        <div className="bg-[#1e293b] p-4 rounded-lg shadow-md">
          <p className="text-gray-400">Total Admins</p>
          <h2 className="text-2xl font-bold">4</h2>
        </div>
        <div className="bg-[#1e293b] p-4 rounded-lg shadow-md">
          <p className="text-gray-400">IT Team Members</p>
          <h2 className="text-2xl font-bold">12</h2>
        </div>
        <div className="bg-[#1e293b] p-4 rounded-lg shadow-md">
          <p className="text-gray-400">Weak Passwords</p>
          <h2 className="text-2xl font-bold text-red-400">8</h2>
          <p className="text-red-400 text-xs mt-2">-3% from last month</p>
        </div>
        <div className="bg-[#1e293b] p-4 rounded-lg shadow-md">
          <p className="text-gray-400">Cracked Passwords</p>
          <h2 className="text-2xl font-bold text-red-400">3</h2>
          <p className="text-red-400 text-xs mt-2">-2% from last month</p>
        </div>
      </div>

      {/* Rest of Dashboard */}
      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-[#1e293b] p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Login Success Rate</h3>
          <div className="h-56 bg-blue-500 rounded"></div>
        </div>
        <div className="bg-[#1e293b] p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Cracked Passwords</h3>
          <div className="h-56 bg-blue-500 rounded"></div>
        </div>
      </div>

      {/* Activity Logs + Security Events */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#1e293b] p-6 rounded-lg shadow-md">
          <div className="flex justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Activity Logs</h3>
            <Link className="text-blue-400 text-sm" to="#">View All</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-gray-400">
                <tr>
                  <th className="px-4 py-2">Time</th>
                  <th className="px-4 py-2">User</th>
                  <th className="px-4 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 py-2">2023-10-22 08:45</td>
                  <td className="px-4 py-2">john@example.com</td>
                  <td className="px-4 py-2 text-green-400">Login Successful</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">2023-10-22 09:12</td>
                  <td className="px-4 py-2">jane@example.com</td>
                  <td className="px-4 py-2 text-blue-400">Password Changed</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">2023-10-22 10:30</td>
                  <td className="px-4 py-2">bob@example.com</td>
                  <td className="px-4 py-2 text-red-400">Login Failed</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-[#1e293b] p-6 rounded-lg shadow-md">
          <div className="flex justify-between mb-4">
            <h3 className="text-lg font-semibold">Security Events</h3>
            <Link className="text-blue-400 text-sm" to="#">View All</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-gray-400">
                <tr>
                  <th className="px-4 py-2">Time</th>
                  <th className="px-4 py-2">Type</th>
                  <th className="px-4 py-2">Severity</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 py-2">2023-10-22 09:30</td>
                  <td className="px-4 py-2">Suspicious Login</td>
                  <td className="px-4 py-2 text-red-400">High</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">2023-10-22 10:45</td>
                  <td className="px-4 py-2">Multiple Failed Logins</td>
                  <td className="px-4 py-2 text-yellow-400">Medium</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">2023-10-22 11:20</td>
                  <td className="px-4 py-2">Password Reset</td>
                  <td className="px-4 py-2 text-green-400">Low</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  </div>
);

export default AdminDashboard;

