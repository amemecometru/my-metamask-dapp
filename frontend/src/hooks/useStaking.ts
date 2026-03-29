import { useState, useEffect, useCallback } from 'react';
import { CONTRACT_ADDRESSES } from '../lib/constants';

declare global {
  interface Window {
    ethereum?: any;
  }
}

export function useStaking(account: string | null) {
  const [stakedBalance, setStakedBalance] = useState('0');
  const [earnedRewards, setEarnedRewards] = useState('0');
  const [isLoading, setIsLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!account) return;
    // Placeholder - real balance reading can be added later
    setStakedBalance('0');
    setEarnedRewards('0');
  }, [account]);

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, 3000);
    return () => clearInterval(interval);
  }, [refresh]);

  const approveAndStake = useCallback(async (amount: string) => {
    if (!account || !window.ethereum) {
      alert("MetaMask not detected");
      return;
    }
    setIsLoading(true);
    try {
      const amountHex = '0x' + BigInt(Math.floor(parseFloat(amount) * 1e18)).toString(16);

      // Approve STK token
      await window.ethereum.request({
        method: 'eth_sendTransaction',
        params: [{
          from: account,
          to: CONTRACT_ADDRESSES.stakingToken,
          data: '0x095ea7b3' + CONTRACT_ADDRESSES.staking.slice(2).padStart(64, '0') + amountHex.padStart(64, '0'),
        }],
      });

      // Stake
      await window.ethereum.request({
        method: 'eth_sendTransaction',
        params: [{
          from: account,
          to: CONTRACT_ADDRESSES.staking,
          data: '0xa694fc3a' + amountHex.padStart(64, '0'),
        }],
      });

      alert('Stake successful! Rewards will start accruing.');
      refresh();
    } catch (error) {
      console.error(error);
      alert('Stake failed. Check console for details.');
    } finally {
      setIsLoading(false);
    }
  }, [account, refresh]);

  const withdraw = useCallback(async (amount: string) => {
    if (!account || !window.ethereum) return;
    setIsLoading(true);
    try {
      const amountHex = '0x' + BigInt(Math.floor(parseFloat(amount) * 1e18)).toString(16);
      await window.ethereum.request({
        method: 'eth_sendTransaction',
        params: [{
          from: account,
          to: CONTRACT_ADDRESSES.staking,
          data: '0x2e1a7d4d' + amountHex.padStart(64, '0'),
        }],
      });
      alert('Withdraw successful!');
      refresh();
    } catch (error) {
      console.error(error);
      alert('Withdraw failed.');
    } finally {
      setIsLoading(false);
    }
  }, [account, refresh]);

  const claimRewards = useCallback(async () => {
    if (!account || !window.ethereum) return;
    setIsLoading(true);
    try {
      await window.ethereum.request({
        method: 'eth_sendTransaction',
        params: [{
          from: account,
          to: CONTRACT_ADDRESSES.staking,
          data: '0x3ccfd60b',
        }],
      });
      alert('Rewards claimed successfully!');
      refresh();
    } catch (error) {
      console.error(error);
      alert('Claim failed.');
    } finally {
      setIsLoading(false);
    }
  }, [account, refresh]);

  return {
    stakedBalance,
    earnedRewards,
    isLoading,
    approveAndStake,
    withdraw,
    claimRewards,
    refresh,
  };
}

