

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaKey, FaLock, FaArrowLeft, FaEye, FaEyeSlash } from 'react-icons/fa';
import axios from 'axios';
import EducationalResources from './EducationalResources';
import { useAuth } from '../context/AuthContext'; // 👈 Add this with other imports


const OptimizedPasswordCracker = () => {
    const navigate = useNavigate();
    const { user } = useAuth(); // 👈 Place this at the top of the function component
    console.log("Logged in user:", user); // 👈 should show email

    const [password, setPassword] = useState('');
    const [method, setMethod] = useState('Dictionary Attack');
    const [javaOutput, setJavaOutput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    

    const analyzePassword = async () => {
        if (!password) return;
        setIsLoading(true);
        setJavaOutput('');

        try {
            const response = await axios.post('http://localhost:5000/api/cracker/crack', {
                username: user?.email || 'guest',
                password,
                method: method === 'Dictionary Attack' ? 'dictionary' : 'brute'
            });
            setJavaOutput(response.data.output);
        } catch (error) {
            setJavaOutput('Failed to run password cracker: ' + error.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            <div className="w-64 bg-gradient-to-br from-gray-800 to-gray-900 text-white flex-shrink-0 sticky top-0 h-screen overflow-y-auto">
                <div className="p-4 border-b border-gray-700 bg-gradient-to-br from-gray-800 to-gray-900 z-10">
                    <h1 className="text-xl font-bold">Workplace</h1>
                </div>
                <nav className="p-4">
                    <ul className="space-y-2">
                        <li>
                            <button className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded-md text-gray-200" onClick={() => navigate('/dashboard')}>
                                Dashboard
                            </button>
                        </li>
                        <li>
                            <button className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded-md text-gray-200">Learning Center</button>
                        </li>
                        <li>
                            <button className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded-md text-gray-200" onClick={() => navigate('/security-tools')}>
                                Security Tools
                            </button>
                        </li>
                        <li>
                            <button className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded-md text-gray-200">Certifications</button>
                        </li>
                    </ul>
                </nav>
            </div>

            <div className="flex-1 overflow-auto p-8">
                <button onClick={() => navigate('/security-tools')} className="flex items-center text-blue-600 mb-6">
                    <FaArrowLeft className="mr-2" /> Back to Security Tools
                </button>

                <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl font-bold text-gray-800 mb-6">Password Analysis Tool</h1>

                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                            <FaKey className="mr-2 text-blue-600" /> Password
                        </h2>

                        <div className="relative mb-2">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter a password to analyze..."
                                className="w-full p-3 border border-gray-300 rounded-md pr-10"
                            />
                            <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-gray-500 hover:text-gray-700">
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>

                        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                            <FaLock className="mr-2 text-blue-600" /> Cracking Method
                        </h2>
                        <select
                            value={method}
                            onChange={(e) => setMethod(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-md mb-6"
                        >
                            <option value="Dictionary Attack">Dictionary Attack</option>
                            <option value="Brute Force Attack">Brute Force Attack</option>
                        </select>

                        <button
                            onClick={analyzePassword}
                            disabled={!password || isLoading}
                            className={`w-full py-3 px-4 rounded-md text-white font-medium ${!password || isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                        >
                            {isLoading ? 'Analyzing...' : 'Analyze Password'}
                        </button>
                    </div>

                    {javaOutput && (
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
                            <h2 className="text-lg font-semibold text-gray-800 mb-4">Password Cracking Output</h2>
                            <div className="bg-gray-100 p-4 rounded font-mono whitespace-pre-wrap">
                                {javaOutput.split('\n').map((line, i) => <div key={i}>{line}</div>)}
                            </div>
                        </div>
                    )}

                    <EducationalResources />
                </div>
            </div>
        </div>
    );
};

export default OptimizedPasswordCracker;
