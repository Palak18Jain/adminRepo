import React from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../component/Sidebar";
import Topbar from "../component/Topbar";
import DashboardCard from "../component/DashboardCard";

import {
  Car,
  Users,
  CalendarCheck,
  IndianRupee,
  UserPlus,
  CreditCard,
} from "lucide-react";

import "../adminCss/AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-layout">

      <Sidebar />

      <div className="dashboard-main">

        <Topbar />

        <div className="dashboard-content">

          {/* Header */}

          <div className="dashboard-header">

            <div>
              <h1>Welcome Back, Palak 👋</h1>
              <p>
                Here's what's happening in your rental business today.
              </p>
            </div>

            <div className="header-buttons">

              <button className="outline-btn">
                Export Report
              </button>

              <button className="primary-btn" onClick={() => navigate("/admin/add-vehicle")}>
                + Add Vehicle
              </button>

              <button className="primary-btn" onClick={() => navigate("/admin/add-package")}>
                + Add Package
              </button>

            </div>

          </div>

          {/* Stats Cards */}

          <div className="cards-grid">

            <DashboardCard
              title="Revenue"
              value="₹2.5L"
              icon={<IndianRupee size={28} />}
            />

            <DashboardCard
              title="Users"
              value="1245"
              icon={<Users size={28} />}
            />

            <DashboardCard
              title="Vehicles"
              value="125"
              icon={<Car size={28} />}
            />

            <DashboardCard
              title="Bookings"
              value="856"
              icon={<CalendarCheck size={28} />}
            />

          </div>

          {/* Tables and Booking Statistics */}

          <div className="tables-grid">

            <div className="recent-bookings">

              <div className="section-header">
                <h3>Recent Bookings</h3>
                <button>View All</button>
              </div>

              <table>

                <thead>
                  <tr>
                    <th>User</th>
                    <th>Vehicle</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  <tr>
                    <td>Palak Jain</td>
                    <td>Hyundai Creta</td>
                    <td>10 Aug</td>
                    <td>
                      <span className="status confirmed">
                        Confirmed
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td>Rohit Sharma</td>
                    <td>Royal Enfield</td>
                    <td>12 Aug</td>
                    <td>
                      <span className="status pending">
                        Pending
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td>Aman Gupta</td>
                    <td>Activa 6G</td>
                    <td>14 Aug</td>
                    <td>
                      <span className="status cancelled">
                        Cancelled
                      </span>
                    </td>
                  </tr>

                </tbody>

              </table>

            </div>

            <div className="stats-card">

              <h3>Booking Statistics</h3>

              <div className="stat-row">
                <span>Confirmed</span>
                <strong>420</strong>
              </div>

              <div className="stat-row">
                <span>Pending</span>
                <strong>120</strong>
              </div>

              <div className="stat-row">
                <span>Cancelled</span>
                <strong>40</strong>
              </div>

            </div>

          </div>

          {/* Bottom Section */}

          <div className="bottom-grid">

            <div className="popular-vehicles">

              <h3>Popular Vehicles</h3>

              <div className="vehicle-item">
                <span>Hyundai Creta</span>
                <strong>85 Bookings</strong>
              </div>

              <div className="vehicle-item">
                <span>Royal Enfield</span>
                <strong>62 Bookings</strong>
              </div>

              <div className="vehicle-item">
                <span>Activa 6G</span>
                <strong>45 Bookings</strong>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;