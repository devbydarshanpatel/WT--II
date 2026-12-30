            // Create a program that appends the text into a file named output.txt.

            const fs = require('fs');

            fs.appendFile('output.txt', 'Hello, World!', (err) => {
                if (err) {
                    console.error(err);
                } else {
                    console.log('Text appended to file');
                }
            });