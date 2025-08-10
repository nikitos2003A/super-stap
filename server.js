const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
const products = require("./data/products");
const categories = [...new Set(products.map(p => p.category))];

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

let cart = [];

const cartCount = req => cart.length;

app.get("/", (req, res) => {
  const { q = "", category, sort = "" } = req.query;
  let list = [...products];

  if (category) list = list.filter(p => p.category === category);
  if (q) list = list.filter(p => p.title.toLowerCase().includes(q.toLowerCase()));

  if (sort === "price_asc") list.sort((a, b) => a.price - b.price);
  if (sort === "price_desc") list.sort((a, b) => b.price - a.price);
  if (sort === "rating_desc") list.sort((a, b) => b.rating - a.rating);

  res.render("catalog", {
    products: list,
    categories,
    activeCategory: category,
    q,
    sort,
    cartCount: cartCount(req)
  });
});

app.post("/add-to-cart", (req, res) => {
  const { productId } = req.body;
  const product = products.find(p => p.id === productId);
  if (product) cart.push(product);
  res.redirect("/");
});

app.get("/cart", (req, res) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  res.render("cart", { cart, total });
});

app.get("/checkout", (req, res) => {
  res.render("checkout", { cart });
});

app.post("/checkout", (req, res) => {
  const { name, address, payment } = req.body;
  // simple order confirmation logic
  cart = []; // clear cart
  res.render("success", { name });
});

app.listen(port, () => console.log(`📱 Phone store listening on port ${port}`));

let favorites = [];

app.post("/toggle-favorite", (req, res) => {
  const { productId } = req.body;
  if (favorites.includes(productId)) {
    favorites = favorites.filter(id => id !== productId);
  } else {
    favorites.push(productId);
  }
  res.redirect("/");
});

products.forEach(p => {
  p.favorite = favorites.includes(p.id);
});
