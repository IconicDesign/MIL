import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const XLSX = require('xlsx');

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export default defineEventHandler(async (event) => {
  try {
    // We use path.resolve to get a clean absolute path
    const filePath = path.resolve('server/data/db.xlsx');
    
    // We convert it to a URL object
    const fileUrl = pathToFileURL(filePath);

    // Read the file directly using the URL object
    const fileBuffer = fs.readFileSync(fileUrl);

    const workbook = XLSX.read(fileBuffer, { type: 'buffer' });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    
    return XLSX.utils.sheet_to_json(sheet);
  } catch (error) {
    console.error("Full Error Object:", error);
    throw createError({
      statusCode: 500,
      statusMessage: error.message
    });
  }
});