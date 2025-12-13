import React, { useState } from "react";
import { supabase } from "../api";
import { setTokenLocal } from "../api";

export default function Login({ onLogin }: { onLogin: (token?: string) => void }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    async function submit(e: React.FormEvent) {
        e.preventDefault()
        const { data, error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) {
            alert('Login error: ' + error.message)
            return
        }
        const token = data.session?.access_token
        if (token) {
            setTokenLocal(token)
            onLogin(token)
        } else {
            alert('Login succeeded but no token returned.')
        }
    }

    return (
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 8}}>
            <h3>Log In</h3>
            <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
            <button type="submit">Login</button>
        </form>
    )
}