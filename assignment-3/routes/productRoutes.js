const express = require("express");
const router = express.Router();

const products = require("../public/products.json");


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

router.get("/product/:id", (req, res) => {
  const id = Number(req.params.id);

  const allProducts = [
    ...products.cakes,
    ...products.sundaes,
    ...products.cookies
  ];

  const product = allProducts.find(product => product.id === id);

  if (!product) {
    return res.status(404).send("Product not found");
  }

  res.render("product", { product });
});

module.exports = router;