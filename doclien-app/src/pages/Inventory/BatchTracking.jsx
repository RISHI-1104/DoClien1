import React, { useState } from 'react';
import { Package, AlertTriangle, Plus, Search, Layers, Calendar, CheckCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { addBatch } from '../../store/inventorySlice';
import toast from 'react-hot-toast';

const BatchTracking = () => {
  const dispatch = useDispatch();
  const batches = useSelector(state => state.inventory.batches);
  const products = useSelector(state => state.inventory.products);
  const warehouses = useSelector(state => state.inventory.warehouses);

  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newBatch, setNewBatch] = useState({
    product: '',
    sku: '',
    batchNo: '',
    expiry: '',
    quantity: '',
    location: warehouses[0]?.name || '',
  });

  const getStatus = (expiryDate) => {
    const today = new Date();
    const exp = new Date(expiryDate);
    const diffDays = Math.ceil((exp - today) / (1000 * 60 * 60 * 24));
    if (exp < today) return { label: 'Expired', color: 'text-red-600 bg-red-100', dot: 'bg-red-500' };
    if (diffDays <= 30) return { label: 'Expiring Soon', color: 'text-orange-600 bg-orange-100', dot: 'bg-orange-500' };
    return { label: 'Good', color: 'text-green-600 bg-green-100', dot: 'bg-green-500' };
  };

  const filteredBatches = batches.filter(b =>
    b.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.batchNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleProductSelect = (e) => {
    const selectedProduct = products.find(p => p.id === e.target.value);
    if (selectedProduct) {
      setNewBatch(prev => ({ ...prev, product: selectedProduct.name, sku: selectedProduct.sku, productId: selectedProduct.id }));
    }
  };

  const handleSaveBatch = (e) => {
    e.preventDefault();
    dispatch(addBatch({
      id: `b_${Date.now()}`,
      productId: newBatch.productId || '',
      product: newBatch.product,
      sku: newBatch.sku || 'NEW-SKU',
      batchNo: newBatch.batchNo.toUpperCase(),
      expiry: newBatch.expiry,
      quantity: Number(newBatch.quantity),
      location: newBatch.location,
    }));
    setShowModal(false);
    toast.success('Batch added successfully!');
    setNewBatch({ product: '', sku: '', batchNo: '', expiry: '', quantity: '', location: warehouses[0]?.name || '' });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Layers className="text-brand-purple" /> Batch & Lot Tracking</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage product batches, track expiry dates, and enforce FIFO logic.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Plus size={16} /> Add Batch
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border-l-4 border-l-brand-purple">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Active Batches</p>
          <p className="text-3xl font-black text-brand-navy">{batches.length}</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-orange-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Expiring in 30 Days</p>
          <p className="text-3xl font-black text-orange-600">{batches.filter(b => getStatus(b.expiry).label === 'Expiring Soon').length}</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-red-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Expired Batches</p>
          <p className="text-3xl font-black text-red-600">{batches.filter(b => getStatus(b.expiry).label === 'Expired').length}</p>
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
              placeholder="Search batches or products..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 outline-none focus:border-brand-purple text-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                <th className="px-6 py-4 font-semibold">Product</th>
                <th className="px-6 py-4 font-semibold">Batch No.</th>
                <th className="px-6 py-4 font-semibold">Location</th>
                <th className="px-6 py-4 font-semibold text-right">Quantity</th>
                <th className="px-6 py-4 font-semibold">Expiry Date</th>
                <th className="px-6 py-4 font-semibold text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/10 text-sm">
              {filteredBatches.map(batch => {
                const status = getStatus(batch.expiry);
                return (
                  <tr key={batch.id} className={`hover:bg-white/30 transition-colors ${status.label === 'Expired' ? 'opacity-60 bg-red-50/30 hover:bg-red-50/50' : ''}`}>
                    <td className="px-6 py-4">
                      <p className="font-bold text-brand-navy flex items-center gap-2"><Package size={14} className="text-brand-purple" /> {batch.product}</p>
                      <p className="text-xs text-gray-400 font-mono mt-0.5">{batch.sku}</p>
                    </td>
                    <td className="px-6 py-4 font-mono font-bold text-gray-700">{batch.batchNo}</td>
                    <td className="px-6 py-4 text-gray-500 font-semibold">{batch.location}</td>
                    <td className="px-6 py-4 text-right font-black text-brand-navy">{batch.quantity.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1 font-semibold text-gray-600"><Calendar size={14} /> {batch.expiry}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 w-28 mx-auto ${status.color}`}>
                        {status.label === 'Good' ? <CheckCircle size={12} /> : <AlertTriangle size={12} />}
                        {status.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {filteredBatches.length === 0 && (
                <tr><td colSpan="6" className="text-center py-10 text-gray-500 font-semibold">No batches found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Batch Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-md bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">Add Inventory Batch</h3>
                <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-red-500"><X size={20} /></button>
              </div>
              <form onSubmit={handleSaveBatch} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Product *</label>
                  <select required onChange={handleProductSelect} className="w-full px-4 py-2 border rounded-xl bg-white font-semibold" defaultValue="">
                    <option value="" disabled>Select a product...</option>
                    {products.map(p => (
                      <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Batch Number *</label>
                    <input required type="text" value={newBatch.batchNo} onChange={e => setNewBatch({ ...newBatch, batchNo: e.target.value.toUpperCase() })} className="w-full px-4 py-2 border rounded-xl bg-white uppercase font-mono" placeholder="B-202X-XXX" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Quantity *</label>
                    <input required type="number" min="1" value={newBatch.quantity} onChange={e => setNewBatch({ ...newBatch, quantity: e.target.value })} className="w-full px-4 py-2 border rounded-xl bg-white" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Expiry Date *</label>
                    <input required type="date" value={newBatch.expiry} onChange={e => setNewBatch({ ...newBatch, expiry: e.target.value })} className="w-full px-4 py-2 border rounded-xl bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Location *</label>
                    <select required value={newBatch.location} onChange={e => setNewBatch({ ...newBatch, location: e.target.value })} className="w-full px-4 py-2 border rounded-xl bg-white font-semibold">
                      {warehouses.map(wh => (
                        <option key={wh.id} value={wh.name}>{wh.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white/50 text-brand-charcoal hover:bg-white transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all">Save Batch</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BatchTracking;
