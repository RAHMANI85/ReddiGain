'use client'

import { useState } from 'react'
import { ExternalLink, Check, X, MessageSquare, Sparkles, Loader2, Copy } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'

interface Lead {
  id: string
  subreddit: string
  post_title: string
  post_author: string
  post_score: number
  post_url: string
  status: string
  intent_type?: string
  created_at: string
}

interface LeadCardProps {
  lead: Lead
  onSave: (id: string) => void
  onDismiss: (id: string) => void
  onOpen: (url: string) => void
}

export function LeadCard({ lead, onSave, onDismiss, onOpen }: LeadCardProps) {
  const [isReplyDialogOpen, setIsReplyDialogOpen] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [aiReply, setAiReply] = useState('')
  const [copied, setCopied] = useState(false)

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const handleGenerateReply = async (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsReplyDialogOpen(true)
    setIsGenerating(true)
    
    try {
      const response = await fetch('/api/reddit/reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadId: lead.id }),
      })
      
      const data = await response.json()
      if (data.success) {
        setAiReply(data.reply)
      } else {
        setAiReply("Failed to generate reply. Please try again.")
      }
    } catch (error) {
      setAiReply("Error connecting to AI service.")
    } finally {
      setIsGenerating(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(aiReply)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const getStatusBadgeColor = () => {
    switch (lead.status) {
      case 'engaged': return 'bg-green-500/20 text-green-400'
      case 'converted': return 'bg-blue-500/20 text-blue-400'
      case 'archived': return 'bg-gray-500/20 text-gray-400'
      default: return 'bg-yellow-500/20 text-yellow-400'
    }
  }

  return (
    <>
      <Card className="bg-gray-900 border-gray-800 hover:border-gray-700 transition group relative">
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <span className="text-xs px-2 py-1 bg-blue-500/20 text-blue-400 rounded">
              r/{lead.subreddit}
            </span>
            <span className={`text-xs px-2 py-1 rounded ${getStatusBadgeColor()}`}>
              {lead.status === 'new' ? 'New' : lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
            </span>
          </div>
          
          <h3 
            className="text-sm font-medium mb-2 line-clamp-2 hover:text-blue-400 transition cursor-pointer"
            onClick={() => onOpen(lead.post_url)}
          >
            {lead.post_title}
          </h3>
          
          <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
            <span>u/{lead.post_author}</span>
            <span>{formatDate(lead.created_at)}</span>
          </div>
          
          <div className="flex items-center gap-2 border-t border-gray-800 pt-3">
            <Button
              variant="default"
              size="sm"
              onClick={handleGenerateReply}
              className="h-8 bg-blue-600 hover:bg-blue-700 text-[10px] flex-1"
            >
              <Sparkles className="w-3 h-3 mr-1" />
              Smart Reply
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => { e.stopPropagation(); onOpen(lead.post_url); }}
              className="h-8 w-8 p-0 hover:bg-gray-800"
            >
              <ExternalLink className="w-3 h-3" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => { e.stopPropagation(); onSave(lead.id); }}
              className="h-8 w-8 p-0 hover:bg-gray-800 text-green-400"
            >
              <Check className="w-3 h-3" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => { e.stopPropagation(); onDismiss(lead.id); }}
              className="h-8 w-8 p-0 hover:bg-gray-800 text-red-400"
            >
              <X className="w-3 h-3" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Dialog لظهور الرد الذكي */}
      <Dialog open={isReplyDialogOpen} onOpenChange={setIsReplyDialogOpen}>
        <DialogContent className="bg-[#111111] border-gray-800 text-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-400" />
              AI Suggested Reply
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Personalized response based on the post context.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-4 space-y-4">
            {isGenerating ? (
              <div className="flex flex-col items-center justify-center py-12 space-y-4">
                <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
                <p className="text-sm text-gray-400">Analyzing post and drafting reply...</p>
              </div>
            ) : (
              <>
                <Textarea 
                  value={aiReply}
                  onChange={(e) => setAiReply(e.target.value)}
                  className="min-h-[150px] bg-gray-900 border-gray-700 text-sm leading-relaxed"
                />
                <Button 
                  onClick={copyToClipboard}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  {copied ? <><Check className="w-4 h-4 mr-2" /> Copied!</> : <><Copy className="w-4 h-4 mr-2" /> Copy to Clipboard</>}
                </Button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}