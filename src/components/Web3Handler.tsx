'use client'

import { Web3ModalProvider } from '@/app/providers'
import { ConnectButton } from '@/components/ConnectButton'
import { useWeb3Modal } from '@web3modal/wagmi/react'
import { useEffect } from 'react'

function AutoModalOpener({ shouldOpen }: { shouldOpen: boolean }) {
  const { open } = useWeb3Modal();
  
  useEffect(() => {
    if (shouldOpen) {
      // Use a timeout to ensure the modal creation is complete
      // before we try to open it.
      setTimeout(() => open({ view: 'AllWallets' }), 0);
    }
  }, [shouldOpen, open]);
  
  return null;
}

export function Web3Handler({ shouldOpenModal }: { shouldOpenModal: boolean }) {
  return (
    <Web3ModalProvider>
      <AutoModalOpener shouldOpen={shouldOpenModal} />
      <ConnectButton />
    </Web3ModalProvider>
  );
}
