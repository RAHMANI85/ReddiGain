#!/bin/bash

# Database Setup Script using Supabase CLI
# 
# Prerequisites:
# 1. Install Supabase CLI: npm install -g supabase
# 2. Login: supabase login
# 3. Link your project: supabase link --project-ref your-project-ref
#
# Usage: ./scripts/setup-database-cli.sh

echo "🚀 Setting up Supabase database schema..."
echo ""

# Check if supabase CLI is installed
if ! command -v supabase &> /dev/null; then
    echo "❌ Supabase CLI not found"
    echo "📦 Install it with: npm install -g supabase"
    echo "🔗 Then login: supabase login"
    exit 1
fi

# Check if project is linked
if [ ! -f ".supabase/config.toml" ]; then
    echo "⚠️  Project not linked to Supabase"
    echo "🔗 Link your project with: supabase link --project-ref your-project-ref"
    echo ""
    echo "To find your project ref:"
    echo "1. Go to Supabase Dashboard"
    echo "2. Settings → General"
    echo "3. Copy the 'Reference ID'"
    exit 1
fi

# Run the migration
echo "📝 Running database migration..."
supabase db push

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Database setup complete!"
    echo "🔍 Verify tables in Supabase Dashboard → Table Editor"
else
    echo ""
    echo "❌ Migration failed"
    echo "📋 Try running the SQL manually in Supabase SQL Editor"
    echo "   File: supabase/schema.sql"
fi






