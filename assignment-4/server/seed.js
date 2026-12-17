const mongoose = require("mongoose");
const Product = require("./models/product");
const products = require("../data/products");
require("dotenv").config();

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);

  for (let category of ["cakes", "sundaes", "cookies"]) {
    for (let product of products[category]) {
      product.category = category;
    }
    await Product.insertMany(products[category]);
  }

  console.log("Products saved.");
  await mongoose.disconnect();
}

seed();
