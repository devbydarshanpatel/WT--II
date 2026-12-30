const fs = require('fs');

fs.readdir('my-data', (err, files) => {
    if (err) {
        console.log('Error:', err.message);
    } else {
        files.forEach((file) => console.log(file));
    }
});