const express = require("express");
const path = require("path");

const app = express();
const port = 3000;

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Routes
const productRoutes = require("./routes/productRoutes");

app.use("/", productRoutes);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});