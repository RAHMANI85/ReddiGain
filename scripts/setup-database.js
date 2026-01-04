/**
 * Database Setup Script for Threadly
 * 
 * This script will automatically set up your Supabase database schema.
 * 
 * Usage:
 * 1. Make sure you have your .env.local file configured with:
 *    - NEXT_PUBLIC_SUPABASE_URL
 *    - NEXT_PUBLIC_SUPABASE_ANON_KEY
 *    - SUPABASE_SERVICE_ROLE_KEY (optional, but recommended)
 * 
 * 2. Run: node scripts/setup-database.js
 */

const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
const path = require('path')
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Error: Missing Supabase credentials in .env.local')
  console.error('Required: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (or NEXT_PUBLIC_SUPABASE_ANON_KEY)')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function setupDatabase() {
  console.log('🚀 Starting database setup...\n')

  try {
    // Read the schema file
    const schemaPath = path.join(__dirname, '../supabase/schema.sql')
    const schema = fs.readFileSync(schemaPath, 'utf8')

    console.log('📄 Reading schema file...')
    console.log('📝 Executing SQL schema...\n')

    // Split by semicolons and execute each statement
    // Note: Supabase REST API doesn't support multi-statement queries well
    // So we'll use the SQL Editor approach via a different method
    
    // For now, let's use the Supabase REST API to run SQL
    const response = await fetch(`${supabaseUrl}/rest/v1/rpc/exec_sql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`
      },
      body: JSON.stringify({ sql: schema })
    })

    if (!response.ok) {
      // If RPC doesn't work, we'll provide instructions
      console.log('⚠️  Direct SQL execution not available via API')
      console.log('📋 Please run the SQL manually in Supabase Dashboard\n')
      console.log('Here\'s what to do:')
      console.log('1. Go to your Supabase Dashboard')
      console.log('2. Click "SQL Editor" in the sidebar')
      console.log('3. Click "New query"')
      console.log('4. Copy and paste the contents of: supabase/schema.sql')
      console.log('5. Click "Run"\n')
      
      // Verify tables exist
      await verifyTables()
      return
    }

    const result = await response.json()
    console.log('✅ Schema executed successfully!\n')
    
    // Verify tables
    await verifyTables()

  } catch (error) {
    console.error('❌ Error setting up database:', error.message)
    console.log('\n📋 Manual Setup Instructions:')
    console.log('1. Go to Supabase Dashboard → SQL Editor')
    console.log('2. Copy contents of supabase/schema.sql')
    console.log('3. Paste and run in SQL Editor\n')
    
    // Still try to verify
    await verifyTables()
  }
}

async function verifyTables() {
  console.log('🔍 Verifying tables...\n')

  try {
    // Check if products table exists by trying to query it
    const { data: products, error: productsError } = await supabase
      .from('products')
      .select('id')
      .limit(0)

    const { data: leads, error: leadsError } = await supabase
      .from('leads')
      .select('id')
      .limit(0)

    const { data: templates, error: templatesError } = await supabase
      .from('templates')
      .select('id')
      .limit(0)

    console.log('📊 Table Status:')
    console.log(`  ${productsError ? '❌' : '✅'} products table: ${productsError ? 'NOT FOUND' : 'EXISTS'}`)
    console.log(`  ${leadsError ? '❌' : '✅'} leads table: ${leadsError ? 'NOT FOUND' : 'EXISTS'}`)
    console.log(`  ${templatesError ? '❌' : '✅'} templates table: ${templatesError ? 'NOT FOUND' : 'EXISTS'}\n`)

    if (productsError || leadsError || templatesError) {
      console.log('⚠️  Some tables are missing. Please run the schema manually in Supabase SQL Editor.')
      console.log('   File location: supabase/schema.sql\n')
    } else {
      console.log('🎉 All tables created successfully!\n')
    }

  } catch (error) {
    console.error('❌ Error verifying tables:', error.message)
  }
}

// Run the setup
setupDatabase()





