import { NextRequest, NextResponse } from 'next/server'

// Mock trading data API endpoints
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const endpoint = searchParams.get('endpoint')

  switch (endpoint) {
    case 'orderbook':
      return NextResponse.json({
        asks: generateMockAsks(),
        bids: generateMockBids(),
        lastPrice: 99397.22,
        spread: 13.93
      })

    case 'chart':
      return NextResponse.json({
        data: generateMockChartData()
      })

    case 'positions':
      return NextResponse.json({
        positions: []
      })

    case 'orders':
      return NextResponse.json({
        orders: []
      })

    default:
      return NextResponse.json({ error: 'Invalid endpoint' }, { status: 400 })
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  
  // Mock order placement
  return NextResponse.json({
    success: true,
    orderId: Math.random().toString(36).substr(2, 9),
    message: 'Order placed successfully'
  })
}

function generateMockAsks() {
  const asks = []
  const basePrice = 99397.22
  
  for (let i = 0; i < 10; i++) {
    const price = basePrice + (i + 1) * 10 + Math.random() * 5
    const amount = Math.random() * 1000 + 100
    asks.push({
      price: parseFloat(price.toFixed(2)),
      amount: parseFloat(amount.toFixed(5)),
      total: parseFloat((price * amount).toFixed(2))
    })
  }
  
  return asks.sort((a, b) => a.price - b.price)
}

function generateMockBids() {
  const bids = []
  const basePrice = 99397.22
  
  for (let i = 0; i < 10; i++) {
    const price = basePrice - (i + 1) * 10 - Math.random() * 5
    const amount = Math.random() * 1000 + 100
    bids.push({
      price: parseFloat(price.toFixed(2)),
      amount: parseFloat(amount.toFixed(5)),
      total: parseFloat((price * amount).toFixed(2))
    })
  }
  
  return bids.sort((a, b) => b.price - a.price)
}

function generateMockChartData() {
  const data = []
  const basePrice = 99347
  const now = Date.now()
  const oneHour = 60 * 60 * 1000
  
  for (let i = 0; i < 24; i++) {
    const timestamp = now - (23 - i) * oneHour
    const priceVariation = (Math.random() - 0.5) * 2000
    const open = basePrice + priceVariation
    const close = open + (Math.random() - 0.5) * 1000
    const high = Math.max(open, close) + Math.random() * 500
    const low = Math.min(open, close) - Math.random() * 500
    const volume = Math.random() * 100000 + 20000
    
    data.push({
      timestamp: timestamp / 1000,
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume: parseFloat(volume.toFixed(2))
    })
  }
  
  return data
}
