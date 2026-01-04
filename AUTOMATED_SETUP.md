# Automated Database Setup Guide

I've created several automated options to set up your Supabase database. Choose the method that works best for you.

## Option 1: Supabase CLI via npx (Recommended - No Installation!)

This is the easiest method - no global install required, avoiding permission issues!

**Quick Start (3 commands):**
```bash
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
npx supabase db push
```

### Step 1: Login to Supabase (No Install Needed!)

```bash
npx supabase login
```

This will open your browser to authenticate. No installation required!

### Step 2: Login to Supabase

```bash
supabase login
```

This will open your browser to authenticate.

### Step 3: Link Your Project

1. Go to your Supabase Dashboard
2. Settings → General
3. Copy the **Reference ID** (looks like: `abcdefghijklmnop`)
4. Run:

```bash
supabase link --project-ref YOUR_PROJECT_REF
```

Replace `YOUR_PROJECT_REF` with the Reference ID you copied.

### Step 4: Run the Migration

```bash
supabase db push
```

Or use the script:

```bash
chmod +x scripts/setup-database-cli.sh
./scripts/setup-database-cli.sh
```

**That's it!** The tables should now be created.

---

## Option 2: Node.js Script (Alternative)

If you prefer not to use the CLI, you can use a Node.js script.

### Step 1: Add Service Role Key to .env.local

Add this to your `.env.local`:

```env
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

Get it from: Supabase Dashboard → Settings → API → service_role key

### Step 2: Install dotenv (if not already installed)

```bash
npm install dotenv
```

### Step 3: Run the Script

```bash
node scripts/setup-database.js
```

**Note:** This script will verify tables but may not be able to execute SQL directly (Supabase API limitations). It will guide you to run SQL manually if needed.

---

## Option 3: Manual Setup (Most Reliable)

If automated methods don't work, this always works:

### Step 1: Get Your Project Access

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard)
2. Open your project

### Step 2: Run SQL

1. Click **"SQL Editor"** in the sidebar
2. Click **"New query"**
3. Open `supabase/schema.sql` from this project
4. Copy the **entire contents**
5. Paste into SQL Editor
6. Click **"Run"** (or press Cmd+Enter / Ctrl+Enter)

### Step 3: Verify

Run this query in SQL Editor:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_name IN ('products', 'leads', 'templates');
```

Should return 3 rows.

---

## Quick Comparison

| Method | Automation | Reliability | Setup Time |
|--------|-----------|-------------|------------|
| Supabase CLI | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | 5 min |
| Node.js Script | ⭐⭐⭐ | ⭐⭐⭐ | 3 min |
| Manual | ⭐ | ⭐⭐⭐⭐⭐ | 2 min |

---

## Troubleshooting

### CLI Method Issues

**"Command not found: supabase"**
```bash
npm install -g supabase
```

**"Project not linked"**
```bash
supabase link --project-ref YOUR_PROJECT_REF
```

**"Migration failed"**
- Check your project is active in Supabase Dashboard
- Verify you're logged in: `supabase login`
- Try manual method instead

### Script Method Issues

**"Missing credentials"**
- Make sure `.env.local` has `SUPABASE_SERVICE_ROLE_KEY`
- Get it from: Settings → API → service_role key

**"Tables not found"**
- Script may not be able to execute SQL directly
- Use manual method or CLI method instead

---

## Recommended Approach

1. **Try Supabase CLI first** (Option 1) - It's the most automated
2. **If CLI doesn't work**, use **Manual method** (Option 3) - It always works
3. **Node.js script** (Option 2) is mainly for verification

---

## What Gets Created

✅ `products` table - Stores user products  
✅ `leads` table - Stores Reddit leads  
✅ `templates` table - Stores viral post templates  
✅ Indexes - For better query performance  
✅ RLS Policies - For data security  

All tables are ready to use immediately after setup!

