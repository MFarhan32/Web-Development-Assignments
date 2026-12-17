const express = require("express");
const expressLayouts = require("express-ejs-layouts");
const session = require("express-session");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(expressLayouts);
app.set("layout", "layout");
const port = 3000;

app.set("view engine", "ejs");
app.set("views", "views");
app.use(express.static("public"));
app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, secure: false, maxAge: 30 * 60 * 1000 }
}));

const productRoutes = require("./routes/productRoutes");
const api = require("./server/api");

app.use("/", productRoutes);
app.use("/api", api);

mongoose.connect(process.env.MONGO_URI).then(() => {
  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
}).catch(() => {
  console.log("Could not connect to MongoDB. Check MONGO_URI in .env and Atlas access.");
});
