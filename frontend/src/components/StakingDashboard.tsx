import { useState, useCallback } from 'react';
import { useMetaMask } from '../hooks/useMetaMask';
import { useStaking } from '../hooks/useStaking';

export default function StakingDashboard() {
  const { 
    account, 
    connect, 
    isConnecting, 
    switchToHardhat 
  } = useMetaMask();

  const staking = useStaking(account);

  const [stakeAmount, setStakeAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [txStatus, setTxStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
  const [txMessage, setTxMessage] = useState('');

  const handleStake = useCallback(async () => {
    if (!stakeAmount) return;
    setTxStatus('pending');
    setTxMessage('Approving & staking...');
    try {
      await staking.approveAndStake(stakeAmount);
      setTxStatus('success');
      setTxMessage('Stake successful! Rewards are accruing.');
      setStakeAmount('');
    } catch (error) {
      setTxStatus('error');
      setTxMessage('Transaction failed. Check console.');
    }
  }, [stakeAmount, staking]);

  const handleWithdraw = useCallback(async () => {
    if (!withdrawAmount) return;
    setTxStatus('pending');
    setTxMessage('Withdrawing...');
    try {
      await staking.withdraw(withdrawAmount);
      setTxStatus('success');
      setTxMessage('Withdraw successful!');
      setWithdrawAmount('');
    } catch (error) {
      setTxStatus('error');
      setTxMessage('Withdraw failed.');
    }
  }, [withdrawAmount, staking]);

  const handleClaim = useCallback(async () => {
    setTxStatus('pending');
    setTxMessage('Claiming rewards...');
    try {
      await staking.claimRewards();
      setTxStatus('success');
      setTxMessage('Rewards claimed!');
    } catch (error) {
      setTxStatus('error');
      setTxMessage('Claim failed.');
    }
  }, [staking]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-950 text-white">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold tracking-tighter mb-4 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
            Staking Dashboard
          </h1>
          <p className="text-xl text-zinc-400">Earn passive rewards with your tokens</p>
        </div>

        {!account ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mb-8 shadow-2xl shadow-blue-500/30 transition-transform hover:scale-110 duration-500">
              <span className="text-5xl">🔗</span>
            </div>
            <button 
              onClick={connect}
              disabled={isConnecting}
              className="btn-connect"
            >
              {isConnecting ? 'Connecting...' : 'Connect Wallet to Start'}
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Connected Status */}
            <div className="flex items-center justify-between bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-3xl p-6 hover:border-zinc-700 transition-colors duration-300">
              <div>
                <p className="text-sm text-zinc-400">Connected</p>
                <p className="font-mono text-lg">{account.slice(0,8)}...{account.slice(-6)}</p>
              </div>
              <button 
                onClick={switchToHardhat}
                className="text-sm px-6 py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-2xl transition-all duration-200 hover:scale-105"
              >
                Switch Network
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="dashboard-card">
                <p className="text-zinc-400 text-sm mb-2">Staked</p>
                <p className="text-5xl font-semibold">{staking.stakedBalance} <span className="text-2xl text-zinc-500">STK</span></p>
              </div>
              <div className="dashboard-card">
                <p className="text-zinc-400 text-sm mb-2">Earned</p>
                <p className="text-5xl font-semibold text-emerald-400">{staking.earnedRewards} <span className="text-2xl text-emerald-600">RWD</span></p>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-3xl p-8 space-y-8">
              <div>
                <h3 className="text-lg font-medium mb-4 text-zinc-300">Stake Tokens</h3>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={stakeAmount}
                    onChange={(e) => setStakeAmount(e.target.value)}
                    placeholder="100.0"
                    className="input-field flex-1"
                  />
                  <button
                    onClick={handleStake}
                    disabled={staking.isLoading || !stakeAmount}
                    className="btn-stake"
                  >
                    {staking.isLoading ? 'Staking...' : 'Stake'}
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-4 text-zinc-300">Withdraw</h3>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder="50.0"
                    className="input-field flex-1"
                  />
                  <button
                    onClick={handleWithdraw}
                    disabled={staking.isLoading || !withdrawAmount}
                    className="btn-withdraw"
                  >
                    {staking.isLoading ? 'Withdrawing...' : 'Withdraw'}
                  </button>
                </div>
              </div>

              <button
                onClick={handleClaim}
                disabled={staking.isLoading}
                className="btn-claim"
              >
                {staking.isLoading ? 'Claiming...' : 'Claim Rewards'}
              </button>
            </div>

            {/* Transaction Status */}
            {txStatus !== 'idle' && (
              <div className={`p-5 rounded-2xl text-center font-medium ${
                txStatus === 'success' ? 'bg-emerald-900/60 text-emerald-400' : 'bg-red-900/60 text-red-400'
              }`}>
                {txMessage}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

