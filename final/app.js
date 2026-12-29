require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const flash = require("connect-flash");
const requestLogger = require("./middleware/requestLogger");
const setLocals = require("./middleware/setLocals");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");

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

app.use(requestLogger); // first, so that it sees every request
app.use(express.static("public"));
app.use(express.urlencoded({ extended: false })); // reads the form data

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", maxAge: 60 * 60 * 1000 } // 1 hour
  })
);
app.use(flash());
app.use(setLocals); // after session and flash, before the routes

app.use("/", productRoutes);
app.use("/cart", cartRoutes);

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

if (!process.env.SESSION_SECRET) {
  console.error("SESSION_SECRET is missing in .env.");
  process.exit(1);
}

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
