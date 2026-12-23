//  Create a new URL object with base, then append pathname and query, also print
// the final URL.

const url = require('url');
const myurl = new URL("https://github.com/devbydarshanpatel/WT--II");
myurl.pathname += "/lab-6";
myurl.searchParams.append("name", "Darshan");
myurl.searchParams.append("age", "21");
console.log("Final URL: " + myurl.href);