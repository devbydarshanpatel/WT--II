// Create a webapp with 5 pages like about, contact etc.. using “http” core module
// in NodeJS.

const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.end('Welcome to the Home Page\n');
    } else if (req.url === '/about') {
        res.end('Welcome to the About Page\n');
    } else if (req.url === '/contact') {
        res.end('Welcome to the Contact Page\n');
    } else if (req.url === '/services') {
        res.end('Welcome to the Services Page\n');
    } else if (req.url === '/portfolio') {
        res.end('Welcome to the Portfolio Page\n');
    } else {
        res.end('404 Not Found\n');
    }
});
server.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');
});