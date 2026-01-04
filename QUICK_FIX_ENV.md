# Quick Fix: .env.local Setup

## For OpenAI API Key

You have **2 options**:

### Option 1: Leave it Empty (Works Fine!)

```env
OPENAI_API_KEY=
```

The app will work perfectly! AI features just won't work until you add a key later.

### Option 2: Get an OpenAI Key (Optional)

1. Go to https://platform.openai.com/api-keys
2. Sign up or log in
3. Click "Create new secret key"
4. Copy the key (starts with `sk-`)
5. Add it to `.env.local`:

```env
OPENAI_API_KEY=sk-your-actual-key-here
```

**Note:** You'll need to add credits to your OpenAI account to use the API.

## What You MUST Have

These are **REQUIRED** (get from Supabase Dashboard → Settings → API):

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Complete .env.local Example

```env
# REQUIRED - Get from Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...

# OPTIONAL - Can leave empty
OPENAI_API_KEY=
```

## After Updating

**Restart your dev server:**

```bash
# Stop (Ctrl+C), then:
npm run dev
```

The 500 error is more likely from missing Supabase credentials than OpenAI. Make sure you have the Supabase URL and key!






