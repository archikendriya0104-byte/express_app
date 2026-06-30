const express = require('express');
const app = express();
const PORT = 3000;

// Root route that responds to incoming requests
app.get('/', (req, res) => {
  res.send('Hello, your Express server is working!');
});

// Start the server and listen on port 3000
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
