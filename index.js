const express = require('express');
const cors = require('cors'); // Enables CORS for cross-origin requests
const walletRoutes = require('./routes/walletRoutes'); // Ensure the path is correct 
require('dotenv').config(); // Load environment variables from .env file

const app = express();
const PORT = 4060

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Parse JSON request bodies

// Use the wallet routes under "/api/verificaton"
app.use('/api/wallet', walletRoutes);

// 404 fallback (optional)
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start the Server
app.listen(PORT, () => {
  console.log(`Server is running at https://localhost:${PORT}`);
});