'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import ChartArea from '@/components/ChartArea'
import TradingPanel from '@/components/TradingPanel'
import OrderManagement from '@/components/OrderManagement'

export default function Home() {
  const [selectedTab, setSelectedTab] = useState('Order book')
  const [orderTab, setOrderTab] = useState('Open Orders')

  return (
    <div className="min-h-screen bg-trading-bg">
      <Header />
      
      <div className="flex h-screen pt-16">
        {/* Main Chart Area */}
        <div className="flex-1 flex flex-col">
          <ChartArea />
        </div>
        
        {/* Right Trading Panel */}
        <div className="w-80 border-l border-trading-border bg-trading-panel">
          <TradingPanel 
            selectedTab={selectedTab} 
            setSelectedTab={setSelectedTab}
          />
        </div>
      </div>
      
      {/* Bottom Order Management Panel */}
      <div className="h-64 border-t border-trading-border bg-trading-panel">
        <OrderManagement 
          selectedTab={orderTab} 
          setSelectedTab={setOrderTab}
        />
      </div>
    </div>
  )
}
