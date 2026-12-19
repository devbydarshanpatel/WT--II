const path = require('path');

const fullPath = __filename;
console.log('Directory name:', path.dirname(fullPath));
console.log('File name:', path.basename(fullPath));
console.log('File extension:', path.extname(fullPath));
console.log('Full path:', fullPath);