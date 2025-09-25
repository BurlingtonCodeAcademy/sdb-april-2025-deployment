// server/index.js
const express = require('express');
const path = require('path');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

const app = express();

// Use Render's PORT environment variable (important).
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(cors()); // helpful during separate-service deploys (optional if serving static from same origin)

// Serve static files from the React frontend app
app.use(express.static(path.join(__dirname, '../client/dist')));

// Simple API endpoints
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from Express API!' });
});

app.post('/api/echo', (req, res) => {
  res.json({ youSent: req.body });
});

console.log(`NODE_ENV: ${process.env.NODE_ENV}`);
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
