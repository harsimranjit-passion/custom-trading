'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import OrderBook from './OrderBook'
import OrderForm from './OrderForm'

interface TradingPanelProps {
  selectedTab: string
  setSelectedTab: (tab: string) => void
}

export default function TradingPanel({ selectedTab, setSelectedTab }: TradingPanelProps) {
  const tabs = ['Depth', 'Order book', 'Market history']

  return (
    <div className="h-full flex flex-col">
      {/* Market Data Tabs */}
      <div className="flex border-b border-trading-border">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
              selectedTab === tab
                ? 'text-white border-b-2 border-trading-green bg-trading-panel'
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        {selectedTab === 'Order book' && <OrderBook />}
        {selectedTab === 'Depth' && (
          <div className="p-4 text-center text-gray-400">
            Depth chart coming soon
          </div>
        )}
        {selectedTab === 'Market history' && (
          <div className="p-4 text-center text-gray-400">
            Market history coming soon
          </div>
        )}
      </div>

      {/* Order Form */}
      <div className="border-t border-trading-border">
        <OrderForm />
      </div>
    </div>
  )
}
