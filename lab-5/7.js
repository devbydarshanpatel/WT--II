// Write a program that prints the total memory and free memory in GB

const os = require('os');
const tm = os.totalmem() / (1024 ** 3);
const fm = os.freemem() / (1024 ** 3);

console.log('Total Memory (GB):', tm.toFixed(2));
console.log('Free Memory (GB):', fm.toFixed(2));