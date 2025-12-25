
import React, { useState, useEffect } from 'react';
import { mneeBlockchain } from '../services/mneeBlockchain';

const SandboxManager: React.FC = () => {
  const [balance, setBalance] = useState<string>("---");
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState("");

  const refreshData = async () => {
    setLoading(true);
    const bal = await mneeBlockchain.getBalance();
    setBalance(bal);
    setAddress(mneeBlockchain.getWalletAddress());
    setLoading(false);
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleFaucet = async () => {
    setLoading(true);
    await mneeBlockchain.requestFaucet();
    // Simulate balance update
    setTimeout(() => {
        refreshData();
    }, 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 rounded-lg">
            <i data-lucide="database" className="w-5 h-5 text-emerald-500"></i>
          </div>
          <h3 className="font-bold text-white uppercase tracking-wider text-sm">Sandbox Console</h3>
        </div>
        <button 
          onClick={refreshData}
          className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
          disabled={loading}
        >
          <i data-lucide="rotate-cw" className={`w-4 h-4 text-slate-400 ${loading ? 'animate-spin' : ''}`}></i>
        </button>
      </div>

      <div className="space-y-4">
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/50">
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">MNEE WHATSONCHAIN EXPLORER API BALANCE</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-white mono">{balance}</span>
            <span className="text-xs font-bold text-emerald-500">MNEE</span>
          </div>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/50">
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">WALLET ADDRESS</span>
          <span className="text-[11px] font-medium text-slate-400 mono break-all">{address}</span>
        </div>

        <button 
          onClick={handleFaucet}
          disabled={loading}
          className="w-full py-3 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/20 text-emerald-400 text-xs font-black uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2"
        >
          <i data-lucide="droplet" className="w-3.5 h-3.5"></i>
          Request Faucet Tokens
        </button>
      </div>
    </div>
  );
};

export default SandboxManager;
