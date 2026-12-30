// Create a program that writes the text into a file named output.txt.\

const fs = require('fs');
const text = 'This is a sample text to be written into the file.';

fs.writeFile('output.txt', text, (err) => {
    if (err) {
        console.error('Error writing to the file:', err);
        return;
    }
    console.log('Text has been written to output.txt');
});