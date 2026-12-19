// Write a Node.js program that prints details about the currently logged-in user in
// operating system

const os = require('os');
const userInfo = os.userInfo();

console.log('Username:', userInfo.username);
console.log('Home Directory:', userInfo.homedir);
console.log('Shell:', userInfo.shell);