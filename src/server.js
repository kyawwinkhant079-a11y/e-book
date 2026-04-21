const express = require('express');
const app = express();
const path = require('path');

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/books', (req, res) => {
    res.json([
        { id: 1, title: "DevOps Handbook", author: "Gene Kim" },
        { id: 2, title: "Docker Deep Dive", author: "Nigel Poulton" }
    ]);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`E-Library running on port ${PORT}`));