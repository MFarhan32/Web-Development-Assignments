const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  name: String,
  email: String,
  phone: String,
  address: String,
  cart: [{
    id: Number,
    name: String,
    price: Number,
    image: String,
    quantity: Number,
    note: String
  }]
});

module.exports = mongoose.model("Order", orderSchema);
