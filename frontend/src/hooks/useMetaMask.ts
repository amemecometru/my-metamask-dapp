import { useState, useCallback } from 'react';
import { createEVMClient } from '@metamask/connect-evm';

export function useMetaMask() {
  const [provider, setProvider] = useState<any>(null);
  const [account, setAccount] = useState<string | null>(null);
  const [chainId, setChainId] = useState<number | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const connect = useCallback(async () => {
    setIsConnecting(true);
    try {
      const client = await createEVMClient({
        dapp: {
          name: "Staking Dashboard",
          url: window.location.href,
        },
        api: {
          supportedNetworks: {
            '0x539': 'http://127.0.0.1:8545',
          },
        },
      });

      const providerInstance = client.getProvider();

      // Fixed typing
      const accounts = await providerInstance.request({ method: 'eth_requestAccounts' }) as string[];
      const currentChainId = await providerInstance.request({ method: 'eth_chainId' }) as string;

      setProvider(providerInstance);
      setAccount(accounts[0] || null);
      setChainId(parseInt(currentChainId, 16));

      // Event listeners
      providerInstance.on('accountsChanged', (newAccounts: string[]) => {
        setAccount(newAccounts[0] || null);
      });

      providerInstance.on('chainChanged', (newChainId: string) => {
        setChainId(parseInt(newChainId, 16));
      });

    } catch (error) {
      console.error("MetaMask connection error:", error);
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const switchToHardhat = useCallback(async () => {
    if (!provider) return;
    try {
      await provider.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0x539' }],
      });
    } catch (error: any) {
      if (error.code === 4902) {
        await provider.request({
          method: 'wallet_addEthereumChain',
          params: [{
            chainId: '0x539',
            chainName: 'Hardhat Local',
            nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 },
            rpcUrls: ['http://127.0.0.1:8545'],
          }],
        });
      }
    }
  }, [provider]);

  return {
    account,
    chainId,
    isConnecting,
    connect,
    switchToHardhat,
    provider,
  };
}

