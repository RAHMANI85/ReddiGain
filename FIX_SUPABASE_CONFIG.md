# Fix: Supabase Configuration Error

You're getting this error because your Supabase credentials are not set in `.env.local`.

## Quick Fix

1. **Create/Update `.env.local` file** in your project root with:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

2. **Get your credentials from Supabase:**
   - Go to https://supabase.com/dashboard
   - Click your project
   - Go to Settings → API
   - Copy:
     - **Project URL** → Use for `NEXT_PUBLIC_SUPABASE_URL`
     - **anon public key** → Use for `NEXT_PUBLIC_SUPABASE_ANON_KEY`

3. **Restart your dev server:**
   ```bash
   # Stop (Ctrl+C)
   npm run dev
   ```

## Complete .env.local Example

```env
# REQUIRED - Get from Supabase Dashboard → Settings → API
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYxNjIzOTAyMiwiZXhwIjoxOTMxODE1MDIyfQ.example-key-here

# OPTIONAL - Can leave empty
OPENAI_API_KEY=
```

## Important Notes

- The variable names MUST start with `NEXT_PUBLIC_` for client-side access
- No quotes around the values
- No spaces around the `=` sign
- Restart dev server after changing `.env.local`

## Verify It's Working

After adding the credentials and restarting:
- The error should disappear
- You can click buttons without errors
- Authentication pages should work





