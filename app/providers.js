'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider } from 'wagmi'
import { http, createConfig } from 'wagmi'
import { injected } from 'wagmi/connectors'

const queryClient = new QueryClient()

// X Layer Testnet configuration
const xLayerTestnet = {
  id: 1952,
  name: 'X Layer Testnet',
  nativeCurrency: {
    name: 'ETH',
    symbol: 'ETH',
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ['https://rpc.xlayer-testnet.foundation'],
    },
  },
  blockExplorers: {
    default: {
      name: 'X Layer Explorer',
      url: 'https://www.oklink.com/xlayer-testnet',
    },
  },
  testnet: true,
}

const config = createConfig({
  chains: [xLayerTestnet],
  connectors: [
    injected(),
  ],
  transports: {
    [xLayerTestnet.id]: http(),
  },
})

export function Providers({ children }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  )
}
