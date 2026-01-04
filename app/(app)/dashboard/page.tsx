'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Sparkles, Search, TrendingUp, MessageSquare, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AddProductModal } from '@/components/dashboard/AddProductModal'
import { supabase } from '@/lib/supabase/client'

interface Product {
  id: string
  name: string
  url: string
  description: string
  refined_description: string | null
  subreddits: string[]
  created_at: string
}

interface SyncState {
  [productId: string]: boolean
}

export default function DashboardPage() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [syncingProducts, setSyncingProducts] = useState<SyncState>({})

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const { data: { user }, error: authError } = await supabase.auth.getUser()
      
      if (authError || !user) {
        router.push('/auth/login')
        return
      }

      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Database error:', error)
        throw error
      }
      setProducts(data || [])
    } catch (error) {
      console.error('Error fetching products:', error)
      // Don't redirect on error, just show empty state
    } finally {
      setLoading(false)
    }
  }

  const handleProductAdded = () => {
    fetchProducts()
    setIsModalOpen(false)
  }

  const handleSyncProduct = async (productId: string) => {
    setSyncingProducts(prev => ({ ...prev, [productId]: true }))
    
    try {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        alert('You must be logged in to sync products')
        return
      }

      const response = await fetch('/api/reddit/scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ productId }),
      })

      const data = await response.json()

      if (response.ok) {
        alert(`Sync complete! Found ${data.leadsFound} new leads.`)
        // Optionally refresh leads or redirect to leads page
      } else {
        alert(data.error || 'Failed to sync product')
      }
    } catch (error) {
      console.error('Error syncing product:', error)
      alert('Failed to sync product. Please try again.')
    } finally {
      setSyncingProducts(prev => ({ ...prev, [productId]: false }))
    }
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-400">Manage your products and track your Reddit leads</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Products</CardTitle>
            <Sparkles className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{products.length}</div>
          </CardContent>
        </Card>
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Active Leads</CardTitle>
            <Search className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
          </CardContent>
        </Card>
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Engaged</CardTitle>
            <MessageSquare className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
          </CardContent>
        </Card>
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Conversion Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0%</div>
          </CardContent>
        </Card>
      </div>

      {/* Products Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold mb-2">Your Products</h2>
            <p className="text-gray-400">Add products to start finding leads on Reddit</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </Button>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-400">Loading...</div>
        ) : products.length === 0 ? (
          <Card className="bg-gray-900 border-gray-800 border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Sparkles className="h-12 w-12 text-gray-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">No products yet</h3>
              <p className="text-gray-400 mb-6 text-center max-w-md">
                Get started by adding your first product. We'll help you find customers on Reddit automatically.
              </p>
              <Button onClick={() => setIsModalOpen(true)} className="bg-blue-600 hover:bg-blue-700">
                <Plus className="mr-2 h-4 w-4" />
                Add Your First Product
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Card key={product.id} className="bg-gray-900 border-gray-800 hover:border-gray-700 transition">
                <CardHeader>
                  <CardTitle className="text-xl">{product.name}</CardTitle>
                  <CardDescription className="text-gray-400 line-clamp-2">
                    {product.refined_description || product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-400 mb-2">Subreddits</p>
                      <div className="flex flex-wrap gap-2">
                        {product.subreddits.length > 0 ? (
                          product.subreddits.slice(0, 3).map((sub, idx) => (
                            <span key={idx} className="text-xs px-2 py-1 bg-blue-500/20 text-blue-400 rounded">
                              r/{sub}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-gray-500">No subreddits</span>
                        )}
                        {product.subreddits.length > 3 && (
                          <span className="text-xs text-gray-500">+{product.subreddits.length - 3} more</span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 border-gray-700"
                        onClick={() => router.push(`/leads?product=${product.id}`)}
                      >
                        View Leads
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="border-gray-700"
                        onClick={() => handleSyncProduct(product.id)}
                        disabled={syncingProducts[product.id] || product.subreddits.length === 0}
                      >
                        {syncingProducts[product.id] ? (
                          <RefreshCw className="h-4 w-4 animate-spin" />
                        ) : (
                          <RefreshCw className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <AddProductModal open={isModalOpen} onOpenChange={setIsModalOpen} onProductAdded={handleProductAdded} />
    </div>
  )
}
