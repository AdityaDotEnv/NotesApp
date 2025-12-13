import React, { useState } from 'react'
import SignUp from './components/SignUp'
import LogIn from './components/LogIn'
import NotesList from './components/NotesList'
import { getTokenLocal, setTokenLocal } from './api'

import './App.css'

export default function App() {
  const [token, setToken] = useState<string | undefined>(getTokenLocal())

  function onLogin(tokenStr?: string) {
    setTokenLocal(tokenStr)
    setToken(tokenStr)
  }

  function onLogout() {
    setTokenLocal(undefined)
    setToken(undefined)
  }

  return (
    <div style={{ padding: 20, fontFamily: 'system-ui, sans-serif'}}>
      <h1>Notes App</h1>
      {!token ? (
        <div style={{ display: 'flex', gap: 20 }}>
          <Signup onLogin={onLogin} />
          <Login onLogin={onLogin} />
        </div>
      ) : (
        <div>
          <button onClick={onLogout}>Logout</button>
          <NotesList />
        </div>
      )}
    </div>
  )
}