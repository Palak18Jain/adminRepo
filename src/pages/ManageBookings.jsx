import React from "react";
import Sidebar from "../component/Sidebar";
import Topbar from "../component/Topbar";

import {
  Search,
  Eye,
  CheckCircle,
  XCircle,
} from "lucide-react";

import "../adminCss/ManageBookings.css";

function ManageBookings() {

  const bookings = [
    {
      id: "#BK001",
      customer: "Palak Jain",
      vehicle: "Hyundai Creta",
      date: "12 Aug 2026",
      amount: "₹2500",
      status: "Confirmed",
    },
    {
      id: "#BK002",
      customer: "Rohit Sharma",
      vehicle: "Royal Enfield",
      date: "13 Aug 2026",
      amount: "₹1200",
      status: "Pending",
    },
    {
      id: "#BK003",
      customer: "Aman Gupta",
      vehicle: "Activa 6G",
      date: "14 Aug 2026",
      amount: "₹700",
      status: "Cancelled",
    },
    {
      id: "#BK004",
      customer: "Priya Verma",
      vehicle: "Kia Seltos",
      date: "15 Aug 2026",
      amount: "₹2800",
      status: "Confirmed",
    },
  ];

  return (
    <div className="dashboard-layout">

      <Sidebar />

      <div className="dashboard-main">

        <Topbar />

        <div className="bookings-page">

          {/* Header */}

          <div className="bookings-header">

            <div>
              <h1>Manage Bookings</h1>
              <p>
                Monitor and manage all vehicle bookings.
              </p>
            </div>

          </div>

          {/* Search */}

          <div className="booking-toolbar">

            <div className="booking-search">

              <Search size={18} />

              <input
                type="text"
                placeholder="Search booking..."
              />

            </div>

          </div>

          {/* Stats */}

          <div className="booking-stats">

            <div className="booking-stat-card">
              <h3>856</h3>
              <p>Total Bookings</p>
            </div>

            <div className="booking-stat-card">
              <h3>420</h3>
              <p>Confirmed</p>
            </div>

            <div className="booking-stat-card">
              <h3>120</h3>
              <p>Pending</p>
            </div>

            <div className="booking-stat-card">
              <h3>40</h3>
              <p>Cancelled</p>
            </div>

          </div>

          {/* Table */}

          <div className="bookings-table-card">

            <table>

              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Customer</th>
                  <th>Vehicle</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {bookings.map((booking) => (

                  <tr key={booking.id}>

                    <td>{booking.id}</td>

                    <td>{booking.customer}</td>

                    <td>{booking.vehicle}</td>

                    <td>{booking.date}</td>

                    <td className="amount">
                      {booking.amount}
                    </td>

                    <td>

                      <span
                        className={`booking-status ${booking.status.toLowerCase()}`}
                      >
                        {booking.status}
                      </span>

                    </td>

                    <td>

                      <div className="booking-actions">

                        <button className="view-btn">
                          <Eye size={16} />
                        </button>

                        <button className="approve-btn">
                          <CheckCircle size={16} />
                        </button>

                        <button className="reject-btn">
                          <XCircle size={16} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ManageBookings;