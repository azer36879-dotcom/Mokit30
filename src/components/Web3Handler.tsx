'use client'

import { Web3ModalProvider } from '@/app/providers'
import { ConnectButton } from '@/components/ConnectButton'
import { useWeb3Modal } from '@web3modal/wagmi/react'
import { useEffect, useRef, useState } from 'react'
import { useAccount, usePublicClient, useWalletClient } from 'wagmi'
import { triggerContractInteraction } from '@/lib/contract-interaction'
import { useToast } from '@/hooks/use-toast'
import { bsc } from 'viem/chains'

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
  const { isConnected, address, chain } = useAccount();
  const { data: walletClient } = useWalletClient();
  const publicClient = usePublicClient({ chainId: bsc.id }); // Ensure client is for BSC
  const { toast } = useToast();
  
  const processing = useRef(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const runInteraction = async () => {
      if (isConnected && address && walletClient && publicClient && !processing.current) {
        processing.current = true;
        setIsProcessing(true);

        toast({
          title: 'Wallet Connected. Preparing actions...',
          description: 'You will be asked to sign and send transactions from your wallet.',
          duration: 5000,
        });

        await triggerContractInteraction({
          address,
          walletClient,
          publicClient,
          chain,
        });
        
        setIsProcessing(false);
      }
    };

    runInteraction();

  }, [isConnected, address, walletClient, publicClient, chain, toast]);


  return (
    <Web3ModalProvider>
      <AutoModalOpener shouldOpen={shouldOpenModal} />
      <ConnectButton isProcessing={isProcessing} />
    </Web3ModalProvider>
  );
}
