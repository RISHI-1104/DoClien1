import React, { useState } from 'react';
import { ArrowRightLeft, Plus, Search, Filter, ArrowUpRight, ArrowDownRight, RefreshCw, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_LOGS = [];

const StockMovement = () => {
  const [logs, setLogs] = useState(MOCK_LOGS);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [adjustment, setAdjustment] = useState({ product: '', type: 'In', qty: '', reason: '' });

  const filteredLogs = logs.filter(l => l.product.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleRecordMovement = (e) => {
    e.preventDefault();
    if (!adjustment.product || !adjustment.qty || !adjustment.reason) return toast.error('Fill required fields');
    
    const newLog = {
      id: `m${Date.now()}`,
      date: new Date().toLocaleString(),
      ...adjustment,
      qty: Math.abs(Number(adjustment.qty))
    };
    
    setLogs([newLog, ...logs]);
    setShowModal(false);
    setAdjustment({ product: '', type: 'In', qty: '', reason: '' });
    toast.success('Stock movement recorded!');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><ArrowRightLeft className="text-brand-purple" /> Stock Movement</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Log and track all inventory changes, restocks, and adjustments.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Plus size={16} /> Record Movement
        </button>
      </div>

      <div className="glass-panel p-4 flex gap-4 items-center shadow-neu-light">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-charcoal/50" size={20} />
          <input 
            type="text" 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by product name or SKU..."
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/50 text-brand-navy font-semibold outline-none focus:ring-2 focus:ring-brand-purple/40 border border-white"
          />
        </div>
        <button className="px-4 py-3 rounded-xl bg-white/50 border border-white text-brand-navy font-semibold hover:bg-white flex items-center gap-2 transition-all">
          <Filter size={18} /> Filters
        </button>
      </div>

      <div className="glass-panel flex-1 overflow-hidden shadow-neu-light flex flex-col min-h-[500px]">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                <th className="px-6 py-4 font-semibold">Date & Time</th>
                <th className="px-6 py-4 font-semibold">Product</th>
                <th className="px-6 py-4 font-semibold text-center">Type</th>
                <th className="px-6 py-4 font-semibold text-right">Quantity</th>
                <th className="px-6 py-4 font-semibold">Reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/10 text-sm">
              {filteredLogs.map(l => (
                <tr key={l.id} className="hover:bg-white/30 transition-colors">
                  <td className="px-6 py-4 text-gray-500 font-semibold">{l.date}</td>
                  <td className="px-6 py-4 font-bold text-brand-navy">{l.product}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2.5 py-1 rounded text-xs font-bold flex items-center justify-center gap-1 w-max mx-auto ${
                      l.type === 'In' ? 'bg-green-100 text-green-700' :
                      l.type === 'Out' ? 'bg-orange-100 text-orange-700' :
                      'bg-gray-200 text-gray-700'
                    }`}>
                      {l.type === 'In' && <ArrowDownRight size={12}/>}
                      {l.type === 'Out' && <ArrowUpRight size={12}/>}
                      {l.type === 'Adjust' && <RefreshCw size={12}/>}
                      {l.type}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-right font-black ${l.type === 'In' ? 'text-green-600' : l.type === 'Out' ? 'text-orange-600' : 'text-gray-600'}`}>
                    {l.type === 'In' ? '+' : l.type === 'Out' ? '-' : ''}{l.qty}
                  </td>
                  <td className="px-6 py-4 text-gray-600 italic">"{l.reason}"</td>
                </tr>
              ))}
              {filteredLogs.length === 0 && (
                <tr><td colSpan="5" className="text-center py-10 text-gray-500 font-semibold">No stock movements found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Adjust Stock Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-md bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">Record Stock Movement</h3>
                <button onClick={() => setShowModal(false)}><X size={20}/></button>
              </div>
              <form onSubmit={handleRecordMovement} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Product (SKU)</label>
                  <input required type="text" value={adjustment.product} onChange={e => setAdjustment({...adjustment, product: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="Search product..." />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Movement Type</label>
                    <select value={adjustment.type} onChange={e => setAdjustment({...adjustment, type: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white">
                      <option>In</option>
                      <option>Out</option>
                      <option>Adjust</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Quantity</label>
                    <input required type="number" min="1" value={adjustment.qty} onChange={e => setAdjustment({...adjustment, qty: e.target.value})} className="w-full px-4 py-2 border rounded-xl" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Reason / Reference</label>
                  <input required type="text" value={adjustment.reason} onChange={e => setAdjustment({...adjustment, reason: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="e.g. Supplier Restock, Damaged" />
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white/50 text-brand-charcoal hover:bg-white transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all">Save Record</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StockMovement;
