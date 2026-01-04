# Fix Build Error - Missing Package

You're getting an error because `@radix-ui/react-slot` is missing. The package is in `package.json`, but needs to be installed.

## Quick Fix

Run this command in your terminal:

```bash
npm install
```

This will install all missing packages including `@radix-ui/react-slot`.

## If npm install has permission issues

If you get permission errors, try:

```bash
# Option 1: Use npx (recommended, no global install needed)
npx npm install

# Option 2: Install locally (always works)
npm install --legacy-peer-deps

# Option 3: Clear npm cache and retry
npm cache clean --force
npm install
```

## After installing

Once `npm install` completes successfully:

1. Restart your dev server:
   ```bash
   npm run dev
   ```

2. The error should be gone!

## Verify it worked

Check if the package is installed:

```bash
ls node_modules/@radix-ui/react-slot
```

If you see a directory listing, it's installed correctly.






