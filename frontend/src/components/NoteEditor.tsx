import React, { useState } from "react";
import client from "../api";

export default function NoteEditor( {onSaved, initial }: {onSaved: () => void, initial?: any}) {
    const [title, setTitle] = useState(initial?.title || '')
    const [content, setContent] = useState(initial?.content || '')

    async function save() {
        try {
            if (initial) {
                await client.put(` /notes/${initial.id}`, { title, content })
            } else {
                await client.post('/notes', { title, content })
            }
            onSaved()
        } catch (err) {
            console.error(err)
            alert('Save failed.')
        }
    }

    return (
    <div style={{ border: '1px solid #ddd', padding: 8, marginBottom: 12 }}>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="title" />
      <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="content" />
      <button onClick={save}>Save</button>
    </div>
  )
}
