import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { url, pageContent } = await request.json()

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 })
    }

    const groqApiKey = process.env.GROQ_API_KEY;

    try {
      if (!groqApiKey) throw new Error('Groq API Key is missing');

      // استدعاء Groq API لاستخدام Llama 3
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${groqApiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { 
              role: 'system', 
              content: 'You are a professional product analyst. Extract or generate a product profile in JSON format with keys: "name", "usp" (Unique Selling Proposition), and "painPoints" (array of strings).' 
            },
            { 
              role: 'user', 
              content: pageContent 
                ? `Analyze this content: ${pageContent.substring(0, 3000)}` 
                : `Generate a profile for this product URL: ${url}` 
            }
          ],
          temperature: 0.7,
          response_format: { type: 'json_object' },
        })
      })

      const data = await response.json()
      const content = data.choices[0]?.message?.content || '{}'
      const productProfile = JSON.parse(content)

      return NextResponse.json({
        name: productProfile.name || 'New Product',
        usp: productProfile.usp || 'No USP generated',
        painPoints: Array.isArray(productProfile.painPoints) ? productProfile.painPoints : [],
        success: true
      })

    } catch (aiError: any) {
      console.warn('Groq Profile Generation failed (using fallback):', aiError.message);
      
      // Fallback في حال حدوث خطأ في API
      return NextResponse.json({
        name: "Product from " + new URL(url).hostname,
        usp: "High-quality solution discovered via Threadly",
        painPoints: ["Time-consuming processes", "Hidden costs", "Operational complexity"],
        success: true,
        isMock: true
      })
    }
  } catch (error: any) {
    console.error('Critical Error in generate-profile:', error)
    return NextResponse.json(
      { error: 'Internal Server Error', name: '', usp: '', painPoints: [] },
      { status: 500 }
    )
  }
}