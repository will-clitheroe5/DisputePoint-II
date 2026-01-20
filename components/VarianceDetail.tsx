
import React, { useState } from 'react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  Mail, 
  History,
  Info,
  ExternalLink,
  ShieldCheck,
  Send,
  Loader2,
  Copy
} from 'lucide-react';
import { Variance, ProofType, VarianceStatus } from '../types';
import { generateDisputeEmail } from '../services/geminiService';

interface VarianceDetailProps {
  variance: Variance;
  onBack: () => void;
}

const VarianceDetail: React.FC<VarianceDetailProps> = ({ variance, onBack }) => {
  const [activeTab, setActiveTab] = useState<'details' | 'email' | 'history'>('details');
  const [emailDraft, setEmailDraft] = useState<{ subject: string; body: string } | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleGenerateEmail = async () => {
    if (variance.confidence.totalConfidence < 90) return;
    setIsGenerating(true);
    const draft = await generateDisputeEmail(variance);
    setEmailDraft(draft);
    setIsGenerating(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-neutral-500 hover:text-white transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span className="text-xs font-black uppercase tracking-widest">Back to Cases</span>
      </button>

      <div className="flex flex-col md:flex-row justify-between items-start gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-4xl font-bold text-white tracking-tighter">{variance.invoiceNumber}</h2>
            <span className={`px-2 py-0.5 rounded border text-[9px] font-black uppercase tracking-widest ${
              variance.status === VarianceStatus.SHORT_PAID ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' : 'bg-white/10 text-white border-white/20'
            }`}>
              {variance.status}
            </span>
          </div>
          <p className="text-neutral-500 text-lg font-medium tracking-tight">{variance.shipperName}</p>
        </div>
        <div className="text-left md:text-right">
          <p className="text-neutral-600 text-[10px] font-black uppercase tracking-widest mb-1">Uncollected Balance</p>
          <p className="text-4xl font-bold text-white tracking-tighter">${variance.varianceAmount.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="flex bg-neutral-900 border border-neutral-800 rounded-lg p-1 w-fit">
            {[
              { id: 'details', label: 'Analysis', icon: Info },
              { id: 'email', label: 'Dispute', icon: Mail },
              { id: 'history', label: 'History', icon: History },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-2.5 text-[10px] font-black uppercase tracking-widest rounded transition-all ${
                  activeTab === tab.id 
                    ? 'bg-white text-black' 
                    : 'text-neutral-500 hover:text-white'
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-2xl">
            {activeTab === 'details' && (
              <div className="p-8 space-y-12">
                <section>
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-xs font-black uppercase tracking-widest text-neutral-400">Confidence Model Breakdown</h3>
                    <div className="flex items-center gap-2 text-emerald-500 text-[10px] font-black uppercase tracking-widest">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified Case
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
                    <ScoreItem label="Evidence Strength" score={variance.confidence.proofScore} max={40} />
                    <ScoreItem label="Policy Matching" score={variance.confidence.ruleScore} max={25} />
                    <ScoreItem label="Legal Precedent" score={variance.confidence.contractScore} max={15} />
                    <ScoreItem label="Payer History" score={variance.confidence.historyScore} max={10} />
                    <ScoreItem label="Aging Priority" score={variance.confidence.timeScore} max={10} />
                    <div className="pt-8 mt-4 border-t border-neutral-800 flex justify-between items-center md:col-span-2">
                      <span className="text-sm font-black uppercase tracking-widest text-neutral-500">Aggregate Probability</span>
                      <span className="text-3xl font-bold text-white">{variance.confidence.totalConfidence}%</span>
                    </div>
                  </div>
                </section>

                <hr className="border-neutral-800" />

                <section>
                  <h3 className="text-xs font-black uppercase tracking-widest text-neutral-400 mb-8">Proof Inventory</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {Object.values(ProofType).map((type) => {
                      const proof = variance.proofs.find(p => p.type === type);
                      return (
                        <div key={type} className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                          proof?.present ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-neutral-800 bg-neutral-900/50'
                        }`}>
                          <div className="flex items-center gap-4">
                            {proof?.present ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            ) : (
                              <XCircle className="w-4 h-4 text-neutral-700" />
                            )}
                            <span className={`text-[11px] font-bold tracking-tight ${proof?.present ? 'text-emerald-500' : 'text-neutral-600'}`}>
                              {type}
                            </span>
                          </div>
                          {proof?.present && (
                            <ExternalLink className="w-3.5 h-3.5 text-neutral-600 cursor-pointer hover:text-white" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            )}

            {activeTab === 'email' && (
              <div className="p-8 space-y-6">
                {variance.confidence.totalConfidence < 90 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center max-w-sm mx-auto">
                    <ShieldCheck className="w-12 h-12 text-neutral-800 mb-6" />
                    <h3 className="text-sm font-black uppercase tracking-widest text-white mb-2">Manual Review Required</h3>
                    <p className="text-neutral-500 text-xs font-medium leading-relaxed">
                      AI drafting is limited to cases with <span className="text-white">90%+ confidence</span> to maintain network authority. 
                      Current probability: {variance.confidence.totalConfidence}%.
                    </p>
                  </div>
                ) : !emailDraft ? (
                  <div className="flex flex-col items-center justify-center py-24">
                    {isGenerating ? (
                      <div className="flex flex-col items-center gap-4">
                        <Loader2 className="w-10 h-10 text-white animate-spin" />
                        <p className="text-[10px] font-black uppercase tracking-widest text-neutral-500">Synthesizing Case File...</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Mail className="w-12 h-12 text-neutral-800 mx-auto mb-6" />
                        <h3 className="text-sm font-black uppercase tracking-widest text-white mb-6">Automated Dispute Draft</h3>
                        <button 
                          onClick={handleGenerateEmail}
                          className="px-8 py-3 bg-white text-black text-xs font-black uppercase tracking-widest rounded-lg hover:bg-neutral-200 transition-all flex items-center gap-3 mx-auto"
                        >
                          <Send className="w-3.5 h-3.5" />
                          Generate Draft
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="bg-neutral-950 p-4 rounded border border-neutral-800 flex justify-between items-center">
                      <div className="overflow-hidden">
                        <span className="text-[9px] font-black text-neutral-600 uppercase tracking-widest">Dispute Subject</span>
                        <p className="text-xs font-bold text-white truncate">{emailDraft.subject}</p>
                      </div>
                      <button onClick={() => copyToClipboard(emailDraft.subject)} className="p-2 text-neutral-600 hover:text-white"><Copy className="w-4 h-4" /></button>
                    </div>
                    <textarea 
                      className="w-full h-96 p-6 bg-neutral-950 border border-neutral-800 rounded text-xs font-medium text-neutral-300 focus:outline-none focus:border-neutral-600 font-mono leading-relaxed"
                      value={emailDraft.body}
                      onChange={(e) => setEmailDraft({...emailDraft, body: e.target.value})}
                    />
                    <div className="flex justify-end gap-4 pt-4 border-t border-neutral-800">
                      <button 
                        onClick={() => setEmailDraft(null)}
                        className="text-[10px] font-black uppercase tracking-widest text-neutral-600 hover:text-white transition-colors"
                      >
                        Reset Draft
                      </button>
                      <button className="px-8 py-2.5 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded hover:bg-emerald-500 shadow-xl shadow-emerald-900/10">
                        Dispatch Dispute
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'history' && (
              <div className="p-8">
                <div className="space-y-8">
                  <TimelineItem date="Oct 24, 2:15 PM" user="System" action="Confidence Recalculated" detail="Added POD artifact" />
                  <TimelineItem date="Oct 22, 9:00 AM" user="Engine" action="Variance Detected" detail="Short-pay identified on INV-2023-001" />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-xl">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-8">Ledger Reconciliation</h3>
            <div className="space-y-4">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-neutral-500">Invoiced</span>
                <span className="text-white">${variance.invoiceAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs font-bold">
                <span className="text-neutral-500">Remitted</span>
                <span className="text-white">(${variance.paidAmount.toFixed(2)})</span>
              </div>
              <div className="pt-6 border-t border-neutral-800 flex justify-between items-end">
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Delta</span>
                <span className="text-3xl font-bold text-emerald-500">${variance.varianceAmount.toFixed(2)}</span>
              </div>
            </div>
            <button className="w-full mt-10 py-3 bg-neutral-800 text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-neutral-700 transition-colors border border-neutral-700">
              Apply Credit
            </button>
          </div>

          <div className="bg-neutral-900/30 border border-neutral-800 p-8 rounded-xl">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-600 mb-6">Metadata</h3>
            <div className="space-y-6">
              <div>
                <label className="text-[9px] font-black text-neutral-700 uppercase tracking-widest block mb-1">Load Reason</label>
                <p className="text-xs font-bold text-neutral-400">{variance.disputeReason}</p>
              </div>
              <div>
                <label className="text-[9px] font-black text-neutral-700 uppercase tracking-widest block mb-1">Detection Date</label>
                <p className="text-xs font-bold text-neutral-400">{variance.createdAt}</p>
              </div>
              <div>
                <label className="text-[9px] font-black text-neutral-700 uppercase tracking-widest block mb-1">Assigned Agent</label>
                <div className="flex items-center gap-3 mt-1.5">
                  <div className="w-6 h-6 rounded-full bg-neutral-800 flex items-center justify-center text-[9px] font-black border border-neutral-700">AM</div>
                  <p className="text-xs font-bold text-neutral-400">Alice Miller</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ScoreItem = ({ label, score, max }: { label: string; score: number; max: number }) => {
  const percent = (score / max) * 100;
  return (
    <div className="space-y-3">
      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
        <span className="text-neutral-600">{label}</span>
        <span className="text-white">{score}/{max}</span>
      </div>
      <div className="h-1 w-full bg-neutral-950 rounded-full overflow-hidden">
        <div 
          className="h-full rounded-full transition-all duration-700 bg-white" 
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};

const TimelineItem = ({ date, user, action, detail }: any) => (
  <div className="flex gap-6">
    <div className="mt-1.5 flex flex-col items-center">
      <div className="w-2 h-2 rounded-full bg-white ring-4 ring-neutral-900"></div>
      <div className="w-px flex-1 bg-neutral-800 my-2"></div>
    </div>
    <div className="pb-8">
      <div className="flex items-center gap-3 mb-1">
        <span className="text-[11px] font-black uppercase tracking-widest text-white">{action}</span>
        <span className="text-[10px] font-bold text-neutral-700 tracking-tighter">{date}</span>
      </div>
      <p className="text-[11px] text-neutral-500 font-medium">Verified by <span className="text-neutral-300">{user}</span> — {detail}</p>
    </div>
  </div>
);

export default VarianceDetail;
