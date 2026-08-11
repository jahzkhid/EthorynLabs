'use client'

import { useState, useEffect } from 'react'
import { useAccount, useWriteContract, useReadContract } from 'wagmi'
import { parseEther } from 'viem'
import Image from 'next/image'

const CONTRACT_ADDRESS = '0x1031AFdde99E5b7782720DfD298f667F0252C9fB'

// Contract ABI (only the functions we need)
const CONTRACT_ABI = [
  {
    "inputs": [],
    "name": "nextMarketId",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256", "name": "marketId", "type": "uint256"}],
    "name": "getMarket",
    "outputs": [
      {
        "components": [
          {"internalType": "uint256", "name": "id", "type": "uint256"},
          {"internalType": "uint8", "name": "asset", "type": "uint8"},
          {"internalType": "address", "name": "creator", "type": "address"},
          {"internalType": "uint256", "name": "endTime", "type": "uint256"},
          {"internalType": "uint256", "name": "totalUp", "type": "uint256"},
          {"internalType": "uint256", "name": "totalDown", "type": "uint256"},
          {"internalType": "bool", "name": "resolved", "type": "bool"},
          {"internalType": "uint8", "name": "winningDirection", "type": "uint8"}
        ],
        "internalType": "struct PredictionMarket.Market",
        "name": "",
        "type": "tuple"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "uint256", "name": "marketId", "type": "uint256"},
      {"internalType": "uint8", "name": "direction", "type": "uint8"}
    ],
    "name": "placeBet",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  }
]

const ASSET_IMAGES = {
  GOLD: '/gold.png',
  OIL: '/oil.png',
  BTC: '/btc.png',
  ETH: '/eth.png'
}

const ASSET_COLORS = {
  GOLD: 'from-yellow-500 to-yellow-600',
  OIL: 'from-gray-700 to-gray-800',
  BTC: 'from-orange-500 to-orange-600',
  ETH: 'from-primary to-secondary'
}

export function MarketCard({ market, currentPrice, onBetPlaced, isLive = true }) {
  const { address, isConnected } = useAccount()
  const { writeContract, isPending } = useWriteContract()
  const [betAmount, setBetAmount] = useState('0.1')
  const [selectedDirection, setSelectedDirection] = useState(null)
  const [aiSignal, setAiSignal] = useState(null)
  const [loadingSignal, setLoadingSignal] = useState(true)

  // Fetch AI signal on mount
  useEffect(() => {
    const fetchAiSignal = async () => {
      try {
        console.log(`Fetching AI signal for ${market.asset} at price ${currentPrice}`)
        const response = await fetch(`/api/ai-signal?asset=${market.asset}&price=${currentPrice}`)
        console.log('Response status:', response.status)
        const data = await response.json()
        console.log('AI signal data:', data)
        setAiSignal({
          confidence: data.confidence,
          sentiment: data.signal
        })
      } catch (error) {
        console.error('Error fetching AI signal:', error)
        // Fallback to generated signal
        const fallbackSignal = {
          confidence: 60 + Math.floor(Math.random() * 30),
          sentiment: Math.random() > 0.5 ? 'BULLISH' : 'BEARISH'
        }
        setAiSignal(fallbackSignal)
      } finally {
        setLoadingSignal(false)
      }
    }

    fetchAiSignal()
  }, [market.asset, currentPrice])

  const timeRemaining = Math.max(0, market.endTime - Math.floor(Date.now() / 1000))
  const hours = Math.floor(timeRemaining / 3600)
  const minutes = Math.floor((timeRemaining % 3600) / 60)

  const totalPool = BigInt(market.totalUp) + BigInt(market.totalDown)
  const formattedPool = (Number(totalPool) / 1e18).toFixed(4)

  const handleBet = (direction) => {
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }

    setSelectedDirection(direction)
    
    try {
      writeContract({
        address: CONTRACT_ADDRESS,
        abi: CONTRACT_ABI,
        functionName: 'placeBet',
        args: [market.id, direction],
        value: parseEther(betAmount || '0'),
      }, {
        onSuccess: () => {
          alert('Bet placed successfully!')
          setSelectedDirection(null)
          onBetPlaced?.()
        },
        onError: (error) => {
          console.error('Bet failed:', error)
          alert('Failed to place bet. Please try again.')
          setSelectedDirection(null)
        }
      })
    } catch (error) {
      console.error('Error preparing bet:', error)
      alert('Error preparing bet')
      setSelectedDirection(null)
    }
  }

  return (
    <div className={`card hover:scale-105 transition-transform duration-300 relative`}
         style={{
           borderColor: market.asset === 'GOLD' ? '#EAB308' : 
                     market.asset === 'OIL' ? '#6B7280' :
                     market.asset === 'BTC' ? '#F97316' : '#8B5CF6'
         }}>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary opacity-50"></div>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 flex items-center justify-center relative">
            <div className={`absolute inset-0 bg-gradient-to-br ${ASSET_COLORS[market.asset]} opacity-20 blur-xl rounded-full`}></div>
            <Image 
              src={ASSET_IMAGES[market.asset]} 
              alt={market.asset}
              width={64}
              height={64}
              className="object-contain relative z-10"
            />
          </div>
          <div>
            <h3 className="text-xl font-bold font-mono tracking-wider text-gradient">{market.asset}</h3>
            <p className="text-textSecondary text-sm font-mono">MARKET #{market.id}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-success font-mono">
            ${currentPrice.toLocaleString(undefined, {maximumFractionDigits: 2})}
          </div>
          <div className="text-textSecondary text-sm font-mono">CURRENT PRICE</div>
        </div>
      </div>

      {/* AI Signal Section */}
      {loadingSignal ? (
        <div className="mb-4 flex items-center justify-center gap-2 text-textSecondary font-mono text-sm">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <span>[ ANALYZING MARKET DATA... ]</span>
        </div>
      ) : aiSignal && (
        <div className={`mb-4 p-3 border border-opacity-50 font-mono text-sm relative overflow-hidden ${
          aiSignal.sentiment === 'BULLISH' 
            ? 'border-success bg-success/10 text-success ai-signal-bullish' 
            : 'border-danger bg-danger/10 text-danger ai-signal-bearish'
        }`}>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          <div className="flex items-center justify-center relative z-10">
            <span className="tracking-wider font-bold">
              [ AI SIGNAL: {aiSignal.confidence}% {aiSignal.sentiment} ]
            </span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-surfaceHighlight border border-border/30 p-3 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent"></div>
          <div className="text-textSecondary text-xs font-mono tracking-wider relative z-10">UP POOL</div>
          <div className="text-lg font-semibold text-primary font-mono relative z-10">
            {(Number(BigInt(market.totalUp)) / 1e18).toFixed(4)} ETH
          </div>
        </div>
        <div className="bg-surfaceHighlight border border-border/30 p-3 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-danger/10 to-transparent"></div>
          <div className="text-textSecondary text-xs font-mono tracking-wider relative z-10">DOWN POOL</div>
          <div className="text-lg font-semibold text-danger font-mono relative z-10">
            {(Number(BigInt(market.totalDown)) / 1e18).toFixed(4)} ETH
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4 text-sm font-mono">
        <div className="text-textSecondary">
          TOTAL POOL: <span className="text-text font-semibold">{formattedPool} ETH</span>
        </div>
        <div className="text-textSecondary">
          TIME: <span className="text-text font-semibold">
            {hours}h {minutes}m
          </span>
        </div>
      </div>

      {!market.resolved && timeRemaining > 0 ? (
        <div className="space-y-3">
          <div>
            <label className="text-sm text-textSecondary mb-1 block font-mono tracking-wider">BET AMOUNT (ETH)</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              value={betAmount}
              onChange={(e) => setBetAmount(e.target.value)}
              className="input"
              disabled={!isConnected || isPending}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleBet(0)} // UP = 0
              disabled={!isConnected || isPending}
              className="btn-primary bg-gradient-to-r from-success to-green-600 hover:from-green-600 hover:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed font-mono tracking-wider"
            >
              {isPending && selectedDirection === 0 ? 'BETTING...' : '[ UP ↑ ]'}
            </button>
            <button
              onClick={() => handleBet(1)} // DOWN = 1
              disabled={!isConnected || isPending}
              className="btn-primary bg-gradient-to-r from-danger to-red-600 hover:from-red-600 hover:to-red-700 disabled:opacity-50 disabled:cursor-not-allowed font-mono tracking-wider"
            >
              {isPending && selectedDirection === 1 ? 'BETTING...' : '[ DOWN ↓ ]'}
            </button>
          </div>
        </div>
      ) : market.resolved ? (
        <div className="text-center py-4">
          <div className="text-lg font-semibold text-accent font-mono tracking-wider">
            [ MARKET RESOLVED ]
          </div>
          <div className="text-sm text-textSecondary font-mono">
            WINNER: {market.winningDirection === 0 ? 'UP' : 'DOWN'}
          </div>
        </div>
      ) : (
        <div className="text-center py-4">
          <div className="text-lg font-semibold text-textSecondary font-mono tracking-wider">
            [ BETTING CLOSED ]
          </div>
        </div>
      )}
    </div>
  )
}
