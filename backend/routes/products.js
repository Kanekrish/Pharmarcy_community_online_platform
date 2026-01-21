const express = require("express");
const router = express.Router();
const pool = require("../db");

// GET /api/products
router.get("/", async (req, res) => {
  const { category, location } = req.query;

  try {
    let query = "SELECT * FROM products WHERE 1=1";
    const params = [];

    // Add category filter if provided
    if (category && category.trim() !== "") {
      params.push(category);
      query += ` AND category=$${params.length}`;
    }

    // Add location filter if provided
    if (location && location.trim() !== "") {
      params.push(location);
      query += ` AND location=$${params.length}`;
    }

    console.log("Executing SQL:", query, "Params:", params);

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
