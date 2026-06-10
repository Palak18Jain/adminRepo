import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../component/Sidebar";
import Topbar from "../component/Topbar";
import { Upload, Car } from "lucide-react";

import "../adminCss/AddVehicle.css";

function AddVehicle() {
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [vehicleName, setVehicleName] = useState("");
  const [vehicleType, setVehicleType] = useState("Car");
  const [brand, setBrand] = useState("");
  const [pricePerDay, setPricePerDay] = useState("");
  const [fuelType, setFuelType] = useState("Petrol");
  const [seatingCapacity, setSeatingCapacity] = useState("");
  const [vehicleNo, setVehicleNo] = useState("");
  const [status, setStatus] = useState("Available");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    if (!vehicleName.trim() || !brand.trim() || !pricePerDay || !seatingCapacity || !vehicleNo.trim()) {
      setError("Please fill in all required fields.");
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData();
    formData.append("vehicle_name", vehicleName.trim());
    formData.append("vehicle_type", vehicleType);
    formData.append("brand", brand.trim());
    formData.append("price_per_day", pricePerDay);
    formData.append("fuel_type", fuelType);
    formData.append("seating_capacity", seatingCapacity);
    formData.append("vehicle_no", vehicleNo.trim());
    formData.append("status", status);
    formData.append("description", description.trim());
    if (image) {
      formData.append("image", image);
    }

    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch("http://localhost/AlaukikToursAndTravels/backend/routes/vehicle.php?action=create", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();
      if (data.success) {
        alert("Vehicle Added Successfully");
        navigate("/admin/vehicles");
      } else {
        setError(data.message || "Failed to add vehicle");
      }
    } catch (err) {
      console.error("Error adding vehicle:", err);
      setError("Server connection failed.");
    } finally {
      setIsSubmitting(false);
    }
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
            {error && (
              <div className="form-error" style={{ color: "#d32f2f", backgroundColor: "#fefeef", padding: "10px 15px", borderRadius: "6px", marginBottom: "20px", fontSize: "14px", borderLeft: "4px solid #d32f2f" }}>
                {error}
              </div>
            )}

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
                  accept="image/*"
                  onChange={(e) => setImage(e.target.files[0])}
                />
              </div>

              <div className="vehicle-form-grid">

                <div className="form-group">
                  <label>Vehicle Name</label>
                  <input
                    type="text"
                    placeholder="Hyundai Creta"
                    value={vehicleName}
                    onChange={(e) => setVehicleName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Vehicle Type</label>
                  <select
                    value={vehicleType}
                    onChange={(e) => setVehicleType(e.target.value)}
                    required
                  >
                    <option value="Car">Car</option>
                    <option value="Bike">Bike</option>
                    <option value="Scooter">Scooter</option>
                    <option value="Mini Van ">Mini Van </option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Brand</label>
                  <input
                    type="text"
                    placeholder="Hyundai"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Price Per Day</label>
                  <input
                    type="number"
                    placeholder="2500"
                    value={pricePerDay}
                    onChange={(e) => setPricePerDay(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Fuel Type</label>
                  <select
                    value={fuelType}
                    onChange={(e) => setFuelType(e.target.value)}
                    required
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                    <option value="CNG">CNG </option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Seating Capacity</label>
                  <input
                    type="number"
                    placeholder="5"
                    value={seatingCapacity}
                    onChange={(e) => setSeatingCapacity(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Vehicle Number</label>
                  <input
                    type="text"
                    placeholder="MP09AB1234"
                    value={vehicleNo}
                    onChange={(e) => setVehicleNo(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    required
                  >
                    <option value="Available">Available</option>
                    <option value="Unavailable">Unavailable</option>
                  </select>
                </div>
              </div>

              <div className="form-group textarea-group">
                <label>Description</label>

                <textarea
                  rows="5"
                  placeholder="Enter vehicle details..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="submit-btn"
                disabled={isSubmitting}
              >
                <Car size={18} />
                {isSubmitting ? "Adding..." : "Add Vehicle"}
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddVehicle;