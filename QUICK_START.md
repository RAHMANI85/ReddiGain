# Quick Start Guide - Threadly

## 🚀 5-Minute Setup

### Step 1: Supabase Setup (2 minutes)

1. **Create Account & Project**
   - Go to [supabase.com](https://supabase.com)
   - Sign up with GitHub/Email
   - Click "New Project"
   - Fill in:
     - Name: `threadly`
     - Password: (save this!)
     - Region: (choose closest)
   - Click "Create new project"
   - Wait 2-3 minutes

2. **Get API Keys**
   - Go to Settings → API
   - Copy **Project URL** and **anon public key**

3. **Run Database Schema**
   - Click "SQL Editor" in sidebar
   - Click "New query"
   - Open `supabase/schema.sql` from this project
   - Copy entire file content
   - Paste into SQL Editor
   - Click "Run"
   - ✅ Should see "Success. No rows returned"

4. **Enable Auth**
   - Go to Authentication → Providers
   - Ensure "Email" is enabled (should be by default)

### Step 2: Environment Variables (1 minute)

1. **Create `.env.local` file** in project root:

```bash
cp .env.local.example .env.local
```

2. **Fill in the values**:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
OPENAI_API_KEY=sk-...
```

- Replace with your Supabase URL and keys from Step 1
- Get OpenAI key from [platform.openai.com/api-keys](https://platform.openai.com/api-keys)

### Step 3: Install & Run (1 minute)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Step 4: Test It Out (1 minute)

1. Open [http://localhost:3000](http://localhost:3000)
2. Click "Start Growing" or go to `/auth/signup`
3. Create an account
4. You'll be redirected to `/dashboard`
5. Click "Add Product" to test the flow

## ✅ Verification Checklist

- [ ] Supabase project created
- [ ] Database schema executed
- [ ] `.env.local` file created with keys
- [ ] `npm install` completed
- [ ] `npm run dev` runs without errors
- [ ] Can access landing page at `/`
- [ ] Can sign up at `/auth/signup`
- [ ] Can log in at `/auth/login`
- [ ] Dashboard loads at `/dashboard`

## 🐛 Common Issues

**"Invalid API key"**
→ Check `.env.local` has correct values (no quotes, no spaces)

**"relation does not exist"**
→ Make sure you ran the SQL schema in Supabase SQL Editor

**"Cannot find module"**
→ Run `npm install` again

**Port 3000 already in use**
→ Use `npm run dev -- -p 3001` to use different port

## 📚 Next Steps

- See `SUPABASE_SETUP.md` for detailed setup instructions
- See `README.md` for full documentation
- Add products and test lead generation!

---

**That's it! You're ready to go! 🎉**





