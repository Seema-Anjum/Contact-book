// backend/index.js
const express = require('express');
const { open } = require('sqlite');
const sqlite3 = require('sqlite3');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const dbPath = path.join(__dirname, 'contacts.db');
let db = null;

// Initialize DB and server
const initializeDBAndServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });

    // Create table if not exists
    await db.exec(`
      CREATE TABLE IF NOT EXISTS contacts(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        phone TEXT
      );
    `);

    app.listen(3000, () =>
      console.log('Server running on http://localhost:3000')
    );
  } catch (error) {
    console.error(`DB Error: ${error.message}`);
    process.exit(1);
  }
};

initializeDBAndServer();


// GET /contacts?page=1&limit=5
app.get('/contacts', async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 5;
    const offset = (page - 1) * limit;

    const contacts = await db.all(
      `SELECT * FROM contacts LIMIT ? OFFSET ?`,
      [limit, offset]
    );

    const totalRow = await db.get(`SELECT COUNT(*) AS count FROM contacts`);
    const total = totalRow.count;

    res.json({ data: contacts, page, limit, total });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

// POST /contacts
app.post('/contacts', async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    const result = await db.run(
      `INSERT INTO contacts (name, email, phone) VALUES (?, ?, ?)`,
      [name, email, phone]
    );

    const newContact = { id: result.lastID, name, email, phone };
    res.status(201).json(newContact);
  } catch (error) {
    if (error.message.includes('UNIQUE constraint failed')) {
      return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: error.message });
  }
});

// DELETE /contacts/:id
app.delete('/contacts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.run(`DELETE FROM contacts WHERE id = ?`, [id]);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    res.status(200).json({ message: 'Contact deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
