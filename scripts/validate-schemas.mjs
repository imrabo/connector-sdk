import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { readFile } from 'node:fs/promises';
const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const schemaPath = new URL('../packages/sdk/schemas/connector.schema.json', import.meta.url);
const schema = JSON.parse(await readFile(schemaPath, 'utf8'));
ajv.compile(schema);
process.stdout.write('Schema valid: connector-sdk\n');
