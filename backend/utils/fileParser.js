// utils/fileParser.js
const csvParser = require('csv-parser');
const xlsx = require('xlsx');
const { Readable } = require('stream');

/**
 * Parse buffer to array of objects
 * Supports CSV, XLSX, XLS
 */
async function parseFile(buffer, originalName) {
  const ext = originalName.split('.').pop().toLowerCase();

  if (ext === 'csv') {
    return parseCSV(buffer);
  } else if (ext === 'xlsx' || ext === 'xls') {
    return parseXLSX(buffer);
  } else {
    throw new Error('Unsupported file type');
  }
}

function parseCSV(buffer) {
  return new Promise((resolve, reject) => {
    const results = [];
    const stream = Readable.from(buffer.toString());
    stream
      .pipe(csvParser())
      .on('data', (row) => results.push(row))
      .on('end', () => resolve(results))
      .on('error', reject);
  });
}

function parseXLSX(buffer) {
  const workbook = xlsx.read(buffer, { type: 'buffer' });
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  return xlsx.utils.sheet_to_json(worksheet);
}

module.exports = { parseFile };