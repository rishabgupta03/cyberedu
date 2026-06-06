import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 

  FaKey, 
  FaFileUpload, 
  FaFish,
  FaLock,

} from 'react-icons/fa';

const SecurityTools = () => {
  const navigate = useNavigate();

  const tools = [
    {
      title: "Optimized Password Cracker",
      description: "Demonstrate password cracking techniques",
      icon: <FaKey className="text-3xl mb-2 text-blue-600" />,
      route: "/password-cracker"
    },
    {
      title: "Password Strength Checker",
      description: "Evaluate strength of your passwords",
      icon: <FaLock className="text-3xl mb-2 text-blue-600" />,
      route: "/password-security"
    },
    {
      title: "File Scanner",
      description: "Scan files for potential malware",
      icon: <FaFileUpload className="text-3xl mb-2 text-blue-600" />,
      route: "/file-scanner"
    },
    {
      title: "Phishing Awareness Simulation",
      description: "Test phishing recognition ability",
      icon: <FaFish className="text-3xl mb-2 text-blue-600" />,
      route: "/phishing-simulation"
    }
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
        
      {/* Left Sidebar */}
      <div className="w-64 bg-gradient-to-br from-gray-800 to-gray-900 text-white flex-shrink-0 sticky top-0 h-screen overflow-y-auto">
        <div className="p-4 border-b border-gray-700 sticky top-0 bg-gradient-to-br from-gray-800 to-gray-900 z-10">
          <h1 className="text-xl font-bold">Workplace</h1>
        </div>
        <nav className="p-4">
          <ul className="space-y-2">
            <li>
              <button 
                className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded-md text-gray-200"
                onClick={() => navigate('/dashboard')}
              >
                Dashboard
              </button>
            </li>
            <li>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded-md text-gray-200">
                Learning Center
              </button>
            </li>
            <li>
              <button className="w-full text-left px-4 py-2 bg-blue-600 text-white rounded-md font-medium">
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
      <div className="flex-1 overflow-auto p-8">
       

        {/* Header with blue background */}
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6 rounded">
          <h1 className="text-2xl font-bold text-gray-800">Security Tools</h1>
          <p className="text-gray-600">Use these tools to assess and improve your security posture.</p>
        </div>

        {/* Advanced Tools - 4 in a row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {tools.map((tool, index) => (
            <div 
              key={index}
              onClick={() => navigate(tool.route)}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer flex flex-col items-center text-center"
            >
              {tool.icon}
              <h2 className="text-lg font-semibold text-gray-800 mb-2">{tool.title}</h2>
              <p className="text-gray-600 mb-4">{tool.description}</p>
            </div>
          ))}
        </div>

        {/* Security Best Practices */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Security Best Practices</h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-800 mb-2">Password Security</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-600">
                <li>Use a unique password for each account</li>
                <li>Click a password with at least 12 characters</li>
                <li>Use a password manager to store credentials securely</li>
                <li>Stable two-factor authentication wherever possible</li>
              </ul>
            </div>
            
            <div className="border-t border-gray-200 pt-4">
              <h3 className="font-medium text-gray-800 mb-2">Email Safety</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-600">
                <li>Never click or suspicious links or attachments</li>
                <li>Verify sender addresses carefully</li>
                <li>Be cautious about sharing sensitive information</li>
                <li>Append phishing attempts to your IT department</li>
              </ul>
            </div>
            
            <div className="border-t border-gray-200 pt-4">
              <h3 className="font-medium text-gray-800 mb-2">Device Security</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-600">
                <li>Keep your operating system and software updated</li>
                <li>Use antivirus/anti-malware protection</li>
                <li>Strongly sensitive data</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityTools;