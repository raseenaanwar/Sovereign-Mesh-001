
import React, { useState, useRef, useEffect } from 'react';
import { conductNegotiation, AgentResponse } from '../services/geminiService';
import { Agent, ChatMessage } from '../types';

interface NegotiationHubProps {
  consumer: Agent;
  provider: Agent;
  onNegotiationComplete: (price: number, txid?: string) => void;
  onIntent?: (amount: number, recipient: string) => void;
}

const NegotiationHub: React.FC<NegotiationHubProps> = ({ consumer, provider, onNegotiationComplete, onIntent }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isProcessing]);

  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsProcessing(true);

    const history = [...messages, userMessage].map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    try {
      const response: AgentResponse = await conductNegotiation(history, {
        name: provider.name,
        wallet: provider.wallet,
        basePrice: 1.5,
        agentBalance: consumer.balance
      });

      // Parse Metadata for Treasury Sync
      const metadataMatch = response.text.match(/<!-- AGENT_METADATA: (.*) -->/);
      if (metadataMatch) {
        try {
          const meta = JSON.parse(metadataMatch[1]);
          
          // Phase 1: Authorization Intent
          if (meta.action === 'AUTHORIZE' && meta.amount && onIntent) {
            onIntent(meta.amount, provider.wallet);
          }

          // Phase 2: Completion
          if (meta.action === 'VERIFY' || (meta.status === 'SUCCESS' && meta.txid)) {
            onNegotiationComplete(meta.amount || 0, meta.txid);
          }
        } catch (e) {
          console.error("Metadata Sync Error", e);
        }
      }

      setMessages(prev => [...prev, { role: 'model', text: response.text }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'model', text: "❌ CRITICAL_SYSTEM_ERROR: Sovereign Node 001 is unresponsive. Attempting reconnect..." }]);
    } finally {
      setIsProcessing(false);
    }
  };

  const renderMessagePart = (line: string, index: number) => {
    // Phase 1 Header
    if (line.includes('🟢 MNEE_CLI_SETTLEMENT_LOG')) {
      return (
        <div key={index} className="flex items-center gap-2 mt-4 mb-2 text-emerald-400 font-black tracking-widest text-[10px] border-b border-emerald-500/20 pb-1 animate-pulse uppercase">
          <i data-lucide="activity" className="w-3 h-3"></i>
          {line.replace(/---/g, '').trim()}
        </div>
      );
    }
    // Phase 2 Header
    if (line.includes('🔵 SETTLED_AND_VERIFIED')) {
      return (
        <div key={index} className="flex items-center gap-2 mt-4 mb-2 text-blue-400 font-black tracking-widest text-[10px] border-b border-blue-500/20 pb-1 uppercase">
          <i data-lucide="check-circle" className="w-3 h-3"></i>
          {line.replace(/---/g, '').trim()}
        </div>
      );
    }
    // Protocol Lock Warning
    if (line.includes('⚠️ PROTOCOL_LOCK')) {
      return (
        <div key={index} className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl my-4 text-red-400 font-bold text-[10px] flex items-start gap-3 animate-in slide-in-from-left-2">
           <i data-lucide="alert-octagon" className="w-4 h-4 shrink-0 mt-0.5"></i>
           <div>
              <p className="uppercase tracking-widest mb-1">Security Alert: Idempotency Lock</p>
              <p className="font-medium text-slate-400 normal-case leading-relaxed">{line.replace('⚠️ PROTOCOL_LOCK:', '').trim()}</p>
           </div>
        </div>
      );
    }
    // Executable Commands
    if (line.includes('mnee transfer') || line.startsWith('`mnee')) {
      const cmd = line.replace(/[`']/g, '').trim();
      return (
        <div key={index} className="my-3 group relative">
          <div className="absolute -inset-1 bg-emerald-500/10 rounded-lg blur opacity-25"></div>
          <div className="relative bg-black/40 p-4 rounded-xl border border-emerald-500/30 font-mono text-emerald-400 text-[11px] shadow-2xl flex justify-between items-center group-hover:border-emerald-500 transition-all">
            <code className="truncate mr-2">{cmd}</code>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(cmd);
                alert("CLI Command Copied to Clipboard");
              }}
              className="p-1.5 hover:bg-emerald-500/20 rounded-md transition-colors"
            >
              <i data-lucide="copy" className="w-3 h-3"></i>
            </button>
          </div>
        </div>
      );
    }
    // Chain Proofs
    if (line.includes('https://whatsonchain.com/tx/')) {
      const urlMatch = line.match(/https:\/\/whatsonchain\.com\/tx\/\S+/);
      const url = urlMatch ? urlMatch[0].replace(/[()]/g, '') : '';
      return (
        <a key={index} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl hover:bg-blue-500/20 transition-all text-[10px] font-black uppercase tracking-wider my-3 group">
          <i data-lucide="external-link" className="w-3 h-3 group-hover:scale-110 transition-transform"></i>
          Audit On-Chain Proof
        </a>
      );
    }
    
    if (line.includes('<!-- AGENT_METADATA')) return null;

    return <div key={index} className="mb-1 leading-relaxed">{line}</div>;
  };

  const renderMessageContent = (text: string) => {
    if (!text) return <span className="text-slate-500 italic">No output generated.</span>;
    const lines = text.split('\n');
    return lines.map((line, i) => renderMessagePart(line, i));
  };

  useEffect(() => {
    if ((window as any).lucide) (window as any).lucide.createIcons();
  }, [messages, isProcessing]);

  return (
    <div className="bg-slate-900 flex flex-col h-[550px] border border-slate-800 rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.4)]">
      {/* Node Monitor Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-500/10 rounded-lg flex items-center justify-center border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
            <i data-lucide="cpu" className="w-4 h-4 text-emerald-500"></i>
          </div>
          <div>
            <h3 className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-500/60 leading-none mb-1">Node Activity</h3>
            <p className="text-xs font-black text-white">SOVEREIGN_AGENT_001</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-black/40 rounded-full border border-slate-800">
           <div className={`w-1.5 h-1.5 rounded-full ${isProcessing ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`}></div>
           <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Logic_Sync</span>
        </div>
      </div>

      {/* Terminal View */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center opacity-20 text-center grayscale">
            <div className="p-5 bg-slate-800 rounded-full mb-4 border border-slate-700">
              <i data-lucide="shield" className="w-8 h-8 text-slate-400"></i>
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Standby for Authorization Request</p>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
            <div className={`max-w-[85%] p-4 rounded-2xl shadow-2xl ${
              m.role === 'user' 
                ? 'bg-emerald-600 text-white rounded-tr-none border border-emerald-500/20 shadow-emerald-500/10' 
                : 'bg-slate-800/90 text-slate-200 rounded-tl-none border border-slate-700 backdrop-blur-md'
            }`}>
              <div className={`text-[12px] font-medium leading-relaxed ${m.role === 'model' ? 'mono' : ''}`}>
                {m.role === 'model' ? renderMessageContent(m.text) : m.text}
              </div>
            </div>
          </div>
        ))}
        {isProcessing && (
          <div className="flex gap-2 p-4 bg-slate-800/40 rounded-2xl w-fit border border-slate-700/50">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce"></div>
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
          </div>
        )}
      </div>

      {/* Controller Input */}
      <div className="p-5 bg-slate-950/90 border-t border-slate-800 backdrop-blur-xl">
        <div className="relative group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Execute protocol: Provide address or TX ID..."
            className="w-full bg-slate-900/60 border border-slate-800 rounded-2xl py-4 pl-6 pr-16 text-xs text-white focus:ring-1 focus:ring-emerald-500/40 outline-none transition-all placeholder:text-slate-700 font-mono group-hover:border-slate-700"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isProcessing}
            className="absolute right-2 top-2 p-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition-all disabled:opacity-20 shadow-lg shadow-emerald-500/10"
          >
            <i data-lucide="zap" className="w-4 h-4"></i>
          </button>
        </div>
        <div className="mt-3 flex justify-between px-2">
           <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Protocol: ASM_SOVEREIGN_v1.0.44</span>
           <span className="text-[8px] font-black text-emerald-500/20 uppercase tracking-widest">Mesh Controller Active</span>
        </div>
      </div>
    </div>
  );
};

export default NegotiationHub;
