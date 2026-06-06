import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';


const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
 

  // Sample data - replace with actual API calls
  const modules = [
    {
      title: "Introduction to Cybersecurity",
      description: "Learn the fundamentals of cybersecurity and basic protection strategies.",
      duration: "2 hours",
      category: "Requirements",
      progress: "30% Complete"
    },
    {
      title: "Personal Management",
      description: "Learn best practices for creating and managing secure passwords.",
      duration: "14 hours",
      category: "Account Security",
      progress: "90% Complete"
    },
    {
      title: "Recognizing Phishing Attempts",
      description: "Develop skills to identify and avoid phishing emails and messages.",
      duration: "1.3 hours",
      category: "Read Security",
      progress: "83% Complete"
    }
  ];

  const simulations = [
    {
      type: "Email Attachment",
      date: "Mar 12, 2025",
      feedback: "Excellent work has correctly identified the suspicious attachment and reported it promptly."
    },
    {
      type: "Impersonation",
      date: "Feb 24, 2025",
      feedback: "This was a simulation of a COD implementation attack. Always verify unusual requests through a different communication channel."
    },
    {
      type: "Credential Harvesting",
      date: "Jan 15, 2025",
      feedback: "Good job recognizing the suspicious URL. These types of attacks try to steal your login credentials."
    }
  ];

  const securityAlerts = [
    {
      title: "Credential Leak Detected",
      description: "Your email was found in a recent data breach. Change your password immediately.",
      date: "Mar 16, 2025: 09:53 PM"
    },
    {
      title: "Suspicious Login Attempt",
      description: "Multiple failed login attempts detected from an unrecognized location.",
      date: "Mar 15, 2025: 09:42 AM"
    },
    {
      title: "Software Update Available",
      description: "Security update available for your operating system. Update to patch vulnerabilities.",
      date: "Mar 10, 2025: 11:20 AM"
    }
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Left Sidebar - Fixed with gradient background */}
      <div className="w-64 bg-gradient-to-br from-gray-800 to-gray-900 text-white flex-shrink-0 sticky top-0 h-screen overflow-y-auto">
        <div className="p-4 border-b border-gray-700 sticky top-0 bg-gradient-to-br from-gray-800 to-gray-900 z-10">
          <h1 className="text-xl font-bold">Workplace</h1>
        </div>
        <nav className="p-4">
          <ul className="space-y-2">
            <li>
              <button className="w-full text-left px-4 py-2 bg-blue-600 text-white rounded-md font-medium">
                Dashboard
              </button>
            </li>
            <li>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded-md text-gray-200">
              
                Learning Center
              </button>
            </li>
            <li>
              {/* <button className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded-md text-gray-200">
                
                Security Tools
              </button> */}
              <button 
  className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded-md text-gray-200"
  onClick={() => navigate('/security-tools')}
>
  Security Tools
</button>
            </li>
            <li>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded-md text-gray-200">
                Certifications
              </button>
            </li>
            <li>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded-md text-gray-200">
                Threat Alerts
              </button>
            </li>
            <li>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded-md text-gray-200">
                Profile & Settings
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-800">
              Welcome back, {user?.username || "Alex Johnson"}!
            </h1>
            <p className="text-gray-600">
              Your overall security training progress is at <span className="font-semibold">72%</span>. Keep up the good work!
            </p>
          </div>

          {/* Alert Section */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
            <div className="flex items-start">
              <div className="flex-shrink-0 pt-0.5">
                <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-800">
                  Critical Security Alert
                </h3>
                <p className="text-sm text-yellow-700">
                  You have earned official security alerts that require your attention.
                </p>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Completed Modules</h3>
              <p className="text-2xl font-bold text-gray-800">1 / 5</p>
              <p className="text-xs text-gray-500 mt-1">Phishing Tests Passed 2 / 4</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Security Scores</h3>
              <p className="text-2xl font-bold text-gray-800">82/100</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Improvement</h3>
              <p className="text-2xl font-bold text-gray-800">15%</p>
              <p className="text-xs text-gray-500 mt-1">in test set 20 days</p>
            </div>
          </div>

          {/* Learning Modules Section */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Learning Modules</h2>
            <div className="space-y-4">
              {modules.map((module, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <h3 className="font-medium text-gray-800">{module.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{module.description}</p>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-xs text-gray-500">{module.duration}</span>
                    <div>
                      <span className="text-xs text-gray-500 mr-2">{module.category}</span>
                      <span className="text-xs font-medium text-blue-600">{module.progress}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Phishing Simulations Section */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Phishing Simulations</h2>
            <div className="space-y-4">
              {simulations.map((sim, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium text-gray-800">{sim.type}</h3>
                    <span className="text-xs text-gray-500">{sim.date}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{sim.feedback}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Security Alerts Section */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Security Alerts</h2>
            <div className="space-y-4">
              {securityAlerts.map((alert, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <h3 className="font-medium text-gray-800">{alert.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{alert.description}</p>
                  <p className="text-xs text-gray-500 mt-2">{alert.date}</p>
                </div>
              ))}
            </div>
            
            {/* Office Section */}
            <div className="mt-6 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-medium text-gray-800 mb-2">Office</h3>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">Male in Send</span>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">Type</span>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">View Details</span>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">Website</span>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">Name in Send</span>
              </div>
            </div>
            
            {/* View All Alerts Button */}
            <div className="mt-4 text-center">
              <button className="text-blue-600 hover:text-blue-800 font-medium">
                View All Alerts
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;