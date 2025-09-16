import React from 'react';
import { Bell, User, Search } from 'lucide-react';

const Header = ({ user }) => {
  return (
    <header className="bg-surface border-b border-surface px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
            <input
              type="text"
              placeholder="Search tokens, addresses..."
              className="bg-bg border border-surface rounded-lg pl-10 pr-4 py-2 w-96 text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-sm text-text-secondary">Subscription</div>
            <div className="text-text-primary font-semibold capitalize">{user.subscriptionTier}</div>
          </div>
          
          <button className="relative p-2 text-text-secondary hover:text-text-primary">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-danger rounded-full"></span>
          </button>
          
          <button className="flex items-center gap-2 p-2 text-text-secondary hover:text-text-primary">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;