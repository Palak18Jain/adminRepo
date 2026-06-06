import { Routes, Route } from "react-router-dom";

import AdminDashboard from "./pages/AdminDashboard";
import ManageVehicles from "./pages/ManageVehicles";
import ManageBookings from "./pages/ManageBookings";
import ManageUsers from "./pages/ManageUsers";
import ManagePackages from "./pages/ManagePackages";
import AddVehicle from "./pages/AddVehicle";
import AddPackage from "./pages/AddPackage";
import AdminLogin from "./pages/AdminLogin";
import AdminManagement from "./pages/AdminManagement";

function App() {
  return (
    <Routes>

<Route path="/" element={<AdminDashboard />} />
<Route path="/admin/users" element={<ManageUsers />} />
<Route path="/admin/vehicles" element={<ManageVehicles />} />
<Route path="/admin/bookings" element={<ManageBookings />} />
<Route path="/admin/packages" element={<ManagePackages />} />
<Route path="/admin/management" element={<AdminManagement />} />
<Route path="/admin/add-vehicle" element={<AddVehicle />} />
<Route path="/admin/add-package" element={<AddPackage />} />
<Route path="/admin/login" element={<AdminLogin />} />

    </Routes>
  );
}

export default App;