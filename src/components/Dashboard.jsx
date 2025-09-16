import React, { useState, useEffect } from 'react';
import Card from './Card';
import TokenRow from './TokenRow';
import PriceChart from './PriceChart';
import { TrendingUp, AlertTriangle, Activity, DollarSign } from 'lucide-react';

const Dashboard = () => {
  const [trendingTokens, setTrendingTokens] = useState([]);
  const [marketStats, setMarketStats] = useState({
    totalVolume: '$2.4B',
    activeTokens: '1,247',
    highRiskTokens: '23',
    whaleActivity: '+15%'
  });

  // Mock trending tokens data
  useEffect(() => {
    const mockTokens = [
      {
        address: '0x1234...5678',
        symbol: 'PULSE',
        name: 'PulseToken',
        chain: 'ETH',
        currentPrice: 0.0245,
        volume24h: '$1.2M',
        liquidity: '$850K',
        rugPullScore: 15,
        priceChange: 24.5,
        trend: 'up'
      },
      {
        address: '0x9876...4321',
        symbol: 'MOON',
        name: 'MoonShot',
        chain: 'BSC',
        currentPrice: 0.00123,
        volume24h: '$890K',
        liquidity: '$420K',
        rugPullScore: 85,
        priceChange: -12.3,
        trend: 'down'
      },
      {
        address: '0xabcd...efgh',
        symbol: 'SAFE',
        name: 'SafeToken',
        chain: 'POLY',
        currentPrice: 1.234,
        volume24h: '$2.1M',
        liquidity: '$1.8M',
        rugPullScore: 8,
        priceChange: 5.7,
        trend: 'up'
      }
    ];
    setTrendingTokens(mockTokens);
  }, []);

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="text-text-secondary text-sm">24h Volume</div>
              <div className="text-2xl font-bold text-text-primary">{marketStats.totalVolume}</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-accent" />
            </div>
            <div>
              <div className="text-text-secondary text-sm">Active Tokens</div>
              <div className="text-2xl font-bold text-text-primary">{marketStats.activeTokens}</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-danger/20 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-danger" />
            </div>
            <div>
              <div className="text-text-secondary text-sm">High Risk</div>
              <div className="text-2xl font-bold text-text-primary">{marketStats.highRiskTokens}</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-success/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-success" />
            </div>
            <div>
              <div className="text-text-secondary text-sm">Whale Activity</div>
              <div className="text-2xl font-bold text-text-primary">{marketStats.whaleActivity}</div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Market Chart */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-text-primary">Market Overview</h2>
            <div className="flex gap-2">
              <button className="px-3 py-1 text-sm bg-primary text-white rounded">24H</button>
              <button className="px-3 py-1 text-sm text-text-secondary hover:text-text-primary">7D</button>
              <button className="px-3 py-1 text-sm text-text-secondary hover:text-text-primary">30D</button>
            </div>
          </div>
          <PriceChart />
        </Card>

        {/* Quick Stats */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-text-secondary">New Listings (24h)</span>
              <span className="text-text-primary font-medium">47</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Rug Pulls Detected</span>
              <span className="text-danger font-medium">3</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Whale Transactions</span>
              <span className="text-accent font-medium">128</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">DEX Pairs</span>
              <span className="text-text-primary font-medium">2,847</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Trending Tokens */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-text-primary">Trending Tokens</h2>
          <button className="text-accent hover:text-accent/80 text-sm">View All</button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-surface">
                <th className="text-left py-3 px-4 text-text-secondary font-medium">Token</th>
                <th className="text-left py-3 px-4 text-text-secondary font-medium">Price</th>
                <th className="text-left py-3 px-4 text-text-secondary font-medium">24h Change</th>
                <th className="text-left py-3 px-4 text-text-secondary font-medium">Volume</th>
                <th className="text-left py-3 px-4 text-text-secondary font-medium">Risk Score</th>
                <th className="text-left py-3 px-4 text-text-secondary font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {trendingTokens.map((token, index) => (
                <TokenRow key={index} token={token} />
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;