// server.js - Node.js Express Server for RamenHub
// ES Module version

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API Routes (Optional - for future backend integration)
app.get('/api/restaurants', (req, res) => {
  res.json({
    success: true,
    message: 'API is working!'
  });
});

// Serve React app
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Catch all - serve React app for any route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════╗
  ║     🍜 RamenHub Server Running     ║
  ║                                    ║
  ║  Local:  http://localhost:${PORT}     ║
  ║  Ready:  ${new Date().toLocaleTimeString()}            ║
  ╚════════════════════════════════════╝
  `);
});