# ProofLedger

ProofLedger is a premium decentralized application (dApp) designed to establish immutable, tamper-proof proof of authenticity for digital assets on the blockchain. 

By generating cryptographic footprints (SHA-256 hashes) entirely within the user's browser, ProofLedger guarantees zero-knowledge data privacy—**files never leave the client's device, and only the secure hash is stored on-chain.**

---

## 🌟 Key Features

- **Zero-Knowledge Privacy:** Secure SHA-256 hash generation is executed client-side. The actual files are never uploaded to any cloud server or blockchain.
- **Web3 Integration:** Full connection capabilities for Ethereum-based wallets (such as MetaMask or Brave Wallet) via Ethers.js.
- **Graceful Fallback (Demo Mode):** Fully interactive offline mockup/demo mode when a browser-based wallet is not detected, enabling seamless testing.
- **Modern Luxury Interface:** High-end typography, glassmorphism UI/UX, responsive layout structures, and fluid micro-animations built with Framer Motion.
- **Comprehensive Dashboard:** Includes modular sections for file registration, instant verifications, transaction logs, and profile configurations.

---

## 📂 Project Structure

```bash
├── app/                      # Next.js App Router pages and configurations
│   ├── dashboard/            # Dashboard main application routes
│   │   ├── readme/           # In-app interactive documentation page
│   │   │   └── page.tsx
│   │   ├── records/          # View and search history of registered documents
│   │   │   └── page.tsx
│   │   ├── register/         # Form to generate hashes and register documents on-chain
│   │   │   └── page.tsx
│   │   ├── settings/         # Profile configurations and network selector
│   │   │   └── page.tsx
│   │   ├── verify/           # Compare local document hashes with blockchain records
│   │   │   └── page.tsx
│   │   ├── layout.tsx        # Dashboard shell with responsive navigation elements
│   │   └── page.tsx          # Overview page displaying system stats & quick links
│   ├── globals.css           # Global typography, color variables, and styling
│   ├── layout.tsx            # Main layout wrapper injecting font styles
│   └── page.tsx              # Public marketing/landing page for the application
├── components/               # Reusable React components
│   ├── ui/                   # Modular shadcn/ui components (Button, Input, Card, etc.)
│   ├── sidebar.tsx           # Collapsible side-navigation menu (mobile slide-over)
│   └── topbar.tsx            # Top header displaying page title and connection status
├── hooks/                    # Custom React hooks
│   └── use-mobile.ts         # Utility hook detecting mobile viewport scale
├── lib/                      # Helper libraries and central utility logic
│   ├── store.ts              # Zustand state store for global Web3 wallet context
│   └── utils.ts              # Helper functions for styling classes composition
├── package.json              # Project scripts and dependencies
├── tsconfig.json             # TypeScript compiler settings
└── next.config.ts            # Next.js bundler and build parameters
```

---

## 🛠️ Technology Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (v4)
- **Web3 API:** Ethers.js (v6)
- **State Management:** Zustand
- **Animations:** Motion (Framer Motion)
- **Icons:** Lucide React

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18.x or later) installed on your system.

### Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   cd ProofLedger-BlockChain
   ```

2. Install the package dependencies:
   ```bash
   npm install
   ```

3. Launch the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 🦊 Web3 Wallet Setup

To connect the application to a live blockchain network:

1. Install a Web3 wallet extension such as [MetaMask](https://metamask.io/).
2. Log in and unlock your wallet.
3. If using **Brave Browser**, ensure that the default Web3 wallet is configured correctly under:
   * **Brave Settings** > **Web3** > **Default Ethereum wallet** set to **Extensions (e.g. MetaMask)** or **Brave Wallet**.
4. Refresh the page and click **Connect Wallet** inside the dashboard.
