import React, { useEffect, useState } from 'react'
import client from '../api'
import NoteEditor from './NoteEditor'

export default function NotesList() {
  const [notes, setNotes] = useState<any[]>([])
  const [editing, setEditing] = useState<any | null>(null)

  async function load() {
    try {
      const res = await client.get('/notes')
      setNotes(res.data || [])
    } catch (err) {
      console.error(err)
      alert('Failed to load')
    }
  }

  useEffect(() => { load() }, [])

  async function remove(id: string) {
    try {
      await client.delete(`/notes/${id}`)
      load()
    } catch (err) {
      console.error(err)
      alert('Delete failed')
    }
  }

  return (
    <div>
      <h2>Your notes</h2>
      <NoteEditor onSaved={load} />
      <ul>
        {notes.map(n => (
          <li key={n.id} style={{ marginBottom: 12 }}>
            <strong>{n.title}</strong>
            <div>{n.content}</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setEditing(n)}>Edit</button>
              <button onClick={() => remove(n.id)}>Delete</button>
            </div>
            {editing && editing.id === n.id && (
              <NoteEditor initial={editing} onSaved={() => { setEditing(null); load() }} />
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
