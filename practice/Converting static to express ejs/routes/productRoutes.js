const express = require("express");
const router = express.Router();

const products = require("../data/products");


router.get("/", (req, res) => {

  const sections = [
    {
      title: "Cakes",
      className: "cake",
      productsClass: "cake-products",
      banner: "cakes.png",
      bannerClass: "container-img",
      products: products.cakes
    },

    {
      title: "Sundaes",
      className: "sundaes",
      productsClass: "sundae-products",
      banner: "Sundae.jpg",
      bannerClass: "rounded-3xl",
      products: products.sundaes
    },

    {
      title: "Cookies",
      className: "cookies",
      productsClass: "cookies-products",
      products: products.cookies
    }
  ];

  res.render("index", { sections });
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