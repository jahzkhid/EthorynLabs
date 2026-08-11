import { NextResponse } from 'next/server'

// Fetch real-time prices for all supported assets
export async function GET() {
  try {
    // Fetch BTC and ETH from CoinGecko
    let btcPrice = 65000
    let ethPrice = 3500
    
    try {
      const cryptoResponse = await fetch(
        'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd',
        {
          cache: 'no-store'
        }
      )
      
      if (cryptoResponse.ok) {
        const cryptoData = await cryptoResponse.json()
        btcPrice = cryptoData.bitcoin?.usd || 65000
        ethPrice = cryptoData.ethereum?.usd || 3500
      }
    } catch (cryptoError) {
      console.error('CoinGecko API error:', cryptoError)
    }
    
    // Fetch GOLD from Metals.live
    let goldPrice = 2350
    
    try {
      const goldResponse = await fetch(
        'https://api.metals.live/v1/spot/gold',
        {
          cache: 'no-store'
        }
      )
      
      if (goldResponse.ok) {
        const goldData = await goldResponse.json()
        goldPrice = goldData.price || 2350
      }
    } catch (goldError) {
      console.error('Metals.live API error:', goldError)
    }
    
    // Static OIL price (free oil APIs are limited)
    const oilPrice = 78.50
    
    // Format prices
    const prices = {
      BTC: btcPrice,
      ETH: ethPrice,
      GOLD: goldPrice,
      OIL: oilPrice,
      timestamp: Date.now()
    }
    
    return NextResponse.json(prices)
    
  } catch (error) {
    console.error('Error fetching prices:', error)
    
    // Fallback to default prices if API fails
    return NextResponse.json({
      BTC: 65000,
      ETH: 3500,
      GOLD: 2350,
      OIL: 78.50,
      timestamp: Date.now(),
      error: 'Failed to fetch live prices, using fallback'
    })
  }
}
