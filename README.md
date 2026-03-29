# Token Staking Dashboard

A clean, modern, production-ready staking dApp for ERC-20 tokens built with Hardhat 3, Vite + React + TypeScript, Tailwind CSS, and MetaMask Connect.

Users can connect their wallet, approve tokens, stake, watch rewards accrue in real-time, withdraw, and claim rewards.

![Staking Dashboard Preview](https://via.placeholder.com/800x400?text=Staking+Dashboard+Screenshot)

## Features

- Connect with MetaMask (desktop + mobile support)
- Approve & Stake ERC-20 tokens
- Real-time reward tracking (updates every 3 seconds)
- Withdraw staked tokens
- Claim earned rewards
- Smooth hover animations and modern dark UI
- Fully typed with TypeScript
- Ready for Cloudflare Pages / Vercel deployment

## Tech Stack

- **Smart Contracts**: Hardhat 3 + Ignition (viem)
- **Frontend**: Vite + React + TypeScript + Tailwind CSS
- **Wallet**: MetaMask Connect
- **Blockchain Interaction**: Direct window.ethereum + ethers.js style calls
- **Deployment**: Cloudflare Pages (recommended) or Vercel

## Project Structure

my-metamask-dapp/
├── contracts/                 # Hardhat 3 smart contracts
│   ├── contracts/
│   │   ├── Staking.sol
│   │   ├── MyStakingToken.sol
│   │   └── MyRewardToken.sol
│   └── ignition/modules/StakingModule.ts
│
└── frontend/                  # Vite React frontend
├── src/
│   ├── components/StakingDashboard.tsx
│   ├── hooks/useMetaMask.ts
│   ├── hooks/useStaking.ts
│   ├── lib/constants.ts
│   └── index.css
├── vite.config.ts
└── tailwind.config.js


## Quick Start

### 1. Contracts

```bash
cd contracts
npm install
npx hardhat node   # Terminal 1

npx hardhat ignition deploy ignition/modules/StakingModule.ts --network hardhat

cd frontend
npm install
npm run dev

Open http://localhost:5173
Use the Hardhat test private key to import an account in MetaMask
0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80

Network: Hardhat Local (Chain ID 31337, RPC: http://127.0.0.1:8545)
)

