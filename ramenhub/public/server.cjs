const express = require('express');
const path = require('path');

const app = express();

// Serve static files FIRST
app.use(express.static(path.join(__dirname, 'public')));

// Catch-all: send index.html for non-file routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('🍜 RamenHub running at http://localhost:' + PORT);
});
