// Create a webapp in NodeJS which reads files like about.txt, contact.txt and
// display it using http core module

const http = require('http');
const fs = require('fs');
const path = require('path');

const app = http.createServer((req, res) => {
    if (req.url === '/about') {
    fs.readFile('about.txt', 'utf8', (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('File not found');
        } else {
            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end(data);
        }
    });
} else if (req.url === '/contact') {
    fs.readFile('contact.txt', 'utf8', (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('File not found');
        } else {
            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end(data);
        }
    });
} else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('File not found');
}
});
app.listen(3000);
