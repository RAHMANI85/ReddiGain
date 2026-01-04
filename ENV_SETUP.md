# Environment Variables Setup

## Required Variables

Your `.env.local` file needs these **REQUIRED** variables:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**These are REQUIRED** - the app won't work without them.

## Optional Variables

```env
OPENAI_API_KEY=sk-...
```

**This is OPTIONAL** - you can:
- Leave it empty: `OPENAI_API_KEY=`
- Or omit it entirely from `.env.local`

The app will work without it, but AI features (description refinement, subreddit suggestions) won't work until you add it.

## How to Get Your Keys

### Supabase Keys (REQUIRED)

1. Go to https://supabase.com/dashboard
2. Click your project
3. Settings → API
4. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### OpenAI Key (OPTIONAL)

1. Go to https://platform.openai.com/api-keys
2. Sign up/login
3. Click "Create new secret key"
4. Copy the key → `OPENAI_API_KEY`

**Note:** You'll need to add credits to your OpenAI account to use the API.

## Example .env.local

```env
# REQUIRED - Get from Supabase Dashboard → Settings → API
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYxNjIzOTAyMiwiZXhwIjoxOTMxODE1MDIyfQ.example

# OPTIONAL - Get from https://platform.openai.com/api-keys
OPENAI_API_KEY=
```

## After Updating .env.local

**Important:** Always restart your dev server after changing `.env.local`:

```bash
# Stop the server (Ctrl+C)
# Then restart
npm run dev
```






