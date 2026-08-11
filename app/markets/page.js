'use client'

import { useState, useEffect } from 'react'
import { Navigation } from '../../components/Navigation'
import { MarketCard } from '../../components/MarketCard'
import { formatPrice } from '../../lib/priceApi'

const ASSET_NAMES = ['GOLD', 'OIL', 'BTC', 'ETH']

export default function MarketsPage() {
  const [prices, setPrices] = useState({
    GOLD: 2350.00,
    OIL: 78.50,
    BTC: 65000.00,
    ETH: 3500.00
  })
  const [isLive, setIsLive] = useState(false)
  const [lastUpdate, setLastUpdate] = useState(null)
  const [refreshKey, setRefreshKey] = useState(0)
  
  // Fetch real-time prices
  useEffect(() => {
    const fetchPrices = async () => {
      try {
        console.log('Fetching prices...')
        const response = await fetch('/api/prices')
        const data = await response.json()
        console.log('Price data received:', data)
        setPrices({
          GOLD: data.GOLD || 2350,
          OIL: data.OIL || 78.50,
          BTC: data.BTC || 65000,
          ETH: data.ETH || 3500
        })
        setIsLive(true)
        setLastUpdate(new Date(data.timestamp))
      } catch (error) {
        console.error('Error fetching prices:', error)
        setIsLive(false)
      }
    }

    // Initial fetch
    fetchPrices()
    
    // Update every 30 seconds
    const interval = setInterval(fetchPrices, 30000)
    
    return () => clearInterval(interval)
  }, [])
  
  // Initialize markets directly
  const now = Math.floor(Date.now() / 1000)
  const [markets, setMarkets] = useState([
    {
      id: 0,
      asset: 'GOLD',
      creator: '0x0000000000000000000000000000000000000000',
      endTime: now + 86400, // 24 hours from now
      totalUp: (1.5 * 1e18).toString(), // 1.5 ETH
      totalDown: (0.8 * 1e18).toString(), // 0.8 ETH
      resolved: false,
      winningDirection: 0
    },
    {
      id: 1,
      asset: 'OIL',
      creator: '0x0000000000000000000000000000000000000000',
      endTime: now + 43200, // 12 hours from now
      totalUp: (0.5 * 1e18).toString(),
      totalDown: (1.2 * 1e18).toString(),
      resolved: false,
      winningDirection: 0
    },
    {
      id: 2,
      asset: 'BTC',
      creator: '0x0000000000000000000000000000000000000000',
      endTime: now + 172800, // 48 hours from now
      totalUp: (2.5 * 1e18).toString(),
      totalDown: (2.0 * 1e18).toString(),
      resolved: false,
      winningDirection: 0
    },
    {
      id: 3,
      asset: 'ETH',
      creator: '0x0000000000000000000000000000000000000000',
      endTime: now + 86400, // 24 hours from now
      totalUp: (1.8 * 1e18).toString(),
      totalDown: (1.5 * 1e18).toString(),
      resolved: false,
      winningDirection: 0
    }
  ])

  const handleBetPlaced = () => {
    setRefreshKey(prev => prev + 1)
  }

  return (
    <main className="min-h-screen relative z-10">
      <Navigation />
      
      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2 font-mono tracking-wider">
              <span className="text-gradient glitch-text" data-text="[ PREDICTION MARKETS ]">[ PREDICTION MARKETS ]</span>
            </h1>
            <p className="text-textSecondary font-mono">
              Bet on whether asset prices will go UP or DOWN
            </p>
          </div>

          {/* Price Ticker */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {ASSET_NAMES.map(asset => (
              <div key={asset} className="card text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
                <div className="font-bold text-lg font-mono tracking-wider text-gradient relative z-10 flex items-center justify-center gap-2">
                  ${prices[asset].toLocaleString(undefined, {maximumFractionDigits: 2})}
                  {isLive && (
                    <span className="text-xs bg-success/20 text-success px-2 py-0.5 rounded animate-pulse font-bold">
                      LIVE
                    </span>
                  )}
                </div>
                <div className="text-textSecondary text-sm font-mono tracking-wider relative z-10">{asset}</div>
              </div>
            ))}
          </div>
          
          {lastUpdate && (
            <div className="text-center mb-6 text-textSecondary text-sm font-mono">
              Last updated: {lastUpdate.toLocaleTimeString()}
            </div>
          )}

          {/* Markets Grid */}
          {markets.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-2 font-mono tracking-wider">NO MARKETS AVAILABLE</h3>
              <p className="text-textSecondary font-mono">
                Check back later or create a new market
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {markets.map(market => (
                <MarketCard
                  key={market.id}
                  market={market}
                  currentPrice={prices[market.asset] || 0}
                  onBetPlaced={handleBetPlaced}
                />
              ))}
            </div>
          )}

          {/* Contract Info */}
          <div className="mt-12 card">
            <h3 className="font-semibold mb-2 font-mono tracking-wider text-gradient">[ CONTRACT INFORMATION ]</h3>
            <div className="space-y-2 text-sm font-mono">
              <div className="flex justify-between">
                <span className="text-textSecondary">ADDRESS:</span>
                <span className="font-mono text-primary">
                  0x1031AFdde99E5b7782720DfD298f667F0252C9fB
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-textSecondary">NETWORK:</span>
                <span>X LAYER TESTNET (CHAIN ID: 1952)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-textSecondary">TOTAL MARKETS:</span>
                <span>{markets.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t-2 border-border/50">
        <div className="max-w-7xl mx-auto text-center text-textSecondary font-mono">
          <p className="tracking-wider">© 2026 ETHORYNLABS // BUILT ON X LAYER BLOCKCHAIN</p>
        </div>
      </footer>
    </main>
  )
}
