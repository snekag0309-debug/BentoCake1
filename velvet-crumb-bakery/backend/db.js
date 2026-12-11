const path = require('path');
const Database = require('better-sqlite3');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new Database(dbPath);

// Enable WAL mode for better concurrency
db.pragma('journal_mode = WAL');

// Create initial items table tailored to Thendral & Crumb bakery catalog
db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'Birthday',
    price INTEGER NOT NULL DEFAULT 999,
    weight TEXT NOT NULL DEFAULT '1 kg',
    is_eggless INTEGER NOT NULL DEFAULT 1,
    in_stock INTEGER NOT NULL DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Seed 2 sample rows if the table is empty
const { count } = db.prepare('SELECT COUNT(*) AS count FROM items').get();
if (count === 0) {
  const insert = db.prepare(`
    INSERT INTO items (title, category, price, weight, is_eggless, in_stock)
    VALUES (@title, @category, @price, @weight, @is_eggless, @in_stock)
  `);

  const seedRows = [
    {
      title: 'Kumbakonam Degree Coffee Truffle',
      category: 'Birthday',
      price: 1199,
      weight: '1 kg',
      is_eggless: 0,
      in_stock: 1,
    },
    {
      title: 'Madurai Jigarthanda & Pista Rose',
      category: 'Birthday',
      price: 1349,
      weight: '1 kg',
      is_eggless: 1,
      in_stock: 1,
    },
  ];

  const seedMany = db.transaction((rows) => {
    for (const row of rows) {
      insert.run(row);
    }
  });
  seedMany(seedRows);
}

module.exports = db;
