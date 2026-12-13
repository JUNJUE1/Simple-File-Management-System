
const Database = require('better-sqlite3')
const path = require('path')

// Create or open SQLite database
const db = new Database(path.join(__dirname, 'notes.db'))

// Create notes table if it doesn't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`)

console.log('SQLite database connected successfully!')

module.exports = db
