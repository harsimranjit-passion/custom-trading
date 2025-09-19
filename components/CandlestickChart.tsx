'use client'

import { useEffect, useRef, useState } from 'react'

interface CandlestickData {
  timestamp: number
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export default function CandlestickChart() {
  const chartRef = useRef<HTMLDivElement>(null)
  const plotRef = useRef<any>(null)
  const [data, setData] = useState<CandlestickData[]>([])

  // Generate mock data for BTC/EUR (60+ data points for one day)
  useEffect(() => {
    const generateMockData = () => {
      const mockData: CandlestickData[] = []
      const basePrice = 99347
      const now = Date.now()
      const oneHour = 60 * 60 * 1000 // 1 hour in milliseconds
      
      // Generate 24 hours of hourly data (24 data points)
      for (let i = 0; i < 24; i++) {
        const timestamp = now - (23 - i) * oneHour
        const priceVariation = (Math.random() - 0.5) * 2000 // ±1000 EUR variation
        const open = basePrice + priceVariation
        const close = open + (Math.random() - 0.5) * 1000
        const high = Math.max(open, close) + Math.random() * 500
        const low = Math.min(open, close) - Math.random() * 500
        const volume = Math.random() * 100000 + 20000
        
        mockData.push({
          timestamp,
          open,
          high,
          low,
          close,
          volume
        })
      }
      
      setData(mockData)
    }

    generateMockData()
  }, [])

  // Initialize uPlot chart
  useEffect(() => {
    if (!chartRef.current || data.length === 0) return

    const initChart = async () => {
      try {
        const uPlot = (await import('uplot')).default
        
        // Prepare data for uPlot
        const timestamps = data.map(d => d.timestamp / 1000) // Convert to seconds
        const closes = data.map(d => d.close)

        const plotData = [timestamps, closes]

        const options = {
          width: chartRef.current!.offsetWidth,
          height: 400,
          scales: {
            x: {
              time: true,
            },
            y: {
              range: (u: any, dataMin: number, dataMax: number) => {
                const padding = (dataMax - dataMin) * 0.1
                return [dataMin - padding, dataMax + padding]
              }
            }
          },
          series: [
            {
              label: "Time",
              value: (u: any, v: any) => v == null ? "-" : new Date(v * 1000).toISOString().slice(0, 19).replace('T', ' ')
            },
            {
              label: "Price",
              stroke: "#00d4aa",
              width: 2,
              value: (u: any, v: any) => v == null ? "-" : "€" + v.toFixed(2)
            }
          ],
          axes: [
            {
              stroke: "#666",
              grid: {
                stroke: "#333",
                width: 1
              }
            },
            {
              stroke: "#666",
              grid: {
                stroke: "#333",
                width: 1
              }
            }
          ],
          cursor: {
            show: true,
            x: true,
            y: true,
            lock: false,
            points: {
              show: true,
              size: 4,
              stroke: "#fff",
              width: 2
            }
          },
          hooks: {
            ready: [
              (u: any) => {
                // Custom candlestick rendering
                const canvas = u.ctx.canvas
                const ctx = u.ctx
                
                const drawCandlestick = (x: number, open: number, high: number, low: number, close: number) => {
                  const isGreen = close > open
                  const color = isGreen ? '#00d4aa' : '#ff6b6b'
                  
                  ctx.strokeStyle = color
                  ctx.fillStyle = isGreen ? 'rgba(0, 212, 170, 0.3)' : 'rgba(255, 107, 107, 0.3)'
                  ctx.lineWidth = 1
                  
                  // Draw wick
                  ctx.beginPath()
                  ctx.moveTo(x, u.valToPos(low, 'y', true))
                  ctx.lineTo(x, u.valToPos(high, 'y', true))
                  ctx.stroke()
                  
                  // Draw body
                  const bodyTop = Math.max(open, close)
                  const bodyBottom = Math.min(open, close)
                  const bodyHeight = u.valToPos(bodyBottom, 'y', true) - u.valToPos(bodyTop, 'y', true)
                  
                  ctx.fillRect(x - 3, u.valToPos(bodyTop, 'y', true), 6, bodyHeight)
                  ctx.strokeRect(x - 3, u.valToPos(bodyTop, 'y', true), 6, bodyHeight)
                }
                
                // Draw candlesticks
                for (let i = 0; i < data.length; i++) {
                  const x = u.valToPos(timestamps[i], 'x', true)
                  drawCandlestick(x, data[i].open, data[i].high, data[i].low, data[i].close)
                }
              }
            ]
          }
        }

        // Clean up previous plot
        if (plotRef.current) {
          plotRef.current.destroy()
        }

        // Create new plot
        plotRef.current = new uPlot(options, plotData, chartRef.current!)
        
        // Handle resize
        const handleResize = () => {
          if (plotRef.current && chartRef.current) {
            plotRef.current.setSize({
              width: chartRef.current.offsetWidth,
              height: 400
            })
          }
        }

        window.addEventListener('resize', handleResize)

        return () => {
          window.removeEventListener('resize', handleResize)
          if (plotRef.current) {
            plotRef.current.destroy()
            plotRef.current = null
          }
        }
      } catch (error) {
        console.error('Error initializing uPlot:', error)
      }
    }

    initChart()
  }, [data])

  return (
    <div className="w-full h-full">
      <div ref={chartRef} className="w-full h-full chart-container" />
    </div>
  )
}