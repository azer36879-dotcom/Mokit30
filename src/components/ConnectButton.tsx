'use client'

import { useWeb3Modal } from '@web3modal/wagmi/react'
import { useAccount, useDisconnect } from 'wagmi'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Wallet, LogOut, Loader2 } from 'lucide-react'

export function ConnectButton({ isProcessing }: { isProcessing?: boolean }) {
  const { open } = useWeb3Modal()
  const { address, isConnected, chain } = useAccount()
  const { disconnect } = useDisconnect()

  const formatAddress = (addr: string) => `${addr.slice(0, 6)}...${addr.slice(-4)}`

  if (isConnected && address) {
    if (isProcessing) {
      return (
        <Card className="w-full max-w-md shadow-lg bg-white text-black border-none animate-in fade-in zoom-in-95">
          <CardHeader>
            <CardTitle className="text-center font-headline text-2xl">Processing...</CardTitle>
            <CardDescription className="text-center text-neutral-500">Please check your wallet for requests.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6 pt-6">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </CardContent>
        </Card>
      )
    }

    return (
      <Card className="w-full max-w-md shadow-lg bg-white text-black border-none animate-in fade-in zoom-in-95">
        <CardHeader>
          <CardTitle className="text-center font-headline text-2xl">Connected!</CardTitle>
          <CardDescription className="text-center text-neutral-500">Your wallet is now securely connected.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-2 rounded-lg bg-gray-100 p-4 w-full">
            <p className="text-sm text-gray-600">Address</p>
            <p className="font-mono text-lg font-bold text-blue-600">{formatAddress(address)}</p>
            {chain && <p className="text-xs text-gray-500">Network: {chain.name}</p>}
          </div>
          <Button 
            onClick={() => disconnect()} 
            variant="destructive"
            className="w-full"
            size="lg"
          >
            <LogOut className="mr-2 h-4 w-4" /> Disconnect
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Button 
      onClick={() => open({ view: 'AllWallets' })} 
      size="lg" 
      className="px-8 py-6 text-lg font-bold font-headline rounded-full shadow-lg shadow-primary/30 hover:scale-105 transition-transform duration-300"
    >
      <Wallet className="mr-3 h-6 w-6" /> Connect Wallet
    </Button>
  )
}
