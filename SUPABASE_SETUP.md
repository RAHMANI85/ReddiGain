# Supabase Backend Setup Guide - Step by Step

This guide will walk you through setting up Supabase for your Threadly application.

## Step 1: Create a Supabase Account and Project

1. Go to [https://supabase.com](https://supabase.com)
2. Click **"Start your project"** or **"Sign up"**
3. Sign up using:
   - GitHub (recommended for easier setup)
   - Email
   - Google
4. Once logged in, click **"New Project"**
5. Fill in the project details:
   - **Name**: `threadly` (or any name you prefer)
   - **Database Password**: Create a strong password (save this somewhere safe - you'll need it)
   - **Region**: Choose the region closest to you or your users
   - **Pricing Plan**: Start with **Free tier** (plenty for development)
6. Click **"Create new project"**
7. Wait 2-3 minutes for the project to be provisioned

## Step 2: Get Your API Keys

1. Once your project is ready, click on your project to open it
2. In the left sidebar, click on **"Settings"** (gear icon at the bottom)
3. Click on **"API"** in the settings menu
4. You'll see several important values:

   **Copy these values** (you'll need them in Step 5):
   - **Project URL**: Found under "Project URL" (e.g., `https://xxxxx.supabase.co`)
   - **anon public key**: Found under "Project API keys" → "anon public" (starts with `eyJ...`)
   - **service_role key**: Found under "Project API keys" → "service_role" (starts with `eyJ...`) - Keep this secret!

## Step 3: Set Up the Database Schema

1. In your Supabase dashboard, click on **"SQL Editor"** in the left sidebar
2. Click **"New query"** button (top right)
3. Open the file `supabase/schema.sql` from this project
4. Copy the **entire contents** of that file
5. Paste it into the SQL Editor in Supabase
6. Click **"Run"** (or press `Cmd+Enter` / `Ctrl+Enter`)
7. You should see a success message: "Success. No rows returned"
8. **Verify the tables were created**:
   - Option A: Check Table Editor
     - Click on **"Table Editor"** in the left sidebar
     - You should see three tables: `products`, `leads`, `templates`
   - Option B: Run verification query (RECOMMENDED)
     - In SQL Editor, run: `supabase/verify-tables.sql`
     - Should show 3 rows (products, leads, templates)

**⚠️ If tables don't appear:**
- See `SCHEMA_TROUBLESHOOTING.md` for detailed help
- Try `supabase/CREATE_TABLES_SIMPLE.sql` (runs step-by-step)
- Or use `supabase/schema-v2.sql` (improved version)

## Step 4: Enable Authentication (Email/Password)

1. In the Supabase dashboard, click on **"Authentication"** in the left sidebar
2. Click on **"Providers"** (under Authentication)
3. Find **"Email"** in the list
4. Make sure the toggle is **enabled** (it should be enabled by default)
5. (Optional) Configure email templates:
   - Click on **"Email Templates"** to customize welcome emails, password reset, etc.

## Step 5: Configure Your Next.js App

1. In your project root, create a file called `.env.local` (if it doesn't exist)
2. Add the following environment variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# OpenAI (get from https://platform.openai.com/api-keys)
OPENAI_API_KEY=sk-...

# Optional: Supabase Service Role Key (for server-side operations only)
# Only use this in server-side code, never expose to client
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

3. Replace the values with your actual keys from Step 2:
   - Replace `https://xxxxx.supabase.co` with your Project URL
   - Replace the anon key with your actual anon public key
   - Add your OpenAI API key (get it from [OpenAI Platform](https://platform.openai.com/api-keys))

## Step 6: Install Dependencies

Run this command in your terminal:

```bash
npm install
```

This will install all required packages including:
- `@supabase/supabase-js`
- `openai`
- Other dependencies

## Step 7: Test the Connection

1. Start your development server:
```bash
npm run dev
```

2. Open [http://localhost:3000](http://localhost:3000)
3. Click "Sign up" or go to [http://localhost:3000/auth/signup](http://localhost:3000/auth/signup)
4. Create an account with your email
5. Check your email for a confirmation link (if email confirmation is enabled)
6. After confirming, log in at [http://localhost:3000/auth/login](http://localhost:3000/auth/login)
7. You should be redirected to the dashboard

## Step 8: Verify Everything Works

1. **Test Authentication**:
   - Sign up with a new account
   - Log in
   - Verify you can access `/dashboard`

2. **Test Product Creation**:
   - Go to Dashboard
   - Click "Add Product"
   - Fill in the form
   - Verify it saves (check Supabase Table Editor)

3. **Check Database**:
   - Go to Supabase Dashboard → Table Editor
   - Click on `products` table
   - You should see your newly created product

## Verification Checklist

✅ Supabase project created  
✅ API keys copied and added to `.env.local`  
✅ Database schema executed successfully  
✅ Tables visible in Table Editor (`products`, `leads`, `templates`)  
✅ Authentication enabled  
✅ Environment variables configured  
✅ Dependencies installed  
✅ Development server runs without errors  
✅ Can sign up and log in  
✅ Can access dashboard  
✅ Can create products  

## Troubleshooting

### "Invalid API key" error
- Double-check your `.env.local` file has the correct keys
- Make sure there are no extra spaces or quotes around the values
- Restart your dev server after changing `.env.local` (important!)

### "relation does not exist" error
- Make sure you ran the SQL schema (Step 3)
- Check that all three tables exist in the Table Editor
- Verify the tables are named correctly: `products`, `leads`, `templates`

### Authentication not working
- Verify Email provider is enabled in Authentication → Providers
- Check that you're using the correct Supabase URL and anon key
- Make sure your `.env.local` file has `NEXT_PUBLIC_` prefix for client-side variables
- Try clearing browser cookies and signing up again

### "User not authenticated" in dashboard
- Make sure you're logged in (check `/auth/login`)
- Verify the session exists in browser DevTools → Application → Cookies
- Check browser console for errors

### CORS errors
- Supabase handles CORS automatically for the anon key
- Make sure you're using the correct Project URL (not the API URL)
- Verify your environment variables are correct

### Database permission errors
- Check that Row Level Security (RLS) policies are enabled (they should be from the schema)
- Verify you're logged in as a user
- Check the RLS policies in Supabase Dashboard → Authentication → Policies

## Security Best Practices

1. **Never commit `.env.local`** - It's already in `.gitignore`
2. **Use anon key for client-side** - It's safe to expose (protected by RLS)
3. **Keep service_role key secret** - Only use in server-side API routes
4. **Enable RLS** - Already done in the schema, but verify it's enabled in Table Editor
5. **Use environment variables in production** - Set them in your hosting platform (Vercel, etc.)

## Email Confirmation (Optional)

By default, Supabase may require email confirmation. To disable it for testing:

1. Go to Authentication → Settings
2. Under "Email Auth", toggle "Enable email confirmations" OFF
3. Save

For production, you should keep email confirmation enabled.

## Production Deployment (Vercel Example)

When deploying to Vercel:

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard:
   - Go to Project Settings → Environment Variables
   - Add all variables from `.env.local`:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `OPENAI_API_KEY`
   - Make sure to add them for "Production", "Preview", and "Development"
4. Deploy

## Next Steps After Setup

1. ✅ **Authentication Pages** - Already created (`/auth/login`, `/auth/signup`)
2. **Test Product Creation** - Add a product through the dashboard
3. **Test Lead Generation** - Use the Reddit scan API to find leads
4. **Populate Templates** - Add viral post templates to the database
5. **Deploy to Production** - Deploy to Vercel/Netlify with environment variables

## Quick Reference

**Supabase Dashboard**: https://supabase.com/dashboard  
**API Keys Location**: Settings → API  
**SQL Editor**: SQL Editor in sidebar  
**Table Editor**: Table Editor in sidebar  
**Authentication**: Authentication → Providers  

Your Supabase backend is now ready to use! 🎉
