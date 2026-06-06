

// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { FaPlus, FaSignOutAlt, FaTrash } from 'react-icons/fa';
// import { Link } from 'react-router-dom';

// const Sidebar = () => (
//   <div className="w-64 bg-[#111827] text-white flex flex-col min-h-screen p-4">
//     <h1 className="text-2xl font-bold mb-6 text-blue-400">SecureAdmin</h1>
//     <nav className="space-y-4">
//       <Link className="block hover:bg-gray-700 p-2 rounded" to="/admin-dashboard">Dashboard</Link>
//       <Link className="block hover:bg-gray-700 p-2 rounded" to="/user-management">User Management</Link>
//       <Link className="block hover:bg-gray-700 p-2 rounded" to="/password-reports">Password Reports</Link>
//       <Link className="block hover:bg-gray-700 p-2 rounded" to="/audit-logs">Audit Logs</Link>
//       <Link className="block hover:bg-gray-700 p-2 rounded" to="/settings">Settings</Link>
//     </nav>
//     <div className="mt-auto">
//       <button className="flex items-center text-red-400 hover:text-red-600 mt-10">
//         <FaSignOutAlt className="mr-2" /> Logout
//       </button>
//     </div>
//   </div>
// );

// const UserManagement = () => {
//   const [users, setUsers] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [newUser, setNewUser] = useState({
//     username: '',
//     surname: '',
//     email: '',
//     phone: '',
//     role: 'User',
//     password: '',
//     confirmPassword: ''
//   });

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//  // Fetch users
// const fetchUsers = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/api/users');
//       setUsers(res.data);
//     } catch (error) {
//       console.error('Failed to fetch users:', error);
//     }
//   };
//   const handleCreateUser = async () => {
//     try {
//       await axios.post('http://localhost:5000/api/users', newUser);
//       fetchUsers();
//       setIsModalOpen(false);
//     } catch (error) {
//       console.error('Failed to create user:', error);
//     }
//   };

//   const handleDeleteUser = async (id) => {
//     try {
//       await axios.delete(`http://localhost:5000/api/users/${id}`);
//       fetchUsers();
//     } catch (error) {
//       console.error('Failed to delete user:', error);
//     }
//   };

//   const filteredUsers = users.filter(user =>
//     (user.username + ' ' + user.surname).toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="flex bg-[#0f172a] min-h-screen text-white">
//       <Sidebar />
//       <div className="flex-1 p-6">
//         <h1 className="text-2xl font-bold mb-6">User Management</h1>

//         {/* Search and Create Button */}
//         <div className="flex justify-between items-center mb-6">
//           <input
//             type="text"
//             placeholder="Search users..."
//             className="w-1/3 px-4 py-2 rounded-md bg-[#1e293b] text-white border border-gray-600"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//           <button
//             onClick={() => setIsModalOpen(true)}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center"
//           >
//             <FaPlus className="mr-2" /> Create New User
//           </button>
//         </div>

//         {/* Users Table */}
//         <div className="overflow-x-auto rounded-lg bg-[#1e293b]">
//           <table className="min-w-full text-left">
//             <thead className="text-gray-400">
//               <tr>
//                 <th className="py-3 px-6">User</th>
//                 <th className="py-3 px-6">Email</th>
//                 <th className="py-3 px-6">Phone</th>
//                 <th className="py-3 px-6">Role</th>
//                 <th className="py-3 px-6">Created Date</th>
//                 <th className="py-3 px-6">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredUsers.map((user, index) => (
//                 <tr key={index} className="border-t border-gray-700 hover:bg-gray-800">
//                   <td className="py-3 px-6">{user.username} {user.surname}</td>
//                   <td className="py-3 px-6">{user.email}</td>
//                   <td className="py-3 px-6">{user.phone}</td>
//                   <td className="py-3 px-6">
//                     <span className={`px-2 py-1 rounded text-xs ${
//                       user.role === 'Admin' ? 'bg-red-500' : user.role === 'IT' ? 'bg-blue-500' : 'bg-green-500'
//                     }`}>{user.role}</span>
//                   </td>
//                   <td className="py-3 px-6">{new Date(user.createdAt).toLocaleDateString()}</td>
//                   <td className="py-3 px-6">
//                     <button onClick={() => handleDeleteUser(user._id)} className="text-red-400 hover:text-red-600">
//                       <FaTrash />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Create New User Modal */}
//         {isModalOpen && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//             <div className="bg-[#1e293b] p-8 rounded-lg w-96">
//               <h2 className="text-2xl font-bold mb-6">Create New User</h2>

//               <input
//                 type="text"
//                 placeholder="First Name"
//                 className="w-full mb-3 px-4 py-2 rounded bg-gray-800"
//                 value={newUser.username}
//                 onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
//               />
//               <input
//                 type="text"
//                 placeholder="Surname"
//                 className="w-full mb-3 px-4 py-2 rounded bg-gray-800"
//                 value={newUser.surname}
//                 onChange={(e) => setNewUser({ ...newUser, surname: e.target.value })}
//               />
//               <input
//                 type="email"
//                 placeholder="Email Address"
//                 className="w-full mb-3 px-4 py-2 rounded bg-gray-800"
//                 value={newUser.email}
//                 onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
//               />
//               <input
//                 type="text"
//                 placeholder="Phone Number"
//                 className="w-full mb-3 px-4 py-2 rounded bg-gray-800"
//                 value={newUser.phone}
//                 onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
//               />
//               <select
//                 className="w-full mb-3 px-4 py-2 rounded bg-gray-800"
//                 value={newUser.role}
//                 onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
//               >
//                 <option>User</option>
//                 <option>Admin</option>
//                 <option>IT</option>
//               </select>
//               <input
//                 type="password"
//                 placeholder="Password"
//                 className="w-full mb-3 px-4 py-2 rounded bg-gray-800"
//                 value={newUser.password}
//                 onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
//               />
//               <input
//                 type="password"
//                 placeholder="Confirm Password"
//                 className="w-full mb-6 px-4 py-2 rounded bg-gray-800"
//                 value={newUser.confirmPassword}
//                 onChange={(e) => setNewUser({ ...newUser, confirmPassword: e.target.value })}
//               />

//               <div className="flex justify-end space-x-4">
//                 <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-600 rounded">Cancel</button>
//                 <button onClick={handleCreateUser} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded">Create User</button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default UserManagement;


import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaPlus, FaTrash } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Sidebar = () => (
  <div className="w-64 bg-[#111827] text-white flex flex-col min-h-screen p-4">
    <h1 className="text-2xl font-bold mb-6 text-blue-400">SecureAdmin</h1>
    <nav className="space-y-4">
      <Link className="block hover:bg-gray-700 p-2 rounded" to="/admin-dashboard">Dashboard</Link>
      <Link className="block hover:bg-gray-700 p-2 rounded bg-gray-700" to="/user-management">User Management</Link>
      <Link className="block hover:bg-gray-700 p-2 rounded" to="/password-reports">Password Reports</Link>
      <Link className="block hover:bg-gray-700 p-2 rounded" to="/audit-logs">Audit Logs</Link>
      <Link className="block hover:bg-gray-700 p-2 rounded" to="/settings">Settings</Link>
    </nav>
  </div>
);

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    username: '',
    surname: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'User',
  });

  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/users');
      setUsers(res.data);
    } catch (error) {
      alert('Failed to fetch users.');
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreateUser = async () => {
    if (newUser.password !== newUser.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    try {
      await axios.post('http://localhost:5000/api/users', newUser);
      alert('User created successfully!');
      fetchUsers();
      setIsModalOpen(false);
      setNewUser({ username: '', surname: '', email: '', phone: '', password: '', confirmPassword: '', role: 'User' });
    } catch (error) {
      alert('Failed to create user.');
      console.error(error);
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/users/${id}`);
      alert('User deleted successfully!');
      fetchUsers();
    } catch (error) {
      alert('Failed to delete user.');
      console.error(error);
    }
  };

  const filteredUsers = users.filter(user =>
    (user.username + ' ' + user.surname).toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex bg-[#0f172a] min-h-screen text-white">
      <Sidebar />
      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6">User Management</h1>

        {/* Search and Create */}
        <div className="flex justify-between items-center mb-6">
          <input
            type="text"
            placeholder="Search users..."
            className="w-1/3 px-4 py-2 rounded-md bg-[#1e293b] text-white border border-gray-600"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center"
          >
            <FaPlus className="mr-2" /> Create New User
          </button>
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto rounded-lg bg-[#1e293b]">
          <table className="min-w-full text-left">
            <thead className="text-gray-400">
              <tr>
                <th className="py-3 px-6">Name</th>
                <th className="py-3 px-6">Email</th>
                <th className="py-3 px-6">Phone</th>
                <th className="py-3 px-6">Role</th>
                <th className="py-3 px-6">Created</th>
                <th className="py-3 px-6">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user, index) => (
                <tr key={index} className="border-t border-gray-700 hover:bg-gray-800">
                  <td className="py-3 px-6">{user.username} {user.surname}</td>
                  <td className="py-3 px-6">{user.email}</td>
                  <td className="py-3 px-6">{user.phone}</td>
                  <td className="py-3 px-6">
                    <span className={`px-2 py-1 rounded text-xs ${user.role === 'Admin' ? 'bg-red-500' : user.role === 'IT' ? 'bg-blue-500' : 'bg-green-500'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-6">{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td className="py-3 px-6">
                    <button onClick={() => handleDeleteUser(user._id)} className="text-red-400 hover:text-red-600">
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Create New User Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-[#1e293b] p-8 rounded-lg w-96">
              <h2 className="text-2xl font-bold mb-6">Create New User</h2>

              <input
                type="text"
                placeholder="First Name"
                className="w-full mb-3 px-4 py-2 rounded bg-gray-800"
                value={newUser.username}
                onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
              />
              <input
                type="text"
                placeholder="Surname"
                className="w-full mb-3 px-4 py-2 rounded bg-gray-800"
                value={newUser.surname}
                onChange={(e) => setNewUser({ ...newUser, surname: e.target.value })}
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full mb-3 px-4 py-2 rounded bg-gray-800"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              />
              <input
                type="text"
                placeholder="Phone Number"
                className="w-full mb-3 px-4 py-2 rounded bg-gray-800"
                value={newUser.phone}
                onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
              />
              <select
                className="w-full mb-3 px-4 py-2 rounded bg-gray-800"
                value={newUser.role}
                onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
              >
                <option>User</option>
                <option>Admin</option>
                <option>IT</option>
              </select>
              <input
                type="password"
                placeholder="Password"
                className="w-full mb-3 px-4 py-2 rounded bg-gray-800"
                value={newUser.password}
                onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
              />
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full mb-6 px-4 py-2 rounded bg-gray-800"
                value={newUser.confirmPassword}
                onChange={(e) => setNewUser({ ...newUser, confirmPassword: e.target.value })}
              />

              <div className="flex justify-end space-x-4">
                <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-600 rounded">Cancel</button>
                <button onClick={handleCreateUser} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded">Create</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default UserManagement;


