import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../component/Sidebar";
import Topbar from "../component/Topbar";
import PackageViewModal from "../component/PackageViewModal";
import PackageEditModal from "../component/PackageEditModal";

import {
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
  Package,
} from "lucide-react";

import "../adminCss/ManagePackages.css";

function ManagePackages() {
  const navigate = useNavigate();
  const [packages, setPackages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const fetchPackages = async () => {
    try {
      const response = await fetch(
        "http://localhost/AlaukikToursAndTravels/backend/routes/package.php?action=list"
      );
      const data = await response.json();
      if (data.success) {
        setPackages(data.data || []);
      } else {
        console.error("Failed to fetch packages:", data.message);
      }
    } catch (err) {
      console.error("Error fetching packages:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleViewPackage = (pkg) => {
    setSelectedPackage(pkg);
    setShowViewModal(true);
  };

  const handleEditPackage = (pkg) => {
    setSelectedPackage(pkg);
    setShowEditModal(true);
  };

  const handleDeletePackage = async (id) => {
    if (!window.confirm("Are you sure you want to delete this travel package?")) {
      return;
    }

    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(
        `http://localhost/AlaukikToursAndTravels/backend/routes/package.php?action=delete&id=${id}`,
        {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`,
          },
        }
      );
      const data = await response.json();
      if (data.success) {
        alert("Package Deleted Successfully");
        fetchPackages();
      } else {
        alert(data.message || "Failed to delete package");
      }
    } catch (err) {
      console.error("Error deleting package:", err);
      alert("Server connection failed");
    }
  };

  const handleToggleStatus = async (pkg) => {
    const newStatus = pkg.status === "Active" ? "Inactive" : "Active";
    const formData = new FormData();
    formData.append("id", pkg.id);
    formData.append("status", newStatus);

    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(
        "http://localhost/AlaukikToursAndTravels/backend/routes/package.php?action=changeStatus",
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${token}`,
          },
          body: formData,
        }
      );
      const data = await response.json();
      if (data.success) {
        fetchPackages();
      } else {
        alert(data.message || "Failed to toggle status");
      }
    } catch (err) {
      console.error("Error toggling status:", err);
      alert("Server connection failed");
    }
  };

  // Filter packages based on search term
  const filteredPackages = packages.filter((pkg) => {
    const term = searchTerm.toLowerCase();
    return (
      (pkg.package_name && pkg.package_name.toLowerCase().includes(term)) ||
      (pkg.destination && pkg.destination.toLowerCase().includes(term)) ||
      (pkg.duration && pkg.duration.toLowerCase().includes(term))
    );
  });

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-main">
        <Topbar />

        <div className="packages-page">
          {/* Header */}
          <div className="packages-header">
            <div>
              <h1>Manage Packages</h1>
              <p>Create and manage travel packages.</p>
            </div>

            <button
              className="add-package-btn"
              onClick={() => navigate("/admin/add-package")}
            >
              <Plus size={18} />
              Add Package
            </button>
          </div>

          {/* Search */}
          <div className="package-toolbar">
            <div className="package-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search package..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Packages Grid */}
          {isLoading ? (
            <div className="loading-state" style={{ textAlign: "center", padding: "40px" }}>
              <p>Loading travel packages...</p>
            </div>
          ) : (
            <div className="packages-grid">
              {filteredPackages.length === 0 ? (
                <div
                  className="no-packages"
                  style={{
                    gridColumn: "1/-1",
                    textAlign: "center",
                    padding: "40px",
                    color: "var(--text-muted)",
                  }}
                >
                  No packages found.
                </div>
              ) : (
                filteredPackages.map((pkg) => {
                  return (
                    <div className="package-card" key={pkg.id}>
                      <div className="package-image-container" style={{ position: "relative", marginBottom: "16px" }}>
                        {pkg.image ? (
                          <img
                            src={`http://localhost/AlaukikToursAndTravels/backend/uploads/packages/${pkg.image}`}
                            alt={pkg.package_name}
                            style={{
                              width: "100%",
                              height: "150px",
                              objectFit: "cover",
                              borderRadius: "var(--radius-md)",
                            }}
                            onError={(e) => {
                              e.target.style.display = "none";
                              e.target.nextSibling.style.display = "flex";
                            }}
                          />
                        ) : null}
                        <div
                          className="package-icon"
                          style={{
                            display: pkg.image ? "none" : "flex",
                            width: "72px",
                            height: "72px",
                            margin: "0 auto",
                            borderRadius: "50%",
                            background: "var(--primary-light)",
                            color: "var(--primary)",
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        >
                          <Package size={40} />
                        </div>
                      </div>

                      <h3>{pkg.package_name}</h3>
                      <p>{pkg.duration} - {pkg.destination}</p>

                      <div className="package-price">
                        ₹{pkg.price}
                      </div>

                      <span
                        className={
                          pkg.status && pkg.status.toLowerCase() === "active"
                            ? "package-status active"
                            : "package-status inactive"
                        }
                        onClick={() => handleToggleStatus(pkg)}
                        style={{ cursor: "pointer" }}
                        title="Click to toggle status"
                      >
                        {pkg.status}
                      </span>

                      <div className="package-actions">
                        <button
                          className="view-btn"
                          onClick={() => handleViewPackage(pkg)}
                          title="View Details"
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          className="edit-btn"
                          onClick={() => handleEditPackage(pkg)}
                          title="Edit Package"
                        >
                          <Edit size={16} />
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDeletePackage(pkg.id)}
                          title="Delete Package"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      </div>

      <PackageViewModal
        packageData={selectedPackage}
        isOpen={showViewModal}
        onClose={() => setShowViewModal(false)}
      />

      <PackageEditModal
        packageData={selectedPackage}
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSuccess={fetchPackages}
      />
    </div>
  );
}

export default ManagePackages;
