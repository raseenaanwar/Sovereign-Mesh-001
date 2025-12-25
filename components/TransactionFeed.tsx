
import React from 'react';
import { Transaction } from '../types';

interface TransactionFeedProps {
  transactions: Transaction[];
}

const TransactionFeed: React.FC<TransactionFeedProps> = ({ transactions }) => {
  return (
    <div className="space-y-4">
      {transactions.map((tx) => (
        <div key={tx.id} className="group relative">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500/30 rounded-full group-hover:bg-emerald-500 transition-colors"></div>
          <div className="pl-4">
            <div className="flex justify-between items-start mb-1">
              <span className="text-[10px] font-bold text-slate-500 mono">{new Date(tx.timestamp).toLocaleTimeString()}</span>
              <span className="text-xs font-black text-emerald-400">{tx.amount} MNEE</span>
            </div>
            <p className="text-xs text-slate-300 font-medium mb-1">{tx.task}</p>
            <div className="flex items-center gap-2">
              <span className="text-[9px] text-slate-600 mono">{tx.from.slice(0, 10)}...</span>
              <i data-lucide="arrow-right" className="w-2 h-2 text-slate-700"></i>
              <span className="text-[9px] text-slate-600 mono">{tx.to.slice(0, 10)}...</span>
            </div>
            {tx.proofHash && (
              <div className="mt-2 flex items-center gap-1">
                <i data-lucide="check-circle" className="w-3 h-3 text-emerald-500"></i>
                <span className="text-[9px] text-emerald-600 font-bold uppercase tracking-wider">Proof Verified: {tx.proofHash.slice(0, 8)}</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionFeed;
