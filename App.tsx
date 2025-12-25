
import React, { useState, useEffect } from 'react';
import { INITIAL_AGENTS, MOCK_TRANSACTIONS } from './constants';
import { Agent, Transaction, AgentStatus } from './types';
import NegotiationHub from './components/NegotiationHub';
import SettlementFeed from './components/SettlementFeed';
import FlowVisualization from './components/FlowVisualization';
import TreasuryHeader from './components/TreasuryHeader';
import ContractViewer from './components/ContractViewer';
import ArchitectureDocs from './components/ArchitectureDocs';

const App: React.FC = () => {
  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'contracts' | 'architecture'>('dashboard');
  const [lastUpdated, setLastUpdated] = useState<string>(new Date().toLocaleTimeString());
  const [activeIntent, setActiveIntent] = useState<{ amount: number; recipient: string } | null>(null);

  useEffect(() => {
    if ((window as any).lucide) {
      (window as any).lucide.createIcons();
    }
  }, [activeTab, agents, transactions]);

  const handleSettlementIntent = (amount: number, recipient: string) => {
    // Prevent duplicate pending intents for the exact same parameters in a short window
    const exists = transactions.some(tx => tx.status === 'PENDING' && tx.amount === amount && tx.to === recipient);
    if (exists) return;

    const pendingTx: Transaction = {
      id: `intent-${Date.now()}`,
      from: agents[0].wallet,
      to: recipient,
      amount: amount,
      status: 'PENDING',
      timestamp: new Date().toISOString(),
      task: `Awaiting Verification: Sovereign Node 001 authorized ${amount} MNEE`,
      network: 'WhatsOnChain Explorer API'
    };

    setTransactions([pendingTx, ...transactions]);
    setActiveIntent({ amount, recipient });
  };

  const handleSettlementFinalized = (amount: number, txid?: string) => {
    if (!txid) return; 

    setTransactions(prev => prev.map(tx => {
      // Find the most recent pending transaction for this intent to update it
      if (tx.status === 'PENDING' && tx.amount === amount) {
        return {
          ...tx,
          status: 'RELEASED',
          proofHash: txid,
          task: `Verified Settlement: Sovereign Node 001 confirmed ${amount} MNEE`
        };
      }
      return tx;
    }));

    setLastUpdated(new Date().toLocaleTimeString());
    setActiveIntent(null); // Clear intent on finalization
    
    // Only subtract balance on final verification
    setAgents(prev => prev.map(a => {
      if (a.id === agents[0].id) {
        return { 
          ...a, 
          balance: a.balance - amount,
        };
      }
      return a;
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#020617] text-slate-200 selection:bg-emerald-500/30">
      <header className="border-b border-emerald-500/10 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4 group cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.1)] group-hover:border-emerald-500/50 transition-all">
              <i data-lucide="shield-check" className="w-6 h-6 text-emerald-500"></i>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tighter text-white leading-none">SOVEREIGN AGENT 001</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-emerald-500/60 font-black">Autonomous Treasury Node</span>
            </div>
          </div>
          
          <nav className="flex items-center gap-1 bg-slate-900/50 p-1 rounded-xl border border-slate-800">
            {(['dashboard', 'architecture', 'contracts'] as const).map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)} 
                className={`text-[10px] uppercase tracking-[0.2em] font-black transition-all px-6 py-2 rounded-lg ${activeTab === tab ? 'text-emerald-400 bg-emerald-400/10 shadow-inner' : 'text-slate-500 hover:text-white hover:bg-slate-800'}`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full">
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in duration-1000">
            <TreasuryHeader balance={agents[0].balance} lastUpdated={lastUpdated} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-8">
                <div className="bg-slate-900/40 border border-emerald-500/10 rounded-3xl overflow-hidden shadow-2xl">
                  <div className="px-6 py-4 border-b border-emerald-500/10 bg-emerald-500/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <i data-lucide="terminal" className="w-4 h-4 text-emerald-500"></i>
                      <h2 className="text-xs font-black uppercase tracking-widest text-emerald-400">Negotiation & Verification Console</h2>
                    </div>
                  </div>
                  <NegotiationHub 
                    consumer={agents[0]} 
                    provider={agents[1]} 
                    onNegotiationComplete={handleSettlementFinalized} 
                    onIntent={handleSettlementIntent}
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 px-2">
                    <i data-lucide="history" className="w-5 h-5 text-emerald-500"></i>
                    <h2 className="text-lg font-black text-white tracking-tight">Verified Settlement History</h2>
                  </div>
                  <SettlementFeed transactions={transactions} />
                </div>
              </div>

              <div className="lg:col-span-4 space-y-8">
                <FlowVisualization transactions={transactions} activeIntent={activeIntent} />
                <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-3xl space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-widest text-slate-500">Economic Guardrails</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-500">MIN_THRESHOLD</span>
                      <span className="text-emerald-500">1.00 MNEE</span>
                    </div>
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-500">MAX_SETTLEMENT</span>
                      <span className="text-emerald-500">50.00 MNEE</span>
                    </div>
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-500">AUTO_VERIFY</span>
                      <span className="text-emerald-500">ENABLED</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'architecture' && <ArchitectureDocs />}
        {activeTab === 'contracts' && (
          <div className="max-w-4xl mx-auto py-4">
            <ContractViewer />
          </div>
        )}
      </main>

      <footer className="border-t border-slate-900 bg-slate-950/50 p-8 text-center">
        <div className="max-w-4xl mx-auto opacity-40 hover:opacity-100 transition-opacity">
          <p className="text-[10px] text-slate-600 leading-relaxed uppercase tracking-[0.4em] font-black italic">
            "Deterministic Financial Sovereignty for Intelligent Entities"
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
