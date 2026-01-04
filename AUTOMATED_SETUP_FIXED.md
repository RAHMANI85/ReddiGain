# Automated Database Setup Guide (No Global Install Required)

This guide avoids permission issues by using `npx` instead of global installation.

## Option 1: Use npx (Recommended - No Installation Needed!)

This is the easiest method - no global install required!

### Step 1: Login to Supabase

```bash
npx supabase login
```

This will open your browser to authenticate.

### Step 2: Link Your Project

1. Go to your Supabase Dashboard
2. Settings → General
3. Copy the **Reference ID** (looks like: `abcdefghijklmnop`)
4. Run:

```bash
npx supabase link --project-ref YOUR_PROJECT_REF
```

Replace `YOUR_PROJECT_REF` with the Reference ID you copied.

### Step 3: Run the Migration

```bash
npx supabase db push
```

**That's it!** The tables should now be created.

---

## Option 2: Install as Dev Dependency (Alternative)

If you prefer to have it installed locally:

### Step 1: Install Locally

```bash
npm install --save-dev supabase
```

### Step 2: Use via npm scripts

Add to your `package.json` scripts (already added):
```json
{
  "scripts": {
    "db:push": "supabase db push"
  }
}
```

Then run:
```bash
npm run db:push
```

---

## Option 3: Fix Global Install Permissions (If You Really Want Global)

If you specifically want a global install, you have a few options:

### Option A: Use sudo (Quick but not recommended)

```bash
sudo npm install -g supabase
```

### Option B: Fix npm permissions properly (Recommended)

1. Create a directory for global packages:
```bash
mkdir ~/.npm-global
```

2. Configure npm to use this directory:
```bash
npm config set prefix '~/.npm-global'
```

3. Add to your `~/.zshrc` (or `~/.bash_profile`):
```bash
export PATH=~/.npm-global/bin:$PATH
```

4. Reload your shell:
```bash
source ~/.zshrc
```

5. Now install without sudo:
```bash
npm install -g supabase
```

---

## Option 4: Manual Setup (Always Works)

If all else fails, manual setup always works:

1. Go to Supabase Dashboard → SQL Editor
2. Click "New query"
3. Copy contents of `supabase/schema.sql`
4. Paste and click "Run"

---

## Quick Comparison

| Method | Permission Issues | Setup Time |
|--------|------------------|------------|
| **npx** (Option 1) | ✅ None | 2 min |
| Local install (Option 2) | ✅ None | 3 min |
| Fix npm permissions (Option 3B) | ⚠️ One-time setup | 5 min |
| Manual (Option 4) | ✅ None | 2 min |

---

## Recommended: Use npx!

**Just run these 3 commands:**

```bash
# 1. Login
npx supabase login

# 2. Link (get project ref from Dashboard → Settings → General)
npx supabase link --project-ref YOUR_PROJECT_REF

# 3. Push schema
npx supabase db push
```

No installation, no permissions, no problems! 🎉






