import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../component/Sidebar";
import Topbar from "../component/Topbar";
import VehicleViewModal from "../component/VehicleViewModal";
import VehicleEditModal from "../component/VehicleEditModal";

import {
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
} from "lucide-react";

import "../adminCss/ManageVehicles.css";

function ManageVehicles() {
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedVehicle,
    setSelectedVehicle] =
    useState(null);

  const [showViewModal,
    setShowViewModal] =
    useState(false);

  const [showEditModal,
    setShowEditModal] =
    useState(false);

  const fetchVehicles = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch("http://localhost/AlaukikToursAndTravels/backend/routes/vehicle.php?action=list", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setVehicles(data.data || []);
      } else {
        console.error("Failed to fetch vehicles:", data.message);
      }
    } catch (err) {
      console.error("Error fetching vehicles:", err);
    } finally {
      setIsLoading(false);
    }
  };


  const handleViewVehicle =
    (vehicle) => {

      setSelectedVehicle(
        vehicle
      );

      setShowViewModal(true);

    };

  const handleEditVehicle =
    (vehicle) => {

      setSelectedVehicle(
        vehicle
      );

      setShowEditModal(true);

    };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleDeleteVehicle = async (id) => {
    if (!window.confirm("Are you sure you want to delete this vehicle?")) {
      return;
    }

    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(`http://localhost/AlaukikToursAndTravels/backend/routes/vehicle.php?action=delete&id=${id}`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        fetchVehicles();
      } else {
        alert(data.message || "Failed to delete vehicle");
      }
    } catch (err) {
      console.error("Error deleting vehicle:", err);
      alert("Server connection failed");
    }
  };

  // Filter vehicles based on search term
  const filteredVehicles = vehicles.filter((vehicle) => {
    const term = searchTerm.toLowerCase();
    return (
      (vehicle.vehicle_name && vehicle.vehicle_name.toLowerCase().includes(term)) ||
      (vehicle.brand && vehicle.brand.toLowerCase().includes(term)) ||
      (vehicle.vehicle_no && vehicle.vehicle_no.toLowerCase().includes(term)) ||
      (vehicle.vehicle_type && vehicle.vehicle_type.toLowerCase().includes(term))
    );
  });

  return (



    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-main">
        <Topbar />

        <div className="vehicles-page">
          {/* Header */}
          <div className="vehicles-header">
            <div>
              <h1>Manage Vehicles</h1>
              <p>View and manage all vehicles.</p>
            </div>

            <button
              className="add-vehicle-btn"
              onClick={() => navigate("/admin/add-vehicle")}
            >
              <Plus size={18} />
              Add Vehicle
            </button>
          </div>

          {/* Search */}
          <div className="vehicle-toolbar">
            <div className="vehicle-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search vehicle..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Vehicle Grid */}
          {isLoading ? (
            <div className="loading-state" style={{ textAlign: "center", padding: "40px" }}>
              <p>Loading vehicles...</p>
            </div>
          ) : (
            <div className="vehicle-grid">
              {filteredVehicles.length === 0 ? (
                <div className="no-vehicles" style={{ gridColumn: "1/-1", textAlign: "center", padding: "40px", color: "var(--text-muted)" }}>
                  No vehicles found.
                </div>
              ) : (
                filteredVehicles.map((vehicle) => {
                  const imageUrl = vehicle.image
                    ? `http://localhost/AlaukikToursAndTravels/backend/uploads/vehicles/${vehicle.image}`
                    : "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=500";

                  return (
                    <div className="vehicle-card" key={vehicle.id}>
                      <img src={imageUrl} alt={vehicle.vehicle_name} />

                      <div className="vehicle-info">
                        <h3>{vehicle.vehicle_name}</h3>
                        <p>{vehicle.vehicle_type} - {vehicle.brand}</p>

                        <div className="vehicle-meta">
                          <span className="price">₹{vehicle.price_per_day}/day</span>
                          <span className={`status ${vehicle.status === "Available" ? "available" : "booked"}`}>
                            {vehicle.status}
                          </span>
                        </div>

                        <div className="vehicle-actions">
                          <button
                            className="view-btn"
                            onClick={() =>
                              handleViewVehicle(vehicle)
                            }
                          >
                            <Eye size={16} />
                          </button>

                          <button
                            className="edit-btn"
                            onClick={() =>
                              handleEditVehicle(vehicle)
                            }
                          >
                            <Edit size={16} />
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => handleDeleteVehicle(vehicle.id)}
                            title="Delete Vehicle"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      </div>

      <VehicleViewModal
        vehicle={selectedVehicle}
        isOpen={showViewModal}
        onClose={() =>
          setShowViewModal(false)
        }
      />

      <VehicleEditModal
        vehicle={selectedVehicle}
        isOpen={showEditModal}
        onClose={() =>
          setShowEditModal(false)
        }
        onSuccess={fetchVehicles}
      />
    </div>
  );
}

export default ManageVehicles;