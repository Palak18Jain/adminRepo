import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../component/Sidebar";
import Topbar from "../component/Topbar";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  LogOut,
  AlertTriangle,
} from "lucide-react";

import "../adminCss/AdminProfile.css";

function AdminProfile() {
  const navigate = useNavigate();
  const [adminData, setAdminData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    address: "",
    status: "",
  });

  const [showDeactivateModal, setShowDeactivateModal] = useState(false);
  const [confirmDeactivate, setConfirmDeactivate] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("adminToken");
      if (!token) return;

      try {
        const response = await fetch("http://localhost/AlaukikToursAndTravels/backend/routes/admins.php?action=profile", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const data = await response.json();
        if (data.success && data.user) {
          setAdminData({
            name: data.user.name || "",
            email: data.user.email || "",
            phone: data.user.phone_no || "N/A",
            role: data.user.role || "",
            address: data.user.location || "N/A",
            status: data.user.status || "active",
          });
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    localStorage.removeItem("adminRole");
    navigate("/admin/login");
  };

  const handleDeactivate = () => {
    if (confirmDeactivate === "DEACTIVATE") {
      // Call API to deactivate account
      console.log("Account deactivated");
      // After successful deactivation, logout
      handleLogout();
    }
  };

  const getRoleLabel = (role) => {
    return role === "super_admin" ? "Super Admin" : "Admin";
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-main">
        <Topbar />

        <div className="dashboard-content">
          {/* Header */}
          <div className="profile-header">
            <div>
              <h1>Admin Profile</h1>
              <p>View and manage your profile information</p>
            </div>
          </div>

          {/* Main Profile Card */}
          <div className="profile-container">
            {/* Profile Info Section */}
            <div className="profile-card-section">
              <div className="profile-avatar-section">
                <div className="profile-avatar">
                  <User size={48} />
                </div>
                <div className="profile-status">
                  <div className={`status-badge ${adminData.status?.toLowerCase() === "active" ? "active" : "inactive"}`}>
                    <span className="status-dot"></span>
                    <span style={{ textTransform: "capitalize" }}>{adminData.status}</span>
                  </div>
                </div>
              </div>

              <div className="profile-basic-info">
                <h2>{adminData.name}</h2>
                <p className="role-badge">{getRoleLabel(adminData.role)}</p>
                <p className="profile-subtitle">Administrator Account</p>
              </div>
            </div>

            {/* Details Grid */}
            <div className="profile-details-section">
              <h3>Profile Details</h3>

              <div className="details-grid">
                {/* Email */}
                <div className="detail-item">
                  <div className="detail-icon">
                    <Mail size={20} />
                  </div>
                  <div className="detail-content">
                    <label>Email Address</label>
                    <p>{adminData.email}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="detail-item">
                  <div className="detail-icon">
                    <Phone size={20} />
                  </div>
                  <div className="detail-content">
                    <label>Phone Number</label>
                    <p>{adminData.phone}</p>
                  </div>
                </div>

                {/* Location */}
                <div className="detail-item">
                  <div className="detail-icon">
                    <MapPin size={20} />
                  </div>
                  <div className="detail-content">
                    <label>Location</label>
                    <p>{adminData.address}</p>
                  </div>
                </div>

                {/* Role */}
                <div className="detail-item">
                  <div className="detail-icon">
                    <Shield size={20} />
                  </div>
                  <div className="detail-content">
                    <label>Role</label>
                    <p>{getRoleLabel(adminData.role)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Section */}
            <div className="profile-actions-section">
              <h3>Account Settings</h3>

              <div className="actions-grid">
                {/* Logout */}
                <div className="action-card logout-card">
                  <div className="action-header">
                    <div className="action-icon">
                      <LogOut size={24} />
                    </div>
                    <h4>Logout</h4>
                  </div>
                  <p>Sign out from your account</p>
                  <button className="action-btn logout-btn" onClick={handleLogout}>
                    Logout Now
                  </button>
                </div>

                {/* Deactivate Account */}
                <div className="action-card deactivate-card">
                  <div className="action-header">
                    <div className="action-icon danger">
                      <AlertTriangle size={24} />
                    </div>
                    <h4>Deactivate Account</h4>
                  </div>
                  <p>Permanently deactivate your account</p>
                  <button
                    className="action-btn deactivate-btn"
                    onClick={() => setShowDeactivateModal(true)}
                  >
                    Deactivate Account
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deactivate Modal */}
      {showDeactivateModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header danger">
              <AlertTriangle size={32} />
              <h2>Deactivate Account</h2>
            </div>

            <div className="modal-body">
              <p className="warning-text">
                This action cannot be undone. Your account will be permanently
                deactivated. All your bookings and data will be archived.
              </p>

              <div className="confirmation-section">
                <label>
                  Type <strong>DEACTIVATE</strong> to confirm:
                </label>
                <input
                  type="text"
                  placeholder="DEACTIVATE"
                  value={confirmDeactivate}
                  onChange={(e) => setConfirmDeactivate(e.target.value)}
                  className="confirmation-input"
                />
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="btn-secondary"
                onClick={() => {
                  setShowDeactivateModal(false);
                  setConfirmDeactivate("");
                }}
              >
                Cancel
              </button>
              <button
                className={`btn-danger ${
                  confirmDeactivate === "DEACTIVATE" ? "enabled" : "disabled"
                }`}
                onClick={handleDeactivate}
                disabled={confirmDeactivate !== "DEACTIVATE"}
              >
                Deactivate Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminProfile;
