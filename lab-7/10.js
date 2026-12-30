const fs = require('fs');

console.log('Watching watchme.txt for changes...');

fs.watch('watchme.txt', (eventType) => {
    if (eventType === 'change') {
        console.log('File Changed');
    }
});