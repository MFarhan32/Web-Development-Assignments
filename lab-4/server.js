const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/product");
require("dotenv").config();

const app = express();
const port = 3000;

app.use(express.static("public"));

app.get("/api/products", async (req, res) => {
  const products = await Product.find();
  res.status(200).json(products);
});

mongoose.connect(process.env.MONGO_URI).then(() => {
  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
}).catch(() => {
  console.log("Could not connect to MongoDB. Check MONGO_URI in .env and Atlas access.");
});
