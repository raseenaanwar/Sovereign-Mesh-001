
import React from 'react';

interface TreasuryHeaderProps {
  balance: number;
  lastUpdated: string;
}

const TreasuryHeader: React.FC<TreasuryHeaderProps> = ({ balance, lastUpdated }) => {
  return (
    <div className="relative group overflow-hidden">
      <div className="absolute inset-0 bg-emerald-500/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:opacity-100 transition-opacity"></div>
      
      <div className="relative bg-slate-900/60 border border-emerald-500/20 rounded-[2.5rem] p-8 md:p-10 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-8 backdrop-blur-md">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-full border border-emerald-500/20">
              Network: WhatsOnChain Explorer API
            </span>
            <span className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Sync
            </span>
          </div>
          <div className="space-y-1">
            <h1 className="text-slate-500 text-[11px] font-black uppercase tracking-[0.4em]">Available Treasury Balance</h1>
            <div className="flex items-baseline gap-4">
              <span className="text-6xl md:text-7xl font-black text-white mono tracking-tighter shadow-emerald-500/10 drop-shadow-2xl">
                {balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </span>
              <span className="text-2xl font-black text-emerald-500 uppercase tracking-tighter">MNEE</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:items-end gap-6">
          <div className="text-right">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Last Update Logged</span>
            <span className="text-sm font-bold text-slate-300 mono">{lastUpdated}</span>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-emerald-500 text-slate-950 text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-emerald-400 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]">
              Manage Treasury
            </button>
            <button className="px-6 py-3 bg-slate-800 text-white text-xs font-black uppercase tracking-widest rounded-2xl border border-slate-700 hover:bg-slate-700 transition-all">
              Vault Config
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TreasuryHeader;
