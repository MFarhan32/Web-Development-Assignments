const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

// Each category is one section of the menu
const sections = [
  { title: "Cakes", gridClass: "cake-products", banner: "cakes.png" },
  { title: "Sundaes", gridClass: "sundae-products", banner: "Sundae.jpg" },
  { title: "Cookies", gridClass: "cookies-products" }
];

// GET / - home page with all products from the database
router.get("/", async (req, res) => {
  const products = await Product.find();

  res.render("index", {
    title: "Layers Menu | Online Shopping",
    products,
    sections
  });
});

// GET /products/:id - page of one product
router.get("/products/:id", async (req, res) => {
  const { id } = req.params;

  // findById throws an error for an id like "abc", so check it first
  const product = mongoose.isValidObjectId(id)
    ? await Product.findById(id)
    : null;

  if (!product) {
    return res.status(404).render("404", {
      title: "Product not found",
      message: "This product does not exist or has been removed from our menu."
    });
  }

  res.render("product", { title: product.name, product });
});

module.exports = router;
