import React, { useState } from 'react';
import Card from './Card';
import { Bell, Plus, Settings, Check, X } from 'lucide-react';

const AlertCenter = () => {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'whale_tx',
      title: 'Large ETH Purchase',
      description: 'Whale #1 bought 150.5 ETH worth $485,600',
      timestamp: '2 minutes ago',
      status: 'unread'
    },
    {
      id: 2,
      type: 'listing',
      title: 'New Token Listed',
      description: 'NEWTOKEN added to PancakeSwap',
      timestamp: '15 minutes ago',
      status: 'unread'
    },
    {
      id: 3,
      type: 'rug_risk',
      title: 'High Risk Token Detected',
      description: 'SCAM token scored 95/100 risk score',
      timestamp: '1 hour ago',
      status: 'read'
    }
  ]);

  const [alertSettings, setAlertSettings] = useState({
    whaleTransactions: true,
    tokenListings: true,
    rugPullAlerts: true,
    priceAlerts: false,
    volumeSpikes: true
  });

  const markAsRead = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, status: 'read' } : alert
    ));
  };

  const deleteAlert = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'whale_tx':
        return '🐋';
      case 'listing':
        return '📈';
      case 'rug_risk':
        return '⚠️';
      default:
        return '🔔';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text-primary">Alert Center</h1>
        <button className="bg-accent hover:bg-accent/90 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
          <Plus className="w-4 h-4" />
          New Alert
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Alert List */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <Bell className="w-6 h-6 text-accent" />
              <h2 className="text-xl font-semibold text-text-primary">Recent Alerts</h2>
              <span className="bg-danger text-white text-xs px-2 py-1 rounded-full">
                {alerts.filter(a => a.status === 'unread').length}
              </span>
            </div>

            <div className="space-y-4">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-lg border transition-colors ${
                    alert.status === 'unread' 
                      ? 'bg-accent/5 border-accent/20' 
                      : 'bg-bg border-surface'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex gap-3">
                      <span className="text-lg">{getAlertIcon(alert.type)}</span>
                      <div>
                        <div className="font-medium text-text-primary">{alert.title}</div>
                        <div className="text-sm text-text-secondary mt-1">{alert.description}</div>
                        <div className="text-xs text-text-secondary mt-2">{alert.timestamp}</div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      {alert.status === 'unread' && (
                        <button
                          onClick={() => markAsRead(alert.id)}
                          className="text-success hover:text-success/80 p-1"
                          title="Mark as read"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => deleteAlert(alert.id)}
                        className="text-danger hover:text-danger/80 p-1"
                        title="Delete alert"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Alert Settings */}
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <Settings className="w-6 h-6 text-accent" />
              <h2 className="text-lg font-semibold text-text-primary">Alert Settings</h2>
            </div>

            <div className="space-y-4">
              {Object.entries(alertSettings).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <div className="text-text-primary font-medium">
                      {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </div>
                  </div>
                  <button
                    onClick={() => setAlertSettings({
                      ...alertSettings,
                      [key]: !value
                    })}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      value ? 'bg-accent' : 'bg-surface'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        value ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Notification Channels</h3>
            
            <div className="space-y-3">
              <button className="w-full p-3 bg-bg rounded-lg border border-surface text-left hover:border-accent transition-colors">
                <div className="font-medium text-text-primary">Discord</div>
                <div className="text-sm text-text-secondary">Not connected</div>
              </button>
              
              <button className="w-full p-3 bg-bg rounded-lg border border-surface text-left hover:border-accent transition-colors">
                <div className="font-medium text-text-primary">Telegram</div>
                <div className="text-sm text-text-secondary">Not connected</div>
              </button>
              
              <button className="w-full p-3 bg-bg rounded-lg border border-surface text-left hover:border-accent transition-colors">
                <div className="font-medium text-text-primary">Email</div>
                <div className="text-sm text-text-secondary">Not connected</div>
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AlertCenter;