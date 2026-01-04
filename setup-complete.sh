#!/bin/bash

echo "🚀 Completing Threadly Setup..."
echo ""

# Check if .env.local exists
if [ -f ".env.local" ]; then
    echo "✅ .env.local file exists"
else
    echo "📝 Creating .env.local file..."
    cat > .env.local << 'EOF'
# Supabase Configuration
# Get these from: https://supabase.com/dashboard/project/_/settings/api
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# OpenAI API Key
# Get from: https://platform.openai.com/api-keys
OPENAI_API_KEY=your_openai_api_key_here
EOF
    echo "✅ Created .env.local file"
    echo ""
    echo "⚠️  IMPORTANT: You need to fill in your credentials:"
    echo "   1. Open .env.local"
    echo "   2. Replace the placeholder values with your actual keys"
    echo ""
fi

# Check if node_modules exists
if [ -d "node_modules" ]; then
    echo "✅ Dependencies already installed"
else
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed"
fi

echo ""
echo "📋 Next Steps:"
echo "   1. Edit .env.local and add your Supabase credentials"
echo "   2. Get your keys from: https://supabase.com/dashboard/project/_/settings/api"
echo "   3. Then run: npm run dev"
echo ""





