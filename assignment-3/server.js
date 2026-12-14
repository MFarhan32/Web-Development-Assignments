const express = require("express");
const expressLayouts = require("express-ejs-layouts");


const app = express();
app.use(expressLayouts);
app.set("layout", "layout");
const port = 3000;

// View engine
app.set("view engine", "ejs");

app.set("views", "views");

// Static files
app.use(express.static("public"));

// Routes
const productRoutes = require("./routes/productRoutes");

app.use("/", productRoutes);



app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
}); 