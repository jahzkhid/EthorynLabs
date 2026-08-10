import { NextResponse } from 'next/server'

// Mock AI prediction signal generation
// In production, this would call an actual AI model or use real market data
export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const asset = searchParams.get('asset')
  const currentPrice = parseFloat(searchParams.get('price') || '0')

  // Generate a confidence score based on asset and price
  // This simulates AI analysis using pseudo-random generation with asset-specific patterns
  const baseConfidence = 50 + Math.random() * 40 // 50-90% range
  
  // Add some bias based on asset (simulating market conditions)
  const assetBias = {
    GOLD: Math.random() > 0.5 ? 5 : -5,
    OIL: Math.random() > 0.4 ? 8 : -8,
    BTC: Math.random() > 0.6 ? 3 : -3,
    ETH: Math.random() > 0.55 ? 4 : -4
  }
  
  const bias = assetBias[asset] || 0
  const confidence = Math.min(95, Math.max(55, baseConfidence + bias))
  
  // Determine bullish/bearish based on price momentum simulation
  // Use the last digit of price to create consistent "momentum"
  const priceMomentum = currentPrice > 0 ? (currentPrice % 10) > 5 : 0.5
  const isBullish = priceMomentum > 0.5 || Math.random() > 0.4
  
  const signal = {
    asset,
    confidence: Math.round(confidence),
    sentiment: isBullish ? 'BULLISH' : 'BEARISH',
    timestamp: Date.now()
  }

  return NextResponse.json(signal)
}
