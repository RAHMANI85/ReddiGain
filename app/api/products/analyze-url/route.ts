import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json()

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 })
    }

    // استدعاء Groq لتحليل الرابط (بناءً على اسم النطاق أو محتوى الرابط)
    try {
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
              content: "You are a product researcher. Based on the URL provided, guess the product name, its main benefit, and 3 pain points it solves. Return ONLY a JSON object."
            },
            {
              role: "user",
              content: `Analyze this URL: ${url}. Return JSON format: {"name": "...", "description": "...", "painPoints": ["...", "...", "..."]}`
            }
          ],
          response_format: { type: "json_object" }
        })
      })

      const data = await response.json()
      const aiResult = JSON.parse(data.choices[0]?.message?.content || "{}")

      return NextResponse.json({
        name: aiResult.name || "Product from " + new URL(url).hostname,
        description: aiResult.description || "Innovative solution discovered at " + url,
        painPoints: aiResult.painPoints || [],
        success: true
      })

    } catch (aiError) {
      console.error("Groq AI Error, using fallback:", aiError)
      // في حال فشل الذكاء الاصطناعي، نعود للرد الافتراضي لضمان عدم توقف التطبيق
      return NextResponse.json({ 
        name: "New Product", 
        description: "Product found at " + url,
        painPoints: ["Time consuming tasks", "Manual effort", "Complexity"],
        success: true 
      })
    }

  } catch (error) {
    return NextResponse.json({ error: "Failed to analyze" }, { status: 500 })
  }
}