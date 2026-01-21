const express = require("express");
const router = express.Router();
const pool = require("../db");

// POST /api/admin/products
router.post("/products", async (req, res) => {
  const {
    name,
    category,
    pharmacy_name,
    location,
    price,
    dosage,
    expiry_date,
    stock_quantity,
    health_info
  } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO products
       (name, category, pharmacy_name, location, price, dosage, expiry_date, stock_quantity, health_info)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       RETURNING *`,
      [
        name,
        category,
        pharmacy_name,
        location,
        price,
        dosage || null,
        expiry_date || null,
        stock_quantity,
        health_info || null
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Add product error:", err);
    res.status(500).json({ error: "Failed to add product" });
  }
});

module.exports = router;
