// routes/userPharmacies.js
const express = require("express");
const router = express.Router();
const pool = require("../db");

router.get("/pharmacies", async (req, res) => {
  try {
    const pharmaciesRes = await pool.query(`
      SELECT id, pharmacy_name, location, latitude, longitude
      FROM pharmacies
    `);

    const pharmacies = pharmaciesRes.rows;

    // Fetch products per pharmacy
    for (let pharmacy of pharmacies) {
      const productsRes = await pool.query(
        `SELECT id, name, price, stock_quantity
         FROM products
         WHERE pharmacy_name = $1`,
        [pharmacy.pharmacy_name]
      );
      pharmacy.products = productsRes.rows;
    }

    res.json(pharmacies);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch pharmacies" });
  }
});

module.exports = router;
