import React, { useState } from "react";
import axios from "axios";
import "./App.css";
import PharmacyMap from "./PharmacyMap";

function Dashboard({ user }) {
  const [products, setProducts] = useState([]);
  const [viewOrders, setViewOrders] = useState(false);
  const [orders, setOrders] = useState([]);
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [orderQty, setOrderQty] = useState(1);

  // Fetch products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products", {
        params: { category, location }
      });
      setProducts(res.data);
      setViewOrders(false);
    } catch (err) {
      console.error("Error fetching products:", err);
      alert("Failed to fetch products");
    }
  };

  // Fetch user orders
  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/orders/${user.id}`
      );
      setOrders(res.data);
      setViewOrders(true);
    } catch (err) {
      console.error("Error fetching orders:", err);
      alert("Failed to fetch orders");
    }
  };

  // Place order WITH stock validation
  const placeOrder = async (product_id, stock) => {
    if (stock === 0) {
      alert("Product not available");
      return;
    }

    if (orderQty <= 0) {
      alert("Quantity must be at least 1");
      return;
    }

    if (orderQty > stock) {
      alert("Requested quantity exceeds available stock");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/orders", {
        user_id: user.id,
        product_id,
        quantity: orderQty
      });

      alert("Order placed!");
      setOrderQty(1);
      fetchProducts(); // refresh stock
    } catch (err) {
      console.error("Error placing order:", err);
      alert(err.response?.data?.error || "Failed to place order");
    }
  };

  // Cancel order
  const cancelOrder = async (order_id) => {
    try {
      await axios.delete(`http://localhost:5000/api/orders/${order_id}`);
      alert("Order cancelled");
      fetchOrders();
    } catch (err) {
      console.error("Error cancelling order:", err);
      alert("Failed to cancel order");
    }
  };

  return (
    <div className="dashboard">
      <h1>Welcome, {user.username}!</h1>
      <h2>Role: {user.role}</h2>
      <p>This is your dashboard.</p>

      <div className="dashboard-buttons">
        <button onClick={fetchProducts}>Products</button>
        <button onClick={fetchOrders}>My Orders</button>
      </div>

      {!viewOrders && products.length > 0 && (
        <div className="product-search">
          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <button onClick={fetchProducts}>Search</button>
        </div>
      )}

      {!viewOrders && products.length > 0 && (
        <div className="product-list">
          {products.map((p) => (
            <div key={p.id} className="product-card">
              <h3>{p.name}</h3>
              <p>Category: {p.category}</p>
              <p>Pharmacy: {p.pharmacy_name}</p>
              <p>Location: {p.location}</p>
              <p>Price: ${p.price}</p>
              <p>Dosage: {p.dosage}</p>
              <p>Expiry: {p.expiry_date}</p>
              <p>Info: {p.health_info}</p>

              {/* STOCK DISPLAY */}
              <p>
                <strong>Available:</strong> {p.stock_quantity}
              </p>

              {/* OUT OF STOCK MESSAGE */}
              {p.stock_quantity === 0 ? (
                <p className="out-of-stock">Product not available</p>
              ) : (
                <>
                  <input
                    type="number"
                    min="1"
                    max={p.stock_quantity}
                    value={orderQty}
                    onChange={(e) =>
                      setOrderQty(Number(e.target.value))
                    }
                  />
                  <button
                    onClick={() =>
                      placeOrder(p.id, p.stock_quantity)
                    }
                  >
                    Order
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {viewOrders && (
        <div className="orders-list">
          {orders.length === 0 && <p>You have no orders yet.</p>}
          {orders.map((o) => (
            <div key={o.id} className="order-card">
              <h3>{o.product_name}</h3>
              <p>Quantity: {o.quantity}</p>
              <p>Price: ${o.price}</p>
              <p>Status: {o.status}</p>
              {o.status === "pending" && (
                <button onClick={() => cancelOrder(o.id)}>
                  Cancel
                </button>
              )}
            </div>
          ))}
        </div>
      )}
   <div style={{ marginTop: "50px" }}>
        <h2>Participating Pharmacies</h2>
        <PharmacyMap user={user} />
      </div>
    </div>
  );
}

export default Dashboard;
