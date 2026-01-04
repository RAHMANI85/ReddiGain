# Threadly - Reddit Marketing Tool

A Next.js 14 application for automated Reddit marketing and lead generation. Get hundreds of customers from Reddit on autopilot.

## Features

- 🎯 **AI-Powered Product Onboarding**: Describe your product and get AI-refined descriptions and subreddit suggestions
- 🔍 **Automated Lead Generation**: Scan Reddit 24/7 to find potential customers based on keywords and intent
- 💬 **AI Engagement Suite**: Get lead reasoning, conversation openers, and strategic angles for each lead
- 📚 **Viral Template Library**: 50+ proven Reddit post templates for maximum engagement
- 🎨 **Dark UI**: Modern, minimalist dark-themed interface

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + Shadcn/UI components
- **Database & Auth**: Supabase (PostgreSQL + Auth)
- **AI**: OpenAI GPT-4o
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18+
- Supabase account
- OpenAI API key
- (Optional) Reddit API credentials

### Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
```

Fill in your credentials in `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
OPENAI_API_KEY=your_openai_api_key
```

3. Set up Supabase database:
   - Create a new Supabase project
   - Run the SQL schema from `supabase/schema.sql` in the Supabase SQL Editor
   - This creates the `products`, `leads`, and `templates` tables with proper RLS policies

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── (app)/              # App routes with sidebar layout
│   │   └── layout.tsx      # App layout with sidebar
│   ├── api/
│   │   └── reddit/
│   │       └── scan/       # Reddit scanning endpoint
│   ├── dashboard/          # Dashboard page
│   ├── leads/              # Leads management page
│   ├── templates/          # Templates library page
│   ├── settings/           # Settings page
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   └── globals.css         # Global styles
├── components/
│   ├── dashboard/          # Dashboard-specific components
│   │   ├── Sidebar.tsx
│   │   └── AddProductModal.tsx
│   └── ui/                 # Shadcn/UI components
├── lib/
│   ├── supabase/           # Supabase client
│   ├── openai.ts           # OpenAI utilities
│   └── utils.ts            # Utility functions
└── supabase/
    └── schema.sql          # Database schema
```

## Usage

### Adding a Product

1. Navigate to the Dashboard
2. Click "Add Product"
3. Fill in product name, URL, and description
4. (Optional) Click "Refine with AI" to improve the description
5. (Optional) Click "AI Suggest Subreddits" to get relevant subreddit recommendations
6. Save the product

### Finding Leads

Leads are automatically discovered when you:
- Add a new product with subreddits configured
- Use the Reddit scan API endpoint to search for leads

### Engaging with Leads

1. Go to the Leads page
2. Review the AI-generated:
   - **Lead Reasoning**: Why this post is a good match
   - **Conversation Opener**: A personalized, non-spammy comment starter
   - **Strategic Angle**: How to position your product in the thread
3. Copy the conversation opener and engage on Reddit

### Using Templates

1. Go to the Templates page
2. Browse or search for templates
3. Filter by category
4. Copy a template and customize it for your use case

## Database Schema

### Products
- Stores user products with descriptions and subreddit lists
- Linked to users via `user_id`

### Leads
- Stores discovered Reddit posts that match product criteria
- Includes AI-generated insights (reasoning, opener, angle)
- Tracks status (new, engaged, converted, archived)

### Templates
- Stores viral post templates
- Categorized and searchable
- Available to all authenticated users

## API Endpoints

### POST `/api/reddit/scan`
Scans Reddit for leads matching a product.

**Request Body:**
```json
{
  "productId": "uuid",
  "subreddits": ["subreddit1", "subreddit2"],
  "keywords": ["keyword1", "keyword2"]
}
```

**Response:**
```json
{
  "success": true,
  "leadsFound": 5,
  "message": "Found 5 new leads"
}
```

## Environment Variables

- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anon/public key
- `OPENAI_API_KEY`: Your OpenAI API key
- `REDDIT_CLIENT_ID`: (Optional) Reddit API client ID
- `REDDIT_CLIENT_SECRET`: (Optional) Reddit API client secret

## Roadmap

- [ ] Automated background scanning via cron jobs
- [ ] Email notifications for new leads
- [ ] Advanced filtering and search
- [ ] Lead analytics and tracking
- [ ] More viral templates (50+)
- [ ] Reddit API integration for authenticated scanning
- [ ] Team collaboration features

## License

MIT
