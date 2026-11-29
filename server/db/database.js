import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';

const schema = readFileSync(new URL('./schema.sql', import.meta.url), 'utf8');

// Open (or create) the SQLite file and make sure the tables exist. ':memory:' works for tests.
export function openDb(file) {
  const db = new DatabaseSync(file);
  db.exec(schema);
  return db;
}
