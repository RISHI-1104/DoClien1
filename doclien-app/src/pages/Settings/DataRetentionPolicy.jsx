import React, { useState } from 'react';
import { Database, ShieldCheck, Save, Trash2, Clock, AlertOctagon } from 'lucide-react';
import toast from 'react-hot-toast';

const POLICIES = [
  { id: 'p1', name: 'Audit Logs', current: 90, max: 365, description: 'Retain global activity logs and IP access history.' },
  { id: 'p2', name: 'Deleted Contacts', current: 30, max: 180, description: 'Soft-deleted customers and leads before permanent erasure.' },
  { id: 'p3', name: 'Old Invoices & Quotes', current: 1825, max: 3650, description: 'Financial documents (Default 5 years for tax compliance).' },
  { id: 'p4', name: 'Support Tickets', current: 365, max: 1095, description: 'Closed support requests and internal communication.' },
];

const DataRetentionPolicy = () => {
  const [policies, setPolicies] = useState(POLICIES);

  const handleSliderChange = (id, value) => {
    setPolicies(policies.map(p => p.id === id ? { ...p, current: parseInt(value) } : p));
  };

  const handleSave = () => {
    toast.success('Data retention policies updated successfully. Automated cleanup scheduled.');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Database className="text-brand-purple" /> Data Retention</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Configure auto-deletion rules to comply with GDPR and local laws.</p>
        </div>
        <button onClick={handleSave} className="flex items-center gap-2 px-6 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Save size={16} /> Save Policies
        </button>
      </div>

      <div className="glass-panel p-6 shadow-neu-light bg-gradient-to-r from-green-50 to-white flex items-start gap-4 border border-green-100">
        <div className="p-3 bg-green-100 text-green-600 rounded-full shrink-0"><ShieldCheck size={24}/></div>
        <div>
          <h3 className="font-bold text-brand-navy mb-1">GDPR & Compliance Status: Healthy</h3>
          <p className="text-sm text-gray-600 font-semibold mb-3">Your current retention limits are well within standard global compliance frameworks. Data older than the specified limits will be permanently deleted via an automated nightly cron job.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <Clock size={18} className="text-brand-purple"/>
          <h2 className="text-xl font-black text-brand-navy">Retention Configuration</h2>
        </div>

        <div className="divide-y divide-gray-100">
          {policies.map(policy => (
            <div key={policy.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-black text-brand-navy text-lg">{policy.name}</h3>
                  <p className="text-sm text-gray-500 font-semibold">{policy.description}</p>
                </div>
                <div className="bg-brand-purple/10 border border-brand-purple/20 px-4 py-2 rounded-xl text-center">
                  <p className="text-2xl font-black text-brand-purple">{policy.current}</p>
                  <p className="text-[10px] font-bold text-brand-purple uppercase tracking-widest">Days</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-gray-400">1 day</span>
                <input 
                  type="range" 
                  min="1" 
                  max={policy.max} 
                  value={policy.current}
                  onChange={(e) => handleSliderChange(policy.id, e.target.value)}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-purple"
                />
                <span className="text-xs font-bold text-gray-400">{policy.max} days</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-red-50 border border-red-200 rounded-2xl p-6 flex justify-between items-center">
        <div>
          <h3 className="font-black text-red-700 text-lg flex items-center gap-2"><AlertOctagon size={18}/> Danger Zone: Manual Purge</h3>
          <p className="text-sm text-red-600/80 font-semibold mt-1 max-w-xl">
            Execute an immediate hard-delete of all records that currently exceed the defined retention limits above. This action bypasses the nightly schedule and cannot be undone.
          </p>
        </div>
        <button onClick={() => confirm('Are you absolutely sure you want to permanently delete this data?')} className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl shadow font-black transition-colors flex items-center gap-2 shrink-0">
          <Trash2 size={18}/> Execute Purge Now
        </button>
      </div>
    </div>
  );
};

export default DataRetentionPolicy;
