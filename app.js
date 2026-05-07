const express = require('express');
const mongoose = require('mongoose');

const app = express();

mongoose.connect('mongodb://db:27017/test')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get('/', (req, res) => {
    res.send("Hello from Docker + Jenkins 🚀");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
}); 