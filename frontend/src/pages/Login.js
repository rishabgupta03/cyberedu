import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('User');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const roleMapping = {
  'User': 'User',
  'Admin': 'Admin',
  'IT Team': 'IT'
};

      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email: email.trim().toLowerCase(),
        password,
        role: roleMapping[role] || 'user'
      });

      login({
        username: response.data.username,
        email: response.data.email,
        role: response.data.role
      });

      const dashboardPath = `/${response.data.role.toLowerCase().replace(/\s+/g, '')}-dashboard`;
      navigate(dashboardPath);
    } catch (err) {
      if (err.response && err.response.status === 401) {
        alert('Invalid email, password, or role.');
      } else {
        alert('Login failed. Please try again.');
      }
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-gray-800 rounded-xl shadow-lg overflow-hidden flex">
        <div className="hidden md:block md:w-1/2 bg-gradient-to-br from-gray-800 to-gray-900 p-10 text-white">
          <h1 className="text-3xl font-bold mb-6">Welcome to Our Cybersecurity Platform</h1>
          <p className="mb-8 text-gray-300">Secure your organization with our advanced role-based cybersecurity management system.</p>
          <ul className="space-y-3 mb-10 text-gray-300">
            <li>✅ Real-time threat monitoring</li>
            <li>✅ Advanced security analytics</li>
            <li>✅ Role-based access control</li>
            <li>✅ Comprehensive audit logging</li>
          </ul>
          <p className="text-gray-400 italic">Secure your digital assets with confidence</p>
        </div>

        <div className="w-full md:w-1/2 p-10">
          <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-gray-400 mb-6">Sign in to your account</p>

          <div className="flex space-x-2 mb-6">
            {['User', 'Admin', 'IT Team'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`flex-1 py-2 rounded-md transition-colors ${
                  role === r ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-gray-300 mb-1">Email address</label>
              <input
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-1">Password</label>
              <div className="relative">
                <input
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white pr-10"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
                <span
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '🙈' : '👁️'}
                </span>
              </div>
            </div>

            <button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md transition-colors mt-6"
              type="submit"
            >
              Sign in
            </button>
          </form>

          <div className="text-center mt-6 text-gray-400">
            Don't have an account?{' '}
            <a href="/signup" className="text-blue-400 hover:underline">
              Sign up
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
