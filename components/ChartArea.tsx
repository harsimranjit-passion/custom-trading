'use client'

import { useEffect, useRef, useState } from 'react'
import { 
  Plus, 
  BarChart3, 
  Undo2, 
  Redo2, 
  Camera,
  Crosshair,
  TrendingUp,
  Circle,
  Type,
  ZoomIn,
  Lock,
  Eye,
  Trash2,
  Calendar
} from 'lucide-react'
import CandlestickChart from './CandlestickChart'

export default function ChartArea() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('1d')
  const [chartSettings, setChartSettings] = useState({
    percentage: true,
    log: false,
    auto: true
  })

  const timeframes = ['3y', '1y', '6m', '3m', '5d', '1d']

  return (
    <div className="flex-1 flex flex-col bg-trading-bg">
      {/* Chart Controls */}
      <div className="flex items-center justify-between p-4 border-b border-trading-border bg-trading-panel">
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-gray-700 rounded-md transition-colors">
            <Plus className="w-5 h-5 text-gray-400" />
          </button>
          <div className="flex items-center space-x-1 bg-black rounded-md p-1">
            {timeframes.map((tf) => (
              <button
                key={tf}
                onClick={() => setSelectedTimeframe(tf)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                  selectedTimeframe === tf
                    ? 'bg-trading-green text-black shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                {tf}
              </button>
            ))}
            <button className="p-2 hover:bg-gray-800 rounded-md transition-colors ml-1">
              <Calendar className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button className="flex items-center space-x-2 px-3 py-2 bg-trading-panel rounded-md hover:bg-gray-700 transition-colors border border-trading-border">
            <BarChart3 className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-400">fx Indicators</span>
          </button>
          <div className="flex items-center space-x-1">
            <button className="p-2 hover:bg-gray-700 rounded-md transition-colors">
              <Undo2 className="w-4 h-4 text-gray-400" />
            </button>
            <button className="p-2 hover:bg-gray-700 rounded-md transition-colors">
              <Redo2 className="w-4 h-4 text-gray-400" />
            </button>
            <button className="p-2 hover:bg-gray-700 rounded-md transition-colors">
              <Camera className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Chart Area */}
      <div className="flex-1 flex">
        {/* Drawing Tools Sidebar */}
        <div className="w-12 border-r border-trading-border bg-trading-panel flex flex-col items-center py-4 space-y-2">
          <button className="p-2 hover:bg-gray-700 rounded-md transition-colors">
            <Crosshair className="w-4 h-4 text-gray-400" />
          </button>
          <button className="p-2 hover:bg-gray-700 rounded-md transition-colors">
            <TrendingUp className="w-4 h-4 text-gray-400" />
          </button>
          <button className="p-2 hover:bg-gray-700 rounded-md transition-colors">
            <Circle className="w-4 h-4 text-gray-400" />
          </button>
          <button className="p-2 hover:bg-gray-700 rounded-md transition-colors">
            <Type className="w-4 h-4 text-gray-400" />
          </button>
          <button className="p-2 hover:bg-gray-700 rounded-md transition-colors">
            <ZoomIn className="w-4 h-4 text-gray-400" />
          </button>
          <button className="p-2 hover:bg-gray-700 rounded-md transition-colors">
            <Lock className="w-4 h-4 text-gray-400" />
          </button>
          <button className="p-2 hover:bg-gray-700 rounded-md transition-colors">
            <Eye className="w-4 h-4 text-gray-400" />
          </button>
          <button className="p-2 hover:bg-gray-700 rounded-md transition-colors">
            <Trash2 className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        {/* Chart Container */}
        <div className="flex-1 flex flex-col">
          {/* Chart Header */}
          <div className="p-4 border-b border-trading-border bg-trading-panel">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">BTC/EUR - 1D</h2>
                <div className="flex items-center space-x-6 text-sm text-gray-400 mt-1">
                  <span>O <span className="text-white">99,347.08</span></span>
                  <span>H <span className="text-white">99,397.23</span></span>
                  <span>L <span className="text-white">99,347.08</span></span>
                  <span>C <span className="text-white">99,397.22</span></span>
                  <span className="price-up font-semibold">+390.67 (+0.39%)</span>
                </div>
                <div className="text-sm text-gray-400 mt-1">
                  Volume SMA <span className="text-white">78.479K</span>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-3xl font-bold price-up">€99,397.22</div>
                <div className="text-sm text-gray-400">21:30:09 (UTC-3)</div>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="flex-1 p-4">
            <CandlestickChart />
          </div>

          {/* Chart Settings */}
          <div className="flex items-center justify-between p-4 border-t border-trading-border">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setChartSettings(prev => ({ ...prev, percentage: !prev.percentage }))}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  chartSettings.percentage
                    ? 'bg-trading-green text-black'
                    : 'bg-trading-panel text-gray-400 hover:text-white'
                }`}
              >
                %
              </button>
              <button
                onClick={() => setChartSettings(prev => ({ ...prev, log: !prev.log }))}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  chartSettings.log
                    ? 'bg-trading-green text-black'
                    : 'bg-trading-panel text-gray-400 hover:text-white'
                }`}
              >
                log
              </button>
              <button
                onClick={() => setChartSettings(prev => ({ ...prev, auto: !prev.auto }))}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  chartSettings.auto
                    ? 'bg-trading-green text-black'
                    : 'bg-trading-panel text-gray-400 hover:text-white'
                }`}
              >
                auto
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
