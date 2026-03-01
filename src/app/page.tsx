import { ConnectButton } from '@/components/ConnectButton';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-background transition-colors duration-500">
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-extrabold font-headline tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
          Blaze WalletLink
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          The fastest way to connect your Web3 wallet.
        </p>
      </div>
      <ConnectButton />
    </main>
  );
}
