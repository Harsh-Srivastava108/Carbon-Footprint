
import React, { useState } from 'react';

export default function DataEntryForm({ onLogData }) {
  const [formData, setFormData] = useState({
    electricity: '',
    transport: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
     if (formData.electricity < 0 || formData.transport < 0) {
      alert("Values cannot be negative. Please enter a positive number or zero.");
      return; 
    }
    console.log('Form Submitted:', formData);
    onLogData(formData);  
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="electricity">Monthly Electricity (kWh)</label>
        <input
          type="number"
          id="electricity"
          name="electricity"
          value={formData.electricity}
          onChange={handleChange}
          placeholder="e.g., 500"
        />
      </div>
      <div className="form-group">
        <label htmlFor="transport">Weekly Transport (Miles)</label>
        <input
          type="number"
          id="transport"
          name="transport"
          value={formData.transport}
          onChange={handleChange}
          placeholder="e.g., 150"
        />
      </div>
      <button type="submit">Log Activity</button>
    </form>
  );
}