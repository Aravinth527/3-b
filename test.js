const fs = require('fs');
const path = require('path');
const assert = require('assert');

// use the module by requiring index.js
const replacer = require('./index');

// We will simulate by writing temporary files
const tmpTemplate = path.join(__dirname, 'sample', 'template.txt');
const tmpData = path.join(__dirname, 'sample', 'data.json');
const tmpOut = path.join(__dirname, 'output', 'test-result.txt');

// run the script programmatically
function run() {
  process.argv = [process.argv[0], process.argv[1], tmpTemplate, tmpData, tmpOut];
  replacer();
}

// perform test
run();

const result = fs.readFileSync(tmpOut, 'utf8');
assert(result.includes('Dear Jane Doe,'));
assert(result.includes('order #12345'));
console.log('Test passed');
