import React from 'react';
import { TrendingUp, TrendingDown, Plus } from 'lucide-react';

const TokenRow = ({ token, variant = 'default' }) => {
  const getRiskColor = (score) => {
    if (score <= 30) return 'text-success';
    if (score <= 70) return 'text-warning';
    return 'text-danger';
  };

  const getRiskBg = (score) => {
    if (score <= 30) return 'bg-success/20';
    if (score <= 70) return 'bg-warning/20';
    return 'bg-danger/20';
  };

  return (
    <tr className="border-b border-surface/50 hover:bg-bg/50 transition-colors">
      <td className="py-4 px-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">{token.symbol[0]}</span>
          </div>
          <div>
            <div className="font-medium text-text-primary">{token.symbol}</div>
            <div className="text-sm text-text-secondary">{token.name}</div>
          </div>
          <span className="text-xs bg-surface px-2 py-1 rounded text-text-secondary">
            {token.chain}
          </span>
        </div>
      </td>
      
      <td className="py-4 px-4">
        <div className="text-text-primary font-medium">${token.currentPrice}</div>
      </td>
      
      <td className="py-4 px-4">
        <div className={`flex items-center gap-1 ${token.priceChange >= 0 ? 'text-success' : 'text-danger'}`}>
          {token.priceChange >= 0 ? (
            <TrendingUp className="w-4 h-4" />
          ) : (
            <TrendingDown className="w-4 h-4" />
          )}
          <span className="font-medium">{Math.abs(token.priceChange)}%</span>
        </div>
      </td>
      
      <td className="py-4 px-4">
        <div className="text-text-primary">{token.volume24h}</div>
        <div className="text-sm text-text-secondary">Liquidity: {token.liquidity}</div>
      </td>
      
      <td className="py-4 px-4">
        <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getRiskBg(token.rugPullScore)} ${getRiskColor(token.rugPullScore)}`}>
          {token.rugPullScore}/100
        </div>
      </td>
      
      <td className="py-4 px-4">
        <button className="flex items-center gap-1 text-accent hover:text-accent/80 text-sm">
          <Plus className="w-4 h-4" />
          Watch
        </button>
      </td>
    </tr>
  );
};

export default TokenRow;