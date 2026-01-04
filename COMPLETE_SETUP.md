# Complete Setup Guide - Final Steps

You've already set up the database with `npx supabase`. Now let's finish the setup!

## Step 1: Get Your Supabase Credentials

1. Go to your **Supabase Dashboard**: https://supabase.com/dashboard
2. Click on your project
3. Go to **Settings** → **API** (in the left sidebar)
4. Copy these two values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)

## Step 2: Create .env.local File

I'll create it for you. Run this command:

```bash
./setup-complete.sh
```

Or manually create `.env.local` in the project root with:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
OPENAI_API_KEY=sk-...
```

**Replace the values** with your actual keys from Step 1.

## Step 3: Install Dependencies (if not already done)

```bash
npm install
```

## Step 4: Start the Development Server

```bash
npm run dev
```

## Step 5: Open the App

1. Open your browser to: http://localhost:3000
2. Click "Sign up" or go to: http://localhost:3000/auth/signup
3. Create an account
4. You'll be redirected to the dashboard!

## Quick Checklist

- [ ] Database tables created (via `npx supabase db push`)
- [ ] `.env.local` file created with Supabase credentials
- [ ] Dependencies installed (`npm install`)
- [ ] Dev server running (`npm run dev`)
- [ ] App opens at http://localhost:3000
- [ ] Can sign up and access dashboard

## Getting Your Keys - Step by Step

1. **Go to Supabase Dashboard**: https://supabase.com/dashboard
2. **Click your project name** (in the project list)
3. **Click Settings** (gear icon at bottom of sidebar)
4. **Click API** (under Project Settings)
5. **Copy these:**
   - Under "Project URL" → Copy the URL
   - Under "Project API keys" → Copy the "anon public" key (NOT the service_role key)

## OpenAI API Key (Optional for now)

You'll need this for AI features. Get it from:
- https://platform.openai.com/api-keys
- Click "Create new secret key"
- Copy it and add to `.env.local`

**Note:** You can add products and test the app without OpenAI key, but AI features (description refinement, subreddit suggestions) won't work until you add it.

## Troubleshooting

**"Missing environment variables"**
- Make sure `.env.local` exists in the project root
- Check the variable names are exactly: `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Restart the dev server after changing `.env.local`

**"Cannot connect to Supabase"**
- Double-check your URL and key are correct (no extra spaces)
- Verify they match what's in Supabase Dashboard → Settings → API

**"Port 3000 already in use"**
- Use a different port: `npm run dev -- -p 3001`

---

**That's it! Once you have `.env.local` set up, just run `npm run dev` and you're ready to go! 🎉**






