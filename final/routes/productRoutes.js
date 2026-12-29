const express = require("express");

const router = express.Router();

// Home page
router.get("/", (req, res) => {
  res.render("index", { title: "Layers Menu | Online Shopping" });
});

// Product page
router.get("/products/:id", (req, res) => {
  res.render("product", { title: "Product Page" });
});

module.exports = router;
