# Get Your Supabase Keys - Step by Step

Based on your Supabase Dashboard, here's exactly what to do:

## Step 1: Get the Project URL

You're already on the right page! The Project URL you see is:
- Look for the input field that shows: `https://vylwcsvwhlmqdhiyg...`
- Click the **"Copy"** button next to it
- The full URL should be something like: `https://vylwcsvwhlmqdhiyg.supabase.co`
- Make sure you copy the COMPLETE URL (should end with `.supabase.co`)

## Step 2: Get the API Key

1. In the left sidebar, click on **"API Keys"** (under PROJECT SETTINGS)
2. You'll see different keys:
   - **anon public** - This is what you need!
   - **service_role** - Don't use this one (secret!)
3. Click the "Copy" button next to **anon public**
4. The key should start with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

## Step 3: Update .env.local

Your `.env.local` file should have:

```env
NEXT_PUBLIC_SUPABASE_URL=https://vylwcsvwhlmqdhiyg.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
OPENAI_API_KEY=
```

**Important:**
- No quotes around values
- No spaces around `=`
- Make sure the URL is complete (ends with `.supabase.co`)
- The key should be very long (starts with `eyJ`)

## Step 4: Restart Dev Server

**CRITICAL:** After updating `.env.local`:

```bash
# Stop server (Ctrl+C)
npm run dev
```

## Common Mistakes

1. ❌ Copying just part of the URL
   - ✅ Copy the FULL URL (should end with `.supabase.co`)

2. ❌ Using the wrong key
   - ✅ Use "anon public" key, NOT "service_role"

3. ❌ Not restarting the server
   - ✅ Always restart after changing `.env.local`

4. ❌ Adding quotes or spaces
   - ✅ Format: `KEY=value` (no quotes, no spaces)




