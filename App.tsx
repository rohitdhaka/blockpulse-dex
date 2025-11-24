import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { MarketView } from './components/MarketView';
import { AIChat } from './components/AIChat';
import { AppView } from './types';
import { ShieldIcon, WalletIcon } from './components/Icons';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>(AppView.MARKET);

  // Mock Wallet View
  const WalletView = () => (
    <div className="p-8 h-full bg-bisq-bg overflow-y-auto">
      <h2 className="text-3xl font-bold text-white mb-8">Portfolio</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-bisq-surface p-6 rounded-lg border border-bisq-border relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 opacity-5 transform rotate-12 group-hover:scale-110 transition-transform">
             <WalletIcon className="w-32 h-32 text-white" />
          </div>
          <h3 className="text-bisq-muted text-sm uppercase mb-2">Total Balance (Est)</h3>
          <div className="text-3xl font-mono text-white font-bold">0.452 BTC</div>
          <div className="text-sm text-gray-500 mt-1">≈ $28,950.40 USD</div>
        </div>
        
        <div className="bg-bisq-surface p-6 rounded-lg border border-bisq-border">
          <h3 className="text-bisq-muted text-sm uppercase mb-2">Available BPL</h3>
          <div className="text-3xl font-mono text-bisq-primary font-bold">1,250.00</div>
          <div className="text-sm text-gray-500 mt-1">DAO Governance Tokens</div>
        </div>

        <div className="bg-bisq-surface p-6 rounded-lg border border-bisq-border flex items-center justify-center cursor-pointer hover:bg-bisq-surfaceHighlight transition">
           <div className="text-center">
             <div className="w-12 h-12 rounded-full border-2 border-dashed border-bisq-muted flex items-center justify-center mx-auto mb-2">
               <span className="text-2xl text-bisq-muted">+</span>
             </div>
             <span className="text-bisq-muted text-sm">Add Account</span>
           </div>
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-white mb-4">Recent Transactions</h3>
      <div className="bg-bisq-surface border border-bisq-border rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-bisq-surfaceHighlight border-b border-bisq-border text-xs uppercase text-bisq-muted">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Type</th>
              <th className="p-4">Asset</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            <tr className="border-b border-bisq-border/50">
              <td className="p-4 font-mono text-gray-400">tx...8f2a</td>
              <td className="p-4 text-green-400">Receive</td>
              <td className="p-4">BTC</td>
              <td className="p-4 font-mono">0.12000000</td>
              <td className="p-4"><span className="px-2 py-1 bg-green-900/30 text-green-400 rounded text-xs">Confirmed</span></td>
            </tr>
            <tr>
              <td className="p-4 font-mono text-gray-400">tx...b91x</td>
              <td className="p-4 text-red-400">Trade Fee</td>
              <td className="p-4">BPL</td>
              <td className="p-4 font-mono">15.50</td>
              <td className="p-4"><span className="px-2 py-1 bg-green-900/30 text-green-400 rounded text-xs">Confirmed</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  // Mock Settings View
  const SettingsView = () => (
    <div className="p-8 h-full bg-bisq-bg text-gray-300 max-w-3xl overflow-y-auto">
      <h2 className="text-2xl font-bold text-white mb-6">Network Settings</h2>
      
      <div className="space-y-6 pb-8">
        {/* Protocol Fees Section */}
        <div className="bg-bisq-surface p-6 rounded-lg border border-bisq-border">
          <div className="flex justify-between items-center mb-4">
             <h3 className="text-white font-semibold flex items-center">
               <span className="w-2 h-2 bg-bisq-primary rounded-full mr-2"></span>
               Protocol Fees & Limits
             </h3>
             <span className="text-xs bg-bisq-surfaceHighlight px-2 py-1 rounded text-bisq-muted border border-bisq-border">Live Mainnet</span>
          </div>
          
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="bg-black/20 p-4 rounded border border-bisq-border">
               <label className="block text-xs uppercase text-bisq-muted mb-1 font-bold">Maker Fee</label>
               <div className="text-xl text-white font-mono">0.15%</div>
               <div className="text-xs text-gray-400 mt-2 border-t border-gray-700 pt-2">
                 Fee for <strong>creating</strong> a new offer.
                 <br/><span className="text-bisq-muted text-[10px]">(Adds liquidity to the book)</span>
               </div>
            </div>
             <div className="bg-black/20 p-4 rounded border border-bisq-border">
               <label className="block text-xs uppercase text-bisq-muted mb-1 font-bold">Taker Fee</label>
               <div className="text-xl text-white font-mono">0.35%</div>
               <div className="text-xs text-gray-400 mt-2 border-t border-gray-700 pt-2">
                 Fee for <strong>accepting</strong> an offer.
                 <br/><span className="text-bisq-muted text-[10px]">(Takes liquidity from the book)</span>
               </div>
            </div>
          </div>

          <div>
             <label className="block text-xs uppercase text-gray-500 mb-1">DAO Fee Collection Address</label>
             <div className="flex items-center space-x-2 group">
                <div className="font-mono bg-black/30 p-3 rounded border border-bisq-border text-sm flex-1 text-bisq-primary overflow-hidden text-ellipsis select-all cursor-text hover:border-bisq-primary/50 transition-colors">
                  bc1qudnu3d9l8zgvlx5g3adul6psyzxecw6fh3nuk6
                </div>
                <button className="p-3 bg-bisq-surfaceHighlight border border-bisq-border rounded text-bisq-muted hover:text-white hover:border-white/20" title="Copy">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                </button>
             </div>
             <p className="text-[10px] text-gray-600 mt-2">
               Fees are automatically routed to the BlockPulse DAO treasury. Holding 10,000+ BPL grants a 50% fee discount.
             </p>
          </div>
        </div>

        <div className="bg-bisq-surface p-6 rounded-lg border border-bisq-border">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-white font-semibold mb-1 flex items-center"><ShieldIcon className="w-4 h-4 mr-2 text-bisq-primary"/> Tor Network</h3>
              <p className="text-sm text-gray-500">Configuration for onion routing and privacy.</p>
            </div>
            <div className="px-3 py-1 bg-green-900/20 text-green-500 text-xs rounded border border-green-900/50">Connected</div>
          </div>
          <div className="mt-4 pt-4 border-t border-bisq-border">
             <label className="block text-xs uppercase text-gray-500 mb-1">Onion Address</label>
             <div className="font-mono bg-black/30 p-2 rounded border border-bisq-border text-sm select-all text-gray-300">
               block...x8a92j2910ska.onion
             </div>
          </div>
        </div>

        <div className="bg-bisq-surface p-6 rounded-lg border border-bisq-border">
          <h3 className="text-white font-semibold mb-4">Node Configuration</h3>
          <div className="grid grid-cols-2 gap-4">
             <div>
               <label className="block text-xs uppercase text-gray-500 mb-1">Max Peers</label>
               <input type="number" value="12" readOnly className="w-full bg-bisq-bg border border-bisq-border rounded p-2 text-sm text-gray-300" />
             </div>
             <div>
               <label className="block text-xs uppercase text-gray-500 mb-1">Ban Score</label>
               <input type="number" value="100" readOnly className="w-full bg-bisq-bg border border-bisq-border rounded p-2 text-sm text-gray-300" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderView = () => {
    switch(activeView) {
      case AppView.WALLET: return <WalletView />;
      case AppView.SETTINGS: return <SettingsView />;
      case AppView.MARKET:
      default: return <MarketView />;
    }
  };

  return (
    <Layout activeView={activeView} onViewChange={setActiveView}>
      {renderView()}
      <AIChat />
    </Layout>
  );
};

export default App;