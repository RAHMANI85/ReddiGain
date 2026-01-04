import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const { productId, subreddit } = body;

    if (!productId) {
      return NextResponse.json({ success: false, error: "Please select a product" }, { status: 400 });
    }

    // 1. جلب بيانات المنتج من Supabase
    const { data: product, error: dbError } = await supabase
      .from('products')
      .select('*')
      .eq('id', productId)
      .single();

    if (dbError || !product) {
      throw new Error("Product not found in database");
    }

    // 2. طلب التوليد من Groq
    const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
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
            content: "You are a Reddit viral marketing expert. Write an authentic, human success story. Use bolding and lists. No corporate buzzwords."
          },
          {
            role: "user",
            content: `Write a Reddit story for r/${subreddit || 'entrepreneur'}. 
            Product: ${product.name}. 
            Description: ${product.description}. 
            Focus on the transition from a messy workflow to organized success.`
          }
        ],
        temperature: 0.8
      })
    });

    const aiData = await groqResponse.json();
    const story = aiData.choices?.[0]?.message?.content;

    if (!story) {
      throw new Error("AI failed to generate content");
    }

    // 3. الحل الجوهري: إرسال الحقل باسم 'postContent' ليطابق الواجهة الأمامية
    return NextResponse.json({ 
      success: true,
      postContent: story, // المتغير المطلوب في الواجهة
      post: story,        // للأمان الإضافي
      data: story         // للأمان الإضافي
    });

  } catch (error: any) {
    console.error('API Error:', error.message);
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}