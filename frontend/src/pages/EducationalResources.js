import React, { useState } from 'react';
import { FaChevronDown, FaChevronRight, FaBook, FaSearch, FaFileAlt, FaFolder } from 'react-icons/fa';

const EducationalResources = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  const resources = [
    {
      title: "What is password cracking?",
      icon: <FaBook className="mr-2" />,
      content: "Password cracking is the process of using various techniques to discover passwords for unauthorized access to computer systems. In security contexts, ethical password cracking is used to test system security and identify weaknesses in password policies." 
    
    },
    {
      title: "Common Password Attack Types",
      icon: <FaSearch className="mr-2" />,
      content: (
        <div className="space-y-3">
          <div>
            <p className="font-bold">Dictionary Attacks</p>
            <p className="text-gray-600">
              These attacks use lists of common words, phrases, and known passwords. They're effective against passwords that use regular words or common substitutions.
            </p>
          </div>
          
          <div>
            <p className="font-bold">Brute Force Attacks</p>
            <p className="text-gray-600">
              Brute force attacks try every possible combination of characters until the correct password is found. They're slow but comprehensive.
            </p>
          </div>
          
          <div>
            <p className="font-bold">Hybrid Attacks</p>
            <p className="text-gray-600">
              These combine dictionary words with numbers, symbols, and other variations to crack passwords like "password123!" that use common patterns.
            </p>
          </div>
          
          <div>
            <p className="font-bold">Rainbow Table Attacks</p>
            <p className="text-gray-600">
              Rainbow tables are pre-computed tables for reversing cryptographic hash functions, used for cracking password hashes. They trade storage space for speed.
            </p>
          </div>
        </div>
      )
    },
    {
        title: "How to Create Strong Passwords",
        icon: <FaFileAlt className="mr-2" />,
        content: (
          <div className="space-y-3">
            <div>
              <p className="font-bold">Use Long Passwords</p>
              <p className="text-gray-600">
                Length is one of the most crucial factors. Use at least 12 characters, preferably 16 or more.
              </p>
            </div>
            
            <div>
              <p className="font-bold">Mix Character Types</p>
              <p className="text-gray-600">
                Combine uppercase letters, lowercase letters, numbers, and special characters.
              </p>
            </div>
            
            <div>
              <p className="font-bold">Avoid Predictable Patterns</p>
              <p className="text-gray-600">
                Don't use sequential characters (abc123), repeating characters (aaa111), or keyboard patterns (qwerty).
              </p>
            </div>
            
            <div>
              <p className="font-bold">Avoid Personal Information</p>
              <p className="text-gray-600">
                Don't use names, birthdays, or other personal information that might be easily guessed.
              </p>
            </div>
            
            <div>
              <p className="font-bold">Use Passphrases</p>
              <p className="text-gray-600">
                Consider using a phrase with random words, like "correct-horse-battery-staple", which is both memorable and secure.
              </p>
            </div>
          </div>
        )
      },
    {
      title: "Using Password Manager",
      icon: <FaFolder className="mr-2" />,
      content: (
        <div className="space-y-3">
          <p className="text-gray-600">
            Password managers are tools that securely store and manage your passwords. They can:
          </p>
          
          <ul className="list-disc pl-5 space-y-2 text-gray-600">
            <li>Generate strong, unique passwords for each website</li>
            <li>Automatically fill passwords in websites and apps</li>
            <li>Securely store all your passwords with strong encryption</li>
            <li>Alert you if any of your passwords have been compromised</li>
            <li>Sync across devices so you have access everywhere</li>
          </ul>
          
          <p className="text-gray-600">
            Popular options include 1Password, LastPass, Bitwarden, and Dashlane. Using a password manager is one of the most effective ways to improve your online security.
          </p>
        </div>
      )
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Educational Resources</h2>
      
      <div className="space-y-2">
        {resources.map((resource, index) => (
          <div key={index} className="border-b border-gray-100 last:border-0 pb-2 last:pb-0">
            <button
              onClick={() => toggleDropdown(index)}
              className="w-full flex items-center justify-between py-3 px-2 text-left hover:bg-gray-50 rounded-md transition-colors duration-200"
            >
              <div className="flex items-center">
                {resource.icon}
                <span className="font-medium text-gray-800">{resource.title}</span>
              </div>
              {activeDropdown === index ? (
                <FaChevronDown className="text-gray-500 transition-transform duration-200" />
              ) : (
                <FaChevronRight className="text-gray-500 transition-transform duration-200" />
              )}
            </button>
            
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                activeDropdown === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="px-6 py-3 text-gray-600 bg-gray-50 rounded-md mt-1 mb-2">
                {resource.content}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationalResources;