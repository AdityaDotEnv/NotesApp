import axios from 'axios'
import { createClient, SupabaseClient } from '@supabase/supabase-js'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase: SupabaseClient = createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!)

export function setTokenLocal(token?: string) {
    if (token) localStorage.setItem('access_token', token) 
    else localStorage.removeItem('access_token')
}

export function getTokenLocal() {
    return localStorage.getItem('access_token') || undefined
}

const client = axios.create({ baseURL: API_BASE})

client.interceptors.request.use(config => {
    const token = getTokenLocal()
    if (token) config.headers = { ...config.headers, Authorization: 'Bearer ${token}' }
    return config
})

export default client