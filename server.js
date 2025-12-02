const express = require('express'); 
const path = require('path');

const app = express();
const port = 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Handle GET requests to the root URL ('/')
app.get('/', (req, res) => {
    // Send the index.html file from the 'public' directory
    res.sendFile(path.join(__dirname, 'public/index.html'));
});


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});