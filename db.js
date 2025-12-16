import sqlite3 from 'sqlite3';

sqlite3.verbose();
export const db = new sqlite3.Database('./store.db');

export function initDb() {
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      price REAL,
      stock INTEGER
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER,
      quantity INTEGER,
      customer_name TEXT,
      customer_address TEXT,
      customer_phone TEXT
    )`);
  });
}
