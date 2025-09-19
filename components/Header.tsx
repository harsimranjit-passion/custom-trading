'use client'

import { useState } from 'react'
import { ChevronDown, Globe, LogIn, UserPlus } from 'lucide-react'

export default function Header() {
  const [selectedPair, setSelectedPair] = useState('BTC/EUR Perp')
  const [language, setLanguage] = useState('EN')

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-trading-bg border-b border-trading-border backdrop-blur-sm">
      <div className="flex items-center justify-between px-6 py-3">
        {/* Left Section - Logo and Navigation */}
        <div className="flex items-center space-x-8">
          <div className="text-2xl font-bold text-white tracking-tight">
            One Trading
          </div>
          <nav className="flex space-x-8">
            <a href="#" className="text-gray-300 hover:text-white transition-colors font-medium">
              Instant Trade
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors font-medium">
              Exchange
            </a>
          </nav>
        </div>

        {/* Center Section - Trading Pair Info */}
        <div className="flex flex-col items-center">
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setSelectedPair('BTC/EUR Perp')}
              className="text-white font-semibold hover:text-trading-green transition-colors text-lg"
            >
              {selectedPair}
            </button>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
          <div className="flex items-center space-x-8 text-sm text-gray-400 mt-1">
            <span>Last price: <span className="text-white">€99,397.22</span></span>
            <span>24h change: <span className="price-up">+390.67 (+0.39%)</span></span>
            <span>24h volume: <span className="text-white">78.479K</span></span>
          </div>
        </div>

        {/* Right Section - Funding, Language, Auth */}
        <div className="flex items-center space-x-6">
          <div className="text-sm text-right">
            <div className="text-gray-400 text-xs">Funding / Countdown</div>
            <div className="text-trading-green font-semibold">0.0011% / 03:29:50</div>
          </div>
          
          <div className="flex items-center space-x-2 bg-trading-panel px-3 py-1 rounded-md">
            <Globe className="w-4 h-4 text-gray-400" />
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent text-white text-sm focus:outline-none cursor-pointer"
            >
              <option value="EN">EN</option>
              <option value="ES">ES</option>
              <option value="FR">FR</option>
            </select>
          </div>
          
          <button className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:text-white transition-colors rounded-md hover:bg-trading-panel">
            <LogIn className="w-4 h-4" />
            <span className="font-medium">Log in</span>
          </button>
          
          <button className="trading-button trading-button-green flex items-center space-x-2">
            <UserPlus className="w-4 h-4" />
            <span className="font-semibold">Sign up</span>
          </button>
        </div>
      </div>
    </header>
  )
}
