import { Routes, Route, Navigate } from "react-router-dom";

import AdminDashboard from "./pages/AdminDashboard";
import ManageVehicles from "./pages/ManageVehicles";
import ManageBookings from "./pages/ManageBookings";
import ManageUsers from "./pages/ManageUsers";
import ManagePackages from "./pages/ManagePackages";
import AddVehicle from "./pages/AddVehicle";
import AddPackage from "./pages/AddPackage";
import AdminLogin from "./pages/AdminLogin";
import AdminManagement from "./pages/AdminManagement";
import AdminProfile from "./pages/AdminProfile";

// Protected Route Component to restrict access to authenticated admins only
function ProtectedRoute({ children, requireSuperAdmin = false }) {
  const token = localStorage.getItem("adminToken");
  const role = localStorage.getItem("adminRole");

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  if (requireSuperAdmin && role !== "super_admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/profile" element={<ProtectedRoute><AdminProfile /></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute><ManageUsers /></ProtectedRoute>} />
      <Route path="/admin/vehicles" element={<ProtectedRoute><ManageVehicles /></ProtectedRoute>} />
      <Route path="/admin/bookings" element={<ProtectedRoute><ManageBookings /></ProtectedRoute>} />
      <Route path="/admin/packages" element={<ProtectedRoute><ManagePackages /></ProtectedRoute>} />
      <Route path="/admin/management" element={<ProtectedRoute requireSuperAdmin={true}><AdminManagement /></ProtectedRoute>} />
      <Route path="/admin/add-vehicle" element={<ProtectedRoute><AddVehicle /></ProtectedRoute>} />
      <Route path="/admin/add-package" element={<ProtectedRoute><AddPackage /></ProtectedRoute>} />
      <Route path="/admin/login" element={<AdminLogin />} />
    </Routes>
  );
}

export default App;
