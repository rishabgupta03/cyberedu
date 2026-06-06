

import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import ITTeamDashboard from './pages/ITTeamDashboard';
import SecurityTools from './pages/SecurityTools';
import OptimizedPasswordCracker from './pages/OptimizedPasswordCracker';
import PasswordSecurity from './pages/PasswordSecurity'; // ✅ if located in /src/pages
import FileScanner from './pages/FileScanner'; // Import at top
import PhishingAwareness from './pages/PhishingAwareness';
import UserManagement from "./pages/UserManagement"; 
import PasswordReports from "./pages/PasswordReports"; 
import AuditLogs from "./pages/AuditLogs"; 
import CrackHistory from './pages/CrackHistory';




function LayoutWithHeaderFooter({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

function ProtectedRoute({ children, requiredRole }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role.toLowerCase() !== requiredRole.toLowerCase()) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes with Layout */}
          <Route path="/" element={
            <LayoutWithHeaderFooter>
              <Home />
            </LayoutWithHeaderFooter>
          } />

          <Route path="/admin-dashboard" element={
            <ProtectedRoute requiredRole="admin">
              <LayoutWithHeaderFooter>
                <AdminDashboard />
              </LayoutWithHeaderFooter>
            </ProtectedRoute>
          } />

          <Route path="/user-dashboard" element={
            <ProtectedRoute requiredRole="user">
              <LayoutWithHeaderFooter>
                <UserDashboard />
              </LayoutWithHeaderFooter>
            </ProtectedRoute>
          } />
 {/* ✅ New User Management Route */}
 <Route path="/user-management" element={
            <ProtectedRoute requiredRole="admin">
              <LayoutWithHeaderFooter>
                <UserManagement />
              </LayoutWithHeaderFooter>
            </ProtectedRoute>
          } />
          <Route path="/it-team-dashboard" element={
            <ProtectedRoute requiredRole="it">
              <LayoutWithHeaderFooter>
                <ITTeamDashboard />
              </LayoutWithHeaderFooter>
            </ProtectedRoute>
          } />

          {/* Security Tools Route */}
          <Route path="/security-tools" element={
            <ProtectedRoute>
              <LayoutWithHeaderFooter>
                <SecurityTools />
              </LayoutWithHeaderFooter>
            </ProtectedRoute>
          } />
          <Route path="/password-cracker" element={
            <ProtectedRoute>
              <LayoutWithHeaderFooter>
                <OptimizedPasswordCracker />
              </LayoutWithHeaderFooter>
            </ProtectedRoute>
          } />
          <Route path="/password-security" element={
            <ProtectedRoute>
              <LayoutWithHeaderFooter>
                <PasswordSecurity />
              </LayoutWithHeaderFooter>
            </ProtectedRoute>
          } />
          <Route path="/file-scanner" element={
            <ProtectedRoute>
              <LayoutWithHeaderFooter>
                <FileScanner />
              </LayoutWithHeaderFooter>
            </ProtectedRoute>
          } />
          <Route path="/phishing-simulation" element={
            <ProtectedRoute>
              <LayoutWithHeaderFooter>
                <PhishingAwareness />
              </LayoutWithHeaderFooter>
            </ProtectedRoute>
          } />
          <Route path="/password-reports" element={
            <ProtectedRoute>
              <LayoutWithHeaderFooter>
                <PasswordReports />
              </LayoutWithHeaderFooter>
            </ProtectedRoute>
          } />
<Route path="/audit-logs" element={
            <ProtectedRoute>
              <LayoutWithHeaderFooter>
                <AuditLogs />
              </LayoutWithHeaderFooter>
            </ProtectedRoute>
          } />

<Route path="/crack-history" element={<CrackHistory />} />

        </Routes>



      </Router>
    </AuthProvider>
  );
}

export default App;