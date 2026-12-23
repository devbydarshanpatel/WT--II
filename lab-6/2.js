// Write a program that uses child_process.spawn() to run the command to print
// files and folders of current directory.

const { spawn } = require('child_process');
const child = spawn('cmd', ['/c', 'dir']);
child.stdout.on('data', (data) => {
    console.log("Output:\n" + data.toString());
});

child.stderr.on('data', (data) => {
    console.error("Error:\n" + data.toString());
});

child.on('close', (code) => {
    console.log("Code: " + code);
});