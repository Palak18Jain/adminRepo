import React from "react";
import "../adminCss/ManageVehicles.css";

function VehicleViewModal({
  vehicle,
  isOpen,
  onClose
}) {

  if (!isOpen || !vehicle) return null;

  const imageUrl = vehicle.image
    ? `http://localhost/AlaukikToursAndTravels/backend/uploads/vehicles/${vehicle.image}`
    : "https://via.placeholder.com/400";

  return (
    <div className="modal-overlay">

      <div className="modal-content">

        <h2>Vehicle Details</h2>

        <img
          src={imageUrl}
          alt={vehicle.vehicle_name}
          className="vehicle-modal-image"
        />

        <div className="detail-grid">

          <p>
            <strong>Vehicle Name</strong>
            {vehicle.vehicle_name}
          </p>

          <p>
            <strong>Vehicle Type</strong>
            {vehicle.vehicle_type}
          </p>

          <p>
            <strong>Brand</strong>
            {vehicle.brand}
          </p>

          <p>
            <strong>Vehicle No</strong>
            {vehicle.vehicle_no}
          </p>

          <p>
            <strong>Fuel Type</strong>
            {vehicle.fuel_type}
          </p>

          <p>
            <strong>Seating Capacity</strong>
            {vehicle.seating_capacity}
          </p>

          <p>
            <strong>Price Per Day</strong>
            ₹{vehicle.price_per_day}
          </p>

          <p>
            <strong>Status</strong>
            {vehicle.status}
          </p>

          <p className="description-full">
            <strong>Description</strong>
            {vehicle.description || "No description provided."}
          </p>

        </div>

        <div className="modal-footer">
          <button
            className="close-btn"
            onClick={onClose}
          >
            Close
          </button>
        </div>

      </div>

    </div>
  );
}

export default VehicleViewModal;