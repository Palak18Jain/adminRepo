import React from "react";
import Sidebar from "../component/Sidebar";
import Topbar from "../component/Topbar";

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

  const packages = [
    {
      id: 1,
      title: "Weekend Escape",
      duration: "2 Days / 1 Night",
      price: "₹4,999",
      status: "Active",
    },
    {
      id: 2,
      title: "Family Vacation",
      duration: "5 Days / 4 Nights",
      price: "₹14,999",
      status: "Active",
    },
    {
      id: 3,
      title: "Adventure Trip",
      duration: "3 Days / 2 Nights",
      price: "₹8,499",
      status: "Inactive",
    },
    {
      id: 4,
      title: "Luxury Tour",
      duration: "7 Days / 6 Nights",
      price: "₹29,999",
      status: "Active",
    },
  ];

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
              <p>
                Create and manage travel packages.
              </p>
            </div>

            <button className="add-package-btn">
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
              />

            </div>

          </div>

          {/* Packages Grid */}

          <div className="packages-grid">

            {packages.map((pkg) => (

              <div
                className="package-card"
                key={pkg.id}
              >

                <div className="package-icon">
                  <Package size={40} />
                </div>

                <h3>{pkg.title}</h3>

                <p>{pkg.duration}</p>

                <div className="package-price">
                  {pkg.price}
                </div>

                <span
                  className={
                    pkg.status === "Active"
                      ? "package-status active"
                      : "package-status inactive"
                  }
                >
                  {pkg.status}
                </span>

                <div className="package-actions">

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

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default ManagePackages;