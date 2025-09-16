import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TokenScanner from './components/TokenScanner';
import WhaleTracker from './components/WhaleTracker';
import AlertCenter from './components/AlertCenter';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [user, setUser] = useState({
    subscriptionTier: 'free',
    watchlistedTokens: [],
    alertSettings: {}
  });

  return (
    <div className="min-h-screen bg-bg flex">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 flex flex-col">
        <Header user={user} />
        <main className="flex-1 p-6">
          {activeView === 'dashboard' && <Dashboard />}
          {activeView === 'scanner' && <TokenScanner />}
          {activeView === 'whales' && <WhaleTracker />}
          {activeView === 'alerts' && <AlertCenter />}
        </main>
      </div>
    </div>
  );
}

export default App;