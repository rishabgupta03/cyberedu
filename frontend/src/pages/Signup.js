import React, { useState } from 'react';
import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [formData, setFormData] = useState({
    username: '',
    surname: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'User',
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRoleSelect = (selectedRole) => {
    setFormData((prev) => ({ ...prev, role: selectedRole }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        ...formData,
        role: formData.role === 'IT Team' ? 'IT' : formData.role,
      };

      const response = await axios.post('http://localhost:5000/api/auth/signup', payload);
      alert(response.data.message || 'Signup successful!');
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.response?.data?.error || 'Signup failed';
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-gray-800 rounded-xl shadow-lg overflow-hidden flex">
        {/* Left side - Information */}
        <div className="hidden md:block md:w-1/2 bg-gradient-to-br from-gray-800 to-gray-900 p-10 text-white">
          <h1 className="text-3xl font-bold mb-6">Join Our Cybersecurity Platform</h1>
          <p className="mb-8 text-gray-300">
            Enhance your organization's security posture with our advanced role-based cybersecurity management system.
          </p>
          <ul className="space-y-3 mb-10">
            <li className="flex items-center text-gray-300">✅ Real-time threat monitoring</li>
            <li className="flex items-center text-gray-300">✅ Advanced phishing simulations</li>
            <li className="flex items-center text-gray-300">✅ Comprehensive security training</li>
            <li className="flex items-center text-gray-300">✅ Automated compliance reporting</li>
          </ul>
          <p className="text-gray-400 italic">Join us in making cybersecurity easier</p>
        </div>

        {/* Right side - Form */}
        <div className="w-full md:w-1/2 p-10">
          {/* Role Selection */}
          <div className="flex space-x-2 mb-6">
            {['User', 'Admin', 'IT'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleRoleSelect(r)}
                className={`flex-1 py-2 rounded-md transition-colors ${
                  formData.role === r ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-1">First Name</label>
                <input
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white"
                  type="text"
                  name="username"
                  placeholder="First Name"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-1">Last Name</label>
                <input
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white"
                  type="text"
                  name="surname"
                  placeholder="Last Name"
                  value={formData.surname}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 mb-1">Email address</label>
              <input
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white"
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-1">Phone number</label>
              <input
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white"
                type="tel"
                name="phone"
                placeholder="Phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-1">Password</label>
              <div className="relative">
                <input
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white pr-10"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <span
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '🙈' : '👁️'}
                </span>
              </div>
              <ul className="text-sm mt-2 text-gray-400 list-disc pl-5">
                <li>At least 12 characters</li>
                <li>Includes uppercase, lowercase, number, and symbol</li>
                <li>No commonly used or reused passwords</li>
              </ul>
            </div>

            <div>
              <label className="block text-gray-300 mb-1">Confirm Password</label>
              <div className="relative">
                <input
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white pr-10"
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
                <span
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? '🙈' : '👁️'}
                </span>
              </div>
            </div>

            <button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md transition-colors mt-6"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="text-center mt-6 text-gray-400">
            Already have an account?{' '}
            <a href="/" className="text-blue-400 hover:underline">
              Sign in
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
