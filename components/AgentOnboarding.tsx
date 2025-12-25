
import React, { useState } from 'react';
import { Agent, AgentStatus } from '../types';

interface OnboardingProps {
  onComplete: (agent: Partial<Agent>) => void;
  onClose: () => void;
}

const AgentOnboarding: React.FC<OnboardingProps> = ({ onComplete, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    budget: 1000,
    specialization: 'General Task Execution',
    oracleUrl: 'https://api.oracle.mnee/verify'
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = () => {
    onComplete({
      ...formData,
      type: 'CONSUMER',
      status: AgentStatus.IDLE,
      balance: formData.budget,
      wallet: `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`,
      negotiationHistory: []
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-bold text-white">Agent Onboarding</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-white">
            <i data-lucide="x" className="w-5 h-5"></i>
          </button>
        </div>

        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map(s => (
            <div key={s} className={`h-1 flex-1 rounded-full transition-colors ${step >= s ? 'bg-emerald-500' : 'bg-slate-800'}`} />
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-4 animate-in slide-in-from-right-4">
            <h3 className="text-lg font-semibold text-emerald-400">Identify your Agent</h3>
            <p className="text-sm text-slate-400">Give your agent a unique identifier in the mesh network.</p>
            <input
              type="text"
              placeholder="e.g. RenderCore Alpha"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:ring-1 focus:ring-emerald-500 outline-none"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-in slide-in-from-right-4">
            <h3 className="text-lg font-semibold text-emerald-400">Financial Mandate</h3>
            <p className="text-sm text-slate-400">Set the MNEE budget your agent is allowed to manage autonomously.</p>
            <div className="relative">
              <input
                type="number"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:ring-1 focus:ring-emerald-500 outline-none pr-16"
                value={formData.budget}
                onChange={e => setFormData({...formData, budget: Number(e.target.value)})}
              />
              <span className="absolute right-4 top-3.5 text-xs font-bold text-emerald-500">MNEE</span>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-in slide-in-from-right-4">
            <h3 className="text-lg font-semibold text-emerald-400">Verification Oracle</h3>
            <p className="text-sm text-slate-400">Link a 'Proof-of-Work' endpoint to ensure payment release logic.</p>
            <input
              type="text"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:ring-1 focus:ring-emerald-500 outline-none"
              value={formData.oracleUrl}
              onChange={e => setFormData({...formData, oracleUrl: e.target.value})}
            />
          </div>
        )}

        <div className="flex gap-3 mt-10">
          {step > 1 && (
            <button
              onClick={prevStep}
              className="flex-1 py-3 px-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold transition-all"
            >
              Back
            </button>
          )}
          <button
            onClick={step === 3 ? handleSubmit : nextStep}
            className="flex-[2] py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-semibold shadow-lg shadow-emerald-500/20 transition-all"
          >
            {step === 3 ? 'Deploy Agent' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AgentOnboarding;
