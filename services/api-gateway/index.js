const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Configuration
const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || 'http://localhost:4001';
const CATALOG_SERVICE_URL = process.env.CATALOG_SERVICE_URL || 'http://localhost:4002';

// Middleware
app.use(cors());
app.use(express.json());

// Gateway Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    service: 'gateway-service',
    timestamp: new Date().toISOString()
  });
});

// Auth Service Routes
app.get('/api/auth/health', async (req, res) => {
  try {
    const response = await axios.get(`${AUTH_SERVICE_URL}/api/health`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch auth service health', details: error.message });
  }
});

app.get('/api/auth/users', async (req, res) => {
  try {
    const response = await axios.get(`${AUTH_SERVICE_URL}/api/users`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users', details: error.message });
  }
});

// Catalog Service Routes
app.get('/api/catalog/health', async (req, res) => {
  try {
    const response = await axios.get(`${CATALOG_SERVICE_URL}/api/health`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch catalog service health', details: error.message });
  }
});

app.get('/api/catalog/products', async (req, res) => {
  try {
    const response = await axios.get(`${CATALOG_SERVICE_URL}/api/products`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products', details: error.message });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error', details: err.message });
});

// Start server
app.listen(PORT, () => {
  console.log(`API Gateway listening on port ${PORT}`);
  console.log(`Auth Service: ${AUTH_SERVICE_URL}`);
  console.log(`Catalog Service: ${CATALOG_SERVICE_URL}`);
});
