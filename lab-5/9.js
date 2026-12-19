// Write a program that prints how long the system has been running (uptime) in
// seconds and in hours

const os = require('os');
const S = os.uptime();
const H = S / 3600;
console.log('System Uptime (seconds):', S);
console.log('System Uptime (hours):', H.toFixed(2));