const express = require("express");
const router = express.Router();
const db = require("../models");

// POST /cart/addProduct
router.post("/addProduct", async (req, res) => {
  try {
    const { userId, productId, amount } = req.body;

    if (!userId || !productId || amount === undefined) {
      return res.status(400).json({ message: "userId, productId och amount krävs" });
    }

    const parsedUserId = Number(userId);
    const parsedProductId = Number(productId);
    const parsedAmount = Number(amount);

    if (
      Number.isNaN(parsedUserId) ||
      Number.isNaN(parsedProductId) ||
      Number.isNaN(parsedAmount)
    ) {
      return res.status(400).json({ message: "userId, productId och amount måste vara nummer" });
    }

    if (parsedAmount < 1) {
      return res.status(400).json({ message: "amount måste vara minst 1" });
    }

    const user = await db.User.findByPk(parsedUserId);
    if (!user) {
      return res.status(404).json({ message: `User med id ${parsedUserId} hittades inte` });
    }

    const product = await db.Product.findByPk(parsedProductId);
    if (!product) {
      return res.status(404).json({ message: `Product med id ${parsedProductId} hittades inte` });
    }

    const [cart] = await db.Cart.findOrCreate({
      where: { userId: parsedUserId }
    });

    const [item, created] = await db.CartItem.findOrCreate({
      where: {
        cartId: cart.id,
        productId: parsedProductId
      },
      defaults: {
        quantity: parsedAmount
      }
    });

    if (!created) {
      item.quantity += parsedAmount;
      await item.save();
    }

    const fullCart = await db.Cart.findByPk(cart.id, {
      include: [
        {
          model: db.CartItem,
          include: [{ model: db.Product }]
        }
      ]
    });

    return res.status(200).json(fullCart);
  } catch (error) {
    console.error("POST /cart/addProduct ERROR:", error);
    return res.status(500).json({
      message: "Något gick fel när produkten skulle läggas till i kundvagnen",
      error: error.message
    });
  }
});

// PUT /cart/updateQuantity
router.put("/updateQuantity", async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    if (!userId || !productId || quantity === undefined) {
      return res.status(400).json({ message: "userId, productId och quantity krävs" });
    }

    const parsedUserId = Number(userId);
    const parsedProductId = Number(productId);
    const parsedQuantity = Number(quantity);

    if (
      Number.isNaN(parsedUserId) ||
      Number.isNaN(parsedProductId) ||
      Number.isNaN(parsedQuantity)
    ) {
      return res.status(400).json({ message: "userId, productId och quantity måste vara nummer" });
    }

    const cart = await db.Cart.findOne({
      where: { userId: parsedUserId },
      order: [["createdAt", "DESC"]]
    });

    if (!cart) {
      return res.status(404).json({ message: "Cart hittades inte" });
    }

    const item = await db.CartItem.findOne({
      where: { cartId: cart.id, productId: parsedProductId }
    });

    if (!item) {
      return res.status(404).json({ message: "CartItem hittades inte" });
    }

    if (parsedQuantity <= 0) {
      await item.destroy();
      return res.status(200).json({ message: "Produkten togs bort från kundvagnen" });
    }

    item.quantity = parsedQuantity;
    await item.save();

    return res.status(200).json(item);
  } catch (error) {
    console.error("PUT /cart/updateQuantity ERROR:", error);
    return res.status(500).json({
      message: "Något gick fel när antal skulle uppdateras",
      error: error.message
    });
  }
});

// GET /cart/:userId
router.get("/:userId", async (req, res) => {
  try {
    const userId = Number(req.params.userId);

    if (Number.isNaN(userId)) {
      return res.status(400).json({ message: "Ogiltigt userId" });
    }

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

    if (!cart) {
      return res.status(200).json({
        cartId: null,
        userId,
        items: [],
        total: 0
      });
    }

    const validCartItems = (cart.CartItems || []).filter((ci) => ci.Product);

    const items = validCartItems.map((ci) => ({
      productId: ci.productId,
      name: ci.Product.name,
      price: ci.Product.price,
      quantity: ci.quantity,
      imageUrl: ci.Product.imageUrl,
      category: ci.Product.category,
      sum: ci.Product.price * ci.quantity
    }));

    const total = items.reduce((acc, item) => acc + item.sum, 0);

    return res.status(200).json({
      cartId: cart.id,
      userId: cart.userId,
      items,
      total
    });
  } catch (error) {
    console.error("GET /cart/:userId ERROR:", error);
    return res.status(500).json({
      message: "Något gick fel när kundvagnen hämtades",
      error: error.message
    });
  }
});

// DELETE /cart/removeProduct
router.delete("/removeProduct", async (req, res) => {
  try {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({ message: "userId och productId krävs" });
    }

    const parsedUserId = Number(userId);
    const parsedProductId = Number(productId);

    if (Number.isNaN(parsedUserId) || Number.isNaN(parsedProductId)) {
      return res.status(400).json({ message: "userId och productId måste vara nummer" });
    }

    const cart = await db.Cart.findOne({
      where: { userId: parsedUserId },
      order: [["createdAt", "DESC"]]
    });

    if (!cart) {
      return res.status(404).json({ message: "Cart hittades inte" });
    }

    const deleted = await db.CartItem.destroy({
      where: {
        cartId: cart.id,
        productId: parsedProductId
      }
    });

    if (!deleted) {
      return res.status(404).json({ message: "Produkten finns inte i kundvagnen" });
    }

    return res.status(200).json({ message: "Produkten togs bort från kundvagnen" });
  } catch (error) {
    console.error("DELETE /cart/removeProduct ERROR:", error);
    return res.status(500).json({
      message: "Något gick fel när produkten skulle tas bort från kundvagnen",
      error: error.message
    });
  }
});

module.exports = router;