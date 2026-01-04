import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { name, description } = await request.json()

    const groqApiKey = process.env.GROQ_API_KEY;

    try {
      if (!groqApiKey) throw new Error('Groq API Key missing');

      // استدعاء Groq API للحصول على اقتراحات دقيقة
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
              content: `You are a Reddit growth hacker. Given a product name and description, suggest the 5 most relevant subreddits where people would be interested in this. 
              Return ONLY a JSON array of strings containing the subreddit names (without the r/ prefix).`
            },
            {
              role: 'user',
              content: `Product: ${name}\nDescription: ${description}`
            }
          ],
          temperature: 0.5, // درجة حرارة منخفضة لضمان الحصول على أسماء دقيقة
          response_format: { type: 'json_object' }
        })
      })

      const data = await response.json()
      // محاولة استخراج المصفوفة من الرد (توقع صيغة {"subreddits": [...]})
      const content = JSON.parse(data.choices[0]?.message?.content || '{"subreddits": []}')
      const subreddits = Array.isArray(content) ? content : (content.subreddits || [])

      return NextResponse.json({
        subreddits: subreddits.length > 0 ? subreddits : ['tech', 'startups', 'gadgets'],
        success: true
      })

    } catch (aiError: any) {
      console.warn('Groq Subreddit Suggestion failed:', aiError.message);
      
      // Fallback ذكي يعتمد على كلمات مفتاحية بسيطة
      const fallbackSubreddits = ['marketing', 'startups', 'entrepreneur', 'software', 'tech'];
      return NextResponse.json({
        subreddits: fallbackSubreddits,
        success: true,
        isMock: true
      })
    }
  } catch (error: any) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}