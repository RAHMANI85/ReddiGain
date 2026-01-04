import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// Debug logging (only in development)
if (typeof window === 'undefined' && process.env.NODE_ENV === 'development') {
  console.log('🔍 Supabase Client Initialization:')
  console.log('  URL:', supabaseUrl ? `✅ SET (${supabaseUrl.substring(0, 30)}...)` : '❌ NOT SET')
  console.log('  Key:', supabaseAnonKey ? `✅ SET (length: ${supabaseAnonKey.length})` : '❌ NOT SET')
}

// Create a dummy client if credentials are missing to prevent crashes
const createSupabaseClient = () => {
  if (!supabaseUrl || !supabaseAnonKey) {
    console.error('❌ Missing Supabase environment variables!')
    console.error('  Make sure .env.local has:')
    console.error('  - NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co')
    console.error('  - NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...')
    console.error('  Then restart your dev server with: npm run dev')
    throw new Error(
      'Supabase configuration error. Please check your .env.local file and restart the dev server.'
    )
  }
  return createClient(supabaseUrl, supabaseAnonKey)
}

export const supabase = createSupabaseClient()

