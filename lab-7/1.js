// Write a Node.js program that uses fs.readFile() to read a file named data.txt
// asynchronously and print its content on the console.

const fs = require('fs');

fs.readFile('data.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading the file:', err);
        return;
    }
    console.log('File content:', data);
});