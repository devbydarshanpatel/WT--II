// Create a webapp with 5 pages like about, contact etc.. using ExpressJS.

const express = require('express');
const app = express();
app.get('/', (req, res,next) => {
    res.send('Welcome to the Home Page');
    next();
});
app.get('/about', (req, res,next) => {
    res.send('Welcome to the About Page');
    next();
});
app.get('/contact', (req, res,next) => {
    res.send('Welcome to the Contact Page');
    next();
});
app.get('/services', (req, res,next) => {
    res.send('Welcome to the Services Page');
    next();
});
app.get('/products', (req, res,next) => {
    res.send('Welcome to the Products Page');
    next();
});
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');
});