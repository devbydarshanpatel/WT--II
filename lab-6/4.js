// Write a program that parses the given URL, Print protocol, hostname, pathname,
// and query parameters separately.
const url = require('url');
const myurl = new URL("https://github.com/devbydarshanpatel/WT--II?name=Darshan&age=21");
console.log("Protocol: " + myurl.protocol);
console.log("Hostname: " + myurl.hostname);
console.log("Pathname: " + myurl.pathname);
console.log("Query Parameters: " + myurl.searchParams);