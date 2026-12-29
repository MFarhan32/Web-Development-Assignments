const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { Q } = require("../config");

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

module.exports = router;
