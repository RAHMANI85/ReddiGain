# Fix 500 Error - Step by Step

## Step 1: Check Terminal Error Message

Look at the terminal where `npm run dev` is running. You should see a detailed error message. Share that with me, or follow the steps below.

## Step 2: Clear Build Cache

Sometimes Next.js cache causes issues:

```bash
# Stop the dev server (Ctrl+C)

# Clear Next.js cache
rm -rf .next

# Restart
npm run dev
```

## Step 3: Verify Environment Variables

Make sure `.env.local` exists and has values:

```bash
# Check if file exists and has content
cat .env.local
```

It should have:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
OPENAI_API_KEY=sk-...
```

## Step 4: Reinstall Dependencies

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## Step 5: Check for TypeScript/Build Errors

```bash
# Check for type errors
npx tsc --noEmit
```

## Most Common Fix

Try this first (clears cache and restarts):

```bash
rm -rf .next
npm run dev
```

If that doesn't work, the terminal error message will tell us exactly what's wrong. Please share the error from your terminal!






