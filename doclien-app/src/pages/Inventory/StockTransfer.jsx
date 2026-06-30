import React, { useState } from 'react';
import { ArrowRightLeft, Plus, CheckCircle, XCircle, Clock, Package, Building2, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { addTransfer, updateTransferStatus } from '../../store/inventorySlice';
import toast from 'react-hot-toast';

const StockTransfer = () => {
  const dispatch = useDispatch();
  const transfers = useSelector(state => state.inventory.transfers);
  const products = useSelector(state => state.inventory.products);
  const warehouses = useSelector(state => state.inventory.warehouses);

  const firstWh = warehouses[0]?.name || '';
  const secondWh = warehouses[1]?.name || warehouses[0]?.name || '';

  const [showModal, setShowModal] = useState(false);
  const [newTransfer, setNewTransfer] = useState({ productId: '', product: '', qty: '', from: firstWh, to: secondWh, reason: '' });

  const handleProductSelect = (e) => {
    const p = products.find(pr => pr.id === e.target.value);
    if (p) setNewTransfer(prev => ({ ...prev, productId: p.id, product: p.name }));
  };

  const handleCreateTransfer = (e) => {
    e.preventDefault();
    if (newTransfer.from === newTransfer.to) {
      return toast.error('Source and Destination warehouses cannot be the same.');
    }
    dispatch(addTransfer({
      id: `TR-${Math.floor(1000 + Math.random() * 9000)}`,
      productId: newTransfer.productId,
      product: newTransfer.product,
      qty: Number(newTransfer.qty),
      from: newTransfer.from,
      to: newTransfer.to,
      reason: newTransfer.reason,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0],
      by: 'Current User',
    }));
    setShowModal(false);
    toast.success('Transfer Request Created!');
    setNewTransfer({ productId: '', product: '', qty: '', from: firstWh, to: secondWh, reason: '' });
  };

  const handleUpdateStatus = (id, newStatus) => {
    if (window.confirm(`Are you sure you want to ${newStatus.toLowerCase()} this transfer?`)) {
      dispatch(updateTransferStatus({ id, status: newStatus }));
      toast.success(`Transfer ${newStatus}!`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><ArrowRightLeft className="text-brand-purple" /> Inter-Warehouse Transfer</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage and approve stock movement between physical locations.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Plus size={16} /> New Transfer Request
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border-l-4 border-l-orange-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Pending Approvals</p>
          <p className="text-3xl font-black text-orange-600">{transfers.filter(t => t.status === 'Pending').length}</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-green-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Approved (This Month)</p>
          <p className="text-3xl font-black text-green-600">{transfers.filter(t => t.status === 'Approved').length}</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-brand-purple">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Total Transfers</p>
          <p className="text-3xl font-black text-brand-navy">{transfers.length}</p>
        </div>
      </div>

      <div className="glass-panel overflow-hidden shadow-neu-light flex flex-col min-h-[500px]">
        <div className="p-4 border-b border-brand-charcoal/10 bg-white/30">
          <h3 className="font-bold text-brand-navy">Transfer History Log</h3>
        </div>

        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                <th className="px-6 py-4 font-semibold">Transfer ID / Date</th>
                <th className="px-6 py-4 font-semibold">Product & Qty</th>
                <th className="px-6 py-4 font-semibold">Route</th>
                <th className="px-6 py-4 font-semibold text-center">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/10 text-sm">
              {transfers.map(tr => (
                <tr key={tr.id} className="hover:bg-white/30 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-brand-navy">{tr.id}</p>
                    <p className="text-xs text-gray-500 font-semibold mt-0.5">{tr.date} • by {tr.by}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-brand-navy flex items-center gap-2"><Package size={14} className="text-brand-purple" /> {tr.product}</p>
                    <p className="text-xs text-gray-500 font-semibold mt-0.5">Qty: <span className="text-brand-purple font-bold">{tr.qty} Units</span></p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 text-sm font-bold text-gray-600">
                      <span className="bg-gray-100 px-2 py-1 rounded">{tr.from}</span>
                      <ArrowRightLeft size={14} className="text-brand-purple" />
                      <span className="bg-gray-100 px-2 py-1 rounded">{tr.to}</span>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1 italic">"{tr.reason}"</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 w-24 mx-auto ${
                      tr.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                      tr.status === 'Approved' ? 'bg-green-100 text-green-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {tr.status === 'Pending' && <Clock size={10} />}
                      {tr.status === 'Approved' && <CheckCircle size={10} />}
                      {tr.status === 'Rejected' && <XCircle size={10} />}
                      {tr.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {tr.status === 'Pending' ? (
                      <div className="flex justify-end gap-2">
                        <button onClick={() => handleUpdateStatus(tr.id, 'Rejected')} className="p-1.5 text-red-500 hover:bg-red-50 rounded transition-colors" title="Reject"><XCircle size={18} /></button>
                        <button onClick={() => handleUpdateStatus(tr.id, 'Approved')} className="p-1.5 text-green-600 hover:bg-green-50 rounded transition-colors" title="Approve"><CheckCircle size={18} /></button>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400 font-semibold block pt-2">No actions</span>
                    )}
                  </td>
                </tr>
              ))}
              {transfers.length === 0 && (
                <tr><td colSpan="5" className="text-center py-10 text-gray-500 font-semibold">No transfer records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Transfer Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-lg bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">Create Transfer Request</h3>
                <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-red-500"><XCircle size={20} /></button>
              </div>
              <form onSubmit={handleCreateTransfer} className="p-6 space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-gray-500 mb-1">Product *</label>
                    <select required onChange={handleProductSelect} defaultValue="" className="w-full px-4 py-2 border rounded-xl bg-white font-semibold">
                      <option value="" disabled>Select product...</option>
                      {products.map(p => (
                        <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Quantity *</label>
                    <input required type="number" min="1" value={newTransfer.qty} onChange={e => setNewTransfer({ ...newTransfer, qty: e.target.value })} className="w-full px-4 py-2 border rounded-xl bg-white font-bold" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 items-end bg-brand-navy/5 p-4 rounded-xl border border-brand-navy/10">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1 flex items-center gap-1"><Building2 size={12} /> Source</label>
                    <select required value={newTransfer.from} onChange={e => setNewTransfer({ ...newTransfer, from: e.target.value })} className="w-full px-4 py-2 border rounded-xl bg-white font-bold text-brand-navy">
                      {warehouses.map(wh => (
                        <option key={wh.id} value={wh.name}>{wh.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1 flex items-center gap-1"><Building2 size={12} /> Destination</label>
                    <select required value={newTransfer.to} onChange={e => setNewTransfer({ ...newTransfer, to: e.target.value })} className="w-full px-4 py-2 border rounded-xl bg-white font-bold text-brand-purple">
                      {warehouses.map(wh => (
                        <option key={wh.id} value={wh.name}>{wh.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Reason for Transfer *</label>
                  <textarea required rows="2" value={newTransfer.reason} onChange={e => setNewTransfer({ ...newTransfer, reason: e.target.value })} className="w-full p-3 border rounded-xl text-sm outline-none focus:border-brand-purple bg-white" placeholder="Why is this transfer needed?" />
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white/50 text-brand-charcoal hover:bg-white transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all flex justify-center items-center gap-2"><Send size={16} /> Submit Request</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StockTransfer;
