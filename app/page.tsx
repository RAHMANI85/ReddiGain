'use client'

import { ArrowRight, Sparkles, Search, MessageSquare, Zap, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navigation */}
      <nav className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold">Threadly</div>
          <div className="flex items-center gap-6">
            <Link href="#features" className="text-gray-400 hover:text-white transition">Features</Link>
            <Link href="#how-it-works" className="text-gray-400 hover:text-white transition">How it works</Link>
            <Link href="#pricing" className="text-gray-400 hover:text-white transition">Pricing</Link>
            <Link href="/auth/login">
              <Button variant="ghost" className="text-white">Login</Button>
            </Link>
            <Link href="/auth/signup">
              <Button className="bg-white text-black hover:bg-gray-200">Start Growing</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900 border border-gray-800 mb-8">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">NEXT GENERATION OF REDDIT MARKETING</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Get hundreds of customers from Reddit{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              On Autopilot
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Just describe your product, and Threadly will find you customers on Reddit 24/7, helping you reply and convert them.
          </p>

          <Link href="/auth/signup">
            <Button size="lg" className="bg-white text-black hover:bg-gray-200 text-lg px-8 py-6">
              Start Getting Customers for Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>

          <p className="text-sm text-gray-500 mt-4">★★★★★ Loved by 375+ Founders</p>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 p-8 shadow-2xl">
          <div className="text-center mb-4">
                <p className="text-sm text-gray-400">Threadly Dashboard</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Start growing your customer base in 3 simple steps
          </h2>
          <p className="text-xl text-gray-400">
            Follow these 3 easy steps and start attracting new customers in under 5 minutes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-blue-400">1</span>
              </div>
              <CardTitle className="text-2xl">Describe your product</CardTitle>
              <CardDescription className="text-gray-400">
                Just enter your product URL and let our AI fill in the description for you, or manually customize it to your liking. Then let Threadly recommend you subreddits or choose your own.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span>Auto-filled by AI or manual input</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span>Subreddit suggestion</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-purple-400">2</span>
              </div>
              <CardTitle className="text-2xl">We find you potential customers</CardTitle>
              <CardDescription className="text-gray-400">
                Threadly monitors Reddit 24/7 to find leads that are relevant to your product, saving hours of manual scrolling.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span>24/7 scanning for leads</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span>Target relevant subreddits</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-green-400">3</span>
              </div>
              <CardTitle className="text-2xl">Engage and convert</CardTitle>
              <CardDescription className="text-gray-400">
                Let AI explain why each lead matters and craft conversation openers and outlines to safely turn them into customers without getting banned.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span>AI-powered conversation generation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span>No ban risk</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20 bg-gray-950/50 rounded-3xl my-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Powerful Reddit Marketing Tools</h2>
          <p className="text-xl text-gray-400">
            Threadly combines proven viral templates with powerful AI-powered lead generation tools
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4">
                <Zap className="w-5 h-5 text-purple-400" />
              </div>
              <CardTitle>Viral Post Templates</CardTitle>
              <CardDescription className="text-gray-400">
                Access our library of 50+ proven viral post templates that have been tested and optimized for maximum engagement and karma growth.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4">
                <Search className="w-5 h-5 text-blue-400" />
              </div>
              <CardTitle>AI Lead Generation</CardTitle>
              <CardDescription className="text-gray-400">
                Find potential customers by letting AI scan thousands of Reddit posts and filter down to only ones relevant to your product.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center mb-4">
                <MessageSquare className="w-5 h-5 text-green-400" />
              </div>
              <CardTitle>AI Comment Generation</CardTitle>
              <CardDescription className="text-gray-400">
                Generate AI analysis including lead reasoning, conversation openers, and step-by-step flows to convert prospects with strategic marketing insights.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5 text-orange-400" />
              </div>
              <CardTitle>One-Click Access</CardTitle>
              <CardDescription className="text-gray-400">
                Access all your viral posts and lead generation tools with a single click. Save time and focus on growing your Reddit presence.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Get started with a 7 day free trial
        </h2>
        <p className="text-xl text-gray-400 mb-8">
          One plan, Affordable pricing, No hidden fees, Cancel anytime.
        </p>
        <Link href="/auth/signup">
          <Button size="lg" className="bg-white text-black hover:bg-gray-200 text-lg px-8 py-6">
            Start your free trial
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-xl font-bold mb-4 md:mb-0">Threadly</div>
            <div className="text-sm text-gray-400">
              © 2025 Threadly. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
