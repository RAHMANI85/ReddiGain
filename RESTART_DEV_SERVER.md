# After Installing Package - Restart Dev Server!

After running `npm install`, you **MUST restart your dev server** for the changes to take effect.

## Steps to Fix

1. **Stop the dev server:**
   - Press `Ctrl+C` in the terminal where `npm run dev` is running

2. **Clear Next.js cache:**
   ```bash
   rm -rf .next
   ```

3. **Restart the dev server:**
   ```bash
   npm run dev
   ```

## Why This Is Needed

- Next.js caches module resolutions
- The `.next` directory stores the build cache
- After installing new packages, the cache needs to be cleared
- The dev server needs to restart to pick up new modules

## Complete Fix Sequence

```bash
# 1. Stop dev server (Ctrl+C)

# 2. Install package (if not already done)
npm install @radix-ui/react-slot

# 3. Clear cache
rm -rf .next

# 4. Restart
npm run dev
```

## Verify Package Installed

Before restarting, verify the package exists:

```bash
ls node_modules/@radix-ui/react-slot
```

If you see a directory listing, the package is installed - you just need to restart the dev server!






