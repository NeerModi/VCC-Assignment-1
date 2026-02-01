const express = require('express');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4002;

// Middleware
app.use(express.json());

// In-memory database for demo purposes
let products = [
  { id: '1', name: 'Laptop', price: 999.99, category: 'Electronics', createdAt: new Date().toISOString() },
  { id: '2', name: 'Mouse', price: 29.99, category: 'Electronics', createdAt: new Date().toISOString() },
  { id: '3', name: 'Keyboard', price: 79.99, category: 'Electronics', createdAt: new Date().toISOString() }
];

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    service: 'product-service',
    timestamp: new Date().toISOString()
  });
});

// Get all products
app.get('/api/products', (req, res) => {
  console.log(`[${new Date().toISOString()}] GET /api/products`);
  res.json({
    success: true,
    data: products,
    count: products.length
  });
});

// Get product by ID
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  console.log(`[${new Date().toISOString()}] GET /api/products/${req.params.id}`);
  res.json({
    success: true,
    data: product
  });
});

// Create product
app.post('/api/products', (req, res) => {
  const { name, price, category } = req.body;
  if (!name || !price || !category) {
    return res.status(400).json({ error: 'Name, price, and category are required' });
  }
  
  const product = {
    id: uuidv4(),
    name,
    price: parseFloat(price),
    category,
    createdAt: new Date().toISOString()
  };
  
  products.push(product);
  console.log(`[${new Date().toISOString()}] POST /api/products - Created product ${product.id}`);
  
  res.status(201).json({
    success: true,
    data: product
  });
});

// Update product
app.put('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  if (req.body.name) product.name = req.body.name;
  if (req.body.price) product.price = parseFloat(req.body.price);
  if (req.body.category) product.category = req.body.category;
  
  console.log(`[${new Date().toISOString()}] PUT /api/products/${req.params.id}`);
  res.json({
    success: true,
    data: product
  });
});

// Delete product
app.delete('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  const deletedProduct = products.splice(index, 1);
  console.log(`[${new Date().toISOString()}] DELETE /api/products/${req.params.id}`);
  
  res.json({
    success: true,
    message: 'Product deleted',
    data: deletedProduct[0]
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error', details: err.message });
});

app.listen(PORT, () => {
  console.log(`Product Service listening on port ${PORT}`);
  console.log(`API Documentation: http://localhost:${PORT}/api/products`);
});
