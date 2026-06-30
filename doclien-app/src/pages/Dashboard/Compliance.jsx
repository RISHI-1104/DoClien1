import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, FileDown, UserX, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_LOGS = [];

const MOCK_REQUESTS = [];

const Compliance = () => {
  const [logs] = useState(MOCK_LOGS);
  const [requests, setRequests] = useState(MOCK_REQUESTS);

  const handleGenerateReport = () => {
    toast.success('Compliance Report PDF generated successfully.');
  };

  const handleProcessDeletion = (id) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Completed' } : r));
    toast.success('Data deletion processed.');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed': return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 flex items-center gap-1 w-max"><CheckCircle size={12} /> {status}</span>;
      case 'Processing': return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700 flex items-center gap-1 w-max"><Clock size={12} className="animate-spin" /> {status}</span>;
      case 'Pending': return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700 flex items-center gap-1 w-max"><AlertTriangle size={12} /> {status}</span>;
      default: return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-black text-brand-navy tracking-tight flex items-center gap-2">
            <ShieldCheck size={28} className="text-brand-purple" /> Security & Compliance
          </h1>
          <p className="text-brand-charcoal/60 text-sm font-medium mt-1">Manage GDPR consent logs and data privacy requests.</p>
        </div>
        <button 
          onClick={handleGenerateReport}
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold bg-brand-navy text-white rounded-xl shadow-neu-dark hover:bg-brand-purple transition-all"
        >
          <FileDown size={16} /> Generate Report
        </button>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* GDPR Logs */}
        <div className="glass-panel overflow-hidden flex flex-col">
          <div className="p-6 border-b border-brand-charcoal/10 bg-white/30">
            <h3 className="font-bold text-brand-navy">GDPR Consent Logs</h3>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60">
                  <th className="px-6 py-4 font-semibold">User / IP</th>
                  <th className="px-6 py-4 font-semibold">Action</th>
                  <th className="px-6 py-4 font-semibold text-right">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-charcoal/10 text-sm">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-white/40 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-brand-navy">{log.user}</p>
                      <p className="text-xs text-brand-charcoal/50 font-mono mt-0.5">{log.ip}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${log.action === 'Consented' ? 'bg-green-50 text-green-600 border border-green-200' : 'bg-red-50 text-red-600 border border-red-200'}`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-brand-charcoal/80 font-medium">
                      {log.timestamp}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Data Deletion Requests */}
        <div className="glass-panel overflow-hidden flex flex-col">
          <div className="p-6 border-b border-brand-charcoal/10 bg-white/30 flex justify-between items-center">
            <h3 className="font-bold text-brand-navy flex items-center gap-2">
              <UserX size={18} className="text-brand-purple" /> Deletion Requests (Right to be Forgotten)
            </h3>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60">
                  <th className="px-6 py-4 font-semibold">User</th>
                  <th className="px-6 py-4 font-semibold">Timeline</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-charcoal/10 text-sm">
                {requests.map((req) => (
                  <tr key={req.id} className="hover:bg-white/40 transition-colors">
                    <td className="px-6 py-4 font-bold text-brand-navy">{req.user}</td>
                    <td className="px-6 py-4">
                      <p className="text-xs text-brand-charcoal/60">Requested: {req.requestDate}</p>
                      <p className="text-xs text-red-500 font-semibold mt-0.5">Deadline: {req.deadline}</p>
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(req.status)}</td>
                    <td className="px-6 py-4 text-right">
                      {req.status !== 'Completed' && (
                        <button 
                          onClick={() => handleProcessDeletion(req.id)}
                          className="px-3 py-1.5 rounded-lg text-xs font-bold border border-red-200 text-red-600 hover:bg-red-50 transition-colors"
                        >
                          Process
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Compliance;
