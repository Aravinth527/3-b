#!/usr/bin/env node

// simple template replacer
// usage: node index.js <templateFile> <dataFile> <outputFile>

const fs = require('fs');
const path = require('path');

function usage() {
  console.log('Usage: node index.js <templateFile> <dataFile> <outputFile>');
}

function main() {
  const [,, templatePath, dataPath, outputPath] = process.argv;

  if (!templatePath || !dataPath || !outputPath) {
    usage();
    process.exit(1);
  }

  // read files
  let template;
  let data;

  try {
    template = fs.readFileSync(path.resolve(templatePath), 'utf8');
  } catch (err) {
    console.error(`Failed to read template file: ${err.message}`);
    process.exit(2);
  }

  try {
    const raw = fs.readFileSync(path.resolve(dataPath), 'utf8');
    data = JSON.parse(raw);
  } catch (err) {
    console.error(`Failed to read/parse data file: ${err.message}`);
    process.exit(3);
  }

  // replace placeholders using regex
  const output = template.replace(/{{\s*(\w+)\s*}}/g, (match, key) => {
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      return data[key];
    }
    console.warn(`Warning: no value provided for placeholder '${key}'`);
    return match;
  });

  // ensure output directory exists
  const outDir = path.dirname(outputPath);
  fs.mkdirSync(outDir, { recursive: true });

  try {
    fs.writeFileSync(outputPath, output, 'utf8');
    console.log(`Processed template written to ${outputPath}`);
  } catch (err) {
    console.error(`Failed to write output file: ${err.message}`);
    process.exit(4);
  }
}

if (require.main === module) {
  main();
}

// export for testing or programmatic use
module.exports = main;
