// Create a webapp in NodeJS which reads files like about.txt, contact.txt and
// display it using express

const express = require('express');
const fs = require('fs');
const app = express();

app.get('/', (req, res) => {
    fs.readFile('about.txt', 'utf8', (err, data) => {
        if (err) {
            res.send('Error reading file');
        } else {
            res.send(data);
        }
    });
});

app.get('/contact', (req, res) => {
    fs.readFile('contact.txt', 'utf8', (err, data) => {
        if (err) {
            res.send('Error reading file');
        } else {
            res.send(data);
        }
    });
});
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');
});