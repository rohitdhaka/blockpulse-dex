import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { MarketView } from './components/MarketView';
import { AIChat } from './components/AIChat';
import { AppView } from './types';
import { ShieldIcon, WalletIcon, ArrowUpRightIcon, LockIcon } from './components/Icons';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>(AppView.MARKET);
  const [btcPrice, setBtcPrice] = useState(96500);

  // Fetch BTC price for portfolio calculation
  useEffect(() => {
    const fetchBtcPrice = async () => {
      try {
        const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd');
        if (response.ok) {
          const data = await response.json();
          if (data.bitcoin && data.bitcoin.usd) {
            setBtcPrice(data.bitcoin.usd);
          }
        }
      } catch (e) {
        console.warn('Failed to fetch BTC price for portfolio');
      }
    };
    fetchBtcPrice();
    // Poll every minute
    const interval = setInterval(fetchBtcPrice, 60000);
    return () => clearInterval(interval);
  }, []);

  // Mock Wallet View
  const WalletView = () => (
    <div className="p-8 h-full bg-blockpulse-bg overflow-y-auto">
      <h2 className="text-3xl font-bold text-white mb-8">Portfolio</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-blockpulse-surface p-6 rounded-lg border border-blockpulse-border relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 opacity-5 transform rotate-12 group-hover:scale-110 transition-transform">
             <WalletIcon className="w-32 h-32 text-white" />
          </div>
          <h3 className="text-blockpulse-muted text-sm uppercase mb-2">Total Balance (Est)</h3>
          <div className="text-3xl font-mono text-white font-bold">0.452 BTC</div>
          <div className="text-sm text-gray-500 mt-1">≈ ${(0.452 * btcPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD</div>
        </div>
        
        <div className="bg-blockpulse-surface p-6 rounded-lg border border-blockpulse-border">
          <h3 className="text-blockpulse-muted text-sm uppercase mb-2">Available BPL</h3>
          <div className="text-3xl font-mono text-blockpulse-primary font-bold">1,250.00</div>
          <div className="text-sm text-gray-500 mt-1">DAO Governance Tokens</div>
        </div>

        <div className="bg-blockpulse-surface p-6 rounded-lg border border-blockpulse-border flex items-center justify-center cursor-pointer hover:bg-blockpulse-surfaceHighlight transition">
           <div className="text-center">
             <div className="w-12 h-12 rounded-full border-2 border-dashed border-blockpulse-muted flex items-center justify-center mx-auto mb-2">
               <span className="text-2xl text-blockpulse-muted">+</span>
             </div>
             <span className="text-blockpulse-muted text-sm">Add Account</span>
           </div>
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-white mb-4">Recent Transactions</h3>
      <div className="bg-blockpulse-surface border border-blockpulse-border rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-blockpulse-surfaceHighlight border-b border-blockpulse-border text-xs uppercase text-blockpulse-muted">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Type</th>
              <th className="p-4">Asset</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            <tr className="border-b border-blockpulse-border/50">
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
    <div className="p-8 h-full bg-blockpulse-bg text-gray-300 max-w-3xl overflow-y-auto">
      <h2 className="text-2xl font-bold text-white mb-6">Network Settings</h2>
      
      {/* Account Security Section */}
      <div className="bg-blockpulse-surface p-6 rounded-lg border border-blockpulse-border mb-6">
        <div className="flex justify-between items-center mb-4">
           <h3 className="text-white font-semibold flex items-center">
             <ShieldIcon className="w-4 h-4 mr-2 text-blockpulse-primary"/>
             Account Security & Limits
           </h3>
           <span className="text-xs bg-blockpulse-surfaceHighlight px-2 py-1 rounded text-blockpulse-muted border border-blockpulse-border">Level 1 User</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div>
              <label className="block text-xs uppercase text-blockpulse-muted mb-1 font-bold">Reputation Score</label>
              <div className="flex items-center space-x-2">
                 <div className="text-xl text-white font-mono">350 Points</div>
                 <div className="text-xs px-2 py-0.5 bg-green-900/30 text-green-400 rounded">Good</div>
              </div>
              <p className="text-[10px] text-gray-500 mt-1">Higher score unlocks higher trade limits.</p>
           </div>
           <div>
              <label className="block text-xs uppercase text-blockpulse-muted mb-1 font-bold">Daily Trade Limit</label>
              <div className="text-xl text-white font-mono">0.5 BTC / Day</div>
              <p className="text-[10px] text-gray-500 mt-1">Increase reputation to raise limit.</p>
           </div>
           <div className="col-span-1 md:col-span-2 bg-red-900/10 border border-red-900/30 p-3 rounded">
              <div className="flex items-start">
                 <LockIcon className="w-4 h-4 text-red-400 mr-2 mt-0.5" />
                 <div>
                    <h4 className="text-xs font-bold text-red-400 uppercase">Security Warning</h4>
                    <p className="text-xs text-gray-400">
                       NEVER trade outside the app (e.g., WhatsApp, Telegram). BlockPulse cannot protect you if you communicate or transact off-platform.
                    </p>
                 </div>
              </div>
           </div>
        </div>
      </div>
      
      <div className="space-y-6 pb-8">
        {/* Protocol Fees Section */}
        <div className="bg-blockpulse-surface p-6 rounded-lg border border-blockpulse-border">
          <div className="flex justify-between items-center mb-4">
             <h3 className="text-white font-semibold flex items-center">
               <span className="w-2 h-2 bg-blockpulse-primary rounded-full mr-2"></span>
               Protocol Fees & Limits
             </h3>
             <span className="text-xs bg-blockpulse-surfaceHighlight px-2 py-1 rounded text-blockpulse-muted border border-blockpulse-border">Live Mainnet</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            <div className="bg-black/20 p-4 rounded border border-blockpulse-border">
               <label className="block text-xs uppercase text-blockpulse-muted mb-1 font-bold">Maker Fee</label>
               <div className="text-xl text-white font-mono">0.1%</div>
               <div className="text-xs text-gray-400 mt-2 border-t border-gray-700 pt-2">
                 Fee for <strong>creating</strong> an offer.
                 <br/><span className="text-blockpulse-muted text-[10px]">(Adds liquidity)</span>
               </div>
            </div>
             <div className="bg-black/20 p-4 rounded border border-blockpulse-border">
               <label className="block text-xs uppercase text-blockpulse-muted mb-1 font-bold">Taker Fee</label>
               <div className="text-xl text-white font-mono">0.2%</div>
               <div className="text-xs text-gray-400 mt-2 border-t border-gray-700 pt-2">
                 Fee for <strong>taking</strong> an offer.
                 <br/><span className="text-blockpulse-muted text-[10px]">(Takes liquidity)</span>
               </div>
            </div>
            <div className="bg-black/20 p-4 rounded border border-blockpulse-border">
               <label className="block text-xs uppercase text-blockpulse-muted mb-1 font-bold">Security Deposit</label>
               <div className="text-xl text-white font-mono">100% (1:1)</div>
               <div className="text-xs text-gray-400 mt-2 border-t border-gray-700 pt-2">
                 Must match trade amount.
                 <br/><span className="text-blockpulse-muted text-[10px]">(Maximum Security)</span>
               </div>
            </div>
            <div className="bg-black/20 p-4 rounded border border-blockpulse-border">
               <label className="block text-xs uppercase text-blockpulse-muted mb-1 font-bold">Escrow Type</label>
               <div className="text-xl text-white font-mono">2-of-2</div>
               <div className="text-xs text-gray-400 mt-2 border-t border-gray-700 pt-2">
                 Multisig. Non-custodial.
                 <br/><span className="text-blockpulse-muted text-[10px]">(DAO Arbitration if dispute)</span>
               </div>
            </div>
            <div className="bg-black/20 p-4 rounded border border-blockpulse-border">
               <label className="block text-xs uppercase text-blockpulse-muted mb-1 font-bold">Minimum Sell Order</label>
               <div className="text-xl text-white font-mono">$100 USD</div>
               <div className="text-xs text-gray-400 mt-2 border-t border-gray-700 pt-2">
                 To prevent dust attacks.
                 <br/><span className="text-blockpulse-muted text-[10px]">(Strictly enforced)</span>
               </div>
            </div>
            <div className="bg-black/20 p-4 rounded border border-blockpulse-border border-orange-900/30">
               <label className="block text-xs uppercase text-blockpulse-muted mb-1 font-bold">Network Mining Fee</label>
               <div className="text-xl text-orange-400 font-mono">Dynamic (Fast)</div>
               <div className="text-xs text-gray-400 mt-2 border-t border-gray-700 pt-2">
                 Prioritizes next-block confirmation.
                 <br/><span className="text-blockpulse-muted text-[10px]">(Prevents stuck transactions)</span>
               </div>
            </div>
          </div>

          <div>
             <label className="block text-xs uppercase text-gray-500 mb-1">DAO Fee Collection</label>
             <div className="flex items-center space-x-2 group">
                <div className="font-mono bg-black/30 p-3 rounded border border-blockpulse-border text-sm flex-1 text-blockpulse-muted italic select-none">
                  BlockPulse Protocol Treasury (Internal)
                </div>
                <div className="p-3 text-green-500" title="Active">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                </div>
             </div>
             <p className="text-[10px] text-gray-600 mt-2">
               Fees are automatically routed to the BlockPulse DAO treasury. Holding 10,000+ BPL grants a 50% fee discount.
             </p>
          </div>
        </div>

        {/* Supported Assets Section */}
        <div className="bg-blockpulse-surface p-6 rounded-lg border border-blockpulse-border">
          <h3 className="text-white font-semibold mb-4">Supported Assets</h3>
          <div className="flex flex-wrap gap-2">
            {['BTC', 'ETH', 'SOL', 'XMR', 'LTC', 'ZEC', 'DOGE', 'BNB', 'USDT', 'BPL'].map(asset => (
              <span key={asset} className="px-3 py-1 bg-blockpulse-surfaceHighlight border border-blockpulse-border rounded text-sm text-blockpulse-primary font-mono font-bold">
                {asset}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-blockpulse-surface p-6 rounded-lg border border-blockpulse-border">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-white font-semibold mb-1 flex items-center"><ShieldIcon className="w-4 h-4 mr-2 text-blockpulse-primary"/> Tor Network</h3>
              <p className="text-sm text-gray-500">Configuration for onion routing and privacy.</p>
            </div>
            <div className="px-3 py-1 bg-green-900/20 text-green-500 text-xs rounded border border-green-900/50">Connected</div>
          </div>
          <div className="mt-4 pt-4 border-t border-blockpulse-border">
             <label className="block text-xs uppercase text-gray-500 mb-1">Onion Address</label>
             <div className="font-mono bg-black/30 p-2 rounded border border-blockpulse-border text-sm select-all text-gray-300">
               block...x8a92j2910ska.onion
             </div>
          </div>
        </div>

        {/* Payment Methods Section */}
        <div className="bg-blockpulse-surface p-6 rounded-lg border border-blockpulse-border">
          <h3 className="text-white font-semibold mb-4">Supported Payment Methods</h3>
          <div className="flex flex-wrap gap-2">
            {['Google Pay', 'Paytm', 'PhonePe', 'Zelle', 'Revolut', 'SEPA', 'Wise', 'Strike', 'ACH', 'PayPal'].map(method => (
              <span key={method} className="px-3 py-1 bg-blockpulse-surfaceHighlight border border-blockpulse-border rounded-full text-sm text-gray-300">
                {method}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-blockpulse-surface p-6 rounded-lg border border-blockpulse-border">
          <h3 className="text-white font-semibold mb-4">App Architecture</h3>
          <div className="grid grid-cols-2 gap-4">
             <div className="col-span-2">
               <div className="bg-green-900/10 border border-green-900/30 p-4 rounded text-sm text-green-400 mb-4">
                  <strong>Client-Side Light Node:</strong> This application runs entirely in your browser. No external server is required to run the interface. It connects directly to the P2P network.
               </div>
             </div>
             <div>
               <label className="block text-xs uppercase text-gray-500 mb-1">Client Type</label>
               <input type="text" value="Web / WASM (No Server)" readOnly className="w-full bg-blockpulse-bg border border-blockpulse-border rounded p-2 text-sm text-gray-300" />
             </div>
             <div>
               <label className="block text-xs uppercase text-gray-500 mb-1">P2P Connection</label>
               <input type="text" value="Direct / WebRTC" readOnly className="w-full bg-blockpulse-bg border border-blockpulse-border rounded p-2 text-sm text-gray-300" />
             </div>
          </div>
        </div>

        {/* Source Code Section */}
        <div className="bg-blockpulse-surface p-6 rounded-lg border border-blockpulse-border">
          <div className="flex items-start justify-between">
            <h3 className="text-white font-semibold mb-4">Open Source</h3>
          </div>
          <div>
             <label className="block text-xs uppercase text-gray-500 mb-1">GitHub Repository</label>
             <a 
               href="https://github.com/rohitdhaka/blockpulse-dex/tree/main" 
               target="_blank" 
               rel="noopener noreferrer"
               className="flex items-center justify-between font-mono bg-black/30 p-3 rounded border border-blockpulse-border text-sm text-blockpulse-primary hover:bg-blockpulse-surfaceHighlight hover:border-blockpulse-primary transition-all group"
             >
               <span className="truncate">github.com/rohitdhaka/blockpulse-dex</span>
               <ArrowUpRightIcon className="w-4 h-4 opacity-70 group-hover:opacity-100" />
             </a>
             <p className="text-[10px] text-gray-600 mt-2">
               Verify the code integrity, audit smart contracts, or contribute to the BlockPulse protocol.
             </p>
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