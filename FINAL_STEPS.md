# Final Setup Steps - Quick Guide

You've already:
- ✅ Set up database with `npx supabase`
- ✅ Have `.env.local` file

Now just complete these 3 steps:

## Step 1: Add Your Supabase Credentials to .env.local

Open `.env.local` and make sure it has:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
OPENAI_API_KEY=sk-...
```

**To get your keys:**
1. Go to https://supabase.com/dashboard
2. Click your project
3. Settings → API
4. Copy:
   - **Project URL** → goes in `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → goes in `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Start the App

```bash
npm run dev
```

Then open: http://localhost:3000

---

**That's it!** You should now be able to:
- See the landing page
- Sign up at `/auth/signup`
- Access the dashboard
- Add products

---

## Quick Commands Reference

```bash
# Check if dependencies are installed
ls node_modules

# Install dependencies
npm install

# Start dev server
npm run dev

# Check if .env.local has the right keys
cat .env.local
```






