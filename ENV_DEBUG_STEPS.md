# Debug: Environment Variables Not Loading

The terminal shows `❌ NOT SET` which means Next.js isn't loading your `.env.local` file.

## Step 1: Verify File Location

Make sure `.env.local` is in the **project root** (same folder as `package.json`):

```bash
# In your terminal, run:
ls -la .env.local

# Should show the file. If you get "No such file", it's in the wrong location.
```

## Step 2: Check File Format

Your `.env.local` should look **exactly** like this (no quotes, no spaces):

```env
NEXT_PUBLIC_SUPABASE_URL=https://vylwcsvwhlmqdhiyg.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-actual-key-here
OPENAI_API_KEY=
```

**Common mistakes:**
- ❌ `NEXT_PUBLIC_SUPABASE_URL = "https://..."` (spaces and quotes)
- ❌ `NEXT_PUBLIC_SUPABASE_URL=https://...` (missing quotes but might work)
- ✅ `NEXT_PUBLIC_SUPABASE_URL=https://...` (correct - no spaces, no quotes)

## Step 3: Test Environment Variables

I've created a debug endpoint. After restarting your server, visit:

```
http://localhost:3000/api/debug/env
```

This will show you what Next.js sees.

## Step 4: Clean Restart

Sometimes Next.js cache causes issues:

```bash
# Stop server (Ctrl+C)

# Clear cache
rm -rf .next

# Restart
npm run dev
```

## Step 5: Check File Encoding

Make sure `.env.local` is saved as:
- UTF-8 encoding
- Unix line endings (LF, not CRLF)
- No BOM (Byte Order Mark)

If you're using VS Code:
1. Open `.env.local`
2. Check bottom-right corner for encoding
3. Click it and select "UTF-8"
4. Save the file

## Step 6: Manual Verification

In your terminal, you can check if the file has the right content:

```bash
# Check first few lines (without showing secrets)
head -3 .env.local

# Should show your variables
```

## Step 7: Try Alternative

If nothing works, try creating a fresh `.env.local`:

```bash
# Backup old one
mv .env.local .env.local.backup

# Create new one
cat > .env.local << 'EOF'
NEXT_PUBLIC_SUPABASE_URL=https://vylwcsvwhlmqdhiyg.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=paste-your-key-here
OPENAI_API_KEY=
EOF

# Then edit it with your actual values
```

## Most Likely Issue

Based on the error, the most common causes are:

1. **File not in project root** - Check with `ls -la .env.local`
2. **Syntax errors** - Quotes, spaces, or wrong format
3. **Server not restarted** - Must restart after every change
4. **Build cache** - Clear `.next` folder

Try the clean restart first (Step 4) - that fixes it 90% of the time!




