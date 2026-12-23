// Write a Node.js program using child_process.exec() to run the shell command to
// check the current version of node
// const { exec } = require('child_process');

// exec('node -v', (error, stdout, stderr) => {
//     if (error) {
//         console.log(`Error: ${error.message}`);
//         return;
//     } else if (stderr) {
//         console.log(`Stderr: ${stderr}`);
//         return;
//     } else {
//         console.log(`Current Node.js version: ${stdout}`);
//     }
// });



const child_process = require('child_process');
child_process.exec('node -v', (error, stdout, stderr) => {
    if (error) {
        console.error(`Error: ${error.message}`);
        return;
    } else if (stderr) {
        console.error(`Stderr: ${stderr}`);
        return;
    } else {
        console.log(`Current Node.js version: ${stdout}`);
    }
});