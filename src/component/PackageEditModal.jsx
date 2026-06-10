import React, { useEffect, useState } from "react";
import { Upload } from "lucide-react";
import "../adminCss/ManagePackages.css";

function PackageEditModal({ packageData, isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({});
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    if (packageData) {
      setFormData(packageData);
      setImageFile(null);
      if (packageData.image) {
        setImagePreview(`http://localhost/AlaukikToursAndTravels/backend/uploads/packages/${packageData.image}`);
      } else {
        setImagePreview("");
      }
    }
  }, [packageData]);

  if (!isOpen || !packageData) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("id", packageData.id);
    formDataToSend.append("package_name", formData.package_name || "");
    formDataToSend.append("destination", formData.destination || "");
    formDataToSend.append("duration", formData.duration || "");
    formDataToSend.append("price", formData.price || "");
    formDataToSend.append("max_persons", formData.max_persons || "");
    formDataToSend.append("status", formData.status || "Active");
    formDataToSend.append("description", formData.description || "");
    formDataToSend.append("inclusions", formData.inclusions || "");

    if (imageFile) {
      formDataToSend.append("image", imageFile);
    }

    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(
        `http://localhost/AlaukikToursAndTravels/backend/routes/package.php?action=update`,
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${token}`,
          },
          body: formDataToSend,
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Package Updated Successfully");
        onSuccess();
        onClose();
      } else {
        alert(data.message || "Failed to update package");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to connect to backend");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Edit Package</h2>

        <form onSubmit={handleSubmit}>
          {/* Image Upload */}
          <div className="edit-image-upload-wrapper">
            <label htmlFor="edit-package-image">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="package preview"
                  className="edit-vehicle-preview"
                />
              ) : (
                <div className="edit-upload-box">
                  <Upload size={35} />
                  <p>Upload Package Image</p>
                </div>
              )}
            </label>
            <input
              type="file"
              id="edit-package-image"
              hidden
              accept="image/*"
              onChange={handleImageChange}
            />
          </div>

          {/* Form Rows */}
          <div className="form-row">
            <div className="form-group">
              <label>Package Name</label>
              <input
                type="text"
                name="package_name"
                value={formData.package_name || ""}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Destination</label>
              <input
                type="text"
                name="destination"
                value={formData.destination || ""}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Duration</label>
              <input
                type="text"
                name="duration"
                value={formData.duration || ""}
                onChange={handleChange}
                placeholder="e.g. 3 Days / 2 Nights"
                required
              />
            </div>
            <div className="form-group">
              <label>Price (₹)</label>
              <input
                type="number"
                name="price"
                value={formData.price || ""}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Maximum Persons</label>
              <input
                type="number"
                name="max_persons"
                value={formData.max_persons || ""}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={formData.status || "Active"}
                onChange={handleChange}
                required
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>What's Included?</label>
            <textarea
              name="inclusions"
              value={formData.inclusions || ""}
              onChange={handleChange}
              rows="3"
              placeholder="Hotel, Meals, Transport..."
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description || ""}
              onChange={handleChange}
              rows="4"
              placeholder="Enter package details..."
              required
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit">
              Update Package
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PackageEditModal;
