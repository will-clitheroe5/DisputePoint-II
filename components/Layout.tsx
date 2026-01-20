
import React from 'react';
import { 
  LayoutDashboard, 
  ListOrdered, 
  Upload, 
  Settings, 
  Search,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'queue', label: 'Cases', icon: ListOrdered },
    { id: 'import', label: 'Bulk Import', icon: Upload },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-black border-r border-neutral-800 flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="bg-white p-1.5 rounded-lg">
            <CheckCircle2 className="w-6 h-6 text-black" />
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">DisputePoint</h1>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === item.id 
                  ? 'bg-neutral-800 text-white' 
                  : 'text-neutral-500 hover:bg-neutral-900 hover:text-neutral-200'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-neutral-800">
          <div className="flex items-center gap-3 px-4 py-2 bg-neutral-900 rounded-lg">
            <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center font-bold text-xs border border-neutral-700">
              JD
            </div>
            <div>
              <p className="text-xs font-semibold text-white">John Doe</p>
              <p className="text-[10px] text-neutral-500 uppercase font-bold tracking-widest">Broker Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden bg-black">
        <header className="h-16 bg-black border-b border-neutral-800 flex items-center justify-between px-8">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input 
              type="text" 
              placeholder="Search invoices, shippers..." 
              className="w-full pl-10 pr-4 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-sm text-white focus:outline-none focus:border-neutral-600 transition-colors"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-neutral-500 hover:bg-neutral-900 rounded-full transition-colors">
              <AlertCircle className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 border-2 border-black rounded-full"></span>
            </button>
            <button 
              onClick={() => setActiveTab('import')}
              className="px-4 py-2 bg-white text-black text-sm font-bold rounded-lg hover:bg-neutral-200 transition-colors"
            >
              Import Load
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
