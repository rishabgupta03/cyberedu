
import React, { useState } from 'react';
import { FaCheck, FaTimes } from 'react-icons/fa';
import { FiSearch } from 'react-icons/fi';

const PhishingAwareness = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const faqs = [
    {
      question: 'What can be done to prevent phishing attacks?',
      answer: `There’s no single solution to stop phishing, but following best practices can greatly reduce risk. Key steps include understanding threats, maintaining updated systems, securing backups, deploying anti-phishing tools, promoting safe user behavior, and leveraging threat intelligence.`
    },
    {
      question: 'How do I phish my users?',
      answer: 'CyberEdu\'s free Phishing Security Test helps measure your organization\'s vulnerability to email-based social engineering attacks. It reinforces CyberEdu training by letting users practice identifying phishing attempts. Users receive a realistic phishing email with a link; clicking it redirects them to a landing page explaining the mistake. After the test, you receive a "Phish-Prone Percentage," showing the proportion of users who fell for the simulated attack.'
    },
    {
      question: 'What are some common phishing email types?',
      answer: 'This section will list common types like spear phishing, whaling, etc.'
    },
    {
      question: 'How does the Phishing Security Test work?',
      answer: 'This section will explain how the security test operates.'
    },
    {
      question: 'I just sent a Phishing Security Test, now what?',
      answer: 'This section will explain post-test steps.'
    },
    {
      question: 'Is mobile phishing getting worse?',
      answer: 'This section will explain the rise of mobile phishing threats.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const users = [
    { user: 'employee1@company.com', dept: 'Sales', opened: false, clicked: false, time: '-', risk: 'Low' },
    { user: 'employee2@company.com', dept: 'IT', opened: true, clicked: true, time: '-', risk: 'Low' },
    { user: 'employee3@company.com', dept: 'Sales', opened: false, clicked: false, time: '-', risk: 'Low' },
    { user: 'employee4@company.com', dept: 'Operations', opened: true, clicked: true, time: '11 min', risk: 'Medium' },
    { user: 'employee5@company.com', dept: 'Marketing', opened: false, clicked: false, time: '-', risk: 'Low' },
    { user: 'employee6@company.com', dept: 'Operations', opened: true, clicked: false, time: '-', risk: 'Low' },
    { user: 'employee7@company.com', dept: 'Executive', opened: true, clicked: false, time: '55 min', risk: 'Low' },
    { user: 'employee8@company.com', dept: 'HR', opened: false, clicked: false, time: '-', risk: 'Low' },
    { user: 'employee15@company.com', dept: 'Marketing', opened: true, clicked: true, time: '55 min', risk: 'Medium' }
  ];

  const filteredUsers = users.filter((u) =>
    u.user.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0f172a] text-white px-6 py-10 font-sans">
      <header className="mb-10">
        <h1 className="text-2xl font-semibold">PhishGuard</h1>
        <p className="text-gray-400 text-sm">Cybersecurity Training Platform</p>
      </header>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="bg-slate-800 p-6 rounded-lg">
          <p className="text-sm text-gray-400">Total Emails</p>
          <h2 className="text-3xl font-bold">15</h2>
          <p className="text-xs text-green-500 mt-1">+8% from previous</p>
        </div>
        <div className="bg-slate-800 p-6 rounded-lg">
          <p className="text-sm text-gray-400">Opened Emails</p>
          <h2 className="text-3xl font-bold">40%</h2>
        </div>
        <div className="bg-slate-800 p-6 rounded-lg">
          <p className="text-sm text-gray-400">Link Clicks</p>
          <h2 className="text-3xl font-bold">33%</h2>
        </div>
        <div className="bg-slate-800 p-6 rounded-lg">
          <p className="text-sm text-gray-400">Avg. Time to Click</p>
          <h2 className="text-3xl font-bold">44 min</h2>
        </div>
        <div className="bg-slate-800 p-6 rounded-lg md:col-span-2">
          <h3 className="text-lg font-bold mb-3">Send Phishing Simulation</h3>
          <form className="space-y-3">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="form-checkbox" />
              <span>Send to all internal emails</span>
            </label>
            <input type="email" placeholder="employee@company.com" className="w-full px-3 py-2 rounded bg-slate-700 text-white border border-slate-600" />
            <select className="w-full px-3 py-2 rounded bg-slate-700 text-white border border-slate-600">
              <option>Password Reset</option>
              <option>Fake Invoice</option>
              <option>Security Alert</option>
            </select>
            <button className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded text-white font-semibold">Send Phishing Email</button>
          </form>
        </div>
        <div className="bg-yellow-100 text-yellow-800 p-4 rounded-lg text-sm font-medium">
          <h4 className="font-bold mb-2">Top Common Mistakes</h4>
          <ul className="list-disc pl-5 space-y-1">
            <li>Entering credentials on suspicious websites</li>
            <li>Responding to sender using links without verification</li>
            <li>Not reporting suspicious email to IT</li>
            <li>Clicking links to download attachments</li>
            <li>Ignoring email domain mismatch</li>
          </ul>
        </div>
      </div>

      <section className="bg-slate-800 rounded-lg p-6 mb-12">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">User Activity</h2>
          <div className="relative w-64">
            <input
              type="text"
              placeholder="Search users..."
              className="w-full pl-10 pr-3 py-2 bg-slate-700 border border-slate-600 rounded"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <FiSearch className="absolute left-3 top-2.5 text-gray-400" />
          </div>
        </div>
        <div className="overflow-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-700">
              <tr>
                <th className="py-2 px-4 text-left">User</th>
                <th className="py-2 px-4 text-left">Department</th>
                <th className="py-2 px-4 text-left">Opened Email</th>
                <th className="py-2 px-4 text-left">Clicked Link</th>
                <th className="py-2 px-4 text-left">Response Time</th>
                <th className="py-2 px-4 text-left">Risk Level</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u, idx) => (
                <tr key={idx} className="border-b border-slate-700 hover:bg-slate-700">
                  <td className="py-2 px-4">{u.user}</td>
                  <td className="py-2 px-4">{u.dept}</td>
                  <td className="py-2 px-4">{u.opened ? <FaCheck className="text-green-400" /> : <FaTimes className="text-red-500" />}</td>
                  <td className="py-2 px-4">{u.clicked ? <FaCheck className="text-green-400" /> : <FaTimes className="text-red-500" />}</td>
                  <td className="py-2 px-4">{u.time}</td>
                  <td className="py-2 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      u.risk === 'Low' ? 'bg-green-700 text-green-100' :
                      u.risk === 'Medium' ? 'bg-yellow-600 text-yellow-100' :
                      'bg-red-600 text-red-100'
                    }`}>{u.risk}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="py-10">
        <h1 className="text-3xl font-bold text-center mb-10">Phishing FAQs</h1>
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="flex items-start space-x-4 cursor-pointer" onClick={() => toggleFAQ(index)}>
              <div className="flex-shrink-0">
                <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                  {openIndex === index ? '-' : '+'}
                </div>
              </div>
              <div>
                <h2 className="text-lg font-semibold mb-2">{faq.question}</h2>
                {openIndex === index && (
                  <p className="text-gray-300 whitespace-pre-line">{faq.answer}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default PhishingAwareness;
