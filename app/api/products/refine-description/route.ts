import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { description } = await request.json()

    if (!description || typeof description !== 'string') {
      return NextResponse.json(
        { error: 'Description is required' },
        { status: 400 }
      )
    }

    const groqApiKey = process.env.GROQ_API_KEY;
    
    try {
      if (!groqApiKey) {
        throw new Error('Groq API Key missing');
      }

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
              content: `You are a Reddit marketing expert. 
              Refine product descriptions to be authentic, value-driven, and "Reddit-friendly". 
              Avoid corporate hype words like "synergy", "revolutionary", or "world-class". 
              Focus on how it solves a specific problem. Use formatting like bullet points to make it readable.`
            },
            {
              role: 'user',
              content: `Transform this description into a high-quality Reddit-style product pitch: ${description}`
            }
          ],
          temperature: 0.8, // حرارة أعلى قليلاً لإعطاء لمسة إبداعية وبشرية
          max_tokens: 500,
        })
      })

      const data = await response.json()
      const refinedDescription = data.choices[0]?.message?.content?.trim() || description

      return NextResponse.json({
        refinedDescription,
        success: true
      })

    } catch (aiError: any) {
      console.warn('Groq Refine Error (using fallback):', aiError.message);
      
      // نظام Fallback احترافي في حال تعطل الـ API
      const fallbackDescription = `Hey Reddit! We built this tool to solve: ${description.substring(0, 100)}...\n\nWhy we made it:\n- Focuses on user pain points\n- Simple and effective\n- No fluff, just results.`;

      return NextResponse.json({
        refinedDescription: fallbackDescription,
        success: true,
        isMock: true
      })
    }
    
  } catch (error: any) {
    console.error('Fatal Error in refine-description:', error)
    return NextResponse.json(
      { error: 'Internal server error', refinedDescription: '' },
      { status: 500 }
    )
  }
}