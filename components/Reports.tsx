
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { TrendingUp, Award, Clock, DollarSign } from 'lucide-react';

const recoveryByShipper = [
  { name: 'Global Logistics', recovered: 4500, pending: 1200 },
  { name: 'Aero Freight', recovered: 3200, pending: 800 },
  { name: 'Midwest Dist', recovered: 2800, pending: 1500 },
  { name: 'SupplyCo', recovered: 1900, pending: 400 },
  { name: 'FastTrack', recovered: 1200, pending: 1100 },
];

const confidenceOutcome = [
  { name: '90-100%', success: 94, total: 100 },
  { name: '75-89%', success: 42, total: 100 },
  { name: 'Below 75%', success: 8, total: 100 },
];

const COLORS = ['#2563eb', '#64748b', '#cbd5e1'];

const Reports: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Recovery Analytics</h2>
        <p className="text-slate-500">Analyze recovery performance and ROI across your brokerage.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recovery by Shipper */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Recovery by Key Shipper ($)</h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={recoveryByShipper} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={120} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Legend iconType="circle" />
                <Bar dataKey="recovered" name="Recovered" fill="#2563eb" radius={[0, 4, 4, 0]} />
                <Bar dataKey="pending" name="Pending" fill="#94a3b8" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Confidence Accuracy */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-2">Confidence Model Accuracy</h3>
          <p className="text-xs text-slate-500 mb-6">Percentage of successful recoveries per confidence band.</p>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={confidenceOutcome}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis hide domain={[0, 100]} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="success" name="Success Rate %" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={60} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ReportSummaryCard 
          icon={Award}
          title="Top Performer"
          value="Global Logistics"
          sub="94% Recovery Rate"
        />
        <ReportSummaryCard 
          icon={Clock}
          title="Avg. Days to Recovery"
          value="18.5 Days"
          sub="-2 days since last month"
        />
         <ReportSummaryCard 
          icon={DollarSign}
          title="System ROI (30d)"
          value="$14,250"
          sub="Recovered through DisputePoint"
        />
      </div>
    </div>
  );
};

const ReportSummaryCard = ({ icon: Icon, title, value, sub }: any) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
        <Icon className="w-5 h-5" />
      </div>
      <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">{title}</h4>
    </div>
    <p className="text-xl font-bold text-slate-900 mb-1">{value}</p>
    <p className="text-xs text-slate-500 font-medium">{sub}</p>
  </div>
);

export default Reports;
