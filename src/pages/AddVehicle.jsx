import React, { useState } from "react";
import Sidebar from "../component/Sidebar";
import Topbar from "../component/Topbar";
import { Upload, Car } from "lucide-react";

import "../adminCss/AddVehicle.css";

function AddVehicle() {
  const [image, setImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // API Call Here

    console.log("Vehicle Added");
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-main">
        <Topbar />

        <div className="add-vehicle-page">
          <div className="page-header">
            <h1>Add New Vehicle</h1>
            <p>Create and manage vehicle listings.</p>
          </div>

          <div className="vehicle-form-card">
            <form onSubmit={handleSubmit}>
              
              {/* Vehicle Image */}

              <div className="image-upload-wrapper">
                <label htmlFor="vehicle-image">
                  {image ? (
                    <img
                      src={URL.createObjectURL(image)}
                      alt="vehicle"
                      className="vehicle-preview"
                    />
                  ) : (
                    <div className="upload-box">
                      <Upload size={35} />
                      <p>Upload Vehicle Image</p>
                    </div>
                  )}
                </label>

                <input
                  type="file"
                  id="vehicle-image"
                  hidden
                  onChange={(e) => setImage(e.target.files[0])}
                />
              </div>

              <div className="vehicle-form-grid">

                <div className="form-group">
                  <label>Vehicle Name</label>
                  <input
                    type="text"
                    placeholder="Hyundai Creta"
                  />
                </div>

                <div className="form-group">
                  <label>Vehicle Type</label>
                  <select>
                    <option>Car</option>
                    <option>Bike</option>
                    <option>Scooter</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Brand</label>
                  <input
                    type="text"
                    placeholder="Hyundai"
                  />
                </div>

                <div className="form-group">
                  <label>Price Per Day</label>
                  <input
                    type="number"
                    placeholder="2500"
                  />
                </div>

                <div className="form-group">
                  <label>Fuel Type</label>
                  <select>
                    <option>Petrol</option>
                    <option>Diesel</option>
                    <option>Electric</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Seating Capacity</label>
                  <input
                    type="number"
                    placeholder="5"
                  />
                </div>

                <div className="form-group">
                  <label>Vehicle Number</label>
                  <input
                    type="text"
                    placeholder="MP09AB1234"
                  />
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select>
                    <option>Available</option>
                    <option>Unavailable</option>
                  </select>
                </div>
              </div>

              <div className="form-group textarea-group">
                <label>Description</label>

                <textarea
                  rows="5"
                  placeholder="Enter vehicle details..."
                />
              </div>

              <button
                type="submit"
                className="submit-btn"
              >
                <Car size={18} />
                Add Vehicle
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddVehicle;