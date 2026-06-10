import React from "react";
import "../adminCss/ManagePackages.css";

function PackageViewModal({ packageData, isOpen, onClose }) {
  if (!isOpen || !packageData) return null;

  const imageUrl = packageData.image
    ? `http://localhost/AlaukikToursAndTravels/backend/uploads/packages/${packageData.image}`
    : "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500";

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Package Details</h2>

        <img
          src={imageUrl}
          alt={packageData.package_name}
          className="vehicle-modal-image" /* reuse styling from vehicles CSS or customize */
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500";
          }}
        />

        <div className="detail-grid">
          <p>
            <strong>Package Name</strong>
            {packageData.package_name}
          </p>

          <p>
            <strong>Destination</strong>
            {packageData.destination}
          </p>

          <p>
            <strong>Duration</strong>
            {packageData.duration}
          </p>

          <p>
            <strong>Price</strong>
            ₹{packageData.price}
          </p>

          <p>
            <strong>Max Persons</strong>
            {packageData.max_persons}
          </p>

          <p>
            <strong>Status</strong>
            <span className={packageData.status && packageData.status.toLowerCase() === "active" ? "package-status active" : "package-status inactive"} style={{ margin: 0, display: "inline-block", width: "fit-content" }}>
              {packageData.status}
            </span>
          </p>

          <p className="description-full">
            <strong>What's Included?</strong>
            {packageData.inclusions || "No inclusions specified."}
          </p>

          <p className="description-full">
            <strong>Description</strong>
            {packageData.description || "No description provided."}
          </p>
        </div>

        <div className="modal-footer">
          <button className="close-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default PackageViewModal;
