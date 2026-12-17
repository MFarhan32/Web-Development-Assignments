const express = require("express");
const router = express.Router();

const Product = require("../server/models/product");


router.get("/", (req, res) => {

  const sections = [
    {
      title: "Cakes",
      className: "cake",
      productsClass: "cake-products",
      banner: "cakes.png",
      bannerClass: "container-img",
      category: "cakes"
    },

    {
      title: "Sundaes",
      className: "sundaes",
      productsClass: "sundae-products",
      banner: "Sundae.jpg",
      bannerClass: "rounded-3xl",
      category: "sundaes"
    },

    {
      title: "Cookies",
      className: "cookies",
      productsClass: "cookies-products",
      category: "cookies"
    }
  ];

  res.render("index", { sections });
});


router.get(["/cart", "/cart.html"], (req, res) => {
  res.render("cart");
});

router.get("/register", (req, res) => {
  res.render("register");
});

router.get("/login", (req, res) => {
  res.render("login");
});

router.get("/product/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!id) {
    return res.status(400).send("Invalid product ID.");
  }

  const product = await Product.findOne({ id });

  if (!product) {
    return res.status(404).send("Product not found");
  }

  res.render("product", { product });
});

module.exports = router;