
<script setup>
import { ref, onMounted } from 'vue'

const API_URL = 'http://localhost:3000/api/notes'

const notes = ref([])
const title = ref('')
const content = ref('')
const editingId = ref(null)
const loading = ref(false)
const error = ref('')

// READ: Retrieve notes from SQLite
async function fetchNotes() {
  loading.value = true
  error.value = ''

  try {
    const response = await fetch(API_URL)

    if (!response.ok) {
      throw new Error('Failed to retrieve notes.')
    }

    notes.value = await response.json()
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

// CREATE and UPDATE
async function saveNote() {
  if (!title.value.trim() || !content.value.trim()) {
    alert('Please enter both title and content.')
    return
  }

  const isEditing = editingId.value !== null

  const url = isEditing
    ? `${API_URL}/${editingId.value}`
    : API_URL

  const method = isEditing ? 'PUT' : 'POST'

  try {
    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title: title.value,
        content: content.value
      })
    })

    if (!response.ok) {
      throw new Error('Unable to save note.')
    }

    await fetchNotes()
    clearForm()

  } catch (err) {
    error.value = err.message
  }
}

// EDIT
function editNote(note) {
  title.value = note.title
  content.value = note.content
  editingId.value = note.id

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

// DELETE
async function deleteNote(id) {
  if (!confirm('Are you sure you want to delete this note?')) {
    return
  }

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    })

    if (!response.ok) {
      throw new Error('Unable to delete note.')
    }

    await fetchNotes()

  } catch (err) {
    error.value = err.message
  }
}

// CLEAR FORM
function clearForm() {
  title.value = ''
  content.value = ''
  editingId.value = null
}

// Load notes when application opens
onMounted(() => {
  fetchNotes()
})
</script>

<template>
  <div class="app">
    <header>
      <h1>My Notes</h1>
      <p>Notes Management System</p>
    </header>

    <main>
      <section class="form">
        <h2>
          {{ editingId ? 'Edit Note' : 'Create New Note' }}
        </h2>

        <input
          v-model="title"
          placeholder="Enter note title"
        />

        <textarea
          v-model="content"
          placeholder="Write your note here..."
          rows="4"
        ></textarea>

        <button @click="saveNote">
          {{ editingId ? 'Update Note' : 'Add Note' }}
        </button>

        <button
          v-if="editingId"
          class="cancel"
          @click="clearForm"
        >
          Cancel
        </button>
      </section>

      <p v-if="error" class="error">
        {{ error }}
      </p>

      <section class="notes">
        <h2>Saved Notes ({{ notes.length }})</h2>

        <p v-if="loading">Loading notes...</p>

        <p v-else-if="notes.length === 0">
          No notes found. Create your first note!
        </p>

        <article
          v-for="note in notes"
          :key="note.id"
          class="note"
        >
          <h3>{{ note.title }}</h3>

          <p>{{ note.content }}</p>

          <small>
            Created: {{ note.created_at }}
          </small>

          <div class="actions">
            <button @click="editNote(note)">
              Edit
            </button>

            <button
              class="delete"
              @click="deleteNote(note.id)"
            >
              Delete
            </button>
          </div>
        </article>
      </section>
    </main>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f4f6f9;
  color: #333;
}

.app {
  max-width: 850px;
  margin: 40px auto;
  padding: 20px;
}

header {
  text-align: center;
  margin-bottom: 30px;
}

header h1 {
  color: #42b883;
  font-size: 36px;
}

.form, .note {
  background: white;
  padding: 22px;
  border-radius: 10px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px #00000010;
}

input, textarea {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 15px;
}

button {
  background: #42b883;
  color: white;
  padding: 10px 18px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin: 5px 5px 5px 0;
}

button:hover {
  opacity: 0.85;
}

.cancel {
  background: #777;
}

.delete {
  background: #e74c3c;
}

.note h3 {
  margin-top: 0;
}

.note small {
  color: #888;
}

.error {
  color: #e74c3c;
  background: #ffeaea;
  padding: 12px;
  border-radius: 6px;
}

@media (max-width: 600px) {
  .app {
    margin: 15px auto;
    padding: 12px;
  }
}
</style>
