import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  Search,
  Settings,
  ChevronDown,
  Sun,
  Moon,
  User,
  LogOut,
} from "lucide-react";

import "../adminCss/Topbar.css";

function Topbar() {
  const [showSettings, setShowSettings] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [adminUser, setAdminUser] = useState({
    name: "Admin",
    role: "Administrator"
  });

  const [notifications, setNotifications] = useState([
    { id: 1, text: "New booking received for Hyundai Creta", time: "5 mins ago", isRead: false },
    { id: 2, text: "New user Rohit Sharma registered", time: "2 hours ago", isRead: false },
    { id: 3, text: "Payment of ₹2,500 approved", time: "5 hours ago", isRead: true },
  ]);

  const navigate = useNavigate();

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    localStorage.removeItem("adminRole");
    navigate("/admin/login");
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  const hasUnread = notifications.some(n => !n.isRead);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".settings-wrapper")) {
        setShowSettings(false);
      }
      if (!event.target.closest(".profile-wrapper")) {
        setShowProfileDropdown(false);
      }
      if (!event.target.closest(".notifications-wrapper")) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    // Read admin user from local storage
    const cachedUser = localStorage.getItem("adminUser");
    if (cachedUser) {
      try {
        const parsed = JSON.parse(cachedUser);
        setAdminUser({
          name: parsed.name || "Admin",
          role: parsed.role === "super_admin" ? "Super Admin" : "Administrator"
        });
      } catch (e) {
        console.error("Error parsing adminUser in Topbar:", e);
      }
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="topbar">

      <div className="topbar-left">

        <div className="welcome-section">
          <h2>Welcome back, {adminUser.name} 👋</h2>
          {/* <p>Welcome back, Admin 👋</p> */}
        </div>

        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search vehicles, bookings..."
          />
        </div>

      </div>

      <div className="topbar-right">

        <div className="notifications-wrapper">
          <button className={`icon-btn ${showNotifications ? "active" : ""}`} onClick={() => setShowNotifications(!showNotifications)}>
            <Bell size={20} />
            {hasUnread && <span className="notification-dot"></span>}
          </button>
          
          {showNotifications && (
            <div className="notifications-dropdown">
              <div className="dropdown-header">
                <h3>Notifications</h3>
                {hasUnread && <button onClick={markAllAsRead}>Mark all as read</button>}
              </div>
              <div className="notifications-list">
                {notifications.length === 0 ? (
                  <div className="empty-notifications">No notifications</div>
                ) : (
                  notifications.map((notification) => (
                    <div className={`notification-item ${notification.isRead ? "read" : "unread"}`} key={notification.id}>
                      <div className="notification-content">
                        <p>{notification.text}</p>
                        <span>{notification.time}</span>
                      </div>
                      {!notification.isRead && <span className="unread-dot"></span>}
                    </div>
                  ))
                )}
              </div>
              <div className="dropdown-footer">
                <button>View All Notifications</button>
              </div>
            </div>
          )}
        </div>

        <button className="icon-btn" onClick={toggleTheme} title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}>
          {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <div className="profile-wrapper">
          <div className={`profile-card ${showProfileDropdown ? "active" : ""}`} onClick={() => setShowProfileDropdown(!showProfileDropdown)}>
            <div className="profile-avatar-icon">
              <User size={24} />
            </div>
            <div className="profile-details">
              <h4>{adminUser.name}</h4>
              <p>{adminUser.role}</p>
            </div>
            <ChevronDown size={18} className={`chevron-icon ${showProfileDropdown ? "rotate" : ""}`} />
          </div>
          
          {showProfileDropdown && (
            <div className="profile-dropdown">
              <button className="dropdown-btn" onClick={() => navigate("/admin/profile")}>
                <User size={16} />
                <span>Admin Profile</span>
              </button>
              <button className="dropdown-btn logout" onClick={handleLogout}>
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>

      </div>

    </header>
  );
}

export default Topbar;