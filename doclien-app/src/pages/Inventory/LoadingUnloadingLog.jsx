import React, { useState } from 'react';
import { Truck, ArrowDownCircle, ArrowUpCircle, Download, FileSignature, Plus, User, FileText, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_LOGS = [];

const LoadingUnloadingLog = () => {
  const [logs, setLogs] = useState(MOCK_LOGS);
  const [showModal, setShowModal] = useState(false);
  const [filterType, setFilterType] = useState('All');
  
  const [newLog, setNewLog] = useState({ type: 'Load', vehicle: '', driver: '', product: '', qty: '', signature: '' });

  const filteredLogs = logs.filter(log => filterType === 'All' || log.type === filterType);

  const handleSaveLog = (e) => {
    e.preventDefault();
    const log = {
      id: `LOG-00${logs.length + 1}`,
      type: newLog.type,
      vehicle: newLog.vehicle.toUpperCase(),
      driver: newLog.driver,
      items: `${newLog.product} x ${newLog.qty}`,
      date: new Date().toLocaleString(),
      witness: newLog.signature || 'Current User'
    };
    
    setLogs([log, ...logs]);
    setShowModal(false);
    toast.success(`${newLog.type} log recorded successfully!`);
    setNewLog({ type: 'Load', vehicle: '', driver: '', product: '', qty: '', signature: '' });
  };

  const handleExport = () => {
    toast.success('Exporting Movement Log to PDF...');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Truck className="text-brand-purple" /> Loading / Unloading Log</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Record inbound and outbound goods movements with vehicle and driver details.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2 bg-white text-brand-navy border border-gray-200 rounded-lg shadow-sm font-bold hover:bg-gray-50 transition-all">
            <Download size={16} /> Export PDF
          </button>
          <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
            <Plus size={16} /> New Entry
          </button>
        </div>
      </div>

      <div className="glass-panel overflow-hidden shadow-neu-light flex flex-col min-h-[500px]">
        <div className="p-4 border-b border-brand-charcoal/10 bg-white/30 flex justify-between items-center">
          <div className="flex bg-white/50 border border-gray-200 rounded-lg p-1">
            {['All', 'Load', 'Unload'].map(type => (
              <button 
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-4 py-1.5 rounded text-sm font-bold transition-all ${filterType === type ? 'bg-white shadow-sm text-brand-purple' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                <th className="px-6 py-4 font-semibold">Log ID / Date</th>
                <th className="px-6 py-4 font-semibold">Type</th>
                <th className="px-6 py-4 font-semibold">Vehicle & Driver</th>
                <th className="px-6 py-4 font-semibold">Items Recorded</th>
                <th className="px-6 py-4 font-semibold">Witness Signature</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/10 text-sm">
              {filteredLogs.map(log => (
                <tr key={log.id} className="hover:bg-white/30 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-brand-navy">{log.id}</p>
                    <p className="text-xs text-gray-500 font-semibold mt-0.5">{log.date}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider flex items-center gap-1 w-24 ${
                      log.type === 'Load' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {log.type === 'Load' ? <ArrowUpCircle size={14}/> : <ArrowDownCircle size={14}/>} {log.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-mono font-bold text-gray-700 bg-gray-100 px-2 py-0.5 rounded inline-block mb-1">{log.vehicle}</p>
                    <p className="text-xs text-gray-500 font-semibold flex items-center gap-1"><User size={10}/> {log.driver}</p>
                  </td>
                  <td className="px-6 py-4 font-semibold text-brand-navy">{log.items}</td>
                  <td className="px-6 py-4">
                    <p className="font-handwriting text-xl text-gray-600">{log.witness}</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Verified</p>
                  </td>
                </tr>
              ))}
              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-10">
                    <CheckCircle2 size={40} className="mx-auto text-green-500 opacity-50 mb-3" />
                    <p className="text-gray-500 font-semibold">No movement logs found.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Log Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-lg bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">Record Goods Movement</h3>
                <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-red-500 font-bold text-sm">Close</button>
              </div>
              <form onSubmit={handleSaveLog} className="p-6 space-y-4">
                
                <div className="flex bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <button type="button" onClick={() => setNewLog({...newLog, type: 'Load'})} className={`flex-1 py-3 font-bold flex justify-center items-center gap-2 ${newLog.type === 'Load' ? 'bg-blue-500 text-white shadow-inner' : 'text-gray-500 hover:bg-gray-50'}`}>
                    <ArrowUpCircle size={18}/> Outbound (Load)
                  </button>
                  <button type="button" onClick={() => setNewLog({...newLog, type: 'Unload'})} className={`flex-1 py-3 font-bold flex justify-center items-center gap-2 ${newLog.type === 'Unload' ? 'bg-green-500 text-white shadow-inner' : 'text-gray-500 hover:bg-gray-50'}`}>
                    <ArrowDownCircle size={18}/> Inbound (Unload)
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Vehicle Reg. Number</label>
                    <input required type="text" value={newLog.vehicle} onChange={e => setNewLog({...newLog, vehicle: e.target.value.toUpperCase()})} className="w-full px-4 py-2 border rounded-xl uppercase font-mono" placeholder="KA-01-AB-1234" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Driver Name</label>
                    <input required type="text" value={newLog.driver} onChange={e => setNewLog({...newLog, driver: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="Full Name" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-gray-500 mb-1">Product</label>
                    <input required type="text" value={newLog.product} onChange={e => setNewLog({...newLog, product: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="Item Name" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Quantity</label>
                    <input required type="number" min="1" value={newLog.qty} onChange={e => setNewLog({...newLog, qty: e.target.value})} className="w-full px-4 py-2 border rounded-xl font-bold" />
                  </div>
                </div>

                <div className="bg-brand-navy/5 p-4 rounded-xl border border-brand-navy/10 mt-2">
                  <label className="block text-xs font-bold text-brand-navy mb-2 flex items-center gap-1"><FileSignature size={14}/> Witness / Gatekeeper Signature</label>
                  <input required type="text" value={newLog.signature} onChange={e => setNewLog({...newLog, signature: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg font-handwriting text-xl text-brand-purple text-center outline-none focus:border-brand-purple" placeholder="Type your name to sign" />
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-200 mt-4">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white/50 text-brand-charcoal hover:bg-white transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all flex items-center justify-center gap-2">
                    <FileText size={16}/> Save Log
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default LoadingUnloadingLog;
