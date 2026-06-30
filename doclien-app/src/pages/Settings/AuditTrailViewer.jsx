import React, { useState } from 'react';
import { Activity, Search, Filter, Download, User, Database, Settings } from 'lucide-react';

const MOCK_LOGS = [];

const moduleColors = {
  Settings: 'bg-gray-100 text-gray-700',
  Sales: 'bg-green-100 text-green-700',
  Automation: 'bg-brand-purple/10 text-brand-purple',
  Customers: 'bg-blue-100 text-blue-700',
  Finance: 'bg-orange-100 text-orange-700',
};

const moduleIcons = {
  Settings: <Settings size={14}/>,
  Sales: <Activity size={14}/>,
  Automation: <Database size={14}/>,
  Customers: <User size={14}/>,
  Finance: <Database size={14}/>,
};

const AuditTrailViewer = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Activity className="text-brand-purple" /> Audit Trail</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Immutable log of all user activities and system events.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-brand-navy rounded-lg shadow-sm font-bold hover:bg-gray-50 transition-all">
          <Download size={16} /> Export to CSV
        </button>
      </div>

      <div className="glass-panel shadow-neu-light overflow-hidden bg-white border border-gray-200 rounded-2xl">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search users, actions, or IP..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm font-semibold outline-none focus:border-brand-purple"
            />
          </div>
          <button className="p-2 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors flex items-center gap-2 text-sm font-bold">
            <Filter size={16}/> Filter Logs
          </button>
        </div>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-100 text-[10px] uppercase tracking-widest text-gray-500 font-bold bg-white">
              <th className="p-4 pl-6">Timestamp</th>
              <th className="p-4">User</th>
              <th className="p-4">Module</th>
              <th className="p-4">Action Details</th>
              <th className="p-4 pr-6">IP Address</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {MOCK_LOGS.map(log => (
              <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 pl-6 text-xs font-bold text-gray-500">{log.timestamp}</td>
                <td className="p-4 font-bold text-brand-navy">{log.user}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-md text-[10px] font-bold tracking-wider flex items-center gap-1 w-max ${moduleColors[log.module]}`}>
                    {moduleIcons[log.module]} {log.module}
                  </span>
                </td>
                <td className="p-4 font-semibold text-gray-700">{log.action}</td>
                <td className="p-4 pr-6 font-mono text-xs text-gray-500">{log.ip}</td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div className="p-4 border-t border-gray-100 bg-gray-50 text-center text-xs font-bold text-gray-500">
          Showing last 50 entries. Data is retained according to your Data Retention Policy.
        </div>
      </div>
    </div>
  );
};

export default AuditTrailViewer;
