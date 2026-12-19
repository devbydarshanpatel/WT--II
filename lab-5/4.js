// Write a program that checks whether the given path is absolute or relative paths

const path = require('path');
const givenPath = '/users/arjun/documents/project';
const isAbsPath = path.isAbsolute(givenPath);

console.log('Given path:', givenPath);
console.log('Is absolute path:', isAbsPath);