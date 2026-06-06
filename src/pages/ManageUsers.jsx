import React, { useState } from "react";
import Sidebar from "../component/Sidebar";
import Topbar from "../component/Topbar";

import {
  Search,
  Edit,
  Trash2,
  Eye,
  UserPlus,
} from "lucide-react";

import "../adminCss/ManageUsers.css";

function ManageUsers() {
  const [users] = useState([
    {
      id: 1,
      name: "Palak Jain",
      email: "palak@gmail.com",
      phone: "+91 9876543210",
      status: "Active",
    },
    {
      id: 2,
      name: "Rohit Sharma",
      email: "rohit@gmail.com",
      phone: "+91 9876543211",
      status: "Active",
    },
    {
      id: 3,
      name: "Aman Gupta",
      email: "aman@gmail.com",
      phone: "+91 9876543212",
      status: "Blocked",
    },
    {
      id: 4,
      name: "Priya Verma",
      email: "priya@gmail.com",
      phone: "+91 9876543213",
      status: "Active",
    },
  ]);

  return (
    <div className="dashboard-layout">

      <Sidebar />

      <div className="dashboard-main">

        <Topbar />

        <div className="manage-users-page">

          {/* Header */}

          <div className="users-header">

            <div>
              <h1>Manage Users</h1>
              <p>
                View and manage all registered users.
              </p>
            </div>

            <button className="add-user-btn">
              <UserPlus size={18} />
              Add User
            </button>

          </div>

          {/* Search */}

          <div className="users-toolbar">

            <div className="users-search">

              <Search size={18} />

              <input
                type="text"
                placeholder="Search users..."
              />

            </div>

          </div>

          {/* Table */}

          <div className="users-table-card">

            <table>

              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {users.map((user) => (

                  <tr key={user.id}>

                    <td>

                      <div className="user-info">

                        <div className="user-avatar">
                          {user.name.charAt(0)}
                        </div>

                        <span>{user.name}</span>

                      </div>

                    </td>

                    <td>{user.email}</td>

                    <td>{user.phone}</td>

                    <td>

                      <span
                        className={
                          user.status === "Active"
                            ? "status active"
                            : "status blocked"
                        }
                      >
                        {user.status}
                      </span>

                    </td>

                    <td>

                      <div className="action-buttons">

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

export default ManageUsers;