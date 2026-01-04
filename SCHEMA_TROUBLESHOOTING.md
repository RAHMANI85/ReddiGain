# Database Schema Troubleshooting Guide

If you ran the SQL schema but don't see tables in the Table Editor, follow these steps:

## Step-by-Step Debugging

### 1. Check for Errors in SQL Editor

1. Go to Supabase Dashboard → **SQL Editor**
2. Look at the **"History"** tab (if available)
3. Check if there are any error messages
4. Common errors:
   - `extension "uuid-ossp" does not exist` → This is okay, Supabase has it enabled by default
   - `relation "auth.users" does not exist` → Your project might still be initializing
   - `policy already exists` → The policies were already created

### 2. Run Schema in Parts

Instead of running the entire script, try running it in smaller chunks:

**Step 1: Enable Extension (usually not needed, but try it)**
```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
```

**Step 2: Create Products Table**
```sql
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  url TEXT NOT NULL,
  description TEXT NOT NULL,
  refined_description TEXT,
  subreddits TEXT[] DEFAULT ARRAY[]::TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);
```

**Step 3: Create Leads Table**
```sql
CREATE TABLE IF NOT EXISTS leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  subreddit VARCHAR(255) NOT NULL,
  post_id VARCHAR(255) NOT NULL,
  post_title TEXT NOT NULL,
  post_content TEXT,
  post_url TEXT NOT NULL,
  post_author VARCHAR(255),
  post_score INTEGER DEFAULT 0,
  post_created_at TIMESTAMP WITH TIME ZONE,
  keywords TEXT[],
  lead_reasoning TEXT,
  conversation_opener TEXT,
  strategic_angle TEXT,
  status VARCHAR(50) DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
  UNIQUE(product_id, post_id)
);
```

**Step 4: Create Templates Table**
```sql
CREATE TABLE IF NOT EXISTS templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT,
  template_content TEXT NOT NULL,
  example_title TEXT,
  example_content TEXT,
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  usage_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);
```

**Step 5: Enable RLS**
```sql
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE templates ENABLE ROW LEVEL SECURITY;
```

### 3. Check Table Editor Settings

1. Go to **Table Editor** in the sidebar
2. Make sure you're viewing the **correct schema** (should be `public`)
3. Look for a filter or search box - make sure no filters are applied
4. Refresh the page (Cmd+R / Ctrl+R)

### 4. Verify Tables Were Created (Using SQL)

Run this query in SQL Editor to check if tables exist:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_type = 'BASE TABLE'
  AND table_name IN ('products', 'leads', 'templates');
```

If this returns rows, the tables exist! The Table Editor might just need a refresh.

### 5. Check Your Schema

Make sure you're in the `public` schema (Supabase's default). Run:

```sql
SELECT current_schema();
```

It should return `public`.

### 6. Try the Improved Schema

Use the new `schema-v2.sql` file which handles errors better:

1. Open `supabase/schema-v2.sql`
2. Copy the entire contents
3. Paste into SQL Editor
4. Click Run
5. Check for any error messages

### 7. Manual Table Creation

If nothing works, try creating tables manually through the Table Editor:

1. Go to **Table Editor**
2. Click **"New table"**
3. Create each table manually with these columns:

**Products Table:**
- `id` (uuid, primary key, default: `uuid_generate_v4()`)
- `user_id` (uuid, foreign key → auth.users.id)
- `name` (varchar(255), not null)
- `url` (text, not null)
- `description` (text, not null)
- `refined_description` (text, nullable)
- `subreddits` (text array, default: `{}`)
- `created_at` (timestamptz, default: `now()`)
- `updated_at` (timestamptz, default: `now()`)

Then run the RLS policies from the schema file.

## Common Issues and Solutions

### Issue: "No tables visible in Table Editor"

**Solution:**
- Refresh the browser page
- Check if you're looking at the right schema (`public`)
- Run the verification SQL query above
- Try running schema in smaller chunks

### Issue: "extension uuid-ossp does not exist"

**Solution:**
- This is usually not needed in Supabase (it's pre-enabled)
- You can safely skip the first line or Supabase will ignore it
- Use `schema-v2.sql` which handles this better

### Issue: "relation auth.users does not exist"

**Solution:**
- Wait a few more minutes for your Supabase project to fully initialize
- This table is created automatically by Supabase
- Try again after 5-10 minutes

### Issue: "policy already exists"

**Solution:**
- This means policies were partially created
- Use `schema-v2.sql` which drops existing policies first
- Or manually drop policies and recreate them

### Issue: Tables exist but RLS is blocking access

**Solution:**
- Make sure RLS policies were created successfully
- Check Authentication → Policies in Supabase dashboard
- Verify you're logged in when testing

## Verification Checklist

After running the schema, verify:

- [ ] Run the SQL query to check if tables exist (Step 4)
- [ ] Tables visible in Table Editor
- [ ] RLS is enabled (check table settings)
- [ ] Policies exist (Authentication → Policies)
- [ ] Can insert test data (if logged in)

## Still Having Issues?

1. **Check Supabase Status**: Make sure Supabase isn't having issues
2. **Project Age**: Very new projects might take a few minutes to fully initialize
3. **Browser Cache**: Try clearing cache or using incognito mode
4. **Different Browser**: Try a different browser to rule out browser issues
5. **Contact Support**: If nothing works, Supabase has great support

## Quick Fix: Use Schema V2

The easiest solution is to use the improved `schema-v2.sql` file which:
- Handles existing policies gracefully
- Uses better error handling
- Can be run multiple times safely

Try this:
1. Copy `supabase/schema-v2.sql`
2. Run it in SQL Editor
3. Check Table Editor
4. If still no tables, run the verification query






