#!/bin/bash

# Script to add Supabase credentials to .env.local
# Run this script after you've added your actual Supabase credentials

echo "⚠️  IMPORTANT: This script adds PLACEHOLDER values."
echo "You need to replace them with your actual Supabase credentials!"
echo ""

# Backup existing file
if [ -f .env.local ]; then
    cp .env.local .env.local.backup
    echo "✅ Backed up existing .env.local to .env.local.backup"
fi

# Create new .env.local with Supabase placeholders
cat > .env.local << 'EOF'
# Supabase Configuration (REQUIRED)
# TODO: Replace with your actual values from Supabase Dashboard
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# OpenAI API Key (OPTIONAL)
OPENAI_API_KEY=your_openai_api_key_here
EOF

echo "✅ Created .env.local with placeholder values"
echo ""
echo "📝 Next steps:"
echo "1. Open .env.local in your editor"
echo "2. Replace 'https://your-project-id.supabase.co' with your actual Supabase URL"
echo "3. Replace 'your-anon-key-here' with your actual anon public key from Supabase"
echo "4. Save the file"
echo "5. Restart your dev server: npm run dev"




