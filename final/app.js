require("dotenv").config();
const express = require("express");
const productRoutes = require("./routes/productRoutes");

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", "./views");

app.use(express.static("public"));

app.use("/", productRoutes);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
