// Write a program that prints:
// ● Operating system name
// ● Release version
// ● Platform
// ● Architecture


const os = require('os');

console.log('Operating System Name:', os.type());
console.log('Release Version:', os.release());
console.log('Platform:', os.platform());
console.log('Architecture:', os.arch());