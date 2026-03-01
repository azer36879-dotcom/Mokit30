import { createWeb3Modal, defaultWagmiConfig } from '@web3modal/wagmi/react'
import { mainnet, polygon, bsc, arbitrum, base } from 'wagmi/chains'

// 1. Get projectId from https://cloud.walletconnect.com
export const projectId = '3bce1c599e8b6263f18d38ddde6bf110'

if (!projectId) {
  throw new Error('Project ID is not set')
}

// 2. Create wagmiConfig
const metadata = {
  name: 'Blaze WalletLink',
  description: 'A high-performance wallet connection app.',
  url: 'https://web3modal.com', // origin must match your domain & subdomain
  icons: ['https://avatars.githubusercontent.com/u/37784886']
}

const chains = [mainnet, polygon, bsc, arbitrum, base] as const
export const config = defaultWagmiConfig({
  chains,
  projectId,
  metadata,
  ssr: false, // Set to false for client-side rendering and lazy loading
})

// 3. Create modal
createWeb3Modal({
  wagmiConfig: config,
  projectId,
  enableAnalytics: true, // Optional - defaults to your Cloud configuration
  enableOnramp: false,
  themeMode: 'light',
  themeVariables: {
    '--w3m-accent': '#3671E2',
    '--w3m-color-mix': '#FFFFFF',
  }
})
