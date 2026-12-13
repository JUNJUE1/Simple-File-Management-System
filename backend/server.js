
const express = require('express')
const cors = require('cors')
const db = require('./database')

const app = express()
const PORT = 3000

// Middleware
app.use(cors({
  origin: 'http://localhost:5173'
}))

app.use(express.json())

// Test API
app.get('/', (req, res) => {
  res.send('Notes Management API is running!')
})

// READ: Get all notes
app.get('/api/notes', (req, res) => {
  const notes = db.prepare(
    'SELECT * FROM notes ORDER BY id DESC'
  ).all()

  res.json(notes)
})

// CREATE: Add a new note
app.post('/api/notes', (req, res) => {
  const { title, content } = req.body

  if (
    typeof title !== 'string' ||
    typeof content !== 'string' ||
    !title.trim() ||
    !content.trim()
  ) {
    return res.status(400).json({
      message: 'Title and content are required.'
    })
  }

  const result = db.prepare(`
    INSERT INTO notes (title, content)
    VALUES (?, ?)
  `).run(title.trim(), content.trim())

  const newNote = db.prepare(
    'SELECT * FROM notes WHERE id = ?'
  ).get(result.lastInsertRowid)

  res.status(201).json(newNote)
})

// UPDATE: Edit an existing note
app.put('/api/notes/:id', (req, res) => {
  const { title, content } = req.body
  const id = Number(req.params.id)

  if (
    !Number.isSafeInteger(id) ||
    id <= 0 ||
    typeof title !== 'string' ||
    typeof content !== 'string' ||
    !title.trim() ||
    !content.trim()
  ) {
    return res.status(400).json({
      message: 'Valid ID, title and content are required.'
    })
  }

  const result = db.prepare(`
    UPDATE notes
    SET title = ?,
        content = ?,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(title.trim(), content.trim(), id)

  if (result.changes === 0) {
    return res.status(404).json({
      message: 'Note not found.'
    })
  }

  const updatedNote = db.prepare(
    'SELECT * FROM notes WHERE id = ?'
  ).get(id)

  res.json(updatedNote)
})

// DELETE: Remove a note
app.delete('/api/notes/:id', (req, res) => {
  const id = Number(req.params.id)

  if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({
      message: 'Invalid note ID.'
    })
  }

  const result = db.prepare(
    'DELETE FROM notes WHERE id = ?'
  ).run(id)

  if (result.changes === 0) {
    return res.status(404).json({
      message: 'Note not found.'
    })
  }

  res.json({
    message: 'Note deleted successfully!'
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
