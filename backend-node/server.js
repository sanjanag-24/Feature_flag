const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://postgres:mysecretpassword@localhost:5432/flag'
});

// ensure table exists
const initDb = async () => {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS feature_flags (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL UNIQUE,
        enabled BOOLEAN DEFAULT FALSE,
        description VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
  } finally {
    client.release();
  }
};

app.post('/flags', async (req, res) => {
  const { name } = req.body;
  if (!name || typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'invalid flag name' });
  }
  const sanitized = name.trim();
  if (sanitized.length > 100) {
    return res.status(400).json({ error: 'flag name too long' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO feature_flags(name, enabled) VALUES($1, false) RETURNING id',
      [sanitized]
    );
    res.status(201).json({ message: 'flag created', data: { id: result.rows[0].id, name: sanitized } });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'flag already exists' });
    }
    console.error(err);
    res.status(500).json({ error: 'database error' });
  }
});

app.get('/flags', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, enabled FROM feature_flags ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'database error' });
  }
});

app.put('/flags/:name/toggle', async (req, res) => {
  const { name } = req.params;
  if (!name) return res.status(400).json({ error: 'name required' });
  try {
    const result = await pool.query(
      'UPDATE feature_flags SET enabled = NOT enabled WHERE name = $1 RETURNING enabled',
      [name]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'flag not found' });
    }
    res.json({ message: 'toggled', enabled: result.rows[0].enabled });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'database error' });
  }
});

app.get('/flags/:name', async (req, res) => {
  const { name } = req.params;
  try {
    const result = await pool.query('SELECT enabled FROM feature_flags WHERE name = $1', [name]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'flag not found' });
    }
    res.json({ name, enabled: result.rows[0].enabled });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'database error' });
  }
});

// delete a flag
app.delete('/flags/:name', async (req, res) => {
  const { name } = req.params;
  try {
    const result = await pool.query('DELETE FROM feature_flags WHERE name = $1', [name]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'flag not found' });
    }
    res.json({ message: 'flag deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'database error' });
  }
});

const port = process.env.PORT || 8081;
initDb().then(() => {
  app.listen(port, () => console.log(`server running on port ${port}`));
});
