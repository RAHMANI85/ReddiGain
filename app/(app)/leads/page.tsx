'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { ExternalLink, MessageSquare, TrendingUp, Copy, Check, Sparkles, Loader2, Search, Settings } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { supabase } from '@/lib/supabase/client'
import { LeadCard } from '@/components/leads/LeadCard'

interface Lead {
  id: string
  product_id: string
  subreddit: string
  post_title: string
  post_content: string
  post_url: string
  post_author: string
  post_score: number
  lead_reasoning: string
  conversation_opener: string
  strategic_angle: string
  status: string
  intent_type?: string
  created_at: string
  product: {
    name: string
  }
}

export default function LeadsPage() {
  const router = useRouter()
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [analyzingLeads, setAnalyzingLeads] = useState<Set<string>>(new Set())
  const [selectedSubreddit, setSelectedSubreddit] = useState<string>('all')
  const [sortBy, setSortBy] = useState<string>('date')
  const [activeTab, setActiveTab] = useState<string>('new')
  const [nextScanTime, setNextScanTime] = useState<Date | null>(null)
  const [isFindingLeads, setIsFindingLeads] = useState(false)
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null)

  useEffect(() => {
    fetchLeads()
    // Initialize next scan time (24 hours from now by default)
    const nextScan = new Date(Date.now() + 24 * 60 * 60 * 1000)
    setNextScanTime(nextScan)
  }, [])

  // Update timer every second
  useEffect(() => {
    if (!nextScanTime) return
    
    const interval = setInterval(() => {
      const now = new Date()
      if (now >= nextScanTime) {
        // Reset timer to 24 hours
        setNextScanTime(new Date(now.getTime() + 24 * 60 * 60 * 1000))
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [nextScanTime])

  const fetchLeads = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data, error } = await supabase
        .from('leads')
        .select(`
          *,
          product:products(name)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setLeads(data || [])
    } catch (error) {
      console.error('Error fetching leads:', error)
    } finally {
      setLoading(false)
    }
  }

  // Get unique subreddits for filter
  const uniqueSubreddits = useMemo(() => {
    return Array.from(new Set(leads.map(lead => lead.subreddit))).sort()
  }, [leads])

  // Filter and sort leads
  const filteredAndSortedLeads = useMemo(() => {
    let filtered = leads.filter(lead => {
      if (selectedSubreddit !== 'all' && lead.subreddit !== selectedSubreddit) return false
      if (activeTab !== 'all' && lead.status !== activeTab) return false
      return true
    })
    
    // Sort
    filtered.sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      } else if (sortBy === 'score') {
        return b.post_score - a.post_score
      }
      return 0
    })
    
    return filtered
  }, [leads, selectedSubreddit, sortBy, activeTab])

  const formatTimeUntil = (date: Date) => {
    const now = new Date()
    const diff = date.getTime() - now.getTime()
    
    if (diff <= 0) return 'Ready'
    
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((diff % (1000 * 60)) / 1000)
    
    if (hours > 0) {
      return `${hours}h ${minutes}m ${seconds}s`
    } else if (minutes > 0) {
      return `${minutes}m ${seconds}s`
    } else {
      return `${seconds}s`
    }
  }

  const copyToClipboard = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleAnalyzeLead = async (leadId: string) => {
    setAnalyzingLeads(prev => new Set(prev).add(leadId))
    
    try {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        alert('You must be logged in to analyze leads')
        return
      }

      const response = await fetch('/api/leads/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ leadId }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        // Update the lead in local state
        setLeads(prevLeads => 
          prevLeads.map(lead => 
            lead.id === leadId
              ? {
                  ...lead,
                  lead_reasoning: data.leadReasoning,
                  conversation_opener: data.conversationOpener,
                  strategic_angle: data.strategicAngle,
                }
              : lead
          )
        )
      } else {
        alert(data.error || 'Failed to analyze lead')
      }
    } catch (error) {
      console.error('Error analyzing lead:', error)
      alert('Failed to analyze lead. Please try again.')
    } finally {
      setAnalyzingLeads(prev => {
        const next = new Set(prev)
        next.delete(leadId)
        return next
      })
    }
  }

  const handleSave = async (leadId: string) => {
    try {
      const { error } = await supabase
        .from('leads')
        .update({ status: 'engaged' })
        .eq('id', leadId)
      
      if (error) throw error
      
      setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status: 'engaged' } : l))
    } catch (error) {
      console.error('Error saving lead:', error)
      alert('Failed to save lead')
    }
  }

  const handleDismiss = async (leadId: string) => {
    try {
      const { error } = await supabase
        .from('leads')
        .update({ status: 'archived' })
        .eq('id', leadId)
      
      if (error) throw error
      
      setLeads(prev => prev.filter(l => l.id !== leadId))
    } catch (error) {
      console.error('Error dismissing lead:', error)
      alert('Failed to dismiss lead')
    }
  }

  const handleFindNewLeads = async () => {
    setIsFindingLeads(true)
    try {
      // Get user's products
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data: products } = await supabase
        .from('products')
        .select('id')
        .eq('user_id', user.id)

      if (!products || products.length === 0) {
        alert('Please add a product first')
        return
      }

      // Trigger scan for the first product (or selected product)
      const productToScan = selectedProductId || products[0].id
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session) {
        alert('You must be logged in')
        return
      }

      const response = await fetch('/api/reddit/scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ productId: productToScan }),
      })

      const data = await response.json()

      if (response.ok) {
        alert(`Found ${data.leadsFound} new leads!`)
        // Refresh leads
        fetchLeads()
        // Reset timer
        setNextScanTime(new Date(Date.now() + 24 * 60 * 60 * 1000))
      } else {
        alert(data.error || 'Failed to find leads')
      }
    } catch (error) {
      console.error('Error finding leads:', error)
      alert('Failed to find leads. Please try again.')
    } finally {
      setIsFindingLeads(false)
    }
  }

  const filteredLeads = (status: string) => filteredAndSortedLeads.filter(lead => lead.status === status)

  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center py-12 text-gray-400">Loading leads...</div>
      </div>
    )
  }

  return (
    <div className="p-8">
      {/* Header Section - Tydal Style */}
      <div className="mb-8 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Reddit Leads</h1>
            {nextScanTime && (
              <p className="text-sm text-gray-400">
                Next filter in {formatTimeUntil(nextScanTime)}
              </p>
            )}
            <p className="text-sm text-gray-500 mt-1">
              AI-qualified leads from your selected subreddits
            </p>
          </div>
          <div className="flex gap-2">
            <Button 
              onClick={handleFindNewLeads}
              disabled={isFindingLeads}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isFindingLeads ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Finding...
                </>
              ) : (
                <>
                  <Search className="mr-2 h-4 w-4" />
                  Find New Leads
                </>
              )}
            </Button>
            <Button 
              variant="outline" 
              onClick={() => router.push('/dashboard')}
              className="border-gray-700"
            >
              <Settings className="mr-2 h-4 w-4" />
              Manage Subreddits
            </Button>
          </div>
        </div>

        {/* Filter and Sort Section */}
        <div className="flex gap-4">
          <div className="space-y-2">
            <Label className="text-sm text-gray-400">Filter by:</Label>
            <Select value={selectedSubreddit} onValueChange={setSelectedSubreddit}>
              <SelectTrigger className="w-[200px] bg-gray-900 border-gray-700 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-900 border-gray-700 text-white">
                <SelectItem value="all">All Subreddits ({uniqueSubreddits.length})</SelectItem>
                {uniqueSubreddits.map(sub => (
                  <SelectItem key={sub} value={sub}>r/{sub}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label className="text-sm text-gray-400">Sort by:</Label>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[150px] bg-gray-900 border-gray-700 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-900 border-gray-700 text-white">
                <SelectItem value="date">Date</SelectItem>
                <SelectItem value="score">Score</SelectItem>
                <SelectItem value="relevance">Relevance</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-gray-900 border border-gray-800">
          <TabsTrigger value="new" className="data-[state=active]:bg-gray-800">
            New ({filteredLeads('new').length})
          </TabsTrigger>
          <TabsTrigger value="engaged" className="data-[state=active]:bg-gray-800">
            Engaged ({filteredLeads('engaged').length})
          </TabsTrigger>
          <TabsTrigger value="converted" className="data-[state=active]:bg-gray-800">
            Converted ({filteredLeads('converted').length})
          </TabsTrigger>
          <TabsTrigger value="archived" className="data-[state=active]:bg-gray-800">
            Archived ({filteredLeads('archived').length})
          </TabsTrigger>
        </TabsList>

        {['new', 'engaged', 'converted', 'archived'].map((status) => (
          <TabsContent key={status} value={status} className="space-y-4">
            {filteredLeads(status).length === 0 ? (
              <Card className="bg-gray-900 border-gray-800">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <MessageSquare className="h-12 w-12 text-gray-600 mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No {status} leads</h3>
                  <p className="text-gray-400 text-center max-w-md">
                    {status === 'new' 
                      ? "Start scanning Reddit to discover leads for your products."
                      : `You don't have any ${status} leads yet.`}
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredLeads(status).map((lead) => (
                  <LeadCard
                    key={lead.id}
                    lead={lead}
                    onSave={handleSave}
                    onDismiss={handleDismiss}
                    onOpen={(url) => window.open(url, '_blank')}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
