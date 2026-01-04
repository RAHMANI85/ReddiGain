# Threadly - Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# OpenAI
OPENAI_API_KEY=your_openai_api_key
```

### 3. Set Up Supabase Database

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Navigate to the SQL Editor in your Supabase dashboard
3. Copy and paste the contents of `supabase/schema.sql`
4. Run the SQL to create the tables and set up Row Level Security

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── (app)/                  # App routes (with sidebar layout)
│   │   ├── layout.tsx          # App layout with sidebar
│   │   ├── page.tsx            # Redirects to /dashboard
│   │   ├── dashboard/          # Dashboard page
│   │   ├── leads/              # Leads management
│   │   ├── templates/          # Template library
│   │   └── settings/           # Settings page
│   ├── api/
│   │   └── reddit/
│   │       └── scan/           # Reddit scanning API
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Landing page
│   └── globals.css             # Global styles
├── components/
│   ├── dashboard/
│   │   ├── Sidebar.tsx         # Navigation sidebar
│   │   └── AddProductModal.tsx # Product onboarding modal
│   └── ui/                     # Shadcn/UI components
├── lib/
│   ├── supabase/
│   │   └── client.ts           # Supabase client
│   ├── openai.ts               # OpenAI utilities
│   └── utils.ts                # Utility functions
└── supabase/
    └── schema.sql              # Database schema
```

## Key Features Implemented

### ✅ Product Onboarding
- Form to add products (name, URL, description)
- AI-powered description refinement
- AI subreddit suggestions (5-10 subreddits)

### ✅ Lead Discovery
- Reddit API integration for scanning posts
- Intent detection (recommendations, pain points)
- Keyword-based filtering
- AI-generated lead insights

### ✅ Engagement Suite
- Lead Reasoning (why this post is a good match)
- Conversation Opener (personalized, non-spammy comments)
- Strategic Angle (how to position the product)

### ✅ Dashboard
- Product management
- Stats overview
- Lead tracking
- Sidebar navigation

### ✅ Template Library
- Searchable template grid
- Category filtering
- Copy-to-clipboard functionality
- (Sample templates included - expand to 50+ in production)

## Next Steps

1. **Add Authentication**: Set up Supabase Auth for user login
2. **Populate Templates**: Add 50+ viral post templates to the database
3. **Background Jobs**: Set up cron jobs for automated Reddit scanning
4. **Email Notifications**: Notify users of new leads
5. **Analytics**: Track conversion rates and engagement metrics

## API Usage

### Scan Reddit for Leads

```javascript
const response = await fetch('/api/reddit/scan', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    productId: 'your-product-id',
    subreddits: ['subreddit1', 'subreddit2'],
    keywords: ['keyword1', 'keyword2']
  })
})
```

## Troubleshooting

### Database Connection Issues
- Ensure your Supabase URL and anon key are correct
- Check that RLS policies are set up correctly
- Verify your Supabase project is active

### OpenAI API Issues
- Verify your API key is valid
- Check your OpenAI account has credits
- Review API rate limits

### Reddit API Rate Limits
- The app uses Reddit's public JSON API (no auth required)
- Rate limits: ~60 requests per minute
- For higher limits, configure Reddit OAuth credentials

## Notes

- The app uses Reddit's public API which doesn't require authentication
- OpenAI GPT-4o is used for all AI features
- Supabase handles authentication and database storage
- All routes under `/dashboard`, `/leads`, etc. require the sidebar layout





