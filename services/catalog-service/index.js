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
    service: 'catalog-service',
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

// Error handling
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error', details: err.message });
});

app.listen(PORT, () => {
  console.log(`Catalog Service listening on port ${PORT}`);
  console.log(`API Documentation: http://localhost:${PORT}/api/products`);
});
