const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, '../data/products.json');

function readProducts() {
  const data = fs.readFileSync(productsPath, 'utf-8');
  return JSON.parse(data);
}

function writeProducts(products) {
  fs.writeFileSync(productsPath, JSON.stringify(products, null, 2));
}

router.get('/', (req, res) => {
  const { category, search, page = 1, limit = 20 } = req.query;
  let products = readProducts();

  if (category) {
    products = products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    products = products.filter(
      (p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );
  }

  const total = products.length;
  const start = (Number(page) - 1) * Number(limit);
  const paginated = products.slice(start, start + Number(limit));

  res.json({ products: paginated, total });
});

router.get('/:id', (req, res) => {
  const products = readProducts();
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

router.post('/', (req, res) => {
  const products = readProducts();
  const newProduct = {
    id: Date.now(),
    ...req.body,
    createdAt: new Date().toISOString(),
  };
  products.unshift(newProduct);
  writeProducts(products);
  res.status(201).json(newProduct);
});

module.exports = router;
