'use client'

import { useAccount, useConnect, useDisconnect } from 'wagmi'

export function WalletConnect() {
  const { address, isConnected } = useAccount()
  const { connect, isPending } = useConnect()
  const { disconnect } = useDisconnect()

  if (isConnected) {
    return (
      <div className="flex items-center gap-4">
        <div className="hidden md:block text-sm text-textSecondary font-mono tracking-wider">
          {address?.slice(0, 6)}...{address?.slice(-4)}
        </div>
        <button
          onClick={() => disconnect()}
          className="btn-secondary text-sm font-mono tracking-wider"
        >
          [ DISCONNECT ]
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={() => connect()}
      disabled={isPending}
      className="btn-primary font-mono tracking-wider"
    >
      {isPending ? '[ CONNECTING... ]' : '[ CONNECT WALLET ]'}
    </button>
  )
}
