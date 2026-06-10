import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../component/Sidebar";
import Topbar from "../component/Topbar";

import {
  Upload,
  PackagePlus,
} from "lucide-react";

import "../adminCss/AddPackage.css";

function AddPackage() {
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [packageName, setPackageName] = useState("");
  const [destination, setDestination] = useState("");
  const [duration, setDuration] = useState("");
  const [price, setPrice] = useState("");
  const [maxPersons, setMaxPersons] = useState("");
  const [status, setStatus] = useState("Active");
  const [description, setDescription] = useState("");
  const [inclusions, setInclusions] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    if (
      !packageName.trim() ||
      !destination.trim() ||
      !duration.trim() ||
      !price ||
      !maxPersons ||
      !description.trim() ||
      !inclusions.trim()
    ) {
      setError("Please fill in all required fields.");
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData();
    formData.append("package_name", packageName.trim());
    formData.append("destination", destination.trim());
    formData.append("duration", duration.trim());
    formData.append("price", price);
    formData.append("max_persons", maxPersons);
    formData.append("status", status);
    formData.append("description", description.trim());
    formData.append("inclusions", inclusions.trim());

    if (image) {
      formData.append("image", image);
    }

    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(
        "http://localhost/AlaukikToursAndTravels/backend/routes/package.php?action=create",
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const text = await response.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (jsonErr) {
        console.error("Raw response from backend was:", text);
        setError(`Server returned an invalid format: ${text.slice(0, 100)}... Check browser console for full output.`);
        setIsSubmitting(false);
        return;
      }

      if (data.success) {
        alert("Package Added Successfully");
        navigate("/admin/packages");
      } else {
        setError(data.message || "Failed to add package");
      }
    } catch (err) {
      console.error("Error adding package:", err);
      setError("Server connection failed. Ensure the backend is reachable.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-main">
        <Topbar />

        <div className="add-package-page">
          <div className="page-header">
            <h1>Add New Package</h1>
            <p>Create travel packages for your customers.</p>
          </div>

          <div className="package-form-card">
            {error && (
              <div
                className="form-error"
                style={{
                  color: "#d32f2f",
                  backgroundColor: "#fefeef",
                  padding: "10px 15px",
                  borderRadius: "6px",
                  marginBottom: "20px",
                  fontSize: "14px",
                  borderLeft: "4px solid #d32f2f",
                }}
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Image Upload */}
              <div className="image-upload-wrapper">
                <label htmlFor="package-image">
                  {image ? (
                    <img
                      src={URL.createObjectURL(image)}
                      alt="package"
                      className="package-preview"
                    />
                  ) : (
                    <div className="upload-box">
                      <Upload size={35} />
                      <p>Upload Package Image</p>
                    </div>
                  )}
                </label>

                <input
                  type="file"
                  id="package-image"
                  hidden
                  accept="image/*"
                  onChange={(e) => setImage(e.target.files[0])}
                />
              </div>

              {/* Form Fields */}
              <div className="package-form-grid">
                <div className="form-group">
                  <label>Package Name</label>
                  <input
                    type="text"
                    placeholder="Goa Weekend Trip"
                    value={packageName}
                    onChange={(e) => setPackageName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Destination</label>
                  <input
                    type="text"
                    placeholder="Goa"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Duration</label>
                  <input
                    type="text"
                    placeholder="3 Days / 2 Nights"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Package Price (₹)</label>
                  <input
                    type="number"
                    placeholder="4999"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Maximum Persons</label>
                  <input
                    type="number"
                    placeholder="10"
                    value={maxPersons}
                    onChange={(e) => setMaxPersons(e.target.value)}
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
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="form-group textarea-group">
                <label>Package Description</label>
                <textarea
                  rows="5"
                  placeholder="Write package details..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>

              <div className="form-group textarea-group">
                <label>What's Included?</label>
                <textarea
                  rows="4"
                  placeholder="Hotel, Meals, Transport..."
                  value={inclusions}
                  onChange={(e) => setInclusions(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="submit-btn"
                disabled={isSubmitting}
              >
                <PackagePlus size={18} />
                {isSubmitting ? "Adding..." : "Add Package"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddPackage;