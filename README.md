# One Trading Platform

A professional cryptocurrency trading platform built with Next.js, TypeScript, and TailwindCSS. Features real-time charts, order management, and a modern dark-themed UI.

## Features

- **Real-time Trading Charts**: Interactive candlestick charts powered by uPlot
- **Order Management**: Place market and limit orders with leverage
- **Order Book**: Live order book with asks and bids
- **Responsive Design**: Modern dark theme optimized for trading
- **Mock Data**: Realistic trading data for development and testing

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: TailwindCSS with custom trading theme
- **Charts**: uPlot for high-performance candlestick charts
- **Icons**: Lucide React
- **Deployment**: Vercel (serverless)

## Getting Started

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles and TailwindCSS
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Main trading page
├── components/            # React components
│   ├── CandlestickChart.tsx  # uPlot chart component
│   ├── ChartArea.tsx         # Chart container with controls
│   ├── Header.tsx            # Top navigation header
│   ├── OrderBook.tsx         # Order book display
│   ├── OrderForm.tsx         # Order placement form
│   ├── OrderManagement.tsx   # Order history and positions
│   └── TradingPanel.tsx      # Right trading panel
└── public/                # Static assets
```

## Features Overview

### Trading Interface
- **Header**: Navigation, trading pair selection, funding info
- **Chart Area**: Interactive candlestick charts with drawing tools
- **Trading Panel**: Order placement, order book, market data
- **Order Management**: Positions, open orders, order history

### Chart Features
- Real-time candlestick visualization
- Multiple timeframe support (1d, 5d, 1m, 3m, 6m, 1y, 3y)
- Drawing tools and indicators
- Volume bars
- Responsive design

### Order Management
- Market and limit orders
- Leverage selection (1x-100x)
- Position sizing
- Time in force options
- Real-time order book

## Development

The platform uses mock data for development. To integrate with real trading APIs:

1. Replace mock data generators in components
2. Add WebSocket connections for real-time data
3. Implement authentication and user management
4. Add database integration for order persistence

## License

This project is for educational and development purposes.
