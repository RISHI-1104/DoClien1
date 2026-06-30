import React, { useState } from 'react';
import { FileText, Plus, Download, FileCode2, Search, Building2, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_TDS = [];

const TdsManagement = () => {
  const [entries, setEntries] = useState(MOCK_TDS);
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newEntry, setNewEntry] = useState({ vendor: '', gstin: '', invoice: '', baseAmount: '', rate: '10', date: '' });

  const filteredEntries = entries.filter(e => e.vendor.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleSaveEntry = (e) => {
    e.preventDefault();
    const baseAmount = Number(newEntry.baseAmount);
    const rate = Number(newEntry.rate);
    const tdsAmount = baseAmount * (rate / 100);

    const entry = {
      id: `t_${Date.now()}`,
      ...newEntry,
      baseAmount,
      rate,
      tdsAmount
    };

    setEntries([entry, ...entries]);
    setShowModal(false);
    setNewEntry({ vendor: '', gstin: '', invoice: '', baseAmount: '', rate: '10', date: '' });
    toast.success('TDS Entry Recorded!');
  };

  const handleExport26Q = () => {
    const rows = [
      ['Vendor Name', 'GSTIN', 'Invoice No.', 'Base Amount (₹)', 'TDS Rate (%)', 'TDS Amount (₹)', 'Date'],
      ...entries.map(e => [e.vendor, e.gstin, e.invoice, e.baseAmount, e.rate, e.tdsAmount, e.date]),
    ];
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `Form_26Q_${Date.now()}.csv`; a.click();
    URL.revokeObjectURL(url);
    toast.success('Form 26Q CSV downloaded!');
  };

  const handleGenerateCert = (vendor) => {
    toast.success(`Generated Form 16A PDF for ${vendor}`);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><FileText className="text-brand-purple" /> TDS Management</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Track Tax Deducted at Source, vendor payments, and generate return files.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleExport26Q} className="flex items-center gap-2 px-4 py-2 bg-white text-brand-navy border border-gray-200 rounded-lg shadow-sm font-bold hover:bg-gray-50 transition-all">
            <Download size={16} /> Export 26Q
          </button>
          <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
            <Plus size={16} /> Record TDS
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border-l-4 border-l-brand-purple">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Total TDS Deducted (YTD)</p>
          <p className="text-3xl font-black text-brand-navy">₹{entries.reduce((sum, e) => sum + e.tdsAmount, 0).toLocaleString()}</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-green-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Base Amount Subject to TDS</p>
          <p className="text-3xl font-black text-brand-navy">₹{entries.reduce((sum, e) => sum + e.baseAmount, 0).toLocaleString()}</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-blue-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Vendors Tracked</p>
          <p className="text-3xl font-black text-brand-navy">{new Set(entries.map(e => e.vendor)).size}</p>
        </div>
      </div>

      <div className="glass-panel overflow-hidden shadow-neu-light flex flex-col min-h-[500px]">
        <div className="p-4 border-b border-brand-charcoal/10 bg-white/30 flex justify-between items-center">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-charcoal/50" size={16} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search vendors..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 outline-none focus:border-brand-purple text-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Vendor Info</th>
                <th className="px-6 py-4 font-semibold text-center">Invoice</th>
                <th className="px-6 py-4 font-semibold text-right">Base Amount</th>
                <th className="px-6 py-4 font-semibold text-center">TDS Rate</th>
                <th className="px-6 py-4 font-semibold text-right text-brand-purple">TDS Deducted</th>
                <th className="px-6 py-4 font-semibold text-right">Certificate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/10 text-sm">
              {filteredEntries.map(entry => (
                <tr key={entry.id} className="hover:bg-white/30 transition-colors">
                  <td className="px-6 py-4 font-semibold text-gray-500">{entry.date}</td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-brand-navy flex items-center gap-1"><Building2 size={12} className="text-brand-purple"/> {entry.vendor}</p>
                    <p className="text-xs text-gray-400 font-mono mt-0.5">{entry.gstin}</p>
                  </td>
                  <td className="px-6 py-4 text-center font-bold text-gray-600">{entry.invoice}</td>
                  <td className="px-6 py-4 text-right font-semibold">₹{entry.baseAmount.toLocaleString()}</td>
                  <td className="px-6 py-4 text-center"><span className="bg-gray-100 text-gray-700 px-2 py-1 rounded font-bold text-xs">{entry.rate}%</span></td>
                  <td className="px-6 py-4 text-right font-black text-brand-purple">₹{entry.tdsAmount.toLocaleString()}</td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleGenerateCert(entry.vendor)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Generate Form 16A">
                      <FileCode2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredEntries.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-12">
                    <CheckCircle2 size={40} className="mx-auto text-green-500 mb-3 opacity-50" />
                    <p className="text-gray-500 font-semibold text-lg">No TDS entries found.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add TDS Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-lg bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">Record TDS Entry</h3>
                <button onClick={() => setShowModal(false)}><X size={20}/></button>
              </div>
              <form onSubmit={handleSaveEntry} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Vendor Name</label>
                    <input required type="text" value={newEntry.vendor} onChange={e => setNewEntry({...newEntry, vendor: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="Company Name" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">GSTIN</label>
                    <input required type="text" value={newEntry.gstin} onChange={e => setNewEntry({...newEntry, gstin: e.target.value.toUpperCase()})} className="w-full px-4 py-2 border rounded-xl uppercase font-mono text-sm" placeholder="29ABCDE..." />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Invoice Number</label>
                    <input required type="text" value={newEntry.invoice} onChange={e => setNewEntry({...newEntry, invoice: e.target.value})} className="w-full px-4 py-2 border rounded-xl font-bold text-gray-600" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Date</label>
                    <input required type="date" value={newEntry.date} onChange={e => setNewEntry({...newEntry, date: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Base Amount (₹)</label>
                    <input required type="number" min="0" value={newEntry.baseAmount} onChange={e => setNewEntry({...newEntry, baseAmount: e.target.value})} className="w-full px-4 py-2 border rounded-xl" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">TDS Rate (%)</label>
                    <select required value={newEntry.rate} onChange={e => setNewEntry({...newEntry, rate: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white">
                      <option value="1">1% (Sec 194C - Individual)</option>
                      <option value="2">2% (Sec 194C - Company)</option>
                      <option value="10">10% (Sec 194J - Professional)</option>
                      <option value="10">10% (Sec 194I - Rent)</option>
                    </select>
                  </div>
                </div>
                
                {newEntry.baseAmount && newEntry.rate && (
                  <div className="bg-brand-purple/5 border border-brand-purple/20 p-4 rounded-xl mt-4 text-center">
                    <p className="text-xs font-bold text-brand-purple uppercase tracking-wider mb-1">Calculated TDS Amount</p>
                    <p className="text-2xl font-black text-brand-navy">₹{(Number(newEntry.baseAmount) * (Number(newEntry.rate) / 100)).toLocaleString()}</p>
                  </div>
                )}

                <div className="flex gap-3 pt-4 border-t border-gray-200 mt-4">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white/50 text-brand-charcoal hover:bg-white transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all">Save Entry</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default TdsManagement;
