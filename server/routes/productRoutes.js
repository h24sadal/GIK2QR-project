const express = require("express");
const router = express.Router();
const db = require("../models");

// GET /products -> alla produkter
router.get("/", async (req, res) => {
  try {
    const products = await db.Product.findAll({
      include: [{ model: db.Review }]
    });

    const result = products.map((product) => {
      let avgRating = 0;

      if (product.Reviews.length > 0) {
        const sum = product.Reviews.reduce((acc, r) => acc + r.rating, 0);
        avgRating = sum / product.Reviews.length;
      }

      return {
        ...product.toJSON(),
        avgRating
      };
    });

    res.json(result);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

// GET /products/:id -> en produkt + reviews + avgRating
router.get("/:id", async (req, res) => {
  try {
    const product = await db.Product.findByPk(req.params.id, {
      include: [{ model: db.Review }]
    });

    if (!product) return res.status(404).json("Product not found");

    let avgRating = 0;

    if (product.Reviews.length > 0) {
      const sum = product.Reviews.reduce((acc, r) => acc + r.rating, 0);
      avgRating = sum / product.Reviews.length;
    }

    res.json({
      ...product.toJSON(),
      avgRating
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
});

// POST /products -> skapa produkt
router.post("/", async (req, res) => {
  try {
    const product = await db.Product.create(req.body);
    res.json(product);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

// PUT /products/:id -> uppdatera produkt
router.put("/:id", async (req, res) => {
  try {
    const product = await db.Product.findByPk(req.params.id);
    if (!product) return res.status(404).json("Product not found");

    await product.update(req.body);
    res.json(product);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

// DELETE /products/:id -> ta bort produkt
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await db.Product.destroy({
      where: { id: req.params.id }
    });

    if (!deleted) return res.status(404).json("Product not found");

    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json(error.message);
  }
});

module.exports = router;