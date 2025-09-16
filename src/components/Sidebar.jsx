import React from 'react';
import { BarChart3, Search, Waves, Bell, Home, Settings, TrendingUp } from 'lucide-react';

const Sidebar = ({ activeView, setActiveView }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'scanner', label: 'Token Scanner', icon: Search },
    { id: 'whales', label: 'Whale Tracker', icon: Waves },
    { id: 'alerts', label: 'Alert Center', icon: Bell },
  ];

  return (
    <div className="w-64 bg-surface border-r border-surface p-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-xl font-bold text-text-primary">Token Pulse</h1>
      </div>
      
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeView === item.id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-8 p-4 bg-gradient-to-br from-accent/10 to-primary/10 rounded-lg border border-accent/20">
        <h3 className="font-semibold text-text-primary mb-2">Upgrade to Pro</h3>
        <p className="text-sm text-text-secondary mb-3">
          Get advanced alerts and whale insights
        </p>
        <button className="w-full bg-gradient-to-r from-accent to-primary text-white py-2 px-4 rounded-lg text-sm font-medium">
          Upgrade Now
        </button>
      </div>
    </div>
  );
};

export default Sidebar;