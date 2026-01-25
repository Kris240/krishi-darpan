const express = require('express');
const app = express();

app.get('/test', (req, res) => {
  res.json({ status: 'Simple server working!' });
});

const PORT = 3001;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Simple server running on port ${PORT}`);
});

console.log('Testing simple server...');