'use client'
import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { Button } from '@/components/ui/button'
import { Wallet } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'

const Web3Handler = dynamic(() => import('@/components/Web3Handler').then(mod => mod.Web3Handler), {
  ssr: false,
  loading: () => <Skeleton className="h-[196px] w-full max-w-md rounded-lg" />
});

export function LazyConnect() {
  const [shouldLoad, setShouldLoad] = useState(false);
  const [shouldOpen, setShouldOpen] = useState(false);

  useEffect(() => {
    // Check on mount if a wallet was already connected in a previous session
    if (localStorage.getItem('wagmi.connected') === 'true') {
      setShouldLoad(true);
      setShouldOpen(false); // Don't auto-open modal if we're just restoring state
    }
  }, []);

  const handleConnectClick = () => {
    setShouldLoad(true);
    setShouldOpen(true);
  };

  if (!shouldLoad) {
    return (
      <Button 
        onClick={handleConnectClick} 
        size="lg" 
        className="px-8 py-6 text-lg font-bold font-headline rounded-full shadow-lg shadow-primary/30 hover:scale-105 transition-transform duration-300"
      >
        <Wallet className="mr-3 h-6 w-6" /> Connect Wallet
      </Button>
    )
  }

  return <Web3Handler shouldOpenModal={shouldOpen} />;
}
