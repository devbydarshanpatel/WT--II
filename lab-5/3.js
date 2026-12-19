// Write a program to fix the path="//folder//subfolder////file.txt" using path.normalize() and display the clean normalised path.


const path = require('path');
const p = "//folder//subfolder////file.txt";
const n = path.normalize(problematicPath);

console.log('Original path:', p);
console.log('Normalised path:', n);