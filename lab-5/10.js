// Write a Node.js program that prints:
// ● Number of CPU cores
// ● Model name of each core
// ● Network interface details

const os = require('os');
const c = os.cpus();
const n = os.networkInterfaces();

console.log('Number of CPU cores:', c.length);
c.forEach((core, index) => {
    console.log(`Core ${index + 1} Model:`, core.model);
});

console.log('Network Interface Details:');
Object.keys(n).forEach((interfaceName) => {
    console.log(`Interface: ${interfaceName}`);
    n[interfaceName].forEach((iface) => {
        console.log(`  - ${iface.family}: ${iface.address}`);
    });
});