import { NextResponse } from 'next/server'

export async function GET() {
  // Check environment variables (without exposing secrets)
  const envCheck = {
    hasSupabaseUrl: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
    supabaseUrlLength: process.env.NEXT_PUBLIC_SUPABASE_URL?.length || 0,
    supabaseUrlStartsWith: process.env.NEXT_PUBLIC_SUPABASE_URL?.substring(0, 20) || 'NOT_SET',
    hasSupabaseKey: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    supabaseKeyLength: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.length || 0,
    supabaseKeyStartsWith: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.substring(0, 10) || 'NOT_SET',
    nodeEnv: process.env.NODE_ENV,
    // Check if any NEXT_PUBLIC_ vars exist
    allNextPublicVars: Object.keys(process.env)
      .filter(key => key.startsWith('NEXT_PUBLIC_'))
      .map(key => ({
        key,
        hasValue: !!process.env[key],
        length: process.env[key]?.length || 0,
      })),
  }

  return NextResponse.json(envCheck, { status: 200 })
}




