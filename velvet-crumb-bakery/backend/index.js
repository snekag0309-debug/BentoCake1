const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());


// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Fetch all items ordered by newest first
app.get('/api/items', (_req, res) => {
  const items = db
    .prepare('SELECT * FROM items ORDER BY id DESC')
    .all();
  res.json(items);
});

// Create a new item
app.post('/api/items', (req, res) => {
  const { title, category, price, weight, is_eggless, in_stock } = req.body || {};

  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'title is required and must be a non-empty string' });
  }

  const parsedPrice = price !== undefined ? Number(price) : 999;
  if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
    return res.status(400).json({ error: 'price must be a valid non-negative number' });
  }

  const stmt = db.prepare(`
    INSERT INTO items (title, category, price, weight, is_eggless, in_stock)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const result = stmt.run(
    title.trim(),
    typeof category === 'string' && category.trim() ? category.trim() : 'Birthday',
    Math.round(parsedPrice),
    typeof weight === 'string' && weight.trim() ? weight.trim() : '1 kg',
    is_eggless === false || is_eggless === 0 ? 0 : 1,
    in_stock === false || in_stock === 0 ? 0 : 1
  );

  const created = db
    .prepare('SELECT * FROM items WHERE id = ?')
    .get(result.lastInsertRowid);

  return res.status(201).json(created);
});

// Delete an item by ID
app.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid item id' });
  }

  const info = db.prepare('DELETE FROM items WHERE id = ?').run(id);
  if (info.changes === 0) {
    return res.status(404).json({ error: 'Item not found' });
  }

  return res.json({ deleted: true, id });
});

app.listen(PORT, () => {
  console.log(`Thendral & Crumb backend listening on http://localhost:${PORT}`);
});
