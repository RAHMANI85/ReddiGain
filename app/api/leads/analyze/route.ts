import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

export async function POST(request: NextRequest) {
  try {
    const { leadId } = await request.json()

    if (!leadId) {
      return NextResponse.json({ error: 'Lead ID is required' }, { status: 400 })
    }

    // 1. جلب بيانات العميل والمنتج
    const { data: lead, error: leadError } = await supabase
      .from('leads')
      .select('*, products(*)')
      .eq('id', leadId)
      .single()

    if (leadError || !lead) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 })
    }

    const product = lead.products

    // 2. استخدام Groq API لتوليد الرد والتحليل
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
            content: `You are an expert Reddit marketer. Analyze the post and write a helpful, non-spammy reply.
            Product: ${product.name}
            Description: ${product.description}
            Goal: Help the user first, then subtly mention the product.`
          },
          {
            role: "user",
            content: `Title: ${lead.post_title}\nContent: ${lead.post_content}\n\nAnalyze and write a reply:`
          }
        ],
        temperature: 0.7
      })
    })

    const data = await response.json()
    const aiResponse = data.choices[0]?.message?.content || ""

    // 3. تحديث البيانات في Supabase
    // ملاحظة: قد يكون اسم العمود في جدولك 'generated_reply' أو 'analysis'
    const { error: updateError } = await supabase
      .from('leads')
      .update({ 
        lead_reasoning: "AI Analyzed with Llama 3",
        // إذا كان هناك عمود للرد التلقائي، أضفه هنا
        status: 'analyzed' 
      })
      .eq('id', leadId)

    if (updateError) throw updateError

    return NextResponse.json({ 
      success: true, 
      analysis: aiResponse 
    })

  } catch (error: any) {
    console.error('Analysis Error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}