require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");
const { P } = require("./config");

const products = [
  {
    name: "Mousse",
    price: 2200,
    category: "Cakes",
    image: "Mousse.jpg",
    description: "The Lightest Chocolate Cake in Town! (Approximately 2.5 LBS)"
  },
  {
    name: "Ferrero Classic",
    price: 2600,
    category: "Cakes",
    image: "FerreroClassic.jpg",
    description:
      "Made From 100% Ferrero Hazelnut Chocolate & Roasted Nuts! (Approximately 2.5 LBS)"
  },
  {
    name: "Lotus Three Milk",
    price: 3400,
    category: "Cakes",
    image: "LotusThreeMilk.jpg",
    description:
      "Lotus Biscoff Spread on Top With Cream Cheese and a Fluffy Vanilla Milky Sponge With Lotus Crumbs on Sides (Approximately 2.5 LBS)",
    stock: 3
  },
  {
    name: "Hershey's Cake",
    price: 2000,
    category: "Cakes",
    image: "Hershey'sCake.jpg",
    description:
      "Our New Chocolate Sponge With a New Creamy Fudge Icing, Layered With a Thin Silky Imported Chocolate (Approximately 2.5 LBS)"
  },
  {
    name: "Lotus Sundae",
    price: 500,
    category: "Sundaes",
    image: "sundae1.jpg",
    description:
      "Caramel With Rock Salt Topped Over Brownie, Crème Cheese, Short Bread Biscuits & Rich Chocolate!"
  },
  {
    name: "Tres Berry Leches",
    price: 550,
    category: "Sundaes",
    image: "sundae2.jpg",
    description:
      "Introducing a new cake sponge soaked in three types of milk with tangy mixed berry compote"
  },
  {
    name: "Galaxy Sundae",
    price: 500,
    category: "Sundaes",
    image: "sundae5.jpg",
    description:
      "Oreo Fudge Brownie, Crème Cheese, Short Bread Biscuits & Galaxy Chocolate!",
    stock: 0
  },
  {
    name: "Red Velvet",
    price: 370,
    category: "Cookies",
    image: "cookie1.jpg",
    description:
      "Soft Red Velvet Cookie Dough Blended With Dark Chocolate Chunks and Imported Cream Cheese",
    stock: 25
  },
  {
    name: "Double Chocolate",
    price: 370,
    category: "Cookies",
    image: "cookie3.jpg",
    description:
      "Made With Deeply Nutty Brown Butter and Loaded With Thick-cut Dark Chocolate Chunks. Rich, Warm, and Irresistibly Gooey in Every Bite",
    stock: 25
  },
  {
    name: "Chocolate Marble",
    price: 370,
    category: "Cookies",
    image: "cookie5.jpg",
    description:
      "A Beautiful Swirl of Chocolate and Vanilla Cookie Dough, Lightly Sprinkled With Sea Salt to Enhance Every Sweet, Buttery Bite",
    stock: 25
  }
];

async function seed() {
  if (products.length !== P) {
    throw new Error(`Expected ${P} products but found ${products.length}`);
  }

  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log(`${products.length} products saved.`);
}

seed()
  .catch((err) => {
    console.error("Seeding failed:", err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
