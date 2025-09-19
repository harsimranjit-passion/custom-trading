'use client'

import { useState } from 'react'
import { Lock, Checkbox, X } from 'lucide-react'

interface OrderManagementProps {
  selectedTab: string
  setSelectedTab: (tab: string) => void
}

export default function OrderManagement({ selectedTab, setSelectedTab }: OrderManagementProps) {
  const tabs = ['Positions', 'Open Orders', 'Filled', 'Balances']
  const [showAllMarkets, setShowAllMarkets] = useState(false)

  return (
    <div className="h-full flex flex-col">
      {/* Tab Navigation */}
      <div className="flex border-b border-trading-border">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={`px-6 py-3 text-sm font-medium transition-colors ${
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
        {selectedTab === 'Open Orders' && (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <Lock className="w-12 h-12 text-gray-600 mb-4" />
            <h3 className="text-lg font-medium text-gray-300 mb-2">Log in to see orders</h3>
            <p className="text-sm text-gray-500">
              You need to be logged in to view your order history and manage positions.
            </p>
          </div>
        )}

        {selectedTab === 'Positions' && (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <Lock className="w-12 h-12 text-gray-600 mb-4" />
            <h3 className="text-lg font-medium text-gray-300 mb-2">No open positions</h3>
            <p className="text-sm text-gray-500">
              Your positions will appear here once you start trading.
            </p>
          </div>
        )}

        {selectedTab === 'Filled' && (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <Lock className="w-12 h-12 text-gray-600 mb-4" />
            <h3 className="text-lg font-medium text-gray-300 mb-2">No filled orders</h3>
            <p className="text-sm text-gray-500">
              Your completed trades will appear here.
            </p>
          </div>
        )}

        {selectedTab === 'Balances' && (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <Lock className="w-12 h-12 text-gray-600 mb-4" />
            <h3 className="text-lg font-medium text-gray-300 mb-2">Account balances</h3>
            <p className="text-sm text-gray-500">
              Your account balances will be displayed here.
            </p>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="flex items-center justify-between p-4 border-t border-trading-border bg-trading-panel">
        <label className="flex items-center space-x-2 text-sm text-gray-400">
          <input
            type="checkbox"
            checked={showAllMarkets}
            onChange={(e) => setShowAllMarkets(e.target.checked)}
            className="w-4 h-4 text-trading-green bg-trading-panel border-trading-border rounded focus:ring-trading-green"
          />
          <span>Show all markets</span>
        </label>
        
        <button className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors">
          <X className="w-4 h-4" />
          <span>Cancel all</span>
        </button>
      </div>
    </div>
  )
}
