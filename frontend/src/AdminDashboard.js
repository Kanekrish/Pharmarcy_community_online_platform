// src/AdminDashboard.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./AdminDashboard.css";

function AdminDashboard({ user }) {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    category: "",
    dosage: "",
    expiry_date: "",
    stock_quantity: "",
    pharmacy_name: "",
    location: ""
  });
  const [loading, setLoading] = useState(false);

  // 🔴 New state for admin views
  const [pharmacies, setPharmacies] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeView, setActiveView] = useState(null);

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
      alert("Failed to fetch products");
    }
  };

  // 🔴 Fetch pharmacies (fixed 404)
  const fetchPharmacies = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/pharmacies");
      setPharmacies(res.data);
    } catch (err) {
      console.error("Error fetching pharmacies:", err);
      alert("Failed to fetch pharmacies");
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/orders");
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching orders:", err);
      alert("Failed to fetch orders");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewProduct((prev) => ({ ...prev, [name]: value }));
  };

  const addProduct = async (e) => {
    e.preventDefault();

    for (const key in newProduct) {
      if (!newProduct[key]) {
        alert(`Please fill in the ${key} field`);
        return;
      }
    }

    try {
      setLoading(true);
      await axios.post("http://localhost:5000/api/admin/products", newProduct);
      alert("Product added successfully!");
      setNewProduct({
        name: "",
        price: "",
        category: "",
        dosage: "",
        expiry_date: "",
        stock_quantity: "",
        pharmacy_name: "",
        location: ""
      });
      fetchProducts();
    } catch (err) {
      alert("Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <h1>Welcome, {user.username}</h1>
        <h2>Role: {user.role}</h2>
      </header>

      {/* Admin action buttons */}
      <div className="admin-actions">
        <button onClick={() => { fetchPharmacies(); setActiveView("pharmacies"); }}>
          View All Pharmacies
        </button>
        <button onClick={() => setActiveView("products")}>
          View All Products
        </button>
        <button onClick={() => { fetchOrders(); setActiveView("orders"); }}>
          View All Orders
        </button>
        <button onClick={() => setActiveView("lowStock")}>
          Low Stock Monitor
        </button>
      </div>

      {/* Add product form */}
      <section className="add-product-section">
        <h2>Add New Product</h2>
        <form onSubmit={addProduct}>
          <input name="name" placeholder="Product Name" value={newProduct.name} onChange={handleChange} />
          <input name="price" type="number" placeholder="Price" value={newProduct.price} onChange={handleChange} />
          <input name="category" placeholder="Category" value={newProduct.category} onChange={handleChange} />
          <input name="dosage" placeholder="Dosage" value={newProduct.dosage} onChange={handleChange} />
          <input name="expiry_date" type="date" value={newProduct.expiry_date} onChange={handleChange} />
          <input name="stock_quantity" type="number" placeholder="Stock" value={newProduct.stock_quantity} onChange={handleChange} />
          <input name="pharmacy_name" placeholder="Pharmacy Name" value={newProduct.pharmacy_name} onChange={handleChange} />
          <input name="location" placeholder="Location" value={newProduct.location} onChange={handleChange} />
          <button disabled={loading}>{loading ? "Adding..." : "Add Product"}</button>
        </form>
      </section>

      {/* Inventory table */}
      <section className="inventory-section">
        <h2>Current Inventory</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th><th>Category</th><th>Pharmacy</th>
              <th>Location</th><th>Price</th><th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>{p.pharmacy_name}</td>
                <td>{p.location}</td>
                <td>{p.price}</td>
                <td>{p.stock_quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* 🔴 Conditional Admin Views */}
      {activeView === "pharmacies" && (
        <section>
          <h2>All Pharmacies</h2>
          <ul>
            {pharmacies.map(p => (
              <li key={p.id}>{p.pharmacy_name} — {p.location} | Products: {p.total_products} | Stock: {p.total_stock}</li>
            ))}
          </ul>
        </section>
      )}

      {activeView === "orders" && (
        <section>
          <h2>Orders</h2>
          <table>
            <thead>
              <tr>
                <th>Order ID</th><th>Customer</th><th>Product</th>
                <th>Quantity</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.customer_name}</td>
                  <td>{o.product_name}</td>
                  <td>{o.quantity}</td>
                  <td>{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {activeView === "lowStock" && (
        <section>
          <h2>Low Stock Products</h2>
          {products.filter(p => p.stock_quantity < 10).map(p => (
            <p key={p.id}>
              ⚠ {p.name} ({p.pharmacy_name}) — {p.stock_quantity} left
            </p>
          ))}
        </section>
      )}
    </div>
  );
}

export default AdminDashboard;
