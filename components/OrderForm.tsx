'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function OrderForm() {
  const [orderType, setOrderType] = useState<'Market' | 'Limit'>('Limit')
  const [action, setAction] = useState<'BUY' | 'SELL'>('BUY')
  const [leverage, setLeverage] = useState(10)
  const [limitPrice, setLimitPrice] = useState('')
  const [amount, setAmount] = useState('')
  const [positionSize, setPositionSize] = useState(0)
  const [timeInForce, setTimeInForce] = useState('Good \'til cancelled')

  const positionSizes = [0, 25, 50, 75, 100]
  const timeInForceOptions = [
    'Good \'til cancelled',
    'Immediate or cancel',
    'Fill or kill'
  ]

  const calculateTotal = () => {
    const price = parseFloat(limitPrice) || 0
    const amt = parseFloat(amount) || 0
    return (price * amt).toFixed(2)
  }

  const calculateFee = () => {
    const total = parseFloat(calculateTotal())
    return (total * 0.001).toFixed(2) // 0.1% fee
  }

  return (
    <div className="p-4 space-y-4">
      {/* Order Type Tabs */}
      <div className="flex bg-black rounded-md p-1">
        {['Market', 'Limit'].map((type) => (
          <button
            key={type}
            onClick={() => setOrderType(type as 'Market' | 'Limit')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              orderType === type
                ? 'bg-trading-green text-black shadow-lg'
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <button
          onClick={() => setAction('BUY')}
          className={`flex-1 py-3 px-4 rounded-md font-semibold transition-all ${
            action === 'BUY'
              ? 'bg-trading-green text-black shadow-lg'
              : 'bg-trading-panel text-gray-400 hover:text-white hover:bg-gray-700 border border-trading-border'
          }`}
        >
          BUY / LONG
        </button>
        <button
          onClick={() => setAction('SELL')}
          className={`flex-1 py-3 px-4 rounded-md font-semibold transition-all ${
            action === 'SELL'
              ? 'bg-trading-red text-white shadow-lg'
              : 'bg-trading-panel text-gray-400 hover:text-white hover:bg-gray-700 border border-trading-border'
          }`}
        >
          SELL / SHORT
        </button>
      </div>

      {/* Leverage */}
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-400">Leverage</span>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setLeverage(Math.max(1, leverage - 1))}
            className="w-8 h-8 rounded-md bg-trading-panel flex items-center justify-center text-gray-400 hover:text-white"
          >
            -
          </button>
          <span className="text-white font-medium">{leverage}x</span>
          <button
            onClick={() => setLeverage(Math.min(100, leverage + 1))}
            className="w-8 h-8 rounded-md bg-trading-panel flex items-center justify-center text-gray-400 hover:text-white"
          >
            +
          </button>
        </div>
      </div>

      {/* Limit Price (only for Limit orders) */}
      {orderType === 'Limit' && (
        <div>
          <label className="block text-sm text-gray-400 mb-2">Limit Price</label>
          <input
            type="number"
            value={limitPrice}
            onChange={(e) => setLimitPrice(e.target.value)}
            placeholder="0.00 EUR"
            className="trading-input w-full"
          />
        </div>
      )}

      {/* Amount */}
      <div>
        <label className="block text-sm text-gray-400 mb-2">Amount</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00000 BTC ≈ 0.00 EUR"
          className="trading-input w-full"
        />
      </div>

      {/* Max Position Size */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-400">Max Position Size</span>
          <span className="text-sm text-white">{positionSize}%</span>
        </div>
        <div className="flex space-x-2">
          {positionSizes.map((size) => (
            <button
              key={size}
              onClick={() => setPositionSize(size)}
              className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                positionSize === size
                  ? 'bg-trading-green text-black'
                  : 'bg-trading-panel text-gray-400 hover:text-white'
              }`}
            >
              {size}%
            </button>
          ))}
        </div>
      </div>

      {/* Time in Force */}
      <div>
        <label className="block text-sm text-gray-400 mb-2">Time in force</label>
        <div className="relative">
          <select
            value={timeInForce}
            onChange={(e) => setTimeInForce(e.target.value)}
            className="trading-input w-full appearance-none pr-8"
          >
            {timeInForceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Information */}
      <div className="text-xs text-gray-400 bg-trading-panel p-3 rounded-md">
        Order can be partially filled and cancelled. Taker fees will apply. Learn more
      </div>

      {/* Fees and Total */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Fee (-%)</span>
          <span className="text-white">€{calculateFee()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Total (excl. fees)</span>
          <span className="text-white">€{calculateTotal()}</span>
        </div>
      </div>

      {/* Submit Button */}
      <button
        className={`w-full py-4 rounded-md font-semibold text-lg transition-colors ${
          action === 'BUY'
            ? 'trading-button-green'
            : 'trading-button-red'
        }`}
      >
        {action} / {action === 'BUY' ? 'LONG' : 'SHORT'} BTC
      </button>
    </div>
  )
}
