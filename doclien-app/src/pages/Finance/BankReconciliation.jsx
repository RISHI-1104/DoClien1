import React, { useState } from 'react';
import { Building2, UploadCloud, FileText, CheckCircle, AlertCircle, RefreshCw, Filter, Check, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

// Mock system records (invoices/payments)
const SYSTEM_RECORDS = [
  { id: 'INV-1001', type: 'Credit', amount: 45000, date: '2026-06-18' },
  { id: 'INV-1002', type: 'Credit', amount: 12000, date: '2026-06-19' },
  { id: 'EXP-501', type: 'Debit', amount: 8500, date: '2026-06-20' },
];

// Mock bank statement rows (simulated after upload)
const MOCK_BANK_ROWS = [];

const BankReconciliation = () => {
  const [hasUploaded, setHasUploaded] = useState(false);
  const [isMatching, setIsMatching] = useState(false);
  const [statement, setStatement] = useState([]);
  const [filter, setFilter] = useState('All'); // All, Matched, Unmatched

  const handleUpload = () => {
    // Simulate file upload delay
    setIsMatching(true);
    setTimeout(() => {
      setHasUploaded(true);
      setStatement(MOCK_BANK_ROWS);
      setIsMatching(false);
      toast.success('Statement uploaded and auto-matched successfully!');
    }, 1500);
  };

  const handleManualMatch = (id) => {
    setStatement(statement.map(s => s.id === id ? { ...s, status: 'Matched', matchedWith: 'Manual Entry' } : s));
    toast.success('Transaction reconciled manually.');
  };

  const filteredStatement = statement.filter(s => filter === 'All' || s.status === filter);

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Building2 className="text-brand-purple" /> Bank Reconciliation</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Upload bank statements to auto-match transactions with system invoices and expenses.</p>
        </div>
        {hasUploaded && (
          <button className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
            <FileText size={16} /> Export Report
          </button>
        )}
      </div>

      {!hasUploaded ? (
        <div className="glass-panel p-12 shadow-neu-light flex flex-col items-center justify-center text-center border-2 border-dashed border-brand-purple/30 bg-white/40">
          {isMatching ? (
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
              <RefreshCw size={48} className="text-brand-purple mb-4" />
            </motion.div>
          ) : (
            <UploadCloud size={64} className="text-brand-purple mb-4" />
          )}
          <h2 className="text-2xl font-black text-brand-navy mb-2">{isMatching ? 'Processing Statement...' : 'Upload Bank Statement'}</h2>
          <p className="text-gray-500 mb-8 max-w-md">Drag and drop your bank statement (CSV or PDF) here. Our system will automatically read the rows and match them against your unpaid invoices and logged expenses.</p>
          
          <button onClick={handleUpload} disabled={isMatching} className="px-8 py-4 bg-brand-navy text-white rounded-xl shadow-neu-dark font-bold hover:bg-brand-purple transition-all disabled:opacity-50 text-lg flex items-center gap-2">
            <Play size={20} fill="currentColor"/> {isMatching ? 'Auto-Matching...' : 'Select File to Upload'}
          </button>
          <p className="text-xs font-bold text-gray-400 mt-4 uppercase tracking-widest">Supported formats: .csv, .xls, .pdf</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-6 border-l-4 border-l-brand-purple">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Total statement rows</p>
              <p className="text-3xl font-black text-brand-navy">{statement.length}</p>
            </div>
            <div className="glass-card p-6 border-l-4 border-l-green-500">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Auto-Matched</p>
              <p className="text-3xl font-black text-green-600">{statement.filter(s => s.status === 'Matched').length}</p>
            </div>
            <div className="glass-card p-6 border-l-4 border-l-orange-500">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Unmatched (Action Reqd)</p>
              <p className="text-3xl font-black text-orange-600">{statement.filter(s => s.status === 'Unmatched').length}</p>
            </div>
          </div>

          <div className="glass-panel overflow-hidden shadow-neu-light flex flex-col min-h-[500px]">
            <div className="p-4 border-b border-brand-charcoal/10 bg-white/30 flex justify-between items-center">
              <div className="flex bg-white/50 border border-gray-200 rounded-lg p-1">
                {['All', 'Matched', 'Unmatched'].map(f => (
                  <button 
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-4 py-1.5 rounded text-sm font-bold transition-all ${filter === f ? 'bg-white shadow-sm text-brand-purple' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <button onClick={() => { setHasUploaded(false); setFilter('All'); }} className="text-sm font-bold text-gray-500 hover:text-brand-purple transition-colors">Upload New File</button>
            </div>

            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left border-collapse whitespace-nowrap">
                <thead>
                  <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                    <th className="px-6 py-4 font-semibold">Date</th>
                    <th className="px-6 py-4 font-semibold">Bank Description</th>
                    <th className="px-6 py-4 font-semibold text-right">Amount</th>
                    <th className="px-6 py-4 font-semibold text-center">Match Status</th>
                    <th className="px-6 py-4 font-semibold text-right">System Record</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-charcoal/10 text-sm">
                  {filteredStatement.map(row => (
                    <tr key={row.id} className={`hover:bg-white/30 transition-colors ${row.status === 'Unmatched' ? 'bg-orange-50/30' : ''}`}>
                      <td className="px-6 py-4 font-semibold text-gray-600">{row.date}</td>
                      <td className="px-6 py-4 font-mono text-xs text-brand-navy font-bold">{row.desc}</td>
                      <td className={`px-6 py-4 text-right font-black ${row.type === 'Credit' ? 'text-green-600' : 'text-red-500'}`}>
                        {row.type === 'Credit' ? '+' : '-'} ₹{row.amount.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 w-28 mx-auto ${
                          row.status === 'Matched' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                        }`}>
                          {row.status === 'Matched' ? <CheckCircle size={12}/> : <AlertCircle size={12}/>}
                          {row.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {row.status === 'Matched' ? (
                          <span className="text-xs font-bold bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">{row.matchedWith}</span>
                        ) : (
                          <button onClick={() => handleManualMatch(row.id)} className="text-xs font-bold text-brand-purple border border-brand-purple px-3 py-1 rounded hover:bg-brand-purple hover:text-white transition-colors">
                            Manual Match
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                  {filteredStatement.length === 0 && (
                    <tr><td colSpan="5" className="text-center py-10 text-gray-500 font-semibold">No records found for this filter.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BankReconciliation;
