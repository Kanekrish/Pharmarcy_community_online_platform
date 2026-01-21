// src/AddAdminProducts.js
import React, { useState } from "react";
import axios from "axios";
import "./AdminDashboard.css"; // reuse same CSS

function AddAdminProducts({ onProductAdded }) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    dosage: "",
    expiry_date: "",
    stock_quantity: "",
    pharmacy_name: "",
    location: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple validation
    for (let key in formData) {
      if (!formData[key]) {
        alert(`Please fill in ${key}`);
        return;
      }
    }

    try {
      const res = await axios.post("http://localhost:5000/api/products", formData);
      alert("Product added successfully!");
      setFormData({
        name: "",
        price: "",
        category: "",
        dosage: "",
        expiry_date: "",
        stock_quantity: "",
        pharmacy_name: "",
        location: ""
      });
      if (onProductAdded) onProductAdded(res.data); // notify parent to refresh
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Failed to add product");
    }
  };

  return (
    <div className="add-product-form">
      <h3>Add New Product</h3>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Product Name" value={formData.name} onChange={handleChange} />
        <input name="price" type="number" placeholder="Price" value={formData.price} onChange={handleChange} />
        <input name="category" placeholder="Category" value={formData.category} onChange={handleChange} />
        <input name="dosage" placeholder="Dosage" value={formData.dosage} onChange={handleChange} />
        <input name="expiry_date" type="date" placeholder="Expiry Date" value={formData.expiry_date} onChange={handleChange} />
        <input name="stock_quantity" type="number" placeholder="Quantity Available" value={formData.stock_quantity} onChange={handleChange} />
        <input name="pharmacy_name" placeholder="Pharmacy Name" value={formData.pharmacy_name} onChange={handleChange} />
        <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} />
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}

export default AddAdminProducts;
