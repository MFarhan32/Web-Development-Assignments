require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", "./views");

// Used in the views: 2200 -> "2,200.00"
app.locals.formatPrice = (price) =>
  price.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

app.use(express.static("public"));

app.use("/", productRoutes);

// No route matched, so the page does not exist
app.use((req, res) => {
  res.status(404).render("404", {
    title: "Page not found",
    message: "The page you are looking for does not exist."
  });
});

// Error handler: four parameters and registered last
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("500");
});

// Connect to the database first, then start the server
mongoose
  .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("Could not connect to MongoDB. Check MONGO_URI in .env.");
    console.error(err.message);
    process.exit(1);
  });
