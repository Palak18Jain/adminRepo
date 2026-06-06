import React, { useState } from "react";
import Sidebar from "../component/Sidebar";
import Topbar from "../component/Topbar";

import {
  Upload,
  PackagePlus,
} from "lucide-react";

import "../adminCss/AddPackage.css";

function AddPackage() {

  const [image, setImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Package Added");
  };

  return (
    <div className="dashboard-layout">

      <Sidebar />

      <div className="dashboard-main">

        <Topbar />

        <div className="add-package-page">

          <div className="page-header">
            <h1>Add New Package</h1>
            <p>
              Create travel packages for your customers.
            </p>
          </div>

          <div className="package-form-card">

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
                  onChange={(e) =>
                    setImage(e.target.files[0])
                  }
                />

              </div>

              {/* Form Fields */}

              <div className="package-form-grid">

                <div className="form-group">
                  <label>Package Name</label>
                  <input
                    type="text"
                    placeholder="Goa Weekend Trip"
                  />
                </div>

                <div className="form-group">
                  <label>Destination</label>
                  <input
                    type="text"
                    placeholder="Goa"
                  />
                </div>

                <div className="form-group">
                  <label>Duration</label>
                  <input
                    type="text"
                    placeholder="3 Days / 2 Nights"
                  />
                </div>

                <div className="form-group">
                  <label>Package Price</label>
                  <input
                    type="number"
                    placeholder="4999"
                  />
                </div>

                <div className="form-group">
                  <label>Maximum Persons</label>
                  <input
                    type="number"
                    placeholder="10"
                  />
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>

              </div>

              <div className="form-group textarea-group">

                <label>Package Description</label>

                <textarea
                  rows="5"
                  placeholder="Write package details..."
                />

              </div>

              <div className="form-group textarea-group">

                <label>What's Included?</label>

                <textarea
                  rows="4"
                  placeholder="Hotel, Meals, Transport..."
                />

              </div>

              <button
                type="submit"
                className="submit-btn"
              >
                <PackagePlus size={18} />
                Add Package
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddPackage;