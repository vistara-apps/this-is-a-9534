import React, { useState, useEffect } from 'react';
import Card from './Card';
import { Waves, TrendingUp, TrendingDown, ExternalLink } from 'lucide-react';

const WhaleTracker = () => {
  const [whaleTransactions, setWhaleTransactions] = useState([]);
  const [trackedWallets, setTrackedWallets] = useState([]);

  useEffect(() => {
    // Mock whale transaction data
    const mockTransactions = [
      {
        id: 1,
        walletAddress: '0x742d...f2c8',
        label: 'Whale #1',
        tokenSymbol: 'ETH',
        type: 'buy',
        amount: '150.5 ETH',
        usdValue: '$485,600',
        timestamp: '2 mins ago',
        dex: 'Uniswap'
      },
      {
        id: 2,
        walletAddress: '0x9a8b...e4d7',
        label: 'DeFi Fund',
        tokenSymbol: 'USDC',
        type: 'sell',
        amount: '500,000 USDC',
        usdValue: '$500,000',
        timestamp: '5 mins ago',
        dex: 'SushiSwap'
      },
      {
        id: 3,
        walletAddress: '0x1234...5678',
        label: 'Whale #3',
        tokenSymbol: 'PULSE',
        type: 'buy',
        amount: '2,500,000 PULSE',
        usdValue: '$61,250',
        timestamp: '12 mins ago',
        dex: 'PancakeSwap'
      }
    ];

    const mockWallets = [
      {
        address: '0x742d...f2c8',
        label: 'Whale #1',
        totalValue: '$2.4M',
        transactions24h: 15,
        topTokens: ['ETH', 'USDC', 'WBTC']
      },
      {
        address: '0x9a8b...e4d7',
        label: 'DeFi Fund',
        totalValue: '$8.7M',
        transactions24h: 42,
        topTokens: ['USDC', 'DAI', 'AAVE']
      }
    ];

    setWhaleTransactions(mockTransactions);
    setTrackedWallets(mockWallets);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text-primary">Whale Tracker</h1>
        <button className="bg-accent hover:bg-accent/90 text-white px-4 py-2 rounded-lg text-sm font-medium">
          Add Whale Wallet
        </button>
      </div>

      {/* Live Transaction Feed */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <Waves className="w-6 h-6 text-accent" />
          <h2 className="text-xl font-semibold text-text-primary">Live Whale Activity</h2>
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
        </div>

        <div className="space-y-4">
          {whaleTransactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between p-4 bg-bg rounded-lg border border-surface">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  tx.type === 'buy' ? 'bg-success/20' : 'bg-danger/20'
                }`}>
                  {tx.type === 'buy' ? (
                    <TrendingUp className="w-5 h-5 text-success" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-danger" />
                  )}
                </div>
                
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-text-primary">{tx.label}</span>
                    <span className="text-sm text-text-secondary">{tx.walletAddress}</span>
                  </div>
                  <div className="text-sm text-text-secondary">
                    {tx.type === 'buy' ? 'Bought' : 'Sold'} {tx.amount} on {tx.dex}
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="font-medium text-text-primary">{tx.usdValue}</div>
                <div className="text-sm text-text-secondary">{tx.timestamp}</div>
              </div>
              
              <button className="text-accent hover:text-accent/80 p-2">
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </Card>

      {/* Tracked Wallets */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-6">Tracked Whale Wallets</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {trackedWallets.map((wallet, index) => (
            <div key={index} className="p-4 bg-bg rounded-lg border border-surface">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="font-medium text-text-primary">{wallet.label}</div>
                  <div className="text-sm text-text-secondary">{wallet.address}</div>
                </div>
                <button className="text-accent hover:text-accent/80">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-text-secondary">Portfolio Value</div>
                  <div className="font-medium text-text-primary">{wallet.totalValue}</div>
                </div>
                <div>
                  <div className="text-text-secondary">24h Transactions</div>
                  <div className="font-medium text-text-primary">{wallet.transactions24h}</div>
                </div>
              </div>
              
              <div className="mt-3">
                <div className="text-text-secondary text-sm mb-2">Top Holdings</div>
                <div className="flex gap-2">
                  {wallet.topTokens.map((token, idx) => (
                    <span key={idx} className="px-2 py-1 bg-surface rounded text-xs text-text-primary">
                      {token}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Whale Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-accent mb-2">247</div>
          <div className="text-text-secondary">Tracked Whales</div>
        </Card>
        
        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-success mb-2">$12.4M</div>
          <div className="text-text-secondary">24h Whale Volume</div>
        </Card>
        
        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-warning mb-2">89</div>
          <div className="text-text-secondary">Active Alerts</div>
        </Card>
      </div>
    </div>
  );
};

export default WhaleTracker;