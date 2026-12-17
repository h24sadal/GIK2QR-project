const express = require("express");
const router = express.Router();
const db = require("../models");

// POST /reviews -> skapa review
router.post("/", async (req, res) => {
  try {
    const review = await db.Review.create(req.body);
    res.json(review);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

// GET /reviews/product/:productId -> reviews för en produkt
router.get("/product/:productId", async (req, res) => {
  try {
    const reviews = await db.Review.findAll({
      where: { productId: req.params.productId }
    });

    res.json(reviews);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

module.exports = router;