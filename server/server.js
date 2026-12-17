const express = require("express");
const cors = require("cors");
const db = require("./models");

const productRoutes = require("./routes/productRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const cartRoutes = require("./routes/cartRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();
const PORT = 5000;

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://127.0.0.1:5174",
    ],
  })
);

app.use(express.json());

app.use("/products", productRoutes);
app.use("/reviews", reviewRoutes);
app.use("/cart", cartRoutes);
app.use("/users", userRoutes);

app.get("/", (req, res) => {
  res.send("Server fungerar!");
});

// 🔥 FIX: skapa test-user automatiskt
async function ensureTestUser() {
  try {
    const existingUser = await db.User.findByPk(1);

    if (!existingUser) {
      await db.User.create({
        id: 1,
        name: "Test User",
        email: "test@test.com",
      });

      console.log("✅ Test user (id=1) skapad");
    } else {
      console.log("ℹ️ Test user finns redan");
    }
  } catch (error) {
    console.error("❌ Kunde inte skapa test user:", error.message);
  }
}

db.sequelize
  .sync()
  .then(async () => {
    console.log("✅ Database synced");

    // 👉 skapa user efter sync
    await ensureTestUser();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("❌ Sync error:", err.message);
  });
  
