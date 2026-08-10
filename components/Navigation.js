'use client'

import Link from 'next/link'
import Image from 'next/image'
import { WalletConnect } from './WalletConnect'

export function Navigation() {
  return (
    <nav className="glass-strong fixed top-0 left-0 right-0 z-50 border-b-2 border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-10 h-10">
              <Image 
                src="/ethoryn.png" 
                alt="EthorynLabs Logo" 
                fill
                className="object-contain"
              />
            </div>
            <span className="text-xl font-bold text-gradient font-mono tracking-wider">ETHORYN</span>
          </Link>
          
          <div className="flex items-center gap-6">
            <Link 
              href="/" 
              className="text-textSecondary hover:text-primary transition-colors font-mono text-sm tracking-widest uppercase"
            >
              Home
            </Link>
            <Link 
              href="/markets" 
              className="text-textSecondary hover:text-primary transition-colors font-mono text-sm tracking-widest uppercase"
            >
              Markets
            </Link>
            <WalletConnect />
          </div>
        </div>
      </div>
    </nav>
  )
}
