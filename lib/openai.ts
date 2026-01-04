// Dynamic import to prevent OpenAI SDK from loading in browser
// OpenAI SDK should not be loaded in browser for security reasons
const apiKey = process.env.OPENAI_API_KEY || ''

// Helper to check if OpenAI is available
export const isOpenAIAvailable = () => {
  // Always return false in browser
  if (typeof window !== 'undefined') {
    return false
  }
  return !!apiKey && apiKey.length > 0
}

// Lazy initialization with dynamic import - only load OpenAI SDK on server-side
let openaiClient: any = null

const getOpenAIClient = async (): Promise<any> => {
  // Don't create client in browser
  if (typeof window !== 'undefined') {
    return null
  }
  
  // Return existing client if already created
  if (openaiClient) {
    return openaiClient
  }
  
  // Create client only if API key is available
  if (!apiKey || apiKey.length === 0) {
    return null
  }
  
  try {
    // Dynamically import OpenAI only on server-side
    const OpenAI = (await import('openai')).default
    openaiClient = new OpenAI({
      apiKey: apiKey,
    })
    return openaiClient
  } catch (error) {
    console.error('Failed to create OpenAI client:', error)
    return null
  }
}

export async function refineProductDescription(description: string): Promise<string> {
  const openai = await getOpenAIClient()
  if (!openai) {
    return description // Return original if OpenAI not configured or in browser
  }
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: 'You are a marketing expert. Refine product descriptions to be clear, compelling, and optimized for Reddit marketing. Keep the core value proposition but make it more engaging.'
      },
      {
        role: 'user',
        content: `Refine this product description: ${description}`
      }
    ],
    temperature: 0.7,
  })

  return response.choices[0]?.message?.content || description
}

export async function suggestSubreddits(productName: string, description: string): Promise<string[]> {
  const openai = await getOpenAIClient()
  if (!openai) {
    return [] // Return empty array if OpenAI not configured or in browser
  }
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: 'You are a Reddit expert. Based on a product name and description, suggest 5-10 relevant subreddits where this product would be well-received. Return only the subreddit names, one per line, without r/ prefix or any other text.'
      },
      {
        role: 'user',
        content: `Product: ${productName}\n\nDescription: ${description}\n\nSuggest relevant subreddits:`
      }
    ],
    temperature: 0.7,
  })

  const content = response.choices[0]?.message?.content || ''
  return content
    .split('\n')
    .map(line => line.trim().replace(/^r\//, ''))
    .filter(line => line.length > 0 && !line.toLowerCase().includes('subreddit'))
    .slice(0, 10)
}

export async function generateLeadReasoning(postTitle: string, postContent: string, productDescription: string): Promise<string> {
  const openai = await getOpenAIClient()
  if (!openai) {
    return 'This post shows relevant interest or pain points that align with the product.'
  }
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: 'You are a marketing expert. Analyze why a Reddit post is a good lead for a product. Provide 2-3 sentences explaining the connection and intent.'
      },
      {
        role: 'user',
        content: `Post Title: ${postTitle}\n\nPost Content: ${postContent}\n\nProduct Description: ${productDescription}\n\nExplain why this is a good lead:`
      }
    ],
    temperature: 0.7,
  })

  return response.choices[0]?.message?.content || 'This post shows relevant interest or pain points that align with the product.'
}

export async function generateConversationOpener(postTitle: string, postContent: string, productDescription: string): Promise<string> {
  const openai = await getOpenAIClient()
  if (!openai) {
    return 'Thanks for sharing! This is a great question.'
  }
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: 'You are a Reddit marketing expert. Generate a personalized, helpful, non-spammy conversation opener that authentically engages with the post. Do NOT directly pitch the product - instead, provide value and naturally introduce it if relevant. Keep it under 100 words.'
      },
      {
        role: 'user',
        content: `Post Title: ${postTitle}\n\nPost Content: ${postContent}\n\nProduct Description: ${productDescription}\n\nGenerate a conversation opener:`
      }
    ],
    temperature: 0.8,
  })

  return response.choices[0]?.message?.content || 'Thanks for sharing! This is a great question.'
}

export async function generateStrategicAngle(postTitle: string, postContent: string, productDescription: string): Promise<string> {
  const openai = await getOpenAIClient()
  if (!openai) {
    return 'Focus on providing value and building trust before mentioning the product.'
  }
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: 'You are a Reddit marketing strategist. Provide a strategic angle on how to position a product in a specific Reddit thread - what approach to take, what value to emphasize, and how to avoid being spammy.'
      },
      {
        role: 'user',
        content: `Post Title: ${postTitle}\n\nPost Content: ${postContent}\n\nProduct Description: ${productDescription}\n\nProvide strategic angle:`
      }
    ],
    temperature: 0.7,
  })

  return response.choices[0]?.message?.content || 'Focus on providing value and building trust before mentioning the product.'
}

