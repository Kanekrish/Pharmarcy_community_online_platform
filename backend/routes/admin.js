const express = require("express");
const router = express.Router();
const pool = require("../db");

// ----------------- PRODUCTS -----------------

// Get all products (Admin)
router.get("/products", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// Add a new product
router.post("/products", async (req, res) => {
  const {
    name,
    category,
    pharmacy_name,
    location,
    price,
    dosage,
    expiry_date,
    health_info,
    stock_quantity
  } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO products 
      (name, category, pharmacy_name, location, price, dosage, expiry_date, health_info, stock_quantity)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [name, category, pharmacy_name, location, price, dosage, expiry_date, health_info, stock_quantity]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add product" });
  }
});

// Delete a product
router.delete("/products/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query("DELETE FROM products WHERE id=$1 RETURNING *", [id]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete product" });
  }
});

// ----------------- ORDERS -----------------

// Get all orders (Admin)
router.get("/orders", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT o.id, o.user_id, o.product_id, o.quantity, o.status, p.name AS product_name, p.price, p.pharmacy_name
      FROM orders o
      JOIN products p ON o.product_id = p.id
      ORDER BY o.created_at DESC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

module.exports = router;
