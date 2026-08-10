# EthorynLabs 🚀

An AI-powered prediction market platform on X Layer blockchain for predicting real-world asset price movements.

## 🎯 Project Description

EthorynLabs is a decentralized prediction market that allows users to bet on whether the prices of real-world assets (GOLD, OIL, BTC, ETH) will go UP or DOWN. Built on the X Layer blockchain, it combines smart contract technology with AI-powered signals to provide users with market insights before placing their bets.

The platform features a futuristic alien-tech interface with glowing neon effects, grid backgrounds, and holographic design elements that create an immersive trading experience.

## ⚙️ How It Works

1. **Connect Wallet**: Users connect their MetaMask wallet to the X Layer testnet
2. **Choose Market**: Select from available prediction markets for different assets
3. **View AI Signal**: Each market displays an AI-generated confidence score indicating bullish/bearish sentiment
4. **Place Bet**: Users bet UP or DOWN with ETH, contributing to the respective pool
5. **Market Resolution**: After the betting period ends, the market owner resolves the market based on actual price movement
6. **Claim Winnings**: Winners claim their proportional share of the losing pool

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **Tailwind CSS** - Styling with custom alien-tech theme
- **Wagmi** - React hooks for Ethereum
- **Viem** - TypeScript library for Ethereum
- **TanStack Query** - Data fetching and state management

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **AI Signal API** - Mock AI prediction signals with confidence scores

### Blockchain
- **Solidity** - Smart contract language
- **Hardhat** - Development environment
- **X Layer Testnet** - Blockchain network (Chain ID: 1952)
- **OpenZeppelin** - Secure smart contract library

### Smart Contract Features
- **PredictionMarket.sol** - Core contract with:
  - Market creation with custom end times
  - UP/DOWN betting with ETH
  - Automatic pool management
  - Parimutuel payout system
  - Market resolution by owner
  - Winnings claiming mechanism

## 📋 Contract Information

- **Contract Address**: `0x1031AFdde99E5b7782720DfD298f667F0252C9fB`
- **Network**: X Layer Testnet
- **Chain ID**: 1952
- **RPC URL**: `https://rpc.xlayer-testnet.foundation`
- **Explorer**: https://www.oklink.com/xlayer-testnet

## 🚀 How to Run Locally

### Prerequisites
- Node.js 18+ 
- npm or yarn
- MetaMask browser extension

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd EthorynLabs
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env.local
```

4. Compile smart contracts
```bash
npm run compile
```

5. Deploy contracts (optional)
```bash
npm run deploy
```

6. Start the development server
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser

### MetaMask Setup

1. Add X Layer Testnet to MetaMask:
   - Network Name: X Layer Testnet
   - RPC URL: https://rpc.xlayer-testnet.foundation
   - Chain ID: 1952
   - Currency Symbol: ETH
   - Block Explorer URL: https://www.oklink.com/xlayer-testnet

2. Import testnet ETH from a faucet

## 📸 Screenshots

<!-- 
Add screenshots of the application here:

### Homepage
![Homepage](screenshots/homepage.png)

### Markets Page
![Markets](screenshots/markets.png)

### AI Signal Display
![AI Signal](screenshots/ai-signal.png)

### Wallet Connection
![Wallet](screenshots/wallet.png)
-->

## 🎨 Design Features

- **Alien Tech Aesthetic**: Futuristic interface with hexagonal patterns and glowing grid lines
- **Deep Space Theme**: Dark background (#050510) with neon purple (#8B5CF6) and electric blue (#3B82F6) accents
- **Animated Effects**: Grid backgrounds, scanline effects, and glowing borders
- **Geometric Shapes**: Sharp angles and cut corners instead of rounded UI elements
- **Holographic Text**: Glitchy text effects on headings and important elements
- **Monospace Typography**: Terminal-style fonts for technical aesthetic

## 📊 Supported Assets

- **GOLD** - Gold price predictions
- **OIL** - Crude oil price predictions  
- **BTC** - Bitcoin price predictions
- **ETH** - Ethereum price predictions

## 🔮 AI Signals

Each market features an AI-powered prediction signal that provides:
- **Confidence Score**: Percentage indicating prediction certainty (55-95%)
- **Sentiment**: BULLISH (green) or BEARISH (red) based on price momentum analysis
- **Real-time Analysis**: Signals are generated based on market conditions and asset-specific patterns

## 🧪 Testing

```bash
# Run tests
npm test

# Run linter
npm run lint

# Build for production
npm run build
```

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, please open an issue in the repository or contact the development team.

---

**Built with ❤️ on X Layer Blockchain**
