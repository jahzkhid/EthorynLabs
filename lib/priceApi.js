// Mock price data for commodities (in a real app, you'd use a commodity price API)
const COMMODITY_PRICES = {
  GOLD: 2350.00, // USD per ounce
  OIL: 78.50,    // USD per barrel
}

// Fallback crypto prices if API fails
const FALLBACK_CRYPTO_PRICES = {
  BTC: 65000.00,
  ETH: 3500.00,
}

// Get all asset prices (using fallback for now to ensure UI works)
export async function getAllPrices() {
  const allPrices = {
    ...COMMODITY_PRICES,
    ...FALLBACK_CRYPTO_PRICES,
  }
  return allPrices
}

// Get price for a specific asset
export async function getAssetPrice(asset) {
  const prices = await getAllPrices()
  return prices[asset] || 0
}

// Format price for display
export function formatPrice(price, asset) {
  if (asset === 'GOLD' || asset === 'OIL') {
    return `$${price.toFixed(2)}`
  }
  return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}
