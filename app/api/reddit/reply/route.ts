import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

export async function POST(request: NextRequest) {
  try {
    const { leadId } = await request.json()

    // 1. جلب بيانات الـ Lead والمنتج المرتبط به
    const { data: lead, error: leadError } = await supabase
      .from('leads')
      .select(`
        *,
        product:products(name, description)
      `)
      .eq('id', leadId)
      .single()

    if (leadError || !lead) throw new Error("Lead not found")

    // 2. استدعاء Groq لتوليد الرد
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content: "You are a helpful Reddit user. Acknowledge the user's problem and suggest the product naturally. Keep it under 60 words."
          },
          {
            role: "user",
            content: `Post: ${lead.post_title}. Content: ${lead.post_content}. Product: ${lead.product.name} (${lead.product.description})`
          }
        ]
      })
    })

    const aiData = await response.json()
    const reply = aiData.choices[0]?.message?.content

    return NextResponse.json({ success: true, reply })

  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}