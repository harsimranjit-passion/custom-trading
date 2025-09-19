import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'One Trading - Professional Trading Platform',
  description: 'Advanced cryptocurrency trading platform with real-time charts and order management',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-trading-bg">
          {children}
        </div>
      </body>
    </html>
  )
}
