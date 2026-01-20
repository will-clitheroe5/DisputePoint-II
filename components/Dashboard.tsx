
import React from 'react';
import { 
  TrendingUp, 
  Clock, 
  DollarSign, 
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { Variance, VarianceStatus } from '../types';

interface DashboardProps {
  variances: Variance[];
  onSelectVariance: (v: Variance) => void;
}

const data = [
  { name: 'Jan', amount: 45000 },
  { name: 'Feb', amount: 52000 },
  { name: 'Mar', amount: 48000 },
  { name: 'Apr', amount: 61000 },
  { name: 'May', amount: 55000 },
  { name: 'Jun', amount: 67000 },
];

const Dashboard: React.FC<DashboardProps> = ({ variances, onSelectVariance }) => {
  const stats = {
    recoverable: variances
      .filter(v => v.confidence.totalConfidence >= 90 && v.status === VarianceStatus.SHORT_PAID)
      .reduce((acc, curr) => acc + curr.varianceAmount, 0),
    pendingReview: variances
      .filter(v => v.confidence.totalConfidence >= 75 && v.confidence.totalConfidence < 90)
      .reduce((acc, curr) => acc + curr.varianceAmount, 0),
    recovered: variances
      .filter(v => v.status === VarianceStatus.RECOVERED)
      .reduce((acc, curr) => acc + curr.varianceAmount, 0),
    avgConfidence: variances.reduce((acc, curr) => acc + curr.confidence.totalConfidence, 0) / (variances.length || 1),
  };

  const highConfidenceList = variances
    .filter(v => v.confidence.totalConfidence >= 90 && v.status === VarianceStatus.SHORT_PAID)
    .sort((a, b) => b.varianceAmount - a.varianceAmount)
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Recovery Overview</h2>
        <p className="text-neutral-500 text-sm">System intelligence detecting and capturing variance leakage.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard 
          title="Recoverable Cash" 
          value={`$${stats.recoverable.toLocaleString()}`} 
          trend="+12.5%" 
          trendUp={true}
          icon={DollarSign}
          subtitle="≥ 90% Confidence"
          color="white"
        />
        <KpiCard 
          title="Under Review" 
          value={`$${stats.pendingReview.toLocaleString()}`} 
          trend="-2.1%" 
          trendUp={false}
          icon={Clock}
          subtitle="75-89% Confidence"
          color="white"
        />
        <KpiCard 
          title="Recovered" 
          value={`$${stats.recovered.toLocaleString()}`} 
          trend="+8.4%" 
          trendUp={true}
          icon={CheckCircle2}
          subtitle="All Time"
          color="white"
        />
        <KpiCard 
          title="Model Health" 
          value={`${stats.avgConfidence.toFixed(1)}%`} 
          trend="+1.2%" 
          trendUp={true}
          icon={TrendingUp}
          subtitle="Avg Confidence"
          color="white"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-neutral-900/50 p-6 rounded-xl border border-neutral-800">
          <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Recovery Pipeline</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffffff" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#262626" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#737373', fontSize: 10, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#737373', fontSize: 10, fontWeight: 700}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#171717', borderColor: '#262626', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="amount" stroke="#ffffff" fillOpacity={1} fill="url(#colorAmt)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-neutral-900/50 p-6 rounded-xl border border-neutral-800 flex flex-col">
          <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6">High Priority (90%+)</h3>
          <div className="flex-1 space-y-3">
            {highConfidenceList.map((v) => (
              <div 
                key={v.id} 
                onClick={() => onSelectVariance(v)}
                className="p-4 bg-neutral-900 border border-neutral-800 rounded-lg cursor-pointer hover:border-neutral-600 transition-all group"
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] font-bold text-neutral-500 group-hover:text-white transition-colors">{v.invoiceNumber}</span>
                  <span className="text-sm font-bold text-white">${v.varianceAmount.toLocaleString()}</span>
                </div>
                <p className="text-xs text-neutral-400 truncate">{v.shipperName}</p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex-1 bg-neutral-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-1 rounded-full" style={{ width: `${v.confidence.totalConfidence}%` }}></div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-500">{v.confidence.totalConfidence}%</span>
                </div>
              </div>
            ))}
            {highConfidenceList.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-neutral-600">
                <CheckCircle2 className="w-10 h-10 mb-2 opacity-20" />
                <p className="text-xs font-bold uppercase tracking-widest">Pipeline Empty</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const KpiCard = ({ title, value, trend, trendUp, icon: Icon, subtitle }: any) => {
  return (
    <div className="bg-neutral-900/50 p-6 rounded-xl border border-neutral-800">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 rounded-lg bg-neutral-800 text-white border border-neutral-700">
          <Icon className="w-5 h-5" />
        </div>
        <div className={`flex items-center gap-1 text-[10px] font-bold ${trendUp ? 'text-emerald-500' : 'text-red-500'}`}>
          {trend}
          {trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
        </div>
      </div>
      <h3 className="text-neutral-500 text-xs font-bold uppercase tracking-wider mb-1">{title}</h3>
      <p className="text-2xl font-bold text-white mb-1">{value}</p>
      <p className="text-[10px] text-neutral-600 font-bold uppercase tracking-widest">{subtitle}</p>
    </div>
  );
};

export default Dashboard;
