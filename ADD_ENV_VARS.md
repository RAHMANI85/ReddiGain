# Add Supabase Credentials to .env.local

Since I can't edit `.env.local` directly, here's what to do:

## Option 1: Manual Edit (Easiest)

1. **Open `.env.local` in your editor**

2. **Replace the entire content with:**

```env
NEXT_PUBLIC_SUPABASE_URL=https://vylwcsvwhlmqdhiyg.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=paste-your-anon-key-here
OPENAI_API_KEY=your_openai_api_key_here
```

3. **Get your anon key:**
   - Go to Supabase Dashboard
   - Click "API Keys" (left sidebar)
   - Copy "anon public" key
   - Replace `paste-your-anon-key-here` with the actual key

4. **Save the file**

5. **Restart dev server:**
   ```bash
   npm run dev
   ```

## Option 2: Use the Script

I've created a script, but you'll still need to add your actual values:

```bash
./update-env.sh
```

Then edit `.env.local` to add your real credentials.

## Your .env.local Should Look Like:

```env
NEXT_PUBLIC_SUPABASE_URL=https://vylwcsvwhlmqdhiyg.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.very-long-key-here
OPENAI_API_KEY=your_openai_api_key_here
```

**Important:** No quotes, no spaces around `=`




