import React, { useState } from "react";
import { supabase } from "../api";

export default function Signup({ onLogin }: { onLogin: (token?: string) => void}) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    async function submit(e: React.FormEvent) {
        e.preventDefault()
        const { error } = await supabase.auth.signUp({ email, password })
        if (error) alert('Signup error: ' + error.message)
        else alert ('Signed up. Confirm email if required, then login')
    }

    return (
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 8}}>
            <h3>Sign Up</h3>
            <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
            <button type="submit">Sign Up</button>
        </form>
    )
}
