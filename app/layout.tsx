import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Threadly - Get hundreds of customers from Reddit On Autopilot',
  description: 'Just describe your product, and Threadly will find you customers on Reddit 24/7, helping you reply and convert them.',
  openGraph: {
    title: 'Threadly - Reddit Marketing Tool',
    description: 'Get hundreds of customers from Reddit On Autopilot',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>{children}</body>
    </html>
  )
}


