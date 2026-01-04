# Environment Variables Troubleshooting

If your `.env.local` file has the values but they're not loading, here are common issues:

## Common Issues

### 1. Dev Server Not Restarted
**MOST COMMON ISSUE!**

After changing `.env.local`, you **MUST** restart your dev server:

```bash
# Stop the server (Ctrl+C)
npm run dev
```

Environment variables are only loaded when the server starts!

### 2. File Location
Make sure `.env.local` is in the **project root** (same folder as `package.json`):

```
your-project/
├── .env.local          ← Must be here!
├── package.json
├── app/
├── components/
└── ...
```

### 3. File Format Issues

**WRONG:**
```env
NEXT_PUBLIC_SUPABASE_URL = "https://xxx.supabase.co"  # ❌ Spaces and quotes
NEXT_PUBLIC_SUPABASE_URL="https://xxx.supabase.co"    # ❌ Could work but risky
```

**CORRECT:**
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co      # ✅ No spaces, no quotes
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...  # ✅ No quotes
```

### 4. Variable Names Must Match Exactly

**Required format:**
- `NEXT_PUBLIC_SUPABASE_URL` (with NEXT_PUBLIC_ prefix)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (with NEXT_PUBLIC_ prefix)
- Case-sensitive!

### 5. Hidden Characters

Sometimes copy-pasting can add hidden characters. Try:
1. Delete the line
2. Type it manually
3. Save and restart

### 6. Check Terminal Output

When you start `npm run dev`, you should see debug messages showing if env vars are loaded.

## Quick Diagnostic Steps

1. **Verify file location:**
   ```bash
   ls -la .env.local
   # Should show the file in project root
   ```

2. **Check file contents format:**
   ```bash
   cat .env.local
   # Should show your variables without quotes
   ```

3. **Restart dev server:**
   ```bash
   # Stop (Ctrl+C)
   npm run dev
   ```

4. **Check terminal output:**
   Look for the debug messages showing if variables are SET or NOT SET

## Complete Fix Checklist

- [ ] `.env.local` exists in project root
- [ ] Variables start with `NEXT_PUBLIC_`
- [ ] No quotes around values
- [ ] No spaces around `=` sign
- [ ] Dev server restarted after editing `.env.local`
- [ ] Terminal shows env vars are loaded (check console output)

## Still Not Working?

If you've checked all the above and it's still not working:

1. **Share the terminal output** when you start `npm run dev`
2. **Verify the values** - make sure they're from Supabase Dashboard → Settings → API
3. **Try a clean restart:**
   ```bash
   # Stop server
   rm -rf .next
   npm run dev
   ```





