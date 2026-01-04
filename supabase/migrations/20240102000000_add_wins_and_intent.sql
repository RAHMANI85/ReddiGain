-- Migration: Add wins to products and intent_type to leads

-- Add wins field to products table (array of strings for 2-3 wins)
ALTER TABLE products ADD COLUMN IF NOT EXISTS wins TEXT[] DEFAULT ARRAY[]::TEXT[];

-- Add intent_type field to leads table
ALTER TABLE leads ADD COLUMN IF NOT EXISTS intent_type VARCHAR(50) DEFAULT 'Relevant Discussion';
-- Valid values: 'High Intent', 'Pain Point', 'Relevant Discussion'

-- Update leads status to support new statuses
-- Note: status field already exists with values: 'new', 'engaged', 'converted', 'archived'
-- We'll use 'new' for new leads, 'engaged' for contacted, and 'archived' for ignored
-- Or we can add explicit statuses if needed


