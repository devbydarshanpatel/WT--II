// Use fs.readFileSync() to read info.txt and print the content, Compare execution
// with the asynchronous version.

const fs = require('fs');

const data = fs.readFileSync('data.txt', 'utf8');
console.log('File content:', data);