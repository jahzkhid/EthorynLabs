'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Navigation } from '../components/Navigation'

export default function Home() {
  const [prices, setPrices] = useState({
    GOLD: 2350.00,
    OIL: 78.50,
    BTC: 65000.00,
    ETH: 3500.00
  })
  const [isLive, setIsLive] = useState(false)

  // Fetch real-time prices
  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const response = await fetch('/api/prices')
        const data = await response.json()
        setPrices({
          GOLD: data.GOLD || 2350,
          OIL: data.OIL || 78.50,
          BTC: data.BTC || 65000,
          ETH: data.ETH || 3500
        })
        setIsLive(true)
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

  return (
    <main className="min-h-screen relative z-10">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-block mb-6 px-4 py-2 border border-primary/30 text-sm text-primary font-mono tracking-widest uppercase">
              [ SYSTEM STATUS: ONLINE ]
            </div>
            
            {/* Logo in Hero Section */}
            <div className="mb-8 flex justify-center">
              <div className="relative w-40 h-40 animate-float">
                <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-full"></div>
                <Image 
                  src="/ethoryn.png" 
                  alt="EthorynLabs Logo" 
                  fill
                  className="object-contain relative z-10"
                />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 font-mono">
              <span className="text-gradient glitch-text" data-text="PREDICT THE FUTURE">PREDICT THE FUTURE</span>
              <br />
              <span className="text-text">OF REAL ASSETS</span>
            </h1>
            
            <p className="text-xl text-textSecondary max-w-3xl mx-auto mb-10 font-mono">
              EthorynLabs is an AI-powered prediction market on X Layer blockchain. 
              Bet on whether GOLD, OIL, BTC, or ETH prices will go UP or DOWN. 
              Win by predicting correctly and earning from the losing pool.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/markets" className="btn-primary text-lg font-mono tracking-wider">
                [ EXPLORE MARKETS ]
              </Link>
              <Link 
                href="https://www.oklink.com/xlayer-test/address/0x1031AFdde99E5b7782720DfD298f667F0252C9fB" 
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-lg font-mono tracking-wider"
              >
                [ VIEW CONTRACT ]
              </Link>
            </div>
          </div>
          
          {/* Live Price Ticker */}
          <div className="mt-12">
            <div className="text-center mb-4">
              <span className="text-sm text-textSecondary font-mono tracking-wider">
                [ LIVE MARKET DATA ]
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['GOLD', 'OIL', 'BTC', 'ETH'].map(asset => (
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
          </div>
          
          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mt-20">
            <div className="card text-center">
              <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <Image 
                  src="/predict.png" 
                  alt="Prediction Markets" 
                  width={96}
                  height={96}
                  className="object-contain"
                />
              </div>
              <h3 className="text-xl font-semibold mb-2 font-mono tracking-wider text-gradient">PREDICTION MARKETS</h3>
              <p className="text-textSecondary font-mono text-sm">
                Create and participate in markets for real-world asset price movements
              </p>
            </div>
            
            <div className="card text-center">
              <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <Image 
                  src="/instant_settlement.png" 
                  alt="Instant Settlement" 
                  width={96}
                  height={96}
                  className="object-contain"
                />
              </div>
              <h3 className="text-xl font-semibold mb-2 font-mono tracking-wider text-gradient">INSTANT SETTLEMENT</h3>
              <p className="text-textSecondary font-mono text-sm">
                Smart contracts automatically resolve markets and distribute winnings
              </p>
            </div>
            
            <div className="card text-center">
              <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <Image 
                  src="/Secure.png" 
                  alt="Secure & Transparent" 
                  width={96}
                  height={96}
                  className="object-contain"
                />
              </div>
              <h3 className="text-xl font-semibold mb-2 font-mono tracking-wider text-gradient">SECURE & TRANSPARENT</h3>
              <p className="text-textSecondary font-mono text-sm">
                Built on X Layer blockchain with immutable, verifiable transactions
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface/30 border-t border-border/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 font-mono tracking-wider">
            <span className="text-gradient glitch-text" data-text="[ SYSTEM PROTOCOL ]">[ SYSTEM PROTOCOL ]</span>
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 border-2 border-primary/50 flex items-center justify-center text-primary font-bold text-2xl font-mono">
                01
              </div>
              <h3 className="font-semibold mb-2 font-mono tracking-wider">CONNECT WALLET</h3>
              <p className="text-textSecondary text-sm font-mono">
                Connect your MetaMask wallet to X Layer testnet
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 border-2 border-primary/50 flex items-center justify-center text-primary font-bold text-2xl font-mono">
                02
              </div>
              <h3 className="font-semibold mb-2 font-mono tracking-wider">CHOOSE MARKET</h3>
              <p className="text-textSecondary text-sm font-mono">
                Select from GOLD, OIL, BTC, or ETH prediction markets
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 border-2 border-primary/50 flex items-center justify-center text-primary font-bold text-2xl font-mono">
                03
              </div>
              <h3 className="font-semibold mb-2 font-mono tracking-wider">PLACE BET</h3>
              <p className="text-textSecondary text-sm font-mono">
                Bet UP or DOWN with ETH and join the pool
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 border-2 border-primary/50 flex items-center justify-center text-primary font-bold text-2xl font-mono">
                04
              </div>
              <h3 className="font-semibold mb-2 font-mono tracking-wider">CLAIM WINNINGS</h3>
              <p className="text-textSecondary text-sm font-mono">
                If correct, claim your share of the losing pool
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t-2 border-border/50">
        <div className="max-w-7xl mx-auto text-center text-textSecondary font-mono">
          <p className="tracking-wider">© 2026 ETHORYNLABS // BUILT ON X LAYER BLOCKCHAIN</p>
          <p className="mt-2 text-sm text-primary/70">
            CONTRACT: 0x1031AFdde99E5b7782720DfD298f667F0252C9fB
          </p>
        </div>
      </footer>
    </main>
  )
}
