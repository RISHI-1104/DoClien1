import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserX, ShieldAlert, Check, X, Database } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_PREVIEW = [];

const DataAnonymizer = () => {
  const [selections, setSelections] = useState({ customers: false, leads: false, users: false });
  const [showModal, setShowModal] = useState(false);
  const [running, setRunning] = useState(false);

  const toggleSelection = (key) => {
    setSelections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAnonymize = () => {
    setRunning(true);
    // Simulate Firestore batch update
    setTimeout(() => {
      setRunning(false);
      setShowModal(false);
      setSelections({ customers: false, leads: false, users: false });
      toast.success('Selected collections have been anonymized successfully.');
    }, 3000);
  };

  const isAnySelected = Object.values(selections).some(v => v);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-black text-brand-navy tracking-tight flex items-center gap-2">
          <UserX size={28} className="text-red-500" /> Data Anonymizer Tool
        </h1>
        <p className="text-brand-charcoal/60 text-sm font-medium mt-1">Mask Personally Identifiable Information (PII) for compliance and safe testing.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Configuration Panel */}
        <div className="glass-panel p-6 flex flex-col h-full lg:col-span-1">
          <h3 className="font-bold text-brand-navy flex items-center gap-2 mb-6">
            <Database size={18} className="text-brand-purple" /> Target Collections
          </h3>
          <div className="space-y-4 flex-1">
            {[
              { id: 'customers', label: 'Customers Data', desc: 'Masks names, phones, emails, and addresses in the customers collection.' },
              { id: 'leads', label: 'Sales Leads Data', desc: 'Masks lead contact details and company names in the leads collection.' },
              { id: 'users', label: 'Internal Users Data', desc: 'Masks staff profiles, hiding personal emails and phone numbers.' }
            ].map(col => (
              <label key={col.id} className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${selections[col.id] ? 'border-brand-purple bg-brand-purple/5' : 'border-brand-charcoal/10 hover:border-brand-purple/30 bg-white/40'}`}>
                <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border transition-colors ${selections[col.id] ? 'bg-brand-purple border-brand-purple' : 'bg-white border-gray-300'}`}>
                  {selections[col.id] && <Check size={14} className="text-white" />}
                </div>
                <div>
                  <div className="font-bold text-brand-navy text-sm">{col.label}</div>
                  <div className="text-xs text-brand-charcoal/60 mt-1 leading-relaxed">{col.desc}</div>
                </div>
                <input type="checkbox" className="hidden" checked={selections[col.id]} onChange={() => toggleSelection(col.id)} />
              </label>
            ))}
          </div>

          <button 
            disabled={!isAnySelected}
            onClick={() => setShowModal(true)}
            className="mt-8 w-full py-3.5 rounded-xl text-sm font-bold bg-red-500 text-white shadow-neu-light hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
          >
            <ShieldAlert size={18} /> Run Anonymization
          </button>
        </div>

        {/* Preview Panel */}
        <div className="glass-panel overflow-hidden flex flex-col lg:col-span-2">
          <div className="p-6 border-b border-brand-charcoal/10 bg-white/30">
            <h3 className="font-bold text-brand-navy">Anonymization Preview</h3>
            <p className="text-xs text-brand-charcoal/60 mt-1">This shows how your data will look after the process is completed.</p>
          </div>
          <div className="overflow-x-auto p-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60">
                  <th className="px-6 py-3 font-semibold rounded-l-lg">Collection</th>
                  <th className="px-6 py-3 font-semibold text-red-500 bg-red-500/5 border-l border-red-500/10">Original Data (PII)</th>
                  <th className="px-6 py-3 font-semibold text-green-600 bg-green-500/5 rounded-r-lg border-l border-green-500/10">Masked Output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-charcoal/5 text-sm">
                {MOCK_PREVIEW.map((item, idx) => (
                  <tr key={idx}>
                    <td className="px-6 py-4 font-bold text-brand-navy">{item.collection}</td>
                    <td className="px-6 py-4 text-brand-charcoal/80 font-mono text-xs bg-red-500/5 border-l border-red-500/10">{item.original}</td>
                    <td className="px-6 py-4 text-green-700 font-mono text-xs bg-green-500/5 border-l border-green-500/10">{item.masked}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => !running && setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-neu-dark overflow-hidden p-6 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
                <ShieldAlert size={32} />
              </div>
              <h3 className="font-black text-brand-navy text-xl mb-2">Are you absolutely sure?</h3>
              <p className="text-sm text-brand-charcoal/70 mb-6">
                This action is <strong className="text-red-500">IRREVERSIBLE</strong>. Real customer names, emails, and phone numbers in the selected collections will be permanently masked.
              </p>
              <div className="flex gap-3">
                <button disabled={running} onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl text-sm font-bold bg-[#e0e5ec] text-brand-charcoal hover:bg-gray-200 transition-all disabled:opacity-50">
                  Cancel
                </button>
                <button disabled={running} onClick={handleAnonymize} className="flex-1 py-3 rounded-xl text-sm font-bold bg-red-500 text-white shadow-md hover:bg-red-600 transition-all disabled:opacity-50 flex justify-center items-center">
                  {running ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Yes, Anonymize'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default DataAnonymizer;
