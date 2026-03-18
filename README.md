# Template Variable Replacer

This small Node.js utility reads a template file containing placeholders like `{{variable}}` and a JSON file with key/value data. It substitutes each placeholder using regular expressions and writes the processed result to an output file.

## Usage

```bash
# install dependencies (none required other than Node.js itself)

# run the script with three arguments:
node index.js <templateFile> <dataFile> <outputFile>

# example
node index.js ./sample/template.txt ./sample/data.json ./output/result.txt
```

Placeholders that have no matching key in the JSON file will be left intact and a warning is printed.

## Sample Files

- `sample/template.txt` – template containing placeholders
- `sample/data.json` – JSON data to substitute into the template

## Notes

- Uses regular expression `/{{\s*(\w+)\s*}}/g` to locate placeholders
- Creates output directory if it doesn't exist

## License

MIT
