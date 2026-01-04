# Verify Your Database Setup

After running `npx supabase db push`, let's verify everything was created correctly.

## Quick Verification

### Method 1: Check in Supabase Dashboard

1. Go to your Supabase Dashboard
2. Click **"Table Editor"** in the left sidebar
3. You should see three tables:
   - ✅ `products`
   - ✅ `leads`
   - ✅ `templates`

### Method 2: Run Verification Query

1. Go to **SQL Editor** in Supabase Dashboard
2. Run this query:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_name IN ('products', 'leads', 'templates');
```

Expected result: Should return 3 rows

### Method 3: Check from Command Line

Run this in your terminal:

```bash
npx supabase db diff --schema public
```

This should show your tables or be empty if everything is synced.

## What Should Have Been Created

✅ **products** table with columns:
- id, user_id, name, url, description, refined_description, subreddits, created_at, updated_at

✅ **leads** table with columns:
- id, product_id, user_id, subreddit, post_id, post_title, post_content, post_url, post_author, post_score, post_created_at, keywords, lead_reasoning, conversation_opener, strategic_angle, status, created_at, updated_at

✅ **templates** table with columns:
- id, title, category, description, template_content, example_title, example_content, tags, usage_count, created_at, updated_at

✅ **Row Level Security (RLS)** enabled on all tables

✅ **Security Policies** created for user data access

## Next Steps

If tables are created successfully:

1. ✅ Database is ready!
2. ✅ You can now start your Next.js app: `npm run dev`
3. ✅ Sign up at `/auth/signup`
4. ✅ Start adding products in the dashboard

If tables are NOT showing:

1. Check the terminal output for errors
2. Try running `npx supabase db push` again
3. Or use manual setup: Copy `supabase/schema.sql` to SQL Editor and run it

## Common Issues

**"No tables visible"**
- Refresh the Table Editor page
- Check you're looking at the `public` schema (not `auth` or `storage`)

**"Migration failed"**
- Check terminal for error messages
- Verify you're logged in: `npx supabase login`
- Verify project is linked: `npx supabase projects list`

**"Permission denied"**
- Make sure you linked the correct project
- Check you have access to the project in Supabase Dashboard






