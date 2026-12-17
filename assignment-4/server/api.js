const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const Product = require("./models/product");
const User = require("./models/user");
const Order = require("./models/order");

router.get("/products", async (req, res) => {
  const products = await Product.find();
  res.status(200).json(products);
});

router.get("/products/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Invalid product ID." });
  }

  const product = await Product.findOne({ id });
  if (!product) {
    return res.status(404).json({ error: "Product not found." });
  }
  res.status(200).json(product);
});

router.post("/auth/register", async (req, res) => {
  if (!req.body || !req.body.name || !req.body.email || !req.body.password) {
    return res.status(400).json({ error: "Enter your name, email and password." });
  }

  const { name, email, password } = req.body;
  const user = await User.findOne({ email });
  if (user) {
    return res.status(400).json({ error: "Email already registered." });
  }

  const hashed = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hashed });
  res.status(201).json({ message: "Account created. Please log in." });
});

router.post("/auth/login", async (req, res) => {
  if (!req.body || !req.body.email || !req.body.password) {
    return res.status(400).json({ error: "Enter your email and password." });
  }

  const { email, password } = req.body;
  const user = await User.findOne({ email });
  const valid = user && await bcrypt.compare(password, user.password);
  if (!valid) {
    return res.status(401).json({ error: "Invalid email or password." });
  }

  req.session.userId = user._id;
  res.status(200).json({ message: "Login successful." });
});

function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Please log in before placing an order." });
  }
  next();
}

router.post("/orders", requireAuth, async (req, res) => {
  if (!req.body || !Array.isArray(req.body.cart) || req.body.cart.length === 0) {
    return res.status(400).json({ error: "Your cart is empty." });
  }

  const { name, email, phone, address, cart } = req.body;
  await Order.create({ userId: req.session.userId, name, email, phone, address, cart });
  res.status(201).json({ message: "Thank you! Your order has been placed." });
});

module.exports = router;
