import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    address: "",
    city: "",
    province: "",
    postalCode: "",
  });

  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData);
  };

  return (
    <div className="app-container">
      <h1 className="title">Lab Week 10 - React Data Entry Form</h1>
      <div className="card">
        <h2 className="section-title">User Information Form</h2>
        <form onSubmit={handleSubmit} className="form">
          <div className="form-row">
            <label htmlFor="email">Email:</label>
            <input
              required
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@student.georgebrown.ca"
            />
          </div>

          <div className="form-row">
            <label htmlFor="fullName">Full Name:</label>
            <input
              required
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="John Doe"
            />
          </div>

          <div className="form-row">
            <label htmlFor="address">Address:</label>
            <input
              required
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="123 Main St"
            />
          </div>

          <div className="form-row">
            <label htmlFor="city">City:</label>
            <input
              required
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Toronto"
            />
          </div>

          <div className="form-row">
            <label htmlFor="province">Province:</label>
            <input
              required
              type="text"
              id="province"
              name="province"
              value={formData.province}
              onChange={handleChange}
              placeholder="Ontario"
            />
          </div>

          <div className="form-row">
            <label htmlFor="postalCode">Postal Code:</label>
            <input
              required
              type="text"
              id="postalCode"
              name="postalCode"
              value={formData.postalCode}
              onChange={handleChange}
              placeholder="A1A 1A1"
            />
          </div>

          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>
      </div>

      {submittedData && (
        <div className="card output-card">
          <h2 className="section-title">Submitted Information</h2>
          <p>
            <strong>Email:</strong>
            <br />
            {submittedData.email}
          </p>
          <p>
            <strong>Full Name:</strong>
            <br />
            {submittedData.fullName}
          </p>
          <p>
            <strong>Address:</strong>
            <br />
            {submittedData.address}
          </p>
          <p>
            <strong>City:</strong>
            <br />
            {submittedData.city}
          </p>
          <p>
            <strong>Province:</strong>
            <br />
            {submittedData.province}
          </p>
          <p>
            <strong>Postal Code:</strong>
            <br />
            {submittedData.postalCode}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
