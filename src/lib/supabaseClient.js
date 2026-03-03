import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// If env vars are missing, create a stub client that always returns an error.
// The pages catch this error and fall back to demo data automatically.
let supabase

if (supabaseUrl && supabaseAnonKey && supabaseUrl !== 'https://placeholder.supabase.co') {
    supabase = createClient(supabaseUrl, supabaseAnonKey)
} else {
    // Stub so the app renders in demo mode without Supabase configured
    supabase = {
        from: () => ({
            select: () => ({
                order: () => Promise.resolve({ data: null, error: new Error('Supabase not configured – using demo data') }),
                eq: () => ({
                    single: () => Promise.resolve({ data: null, error: new Error('Supabase not configured – using demo data') }),
                    order: () => Promise.resolve({ data: null, error: new Error('Supabase not configured – using demo data') }),
                }),
            }),
        }),
    }
}

export { supabase }
