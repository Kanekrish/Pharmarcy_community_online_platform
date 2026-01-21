const express = require("express");
const router = express.Router();
const pool = require("../db");

// PLACE ORDER WITH STOCK CHECK
router.post("/", async (req, res) => {
  const { user_id, product_id, quantity } = req.body;

  if (!user_id || !product_id || !quantity || quantity <= 0) {
    return res.status(400).json({ error: "Invalid order data" });
  }

  try {
    await pool.query("BEGIN");

    // 1️⃣ Check stock
    const productRes = await pool.query(
      "SELECT stock_quantity FROM products WHERE id = $1 FOR UPDATE",
      [product_id]
    );

    if (productRes.rows.length === 0) {
      await pool.query("ROLLBACK");
      return res.status(404).json({ error: "Product not found" });
    }

    const availableStock = productRes.rows[0].stock_quantity;

    if (availableStock < quantity) {
      await pool.query("ROLLBACK");
      return res.status(400).json({ error: "Insufficient stock" });
    }

    // 2️⃣ Insert order
    const orderRes = await pool.query(
      `INSERT INTO orders (user_id, product_id, quantity, status)
       VALUES ($1, $2, $3, 'pending')
       RETURNING *`,
      [user_id, product_id, quantity]
    );

    // 3️⃣ Reduce stock
    await pool.query(
      "UPDATE products SET stock_quantity = stock_quantity - $1 WHERE id = $2",
      [quantity, product_id]
    );

    await pool.query("COMMIT");

    res.status(201).json(orderRes.rows[0]);
  } catch (err) {
    await pool.query("ROLLBACK");
    console.error("Order error:", err);
    res.status(500).json({ error: "Failed to place order" });
  }
});

// FETCH USER ORDERS
router.get("/:user_id", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT o.id, o.quantity, o.status,
              p.name AS product_name,
              p.price,
              p.pharmacy_name
       FROM orders o
       JOIN products p ON o.product_id = p.id
       WHERE o.user_id = $1
       ORDER BY o.created_at DESC`,
      [req.params.user_id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

module.exports = router;
