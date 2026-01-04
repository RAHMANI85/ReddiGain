import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

export async function POST(request: NextRequest) {
  try {
    const { productId } = await request.json()

    // 1. جلب بيانات المنتج والمجتمعات المستهدفة
    const { data: product, error: productError } = await supabase
      .from('products')
      .select('*')
      .eq('id', productId)
      .single()

    if (productError || !product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    const subreddits = product.subreddits || ['startups', 'tech']
    const allLeads: any[] = []

    // 2. جلب البيانات من رديت باستخدام JSON Feed (لا يحتاج مفاتيح)
    for (const sub of subreddits.slice(0, 3)) { // فحص أول 3 مجتمعات للسرعة
      try {
        const response = await fetch(`https://www.reddit.com/r/${sub}/new.json?limit=10`, {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Threadly/1.0' },
          next: { revalidate: 0 } 
        })

        if (!response.ok) continue;

        const data = await response.json()
        const posts = data.data?.children || []

        for (const post of posts) {
          const p = post.data
          // فلترة بسيطة: التأكد أن المنشور يحتوي على نص وليس مجرد صورة
          if (!p.selftext && !p.title) continue;

          allLeads.push({
            product_id: productId,
            user_id: product.user_id,
            post_id: p.id,
            post_title: p.title,
            post_content: p.selftext || '',
            subreddit: sub,
            post_url: `https://www.reddit.com${p.permalink}`,
            post_author: p.author,
            status: 'new',
            lead_reasoning: `Found in r/${sub} via live scan`,
            strategic_angle: 'Relevant Discussion' // سيتم تصنيفه لاحقاً عند التحليل
          })
        }
      } catch (e) {
        console.error(`Error scanning r/${sub}:`, e)
      }
    }

    // 3. حفظ البيانات الحقيقية في Supabase
    if (allLeads.length > 0) {
      const { error: insertError } = await supabase
        .from('leads')
        .upsert(allLeads, { onConflict: 'post_id' })

      if (insertError) throw insertError
    }

    return NextResponse.json({ 
      success: true, 
      leadsFound: allLeads.length,
      message: `Successfully fetched ${allLeads.length} LIVE posts from Reddit!` 
    })

  } catch (error: any) {
    console.error('Scan Error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}