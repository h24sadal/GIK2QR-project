const express = require("express");
const router = express.Router();
const db = require("../models");

// GET /users
router.get("/", async (req, res) => {
  try {
    const users = await db.User.findAll();
    res.json(users);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

// GET /users/:id/getCart
router.get("/:id/getCart", async (req, res) => {
  try {
    const userId = parseInt(req.params.id, 10);

    const cart = await db.Cart.findOne({
      where: { userId },
      order: [["createdAt", "DESC"]],
      include: [
        {
          model: db.CartItem,
          include: [{ model: db.Product }]
        }
      ]
    });

    if (!cart) return res.json({ items: [], total: 0 });

    const items = cart.CartItems.map((ci) => ({
      productId: ci.productId,
      name: ci.Product.name,
      price: ci.Product.price,
      quantity: ci.quantity,
      sum: ci.Product.price * ci.quantity
    }));

    const total = items.reduce((acc, item) => acc + item.sum, 0);

    res.json({
      cartId: cart.id,
      userId: cart.userId,
      items,
      total
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
});

// GET /users/:id
router.get("/:id", async (req, res) => {
  try {
    const user = await db.User.findByPk(req.params.id);
    if (!user) return res.status(404).json("User not found");
    res.json(user);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

// POST /users
router.post("/", async (req, res) => {
  try {
    const user = await db.User.create(req.body);
    res.json(user);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

// PUT /users/:id
router.put("/:id", async (req, res) => {
  try {
    const user = await db.User.findByPk(req.params.id);
    if (!user) return res.status(404).json("User not found");

    await user.update(req.body);
    res.json(user);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

// DELETE /users/:id
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await db.User.destroy({
      where: { id: req.params.id }
    });

    if (!deleted) return res.status(404).json("User not found");

    res.json({ message: "User deleted" });
  } catch (error) {
    res.status(500).json(error.message);
  }
});

module.exports = router;