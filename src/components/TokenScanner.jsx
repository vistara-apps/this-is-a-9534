import React, { useState } from 'react';
import Card from './Card';
import { Search, Shield, AlertTriangle, CheckCircle } from 'lucide-react';

const TokenScanner = () => {
  const [searchAddress, setSearchAddress] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = async () => {
    if (!searchAddress) return;
    
    setIsScanning(true);
    
    // Mock scanning process
    setTimeout(() => {
      setScanResult({
        address: searchAddress,
        symbol: 'SCAN',
        name: 'ScanToken',
        rugPullScore: 25,
        riskFactors: [
          { factor: 'Liquidity Lock', status: 'safe', description: 'Liquidity is locked for 6 months' },
          { factor: 'Holder Distribution', status: 'warning', description: 'Top 10 holders own 45% of supply' },
          { factor: 'Contract Verification', status: 'safe', description: 'Contract is verified and audited' },
          { factor: 'Team Tokens', status: 'safe', description: 'Team tokens are locked with vesting' },
          { factor: 'Trading Activity', status: 'warning', description: 'High trading volume spike detected' }
        ],
        contractInfo: {
          totalSupply: '1,000,000,000',
          holders: '2,847',
          transactions: '15,234',
          age: '45 days'
        }
      });
      setIsScanning(false);
    }, 2000);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'safe':
        return <CheckCircle className="w-5 h-5 text-success" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-warning" />;
      case 'danger':
        return <AlertTriangle className="w-5 h-5 text-danger" />;
      default:
        return <Shield className="w-5 h-5 text-text-secondary" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text-primary">Token Scanner</h1>
        <div className="text-sm text-text-secondary">
          Enter any token contract address to analyze rug-pull risk
        </div>
      </div>

      {/* Search Input */}
      <Card className="p-6">
        <div className="flex gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Enter token contract address (0x...)"
              value={searchAddress}
              onChange={(e) => setSearchAddress(e.target.value)}
              className="w-full bg-bg border border-surface rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent"
            />
          </div>
          <button
            onClick={handleScan}
            disabled={isScanning || !searchAddress}
            className="bg-accent hover:bg-accent/90 disabled:bg-surface disabled:text-text-secondary text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors"
          >
            <Search className="w-5 h-5" />
            {isScanning ? 'Scanning...' : 'Scan Token'}
          </button>
        </div>
      </Card>

      {/* Scan Results */}
      {scanResult && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Risk Score */}
          <Card className="p-6">
            <div className="text-center">
              <div className="text-text-secondary mb-2">Rug-Pull Risk Score</div>
              <div className={`text-4xl font-bold mb-4 ${
                scanResult.rugPullScore <= 30 ? 'text-success' : 
                scanResult.rugPullScore <= 70 ? 'text-warning' : 'text-danger'
              }`}>
                {scanResult.rugPullScore}/100
              </div>
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                scanResult.rugPullScore <= 30 ? 'bg-success/20 text-success' : 
                scanResult.rugPullScore <= 70 ? 'bg-warning/20 text-warning' : 'bg-danger/20 text-danger'
              }`}>
                {scanResult.rugPullScore <= 30 ? 'Low Risk' : 
                 scanResult.rugPullScore <= 70 ? 'Medium Risk' : 'High Risk'}
              </div>
            </div>
          </Card>

          {/* Contract Info */}
          <Card className="lg:col-span-2 p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Contract Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-text-secondary text-sm">Total Supply</div>
                <div className="text-text-primary font-medium">{scanResult.contractInfo.totalSupply}</div>
              </div>
              <div>
                <div className="text-text-secondary text-sm">Holders</div>
                <div className="text-text-primary font-medium">{scanResult.contractInfo.holders}</div>
              </div>
              <div>
                <div className="text-text-secondary text-sm">Transactions</div>
                <div className="text-text-primary font-medium">{scanResult.contractInfo.transactions}</div>
              </div>
              <div>
                <div className="text-text-secondary text-sm">Contract Age</div>
                <div className="text-text-primary font-medium">{scanResult.contractInfo.age}</div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Risk Factors */}
      {scanResult && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-6">Risk Analysis</h3>
          <div className="space-y-4">
            {scanResult.riskFactors.map((factor, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-bg rounded-lg">
                {getStatusIcon(factor.status)}
                <div className="flex-1">
                  <div className="font-medium text-text-primary">{factor.factor}</div>
                  <div className="text-sm text-text-secondary mt-1">{factor.description}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Recent Scans */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Scans</h3>
        <div className="text-text-secondary text-center py-8">
          No recent scans available. Start by scanning your first token above.
        </div>
      </Card>
    </div>
  );
};

export default TokenScanner;