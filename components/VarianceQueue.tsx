
import React, { useState } from 'react';
import { 
  ChevronRight,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  Clock
} from 'lucide-react';
import { Variance, VarianceStatus } from '../types';

interface VarianceQueueProps {
  variances: Variance[];
  onSelectVariance: (v: Variance) => void;
}

const VarianceQueue: React.FC<VarianceQueueProps> = ({ variances, onSelectVariance }) => {
  const [filter, setFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  const filteredVariances = variances.filter(v => {
    if (filter === 'all') return true;
    if (filter === 'high') return v.confidence.totalConfidence >= 90;
    if (filter === 'medium') return v.confidence.totalConfidence >= 75 && v.confidence.totalConfidence < 90;
    if (filter === 'low') return v.confidence.totalConfidence < 75;
    return true;
  });

  const getStatusBadge = (status: VarianceStatus) => {
    const styles = {
      [VarianceStatus.SHORT_PAID]: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
      [VarianceStatus.UNPAID]: 'bg-red-500/10 text-red-500 border-red-500/20',
      [VarianceStatus.PAID]: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
      [VarianceStatus.RECOVERED]: 'bg-white/10 text-white border-white/20',
      [VarianceStatus.ARCHIVED]: 'bg-neutral-800 text-neutral-500 border-neutral-700',
    };
    return (
      <span className={`px-2 py-0.5 rounded border text-[9px] font-black uppercase tracking-widest ${styles[status]}`}>
        {status}
      </span>
    );
  };

  const getConfidenceInfo = (score: number) => {
    if (score >= 90) return { icon: ShieldCheck, color: 'text-emerald-500', bg: 'bg-emerald-500/10', label: 'Actionable' };
    if (score >= 75) return { icon: ShieldAlert, color: 'text-yellow-500', bg: 'bg-yellow-500/10', label: 'Review' };
    return { icon: ShieldX, color: 'text-neutral-600', bg: 'bg-neutral-900', label: 'Low Chance' };
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Cases</h2>
          <p className="text-neutral-500 text-sm">Monitor detected discrepancies and recovery probability.</p>
        </div>
        
        <div className="flex bg-neutral-900 border border-neutral-800 rounded-lg p-1">
          <button 
            onClick={() => setFilter('all')}
            className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded transition-all ${filter === 'all' ? 'bg-white text-black' : 'text-neutral-500 hover:text-white'}`}
          >
            All
          </button>
          <button 
            onClick={() => setFilter('high')}
            className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded transition-all ${filter === 'high' ? 'bg-emerald-500 text-black' : 'text-neutral-500 hover:text-emerald-500'}`}
          >
            Actionable
          </button>
          <button 
            onClick={() => setFilter('medium')}
            className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded transition-all ${filter === 'medium' ? 'bg-yellow-500 text-black' : 'text-neutral-500 hover:text-yellow-500'}`}
          >
            Review
          </button>
        </div>
      </div>

      <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-neutral-900/50 border-b border-neutral-800">
              <th className="px-6 py-4 text-[10px] font-black text-neutral-500 uppercase tracking-widest">Entity</th>
              <th className="px-6 py-4 text-[10px] font-black text-neutral-500 uppercase tracking-widest">Variance</th>
              <th className="px-6 py-4 text-[10px] font-black text-neutral-500 uppercase tracking-widest">Confidence</th>
              <th className="px-6 py-4 text-[10px] font-black text-neutral-500 uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-[10px] font-black text-neutral-500 uppercase tracking-widest">Timeline</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800/50">
            {filteredVariances.map((v) => {
              const conf = getConfidenceInfo(v.confidence.totalConfidence);
              return (
                <tr 
                  key={v.id} 
                  className="hover:bg-neutral-800/30 cursor-pointer group transition-colors"
                  onClick={() => onSelectVariance(v)}
                >
                  <td className="px-6 py-5">
                    <div className="font-bold text-white text-sm group-hover:text-white transition-colors">{v.invoiceNumber}</div>
                    <div className="text-[10px] font-bold text-neutral-600 uppercase tracking-tighter mt-0.5">{v.shipperName}</div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="text-sm font-bold text-white">${v.varianceAmount.toLocaleString()}</div>
                    <div className="text-[10px] text-neutral-600 font-bold uppercase tracking-widest">Deficit</div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className={`p-1.5 rounded-full ${conf.bg} border border-white/5`}>
                        <conf.icon className={`w-3.5 h-3.5 ${conf.color}`} />
                      </div>
                      <div>
                        <div className={`text-sm font-bold ${conf.color}`}>{v.confidence.totalConfidence}%</div>
                        <div className="text-[10px] text-neutral-600 font-bold uppercase tracking-widest leading-none">{conf.label}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    {getStatusBadge(v.status)}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 text-[11px] text-neutral-400 font-bold">
                      <Clock className="w-3.5 h-3.5 text-neutral-700" />
                      {v.nextActionDate}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <ChevronRight className="w-5 h-5 text-neutral-700 group-hover:text-white transition-all transform group-hover:translate-x-1" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filteredVariances.length === 0 && (
          <div className="py-24 text-center">
            <ShieldX className="w-12 h-12 text-neutral-800 mx-auto mb-4" />
            <p className="text-xs font-black uppercase tracking-widest text-neutral-600">Zero matches found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VarianceQueue;
