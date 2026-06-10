import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Car,
  CalendarCheck,
  Package,
  BarChart3,
  PlusCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
  ShieldCheck,
  User,
} from "lucide-react";

import logoImg from "../assets/aluakikwhitelogo.png";
import "../adminCss/Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(
    localStorage.getItem("sidebar-collapsed") === "true"
  );

  useEffect(() => {
    if (isCollapsed) {
      document.body.classList.add("sidebar-collapsed");
    } else {
      document.body.classList.remove("sidebar-collapsed");
    }
    localStorage.setItem("sidebar-collapsed", isCollapsed);
  }, [isCollapsed]);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    localStorage.removeItem("adminRole");
    navigate("/admin/login");
  };

  const isSuperAdmin = localStorage.getItem("adminRole") === "super_admin";

  return (
    <aside className="sidebar">

      <div>
        {/* Header containing Logo & Toggle Button */}
        <div className="sidebar-header">
          {!isCollapsed && (
            <div className="sidebar-logo">
              <img src={logoImg} alt="Alaukik Tour & Travels" className="logo-img" />
            </div>
          )}
          <button className="collapse-btn" onClick={toggleSidebar} title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}>
            {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        {/* Menu */}
        <div className="sidebar-menu">

          <NavLink to="/" className={({isActive}) => isActive ? "menu-item active" : "menu-item"}>
            <LayoutDashboard size={18}/>
            <span className="menu-text">Dashboard</span>
          </NavLink>

          {isSuperAdmin && (
            <NavLink to="/admin/management" className={({isActive}) => isActive ? "menu-item active" : "menu-item"}>
              <ShieldCheck size={18}/>
              <span className="menu-text">Admin Management</span>
            </NavLink>
          )}

          <NavLink to="/admin/users" className={({isActive}) => isActive ? "menu-item active" : "menu-item"}>
            <Users size={18}/>
            <span className="menu-text">Users</span>
          </NavLink>

          <NavLink to="/admin/vehicles" className={({isActive}) => isActive ? "menu-item active" : "menu-item"}>
            <Car size={18}/>
            <span className="menu-text">Vehicles</span>
          </NavLink>

          <NavLink to="/admin/bookings" className={({isActive}) => isActive ? "menu-item active" : "menu-item"}>
            <CalendarCheck size={18}/>
            <span className="menu-text">Bookings</span>
          </NavLink>

          <NavLink to="/admin/packages" className={({isActive}) => isActive ? "menu-item active" : "menu-item"}>
            <Package size={18}/>
            <span className="menu-text">Packages</span>
          </NavLink>


          <NavLink to="/admin/add-vehicle" className={({isActive}) => isActive ? "menu-item active" : "menu-item"}>
            <PlusCircle size={18}/>
            <span className="menu-text">Add Vehicle</span>
          </NavLink>

          <NavLink to="/admin/add-package" className={({isActive}) => isActive ? "menu-item active" : "menu-item"}>
            <PlusCircle size={18}/>
            <span className="menu-text">Add Package</span>
          </NavLink>

        </div>

      </div>

      {/* Bottom Section with Logout Button */}
      <div className="sidebar-bottom">
        {/* <NavLink to="/admin/profile" className={({isActive}) => isActive ? "menu-item active" : "menu-item"}>
          <User size={18}/>
          <span className="menu-text">Profile</span>
        </NavLink> */}
        <button className="logout-btn" onClick={handleLogout} title="Logout">
          <LogOut size={18} />
          {!isCollapsed && <span className="menu-text">Logout</span>}
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;