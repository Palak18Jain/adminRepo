import React from "react";
import Sidebar from "../component/Sidebar";
import Topbar from "../component/Topbar";

import {
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
} from "lucide-react";

import "../adminCss/ManageVehicles.css";

function ManageVehicles() {

  const vehicles = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=500",
      name: "Hyundai Creta",
      type: "SUV",
      price: "₹2500/day",
      status: "Available",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500",
      name: "Royal Enfield",
      type: "Bike",
      price: "₹1200/day",
      status: "Booked",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500",
      name: "Activa 6G",
      type: "Scooter",
      price: "₹700/day",
      status: "Available",
    },
  ];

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
              <p>
                View and manage all vehicles.
              </p>
            </div>

            <button className="add-vehicle-btn">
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
              />

            </div>

          </div>

          {/* Vehicle Grid */}

          <div className="vehicle-grid">

            {vehicles.map((vehicle) => (

              <div
                className="vehicle-card"
                key={vehicle.id}
              >

                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                />

                <div className="vehicle-info">

                  <h3>{vehicle.name}</h3>

                  <p>{vehicle.type}</p>

                  <div className="vehicle-meta">

                    <span className="price">
                      {vehicle.price}
                    </span>

                    <span
                      className={
                        vehicle.status === "Available"
                          ? "available"
                          : "booked"
                      }
                    >
                      {vehicle.status}
                    </span>

                  </div>

                  <div className="vehicle-actions">

                    <button className="view-btn">
                      <Eye size={16} />
                    </button>

                    <button className="edit-btn">
                      <Edit size={16} />
                    </button>

                    <button className="delete-btn">
                      <Trash2 size={16} />
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default ManageVehicles;