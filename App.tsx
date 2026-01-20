
import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import VarianceQueue from './components/VarianceQueue';
import VarianceDetail from './components/VarianceDetail';
import BulkImport from './components/BulkImport';
import { Variance } from './types';
import { MOCK_VARIANCES } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [variances] = useState<Variance[]>(MOCK_VARIANCES);
  const [selectedVariance, setSelectedVariance] = useState<Variance | null>(null);

  const renderContent = () => {
    if (selectedVariance) {
      return (
        <VarianceDetail 
          variance={selectedVariance} 
          onBack={() => setSelectedVariance(null)} 
        />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            variances={variances} 
            onSelectVariance={setSelectedVariance} 
          />
        );
      case 'queue':
        return (
          <VarianceQueue 
            variances={variances} 
            onSelectVariance={setSelectedVariance} 
          />
        );
      case 'import':
        return <BulkImport />;
      case 'settings':
        return (
          <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <div>
              <h2 className="text-3xl font-bold text-white tracking-tighter">System Configuration</h2>
              <p className="text-neutral-500 text-sm">Fine-tune detection engine and external integrations.</p>
            </div>
            <div className="bg-neutral-900 p-10 rounded-2xl border border-neutral-800 space-y-12">
              <section>
                <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-6">TMS Synchronization</h3>
                <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-white mb-1">LoadBoard Pro — API v2.4</p>
                    <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Active & Authenticated</p>
                  </div>
                  <button className="px-4 py-2 bg-neutral-800 text-white text-[10px] font-black uppercase tracking-widest rounded-lg border border-neutral-700">Re-Sync</button>
                </div>
              </section>
              <section>
                <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-6">Dispute Channel</h3>
                <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-white mb-1">M365 Shared Mailbox</p>
                    <p className="text-[10px] text-neutral-600 font-bold uppercase tracking-widest italic">recovery@disputepoint.ai</p>
                  </div>
                  <button className="px-4 py-2 bg-neutral-800 text-white text-[10px] font-black uppercase tracking-widest rounded-lg border border-neutral-700">Configure</button>
                </div>
              </section>
            </div>
          </div>
        );
      default:
        return <Dashboard variances={variances} onSelectVariance={setSelectedVariance} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
