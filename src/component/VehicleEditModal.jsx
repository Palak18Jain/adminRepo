import React, {
  useEffect,
  useState
} from "react";
import { Upload } from "lucide-react";
import "../adminCss/ManageVehicles.css";

function VehicleEditModal({
  vehicle,
  isOpen,
  onClose,
  onSuccess
}) {

  const [formData, setFormData] = useState({});
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    if (vehicle) {
      setFormData(vehicle);
      setImageFile(null);
      if (vehicle.image) {
        setImagePreview(`http://localhost/AlaukikToursAndTravels/backend/uploads/vehicles/${vehicle.image}`);
      } else {
        setImagePreview("");
      }
    }
  }, [vehicle]);

  if (!isOpen || !vehicle)
    return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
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
    formDataToSend.append("vehicle_name", formData.vehicle_name || "");
    formDataToSend.append("vehicle_type", formData.vehicle_type || "Car");
    formDataToSend.append("brand", formData.brand || "");
    formDataToSend.append("vehicle_no", formData.vehicle_no || "");
    formDataToSend.append("fuel_type", formData.fuel_type || "Petrol");
    formDataToSend.append("seating_capacity", formData.seating_capacity || "");
    formDataToSend.append("price_per_day", formData.price_per_day || "");
    formDataToSend.append("status", formData.status || "Available");
    formDataToSend.append("description", formData.description || "");

    if (imageFile) {
      formDataToSend.append("image", imageFile);
    }

    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(
        `http://localhost/AlaukikToursAndTravels/backend/routes/vehicle.php?action=update&id=${vehicle.id}`,
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${token}`
          },
          body: formDataToSend
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Vehicle Updated Successfully");
        onSuccess();
        onClose();
      } else {
        alert(data.message || "Failed to update vehicle");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to connect to backend");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Edit Vehicle</h2>

        <form onSubmit={handleSubmit}>
          {/* Image Upload */}
          <div className="edit-image-upload-wrapper">
            <label htmlFor="edit-vehicle-image">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="vehicle preview"
                  className="edit-vehicle-preview"
                />
              ) : (
                <div className="edit-upload-box">
                  <Upload size={35} />
                  <p>Upload Vehicle Image</p>
                </div>
              )}
            </label>
            <input
              type="file"
              id="edit-vehicle-image"
              hidden
              accept="image/*"
              onChange={handleImageChange}
            />
          </div>

          {/* Form Rows */}
          <div className="form-row">
            <div className="form-group">
              <label>Vehicle Name</label>
              <input
                type="text"
                name="vehicle_name"
                value={formData.vehicle_name || ""}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Vehicle Type</label>
              <select
                name="vehicle_type"
                value={formData.vehicle_type || "Car"}
                onChange={handleChange}
                required
              >
                <option value="Car">Car</option>
                <option value="Bike">Bike</option>
                <option value="Scooter">Scooter</option>
                <option value="Mini Van ">Mini Van </option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Brand</label>
              <input
                type="text"
                name="brand"
                value={formData.brand || ""}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Price Per Day (₹)</label>
              <input
                type="number"
                name="price_per_day"
                value={formData.price_per_day || ""}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Fuel Type</label>
              <select
                name="fuel_type"
                value={formData.fuel_type || "Petrol"}
                onChange={handleChange}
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
                name="seating_capacity"
                value={formData.seating_capacity || ""}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Vehicle Number</label>
              <input
                type="text"
                name="vehicle_no"
                value={formData.vehicle_no || ""}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={formData.status || "Available"}
                onChange={handleChange}
                required
              >
                <option value="Available">Available</option>
                <option value="Unavailable">Unavailable</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description || ""}
              onChange={handleChange}
              rows="4"
              placeholder="Enter vehicle details..."
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit">
              Update Vehicle
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default VehicleEditModal;