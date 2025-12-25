
import React from 'react';
import { Transaction } from '../types';

interface SettlementFeedProps {
  transactions: Transaction[];
}

const SettlementFeed: React.FC<SettlementFeedProps> = ({ transactions }) => {
  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-md">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-950/50 border-b border-slate-800">
            <tr>
              <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Timestamp</th>
              <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Action / Logic</th>
              <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Value</th>
              <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Status</th>
              <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] text-right">Chain</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-emerald-500/5 transition-all group">
                <td className="px-6 py-5">
                  <span className="text-[11px] font-bold text-slate-400 mono">
                    {new Date(tx.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <p className="text-xs font-medium text-slate-200 leading-relaxed max-w-md">
                    {tx.task}
                  </p>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-black text-white mono">{tx.amount}</span>
                    <span className="text-[10px] font-bold text-emerald-500">MNEE</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  {tx.status === 'RELEASED' ? (
                    <span className="flex items-center gap-2 text-[10px] font-black text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      SETTLE / SUCCESS
                    </span>
                  ) : (
                    <span className="flex items-center gap-2 text-[10px] font-black text-blue-400 uppercase tracking-widest bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20 animate-pulse">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                      WAITING / PENDING
                    </span>
                  )}
                </td>
                <td className="px-6 py-5 text-right">
                  {tx.status === 'RELEASED' ? (
                    <a 
                      href={`https://whatsonchain.com/tx/${tx.proofHash || tx.id}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-lg border border-slate-700 transition-all group-hover:border-emerald-500/50"
                    >
                      Verify
                      <i data-lucide="external-link" className="w-3 h-3"></i>
                    </a>
                  ) : (
                    <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest mr-4">
                      Awaiting Proof
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {transactions.length === 0 && (
        <div className="p-20 text-center space-y-4 opacity-30">
          <i data-lucide="inbox" className="w-12 h-12 text-slate-600 mx-auto"></i>
          <p className="text-xs font-black uppercase tracking-widest text-slate-500">No autonomous records found in mesh</p>
        </div>
      )}
    </div>
  );
};

export default SettlementFeed;
