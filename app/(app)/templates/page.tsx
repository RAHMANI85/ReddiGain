'use client'

import { useState, useEffect } from 'react'
import { FileText, Search, Copy, Check, Sparkles, Loader2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { supabase } from '@/lib/supabase/client'

// Sample templates - in production, these would come from the database
const TEMPLATES = [
  {
    id: '1',
    title: 'The Story Hook',
    category: 'Engagement',
    description: 'Start with a personal story to hook readers',
    template: 'I\'ve been struggling with [PROBLEM] for the past [TIME]. Here\'s what I learned...',
    tags: ['story', 'hook', 'personal'],
  },
  {
    id: '2',
    title: 'The Value Drop',
    category: 'Value',
    description: 'Lead with immediate value and actionable insights',
    template: 'After [TIME] of [ACTIVITY], here are [NUMBER] things that changed everything:',
    tags: ['value', 'tips', 'actionable'],
  },
  {
    id: '3',
    title: 'The Hot Take',
    category: 'Controversial',
    description: 'Present a contrarian view to spark discussion',
    template: 'Unpopular opinion: [CONTROVERSIAL STATEMENT]. Here\'s why...',
    tags: ['hot-take', 'controversial', 'discussion'],
  },
  // Add more templates here...
]

const CATEGORIES = ['All', 'Engagement', 'Value', 'Controversial', 'Question', 'Resource']

interface Product {
  id: string
  name: string
  wins: string[]
}

export default function TemplatesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false)
  const [products, setProducts] = useState<Product[]>([])
  const [selectedProductId, setSelectedProductId] = useState<string>('')
  const [selectedSubreddit, setSelectedSubreddit] = useState<string>('')
  const [generatedPost, setGeneratedPost] = useState<string>('')
  const [isGenerating, setIsGenerating] = useState(false)

  const filteredTemplates = TEMPLATES.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data, error } = await supabase
        .from('products')
        .select('id, name, wins')
        .eq('user_id', user.id)

      if (error) throw error
      setProducts(data || [])
      if (data && data.length > 0) {
        setSelectedProductId(data[0].id)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    }
  }

  const copyToClipboard = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleGenerateSuccessStory = async () => {
    if (!selectedProductId) {
      alert('Please select a product')
      return
    }

    setIsGenerating(true)
    try {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        alert('You must be logged in')
        return
      }

      const response = await fetch('/api/posts/generate-success-story', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          productId: selectedProductId,
          subreddit: selectedSubreddit.trim() || undefined,
        }),
      })

      const data = await response.json()

      if (response.ok && data.postContent) {
        setGeneratedPost(data.postContent)
      } else {
        alert(data.error || 'Failed to generate post')
      }
    } catch (error) {
      console.error('Error generating post:', error)
      alert('Failed to generate post. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Viral Post Templates</h1>
          <p className="text-gray-400">50+ proven templates to boost engagement on Reddit</p>
        </div>
        <Button
          onClick={() => setIsGeneratorOpen(true)}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Success Story
        </Button>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-gray-900 border-gray-700 text-white"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? 'bg-blue-600' : 'border-gray-700'}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      {filteredTemplates.length === 0 ? (
        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-gray-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No templates found</h3>
            <p className="text-gray-400 text-center max-w-md">
              Try adjusting your search or category filter.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <Card key={template.id} className="bg-gray-900 border-gray-800 hover:border-gray-700 transition">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs px-2 py-1 bg-purple-500/20 text-purple-400 rounded">
                        {template.category}
                      </span>
                    </div>
                    <CardTitle className="text-xl mb-2">{template.title}</CardTitle>
                    <CardDescription className="text-gray-400">
                      {template.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-gray-800/50 rounded border border-gray-700">
                  <p className="text-sm text-gray-300 font-mono whitespace-pre-wrap">
                    {template.template}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {template.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-1 bg-gray-800 text-gray-400 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-gray-700"
                  onClick={() => copyToClipboard(template.template, template.id)}
                >
                  {copiedId === template.id ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Template
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-8 text-center text-gray-400 text-sm">
        <p>More templates coming soon! Check back for updates.</p>
      </div>

      {/* Success Story Generator Modal */}
      <Dialog open={isGeneratorOpen} onOpenChange={setIsGeneratorOpen}>
        <DialogContent className="bg-[#111111] border-gray-800 text-white max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">Generate Success Story Post</DialogTitle>
            <DialogDescription className="text-gray-400">
              Create a viral-worthy Reddit post using your product's wins and story
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 mt-4">
            <div className="space-y-2">
              <Label>Select Product</Label>
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="w-full bg-gray-900 border border-gray-700 text-white rounded-md px-3 py-2"
              >
                <option value="">Select a product...</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label>Target Subreddit (Optional)</Label>
              <Input
                value={selectedSubreddit}
                onChange={(e) => setSelectedSubreddit(e.target.value)}
                placeholder="e.g., entrepreneurs, SaaS, startups"
                className="bg-gray-900 border-gray-700 text-white"
              />
            </div>

            <Button
              onClick={handleGenerateSuccessStory}
              disabled={isGenerating || !selectedProductId}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Post
                </>
              )}
            </Button>

            {generatedPost && (
              <div className="space-y-2">
                <Label>Generated Post</Label>
                <Textarea
                  value={generatedPost}
                  onChange={(e) => setGeneratedPost(e.target.value)}
                  className="bg-gray-900 border-gray-700 text-white min-h-[300px] font-mono text-sm"
                />
                <Button
                  variant="outline"
                  onClick={() => copyToClipboard(generatedPost, 'generated-post')}
                  className="w-full border-gray-700"
                >
                  {copiedId === 'generated-post' ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Post
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

