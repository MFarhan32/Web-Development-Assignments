const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { Q, T, SHIPPING } = require("../config");

const router = express.Router();

// Go back to the page the form was sent from
function goBack(req, res) {
  res.redirect(req.get("Referrer") || "/");
}

// Returns an error message if qty is more than Q or more than the stock
function checkLimit(product, qty) {
  const limit = Math.min(Q, product.stock);

  if (qty <= limit) return null;
  if (limit === Q) return `You can have at most ${Q} of ${product.name} in your cart`;
  return `Only ${product.stock} of ${product.name} in stock`;
}

// GET /cart - cart page with the bill
router.get("/", async (req, res) => {
  const cart = req.session.cart || [];

  // One query for all the products of the cart
  const ids = cart.map((item) => item.productId);
  const products = await Product.find({ _id: { $in: ids } });

  // Drop the items whose product has been deleted from the database
  const available = cart.filter((item) =>
    products.some((product) => product.id === item.productId)
  );
  if (available.length < cart.length) {
    req.session.cart = available;
    req.flash("error", "An item was removed from your cart because it is no longer available");
    return res.redirect("/cart");
  }

  const items = cart.map((item) => {
    const product = products.find((product) => product.id === item.productId);
    return { product, qty: item.qty, lineTotal: product.price * item.qty };
  });

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const shipping = subtotal >= T ? 0 : SHIPPING;

  res.render("cart", {
    title: "Your Cart",
    items,
    subtotal,
    shipping,
    total: subtotal + shipping,
    remaining: T - subtotal
  });
});

// POST /cart/add/:id - cards send no quantity, so it is 1 by default
router.post("/add/:id", async (req, res) => {
  const { id } = req.params;
  const qty = parseInt(req.body?.qty ?? 1, 10);

  const product = mongoose.isValidObjectId(id)
    ? await Product.findById(id)
    : null;

  if (!product) {
    req.flash("error", "Product not found");
    return goBack(req, res);
  }

  if (product.stock === 0) {
    req.flash("error", `${product.name} is out of stock`);
    return goBack(req, res);
  }

  if (Number.isNaN(qty) || qty < 1) {
    req.flash("error", "Please enter a quantity of 1 or more");
    return goBack(req, res);
  }

  const cart = req.session.cart || [];
  const item = cart.find((item) => item.productId === product.id);
  const newQty = item ? item.qty + qty : qty;

  const limitError = checkLimit(product, newQty);
  if (limitError) {
    req.flash("error", limitError);
    return goBack(req, res);
  }

  if (item) {
    item.qty = newQty;
  } else {
    cart.push({ productId: product.id, qty });
  }

  req.session.cart = cart;
  req.flash("success", `${product.name} added to cart`);
  goBack(req, res);
});

// POST /cart/update/:id - same limits as add, 0 or less removes the item
router.post("/update/:id", async (req, res) => {
  const { id } = req.params;
  const qty = parseInt(req.body?.qty, 10);
  const cart = req.session.cart || [];
  const item = cart.find((item) => item.productId === id);

  if (!item) {
    req.flash("error", "This product is not in your cart");
    return res.redirect("/cart");
  }

  if (Number.isNaN(qty)) {
    req.flash("error", "Please enter a valid quantity");
    return res.redirect("/cart");
  }

  if (qty <= 0) {
    req.session.cart = cart.filter((item) => item.productId !== id);
    req.flash("success", "Item removed from cart");
    return res.redirect("/cart");
  }

  const product = await Product.findById(id);
  if (!product) {
    return res.redirect("/cart"); // GET /cart drops the deleted product
  }

  const limitError = checkLimit(product, qty);
  if (limitError) {
    req.flash("error", limitError);
    return res.redirect("/cart");
  }

  item.qty = qty;
  req.flash("success", `${product.name} quantity updated`);
  res.redirect("/cart");
});

// POST /cart/remove/:id
router.post("/remove/:id", (req, res) => {
  const cart = req.session.cart || [];
  req.session.cart = cart.filter((item) => item.productId !== req.params.id);
  req.flash("success", "Item removed from cart");
  res.redirect("/cart");
});

// POST /cart/clear
router.post("/clear", (req, res) => {
  req.session.cart = [];
  req.flash("success", "Your cart has been cleared");
  res.redirect("/cart");
});

module.exports = router;
