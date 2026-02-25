const express = require('express');
const app = express();
app.use(express.json()); // Middleware to parse JSON bodies

// const  notes = []

app.post('/notes', (req, res) => {
    // const { title, content } = req.body;
    // const newNote = { title, content };
    // notes.push(newNote);
    // res.status(201).json(newNote);
    console.log('Received a POST request to /notes');
    console.log(req.body);
    res.send(req.body)
});

module.exports = app;
