const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

// READ products.json
const readProducts = () => {
  const data = fs.readFileSync("products.json");
  return JSON.parse(data);
};

// WRITE products.json
const writeProducts = (data) => {
  fs.writeFileSync("products.json", JSON.stringify(data, null, 2));
};

//  ROUTES 

// 1. Get all products
app.get("/products", (req, res) => {
  const products = readProducts();
  res.json(products);
});

// 2. Add new product
app.post("/products", (req, res) => {
  const products = readProducts();

  const newProduct = {
    id: Date.now(),
    name: req.body.name,
    brand: req.body.brand,
    category: req.body.category,
    price: req.body.price,
    stock: req.body.stock
  };

  products.push(newProduct);
  writeProducts(products);

  res.status(201).json(newProduct);
});

// 3. Check product stock
app.get("/products/:id/stock", (req, res) => {
  const products = readProducts();
  const product = products.find(p => p.id == req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json({
    product: product.name,
    stock: product.stock
  });
});

// 4. Update stock
app.put("/products/:id/stock", (req, res) => {
  const products = readProducts();
  const product = products.find(p => p.id == req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  product.stock = req.body.stock;
  writeProducts(products);

  res.json({ message: "Stock updated", product });
});

//  SERVER 

app.listen(3000, () => {
  console.log("Inventory Server running on port 3000");
});
