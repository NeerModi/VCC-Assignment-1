const express = require('express');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4001;

// Middleware
app.use(express.json());

// In-memory database for demo purposes
let users = [
  { id: '1', name: 'John Doe', email: 'john@example.com', createdAt: new Date().toISOString() },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', createdAt: new Date().toISOString() }
];

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    service: 'auth-service',
    timestamp: new Date().toISOString()
  });
});

// Get all users
app.get('/api/users', (req, res) => {
  console.log(`[${new Date().toISOString()}] GET /api/users`);
  res.json({
    success: true,
    data: users,
    count: users.length
  });
});

// Get user by ID
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  console.log(`[${new Date().toISOString()}] GET /api/users/${req.params.id}`);
  res.json({
    success: true,
    data: user
  });
});

// Create user
app.post('/api/users', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  
  const user = {
    id: uuidv4(),
    name,
    email,
    createdAt: new Date().toISOString()
  };
  
  users.push(user);
  console.log(`[${new Date().toISOString()}] POST /api/users - Created user ${user.id}`);
  
  res.status(201).json({
    success: true,
    data: user
  });
});

// Update user
app.put('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  if (req.body.name) user.name = req.body.name;
  if (req.body.email) user.email = req.body.email;
  
  console.log(`[${new Date().toISOString()}] PUT /api/users/${req.params.id}`);
  res.json({
    success: true,
    data: user
  });
});

// Delete user
app.delete('/api/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const deletedUser = users.splice(index, 1);
  console.log(`[${new Date().toISOString()}] DELETE /api/users/${req.params.id}`);
  
  res.json({
    success: true,
    message: 'User deleted',
    data: deletedUser[0]
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error', details: err.message });
});

app.listen(PORT, () => {
  console.log(`User Service listening on port ${PORT}`);
  console.log(`API Documentation: http://localhost:${PORT}/api/users`);
});
