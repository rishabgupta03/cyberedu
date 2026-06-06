// src/pages/ITDashboard.js
import React from 'react';
import { useAuth } from '../context/AuthContext';

const ITTeamDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">IT Dashboard</h1>
      <p className="text-xl text-gray-700 mb-6">Welcome, IT Team {user?.username || 'User'}!</p>

      {/* Grid for stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-gray-500 text-sm mb-2">Total Users</h3>
          <p className="text-2xl font-bold">150</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-gray-500 text-sm mb-2">Recent Logins</h3>
          <p className="text-2xl font-bold">48 Today</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-gray-500 text-sm mb-2">Threat Alerts</h3>
          <p className="text-2xl font-bold">5 Active</p>
        </div>
      </div>

      {/* Quick Links */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Tools</h2>
        <div className="flex flex-wrap gap-4">
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Password Checker</button>
          <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Password Cracker</button>
          <button className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">File Scanner</button>
          <button className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">Phishing Simulator</button>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Security Alerts</h2>
        <ul className="space-y-3">
          <li className="text-gray-700">🔔 Credential Leak Detected - Change passwords immediately</li>
          <li className="text-gray-700">🔔 Suspicious Login Attempt - Review access logs</li>
          <li className="text-gray-700">🔔 Update Available - Patch system vulnerabilities</li>
        </ul>
      </div>
    </div>
  );
};
export default ITTeamDashboard;