// backend/routes/adminPharmacies.js
const express = require("express"); 
const router = express.Router();
const pool = require("../db");

/**
 * GET all pharmacies with stock summary
 * Updated: Added id for React key and ensured proper column names
 */
router.get("/pharmacies", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        ROW_NUMBER() OVER () AS id,  -- Added ID for React key
        pharmacy_name,
        location,
        COUNT(*) AS total_products,
        SUM(stock_quantity) AS total_stock
      FROM products
      GROUP BY pharmacy_name, location
      ORDER BY pharmacy_name
    `);

    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching pharmacies:", err);
    res.status(500).json({ error: "Failed to fetch pharmacies" });  
  }
});

module.exports = router;
