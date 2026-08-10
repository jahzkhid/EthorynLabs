import { NextResponse } from 'next/server'

// Mock API endpoint for development
// In production, this would read from the actual smart contract
export async function GET(request, { params }) {
  const { id } = await params
  const marketId = parseInt(id)

  const ASSET_NAMES = ['GOLD', 'OIL', 'BTC', 'ETH']
  const now = Math.floor(Date.now() / 1000)

  // Generate consistent mock data based on market ID
  const mockMarkets = [
    {
      id: 0,
      asset: 'GOLD',
      creator: '0x0000000000000000000000000000000000000000',
      endTime: now + 86400, // 24 hours from now
      totalUp: (1.5 * 1e18).toString(), // Convert BigInt to string
      totalDown: (0.8 * 1e18).toString(), // Convert BigInt to string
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
  ]

  const market = mockMarkets[marketId] || null

  if (!market) {
    return NextResponse.json({ error: 'Market not found' }, { status: 404 })
  }

  return NextResponse.json(market)
}
