'use client'

import { useState } from 'react'
import { Sparkles, Loader2 } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { supabase } from '@/lib/supabase/client'

interface AddProductModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onProductAdded: () => void
}

export function AddProductModal({ open, onOpenChange, onProductAdded }: AddProductModalProps) {
  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  const [description, setDescription] = useState('')
  const [refinedDescription, setRefinedDescription] = useState('')
  const [subreddits, setSubreddits] = useState<string[]>([])
  const [wins, setWins] = useState<string[]>([''])
  const [isRefining, setIsRefining] = useState(false)
  const [isSuggesting, setIsSuggesting] = useState(false)
  const [isAnalyzingUrl, setIsAnalyzingUrl] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleAnalyzeUrl = async () => {
    if (!url.trim()) return

    setIsAnalyzingUrl(true)
    try {
      const response = await fetch('/api/products/analyze-url', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: url.trim() }),
      })

      const data = await response.json()

      if (response.ok && data.description) {
        setDescription(data.description)
        // Don't auto-refine - let user choose to refine if they want
      } else {
        console.error('Error analyzing URL:', data.error)
        // Don't show alert - let user input manually
      }
    } catch (error) {
      console.error('Error analyzing URL:', error)
      // Don't show alert - let user input manually
    } finally {
      setIsAnalyzingUrl(false)
    }
  }

  const handleRefineDescription = async (descToRefine?: string) => {
    const desc = descToRefine || description
    if (!desc.trim()) return

    setIsRefining(true)
    try {
      // Use API route for refining (server-side)
      const response = await fetch('/api/products/refine-description', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ description: desc }),
      })

      const data = await response.json()

      if (response.ok && data.refinedDescription) {
        setRefinedDescription(data.refinedDescription)
      } else {
        throw new Error(data.error || 'Failed to refine description')
      }
    } catch (error) {
      console.error('Error refining description:', error)
      alert('Failed to refine description. Please try again.')
    } finally {
      setIsRefining(false)
    }
  }

  const handleSuggestSubreddits = async () => {
    if (!name.trim() || !description.trim()) {
      alert('Please enter product name and description first')
      return
    }

    setIsSuggesting(true)
    try {
      const response = await fetch('/api/products/suggest-subreddits', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productName: name.trim(),
          description: refinedDescription || description.trim(),
        }),
      })

      const data = await response.json()

      if (response.ok && data.subreddits) {
        setSubreddits(data.subreddits)
      } else {
        throw new Error(data.error || 'Failed to suggest subreddits')
      }
    } catch (error) {
      console.error('Error suggesting subreddits:', error)
      alert('Failed to suggest subreddits. Please try again.')
    } finally {
      setIsSuggesting(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim() || !url.trim() || !description.trim()) {
      alert('Please fill in all required fields')
      return
    }

    setIsSubmitting(true)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        alert('You must be logged in to add a product')
        return
      }

      // Filter out empty wins
      const filteredWins = wins.filter(win => win.trim().length > 0)

      const { error } = await supabase
        .from('products')
        .insert({
          user_id: user.id,
          name: name.trim(),
          url: url.trim(),
          description: description.trim(),
          refined_description: refinedDescription.trim() || null,
          subreddits: subreddits,
          wins: filteredWins,
        })

      if (error) throw error

      // Reset form
      setName('')
      setUrl('')
      setDescription('')
      setRefinedDescription('')
      setSubreddits([])
      setWins([''])
      onProductAdded()
    } catch (error) {
      console.error('Error adding product:', error)
      alert('Failed to add product. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#111111] border-gray-800 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Add New Product</DialogTitle>
          <DialogDescription className="text-gray-400">
            Describe your product and let AI help you find customers on Reddit
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name">Product Name *</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="My Awesome SaaS"
              className="bg-gray-900 border-gray-700 text-white"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="url">Product URL *</Label>
            <div className="flex gap-2">
              <Input
                id="url"
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onBlur={() => {
                  // Auto-analyze URL when user leaves the field
                  if (url.trim() && !description.trim()) {
                    handleAnalyzeUrl()
                  }
                }}
                placeholder="https://myproduct.com"
                className="bg-gray-900 border-gray-700 text-white flex-1"
                required
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAnalyzeUrl}
                disabled={isAnalyzingUrl || !url.trim()}
                className="border-gray-700"
              >
                {isAnalyzingUrl ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Analyze
                  </>
                )}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Product Description *</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what your product does, its key features, and who it's for..."
              className="bg-gray-900 border-gray-700 text-white min-h-[120px]"
              required
            />
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleRefineDescription()}
                disabled={isRefining || !description.trim()}
                className="border-gray-700"
              >
                {isRefining ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Refining...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Refine with AI
                  </>
                )}
              </Button>
              {refinedDescription && (
                <p className="text-sm text-green-400">✓ Description refined</p>
              )}
            </div>
            {refinedDescription && (
              <div className="mt-2 p-3 bg-gray-900 rounded border border-gray-700">
                <p className="text-sm text-gray-300">{refinedDescription}</p>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label>Subreddits</Label>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleSuggestSubreddits}
                disabled={isSuggesting || !name.trim() || !description.trim()}
                className="border-gray-700"
              >
                {isSuggesting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Suggesting...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    AI Suggest Subreddits
                  </>
                )}
              </Button>
            </div>
            {subreddits.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {subreddits.map((sub, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm border border-blue-500/30"
                  >
                    r/{sub}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label>Recent Wins (2-3 examples)</Label>
            <p className="text-sm text-gray-400 mb-2">
              Share 2-3 recent wins like "$100 MRR" or "First 10 users" to personalize your Success Story posts
            </p>
            {wins.map((win, idx) => (
              <div key={idx} className="flex gap-2">
                <Input
                  value={win}
                  onChange={(e) => {
                    const newWins = [...wins]
                    newWins[idx] = e.target.value
                    setWins(newWins)
                  }}
                  placeholder="e.g., $100 MRR, First 10 users, 500 signups"
                  className="bg-gray-900 border-gray-700 text-white"
                />
                {wins.length > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const newWins = wins.filter((_, i) => i !== idx)
                      setWins(newWins.length > 0 ? newWins : [''])
                    }}
                    className="border-gray-700"
                  >
                    Remove
                  </Button>
                )}
              </div>
            ))}
            {wins.length < 3 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setWins([...wins, ''])}
                className="border-gray-700"
              >
                + Add Win
              </Button>
            )}
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-gray-700"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Adding...
                </>
              ) : (
                'Add Product'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}




