'use client'

import React, { useState, useEffect } from 'react'

interface OrderBookEntry {
  price: number
  amount: number
  total: number
}

export default function OrderBook() {
  const [asks, setAsks] = useState<OrderBookEntry[]>([])
  const [bids, setBids] = useState<OrderBookEntry[]>([])
  const [lastPrice, setLastPrice] = useState(99397.22)
  const [spread, setSpread] = useState(13.93)

  useEffect(() => {
    // Generate mock order book data
    const generateOrderBook = () => {
      const mockAsks: OrderBookEntry[] = []
      const mockBids: OrderBookEntry[] = []
      
      // Generate asks (sell orders) - prices above last price
      for (let i = 0; i < 10; i++) {
        const price = lastPrice + (i + 1) * 10 + Math.random() * 5
        const amount = Math.random() * 1000 + 100
        const total = price * amount
        
        mockAsks.push({
          price,
          amount,
          total
        })
      }
      
      // Generate bids (buy orders) - prices below last price
      for (let i = 0; i < 10; i++) {
        const price = lastPrice - (i + 1) * 10 - Math.random() * 5
        const amount = Math.random() * 1000 + 100
        const total = price * amount
        
        mockBids.push({
          price,
          amount,
          total
        })
      }
      
      // Sort asks by price (ascending) and bids by price (descending)
      mockAsks.sort((a, b) => a.price - b.price)
      mockBids.sort((a, b) => b.price - a.price)
      
      setAsks(mockAsks)
      setBids(mockBids)
    }

    generateOrderBook()
    
    // Update order book every 2 seconds
    const interval = setInterval(generateOrderBook, 2000)
    
    return () => clearInterval(interval)
  }, [lastPrice])

  const formatPrice = (price: number) => price.toFixed(2)
  const formatAmount = (amount: number) => amount.toFixed(5)
  const formatTotal = (total: number) => total.toFixed(2)

  return (
    <div className="h-full flex flex-col">
      {/* Order Book Header */}
      <div className="p-4 border-b border-trading-border bg-trading-panel">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-400">Last price</span>
          <span className="text-sm text-gray-400">Current spread</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold text-white">€{formatPrice(lastPrice)}</span>
          <span className="text-sm text-gray-400">{formatPrice(spread)}</span>
        </div>
        <div className="flex justify-between items-center mt-1">
          <span className="text-xs text-gray-500">Compile</span>
          <span className="text-xs text-gray-500">None</span>
        </div>
      </div>

      {/* Order Book Content */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full flex flex-col">
          {/* Asks (Sell Orders) */}
          <div className="flex-1 overflow-y-auto">
            <div className="px-4 py-2 bg-red-900/20">
              <div className="flex justify-between text-xs text-gray-400">
                <span>Amount</span>
                <span>Price</span>
                <span>Total</span>
              </div>
            </div>
            <div className="space-y-0">
              {asks.map((ask, index) => (
                <div
                  key={index}
                  className="order-book-row hover:bg-red-900/10"
                >
                  <span className="text-sm text-gray-300 font-mono">{formatAmount(ask.amount)}</span>
                  <span className="text-sm text-trading-red font-mono font-semibold">{formatPrice(ask.price)}</span>
                  <span className="text-sm text-gray-300 font-mono">{formatTotal(ask.total)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Last Price Divider */}
          <div className="px-4 py-2 bg-trading-panel border-y border-trading-border">
            <div className="flex justify-between items-center">
              <span className="text-sm text-white font-semibold">€{formatPrice(lastPrice)}</span>
              <span className="text-xs text-gray-400">Last price</span>
            </div>
          </div>

          {/* Bids (Buy Orders) */}
          <div className="flex-1 overflow-y-auto">
            <div className="space-y-0">
              {bids.map((bid, index) => (
                <div
                  key={index}
                  className="order-book-row hover:bg-green-900/10"
                >
                  <span className="text-sm text-gray-300 font-mono">{formatAmount(bid.amount)}</span>
                  <span className="text-sm text-trading-green font-mono font-semibold">{formatPrice(bid.price)}</span>
                  <span className="text-sm text-gray-300 font-mono">{formatTotal(bid.total)}</span>
                </div>
              ))}
            </div>
            <div className="px-4 py-2 bg-green-900/20">
              <div className="flex justify-between text-xs text-gray-400">
                <span>Amount</span>
                <span>Price</span>
                <span>Total</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
