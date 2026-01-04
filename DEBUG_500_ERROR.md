# Debugging 500 Error

The 500 error is happening on GET /. Let's identify the cause.

## Check the Terminal Output

Please check your terminal where you ran `npm run dev` and look for:
1. **Red error messages** - These will tell us exactly what's wrong
2. **Stack traces** - Shows where the error occurred
3. **Any import/module errors**

## Common Causes of 500 Errors

1. **Missing environment variables** - Supabase credentials not set
2. **Import errors** - Component or module not found
3. **TypeScript errors** - Type checking failures
4. **Runtime errors** - Code executing on server that shouldn't

## Quick Checks

Run these commands to check:

```bash
# Check if all packages are installed
npm list --depth=0

# Check for TypeScript errors
npx tsc --noEmit

# Check the actual error in terminal
# (Look at the terminal running npm run dev)
```

## Most Likely Issues

Based on what we've been working on:

1. **Supabase credentials missing** - Check `.env.local` has the correct values
2. **Packages not fully installed** - Try `npm install` again
3. **Build cache issues** - Try:
   ```bash
   rm -rf .next
   npm run dev
   ```

Please share the actual error message from your terminal - that will help me fix it quickly!






