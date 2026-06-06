// // src/components/Navbar.js
// import { Link } from "react-router-dom";

// const Navbar = () => {
//   return (
//     <nav className="bg-gray-900 text-white p-4 flex justify-between">
//       <h1 className="text-xl font-bold">CyberEdu</h1>
//       <div className="space-x-4">
//         <Link to="/" className="hover:text-blue-400">Solutions</Link>
//         <Link to="/" className="hover:text-blue-400">Tutorials</Link>
//         <Link to="/" className="hover:text-blue-400">Resources</Link>
//       </div>
//       <div>
//         <Link to="/login" className="mr-4">Log In</Link>
//         <Link to="/signup" className="bg-blue-500 px-4 py-2 rounded">Sign Up</Link>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;




// src/components/Navbar.js
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex space-x-4">
          <Link to="/" className="hover:text-gray-300">Home</Link>
          {user && (
            <>
              <Link to={`/${user.role.toLowerCase()}-dashboard`} className="hover:text-gray-300">
                Dashboard
              </Link>
            </>
          )}
        </div>
        
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <span className="text-blue-300">Hello, {user.username}</span>
              <button 
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-gray-300">Login</Link>
              <Link to="/signup" className="hover:text-gray-300">Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;