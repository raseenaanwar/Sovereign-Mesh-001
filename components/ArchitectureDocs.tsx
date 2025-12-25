
import React from 'react';

const ArchitectureDocs: React.FC = () => {
  const toolSchema = {
    name: "execute_mnee_settlement",
    description: "Autonomously locks MNEE in an escrow for a service provider based on natural language intent.",
    parameters: {
      type: "OBJECT",
      properties: {
        recipient: { type: "STRING", description: "The wallet address of the AI Provider Agent." },
        amount: { type: "NUMBER", description: "The amount of MNEE stablecoins to transact." },
        reference_id: { type: "STRING", description: "A unique string for the transaction." }
      },
      required: ["recipient", "amount", "reference_id"]
    }
  };

  const backendLogic = `// Huang-Speed Mesh Listener (Ethers.js)
const mnee = new ethers.Contract(MNEE_ADDRESS, MNEE_ABI, wallet);
const escrow = new ethers.Contract(ESCROW_CONTRACT, ESCROW_ABI, wallet);

// Autonomous Execution Bridge
async function executeAgentPayment(to, amount, taskHash) {
    const value = ethers.utils.parseUnits(amount.toString(), 18);
    
    // Step 1: Approval for Non-Custodial Lock
    await (await mnee.approve(ESCROW_CONTRACT, value)).wait();
    
    // Step 2: Programmatic Escrow Initiation
    const tx = await escrow.initiate(to, value, taskHash, 86400);
    return await tx.wait();
}`;

  return (
    <div className="space-y-12 pb-20 animate-in fade-in duration-700">
      {/* Visionary Section */}
      <section className="bg-emerald-500/5 border border-emerald-500/20 p-10 rounded-[2.5rem] relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <i data-lucide="award" className="w-48 h-48 text-emerald-500"></i>
        </div>
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-4 mb-6">
            <span className="px-4 py-1.5 bg-emerald-500 text-slate-950 text-[10px] font-black uppercase tracking-[0.2em] rounded-full">Vision Paper v1.0</span>
            <span className="text-emerald-500 text-[10px] font-bold uppercase tracking-widest">Huang-Musk Compliant</span>
          </div>
          <h2 className="text-4xl font-black text-white mb-8 leading-tight">Economic Coordination: <br/><span className="text-emerald-500">The AI Liquidity Layer</span></h2>
          <p className="text-xl text-emerald-100/80 leading-relaxed font-medium italic mb-10 border-l-4 border-emerald-500 pl-8">
            "The MNEE Autonomous Supply Mesh (ASM) solves the liquidity fragmentation crisis by transforming money into a programmable protocol rather than a manual process. By eliminating 100% of human invoice-processing overhead, we enable AI agents to negotiate and settle multi-million dollar tasks in milliseconds."
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Manual Overhead', val: '0%', icon: 'user-minus' },
              { label: 'Settlement Speed', val: '< 12s', icon: 'zap' },
              { label: 'Fiduciary Logic', val: 'Agentic', icon: 'brain' },
              { label: 'Currency', val: 'USD-MNEE', icon: 'dollar-sign' }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col">
                <div className="flex items-center gap-2 mb-1">
                  <i data-lucide={stat.icon} className="w-3 h-3 text-emerald-500"></i>
                  <span className="text-[10px] font-black text-emerald-500/60 uppercase tracking-widest">{stat.label}</span>
                </div>
                <span className="text-2xl font-black text-white">{stat.val}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Task 2: Function Calling Schema */}
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-bold flex items-center gap-3 text-white">
              <div className="p-2 bg-emerald-500/10 rounded-lg">
                <i data-lucide="code" className="w-5 h-5 text-emerald-500"></i>
              </div>
              Nervous System (Gemini Schema)
            </h3>
            <span className="text-[10px] font-bold text-slate-500 uppercase">JSON-RPC / TOOL</span>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl rounded-full"></div>
            <pre className="text-xs mono text-emerald-400 leading-relaxed group-hover:text-emerald-300 transition-colors">
              <code>{JSON.stringify(toolSchema, null, 2)}</code>
            </pre>
          </div>
        </div>

        {/* Task 3: Backend Logic */}
        <div className="space-y-4">
           <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-bold flex items-center gap-3 text-white">
              <div className="p-2 bg-emerald-500/10 rounded-lg">
                <i data-lucide="cpu" className="w-5 h-5 text-emerald-500"></i>
              </div>
              Huang-Speed Execution (Node)
            </h3>
            <span className="text-[10px] font-bold text-slate-500 uppercase">Ethers.js v6</span>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl overflow-hidden relative group">
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/5 blur-3xl rounded-full"></div>
            <pre className="text-xs mono text-slate-400 leading-relaxed overflow-x-auto group-hover:text-slate-300 transition-colors">
              <code>{backendLogic}</code>
            </pre>
          </div>
        </div>
      </div>
      
      {/* Implementation Note */}
      <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-3xl text-center">
        <p className="text-sm text-slate-500 italic">
          "The ASM architecture is designed for massive parallelism. In a production environment, thousands of these negotiation instances occur simultaneously, creating a self-balancing resource market managed entirely by programmatic value flows."
        </p>
      </div>
    </div>
  );
};

export default ArchitectureDocs;
