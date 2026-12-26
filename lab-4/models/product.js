const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  name: String,
  image: String,
  description: String,
  price: Number,
  category: String
});

module.exports = mongoose.model("Product", productSchema);
