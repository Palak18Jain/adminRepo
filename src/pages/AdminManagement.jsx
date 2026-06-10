import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../component/Sidebar";
import Topbar from "../component/Topbar";
import { Search, UserPlus, Trash2, Power, PowerOff, ShieldAlert, X } from "lucide-react";
import "../adminCss/AdminManagement.css";

function AdminManagement() {
  const navigate = useNavigate();
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [admins, setAdmins] = useState([]);

  // Search filter
  const [searchTerm, setSearchTerm] = useState("");
  const filteredAdmins = admins.filter(admin =>
    admin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    admin.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Modal form states
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [location, setLocation] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("active");
  const [error, setError] = useState("");

  const fetchAdmins = async () => {
    const token = localStorage.getItem("adminToken");
    try {
      const response = await fetch("http://localhost/AlaukikToursAndTravels/backend/routes/admins.php?action=list", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setAdmins(data.admins);
      } else {
        console.error("Fetch Admins Error:", data.message);
      }
    } catch (err) {
      console.error("Fetch Admins Error:", err);
    }
  };

  // Access control check and initial fetch
  useEffect(() => {
    const role = localStorage.getItem("adminRole");
    if (role !== "super_admin") {
      navigate("/");
    } else {
      setIsSuperAdmin(true);
      setIsLoading(false);
      fetchAdmins();
    }
  }, [navigate]);

  const handleToggleStatus = async (id, currentStatus) => {
    const token = localStorage.getItem("adminToken");
    const newStatus = currentStatus === "active" ? "inactive" : "active";

    try {
      const response = await fetch("http://localhost/AlaukikToursAndTravels/backend/routes/admins.php?action=toggle-status", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ id, status: newStatus })
      });
      const data = await response.json();
      if (data.success) {
        fetchAdmins();
      } else {
        alert(data.message || "Failed to update status.");
      }
    } catch (err) {
      console.error("Toggle Status Error:", err);
      alert("Failed to connect to server.");
    }
  };

  const handleDeleteAdmin = async (id) => {
    if (!window.confirm("Are you sure you want to delete this admin?")) {
      return;
    }

    const token = localStorage.getItem("adminToken");
    try {
      const response = await fetch("http://localhost/AlaukikToursAndTravels/backend/routes/admins.php?action=delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ id })
      });
      const data = await response.json();
      if (data.success) {
        fetchAdmins();
      } else {
        alert(data.message || "Failed to delete account.");
      }
    } catch (err) {
      console.error("Delete Error:", err);
      alert("Failed to connect to server.");
    }
  };

  const handleAddAdminSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !phoneNo.trim() || !location.trim() || !password.trim()) {
      setError("All fields are required.");
      return;
    }

    const token = localStorage.getItem("adminToken");
    try {
      const response = await fetch("http://localhost/AlaukikToursAndTravels/backend/routes/admins.php?action=create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone_no: phoneNo.trim(),
          location: location.trim(),
          password: password.trim(),
          status
        })
      });

      const data = await response.json();
      if (data.success) {
        setShowModal(false);
        fetchAdmins();
        // Reset Form
        setName("");
        setEmail("");
        setPhoneNo("");
        setLocation("");
        setPassword("");
        setStatus("active");
      } else {
        setError(data.message || "Failed to create administrator account.");
      }
    } catch (err) {
      console.error("Create Admin Error:", err);
      setError("Server connection failed.");
    }
  };

  if (isLoading || !isSuperAdmin) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <p>Checking permissions...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <Topbar />

        <div className="admin-mgmt-page">
          {/* Header */}
          <div className="mgmt-header">
            <div>
              <h1>Admin Management</h1>
              <p>Create, manage, and toggle status of system administrators.</p>
            </div>
            <button className="add-admin-btn" onClick={() => { setError(""); setShowModal(true); }}>
              <UserPlus size={18} />
              Add Admin
            </button>
          </div>

          {/* Toolbar */}
          <div className="mgmt-toolbar">
            <div className="mgmt-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search admins by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* List Card */}
          <div className="mgmt-table-card">
            <table>
              <thead>
                <tr>
                  <th>Admin Details</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Location</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAdmins.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center", padding: "30px", color: "var(--text-muted)" }}>
                      No administrator accounts found.
                    </td>
                  </tr>
                ) : (
                  filteredAdmins.map((admin) => (
                    <tr key={admin.id}>
                      <td>
                        <div className="admin-info">
                          <div className="admin-avatar">
                            {admin.name.charAt(0).toUpperCase()}
                          </div>
                          <strong>{admin.name}</strong>
                        </div>
                      </td>
                      <td>{admin.email}</td>
                      <td>{admin.phone_no}</td>
                      <td>{admin.location || "N/A"}</td>
                      <td>
                        <span style={{ textTransform: "capitalize", fontWeight: "600" }}>{admin.role === 'super_admin' ? 'Super Admin' : 'Admin'}</span>
                      </td>
                      <td>
                        <span className={`status ${admin.status}`}>
                          {admin.status === "active" ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="status-btn"
                            onClick={() => handleToggleStatus(admin.id, admin.status)}
                            title={admin.status === "active" ? "Deactivate" : "Activate"}
                          >
                            {admin.status === "active" ? <PowerOff size={16} /> : <Power size={16} />}
                          </button>
                          <button
                            className="delete-btn"
                            onClick={() => handleDeleteAdmin(admin.id)}
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Admin Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Add New Administrator</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddAdminSubmit}>
              <div className="modal-body">
                {error && (
                  <div className="modal-error">
                    <ShieldAlert size={16} />
                    <span>{error}</span>
                  </div>
                )}

                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Enter name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="admin@alaukik.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Enter phone number"
                      value={phoneNo}
                      onChange={(e) => setPhoneNo(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label>Location</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Enter location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Password</label>
                    <input
                      type="password"
                      className="form-input"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label>Account Status</label>
                    <select
                      className="form-select"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                  <div >
                    <div className="modal-actions">
                      <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>
                        Cancel
                      </button>
                      <button type="submit" className="submit-btn">
                        Add Admin
                      </button>
                    </div>
                  </div>
                </div>
              </div>


            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminManagement;
