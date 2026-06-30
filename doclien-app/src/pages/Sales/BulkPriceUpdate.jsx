import React, { useState, useMemo } from 'react';
import { Layers, TrendingUp, TrendingDown, Save, AlertTriangle, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_PRODUCTS = [];

const BulkPriceUpdate = () => {
  const [category, setCategory] = useState('Apparel');
  const [updateType, setUpdateType] = useState('percentage'); // 'percentage' or 'fixed'
  const [amount, setAmount] = useState('');
  const [direction, setDirection] = useState('increase'); // 'increase' or 'decrease'
  const [showModal, setShowModal] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  // Filter products by category
  const filteredProducts = useMemo(() => {
    if (category === 'All') return MOCK_PRODUCTS;
    return MOCK_PRODUCTS.filter(p => p.category === category);
  }, [category]);

  // Calculate new prices for preview
  const previewData = useMemo(() => {
    return filteredProducts.map(p => {
      let newPrice = p.oldPrice;
      const val = parseFloat(amount) || 0;
      if (val > 0) {
        if (updateType === 'percentage') {
          const delta = p.oldPrice * (val / 100);
          newPrice = direction === 'increase' ? p.oldPrice + delta : p.oldPrice - delta;
        } else {
          newPrice = direction === 'increase' ? p.oldPrice + val : Math.max(0, p.oldPrice - val);
        }
      }
      return { ...p, newPrice: Math.round(newPrice) }; // Round to nearest integer for display
    });
  }, [filteredProducts, updateType, amount, direction]);

  const handleApplyChanges = () => {
    setIsUpdating(true);
    setTimeout(() => {
      setIsUpdating(false);
      setShowModal(false);
      setAmount('');
      toast.success('Prices updated successfully!');
      // In real app, we would update MOCK_PRODUCTS / Firebase here
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2">
          <Layers className="text-brand-purple" /> Bulk Price Update
        </h1>
        <p className="text-brand-charcoal/60 text-sm mt-1">Mass update product prices by category using percentage or fixed amounts.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Controls Panel (Col Span 1) */}
        <div className="glass-panel p-6 flex flex-col gap-5 h-max">
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">Select Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-brand-purple font-semibold text-brand-navy">
              <option value="All">All Categories</option>
              <option value="Apparel">Apparel</option>
              <option value="Electronics">Electronics</option>
              <option value="Groceries">Groceries</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">Update Type</label>
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button onClick={() => setUpdateType('percentage')} className={`flex-1 py-2 text-sm font-bold rounded-md ${updateType === 'percentage' ? 'bg-white shadow-sm text-brand-purple' : 'text-gray-500 hover:text-brand-navy'}`}>Percentage (%)</button>
              <button onClick={() => setUpdateType('fixed')} className={`flex-1 py-2 text-sm font-bold rounded-md ${updateType === 'fixed' ? 'bg-white shadow-sm text-brand-purple' : 'text-gray-500 hover:text-brand-navy'}`}>Fixed (₹)</button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">Direction</label>
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button onClick={() => setDirection('increase')} className={`flex-1 py-2 flex items-center justify-center gap-1 text-sm font-bold rounded-md ${direction === 'increase' ? 'bg-green-100 text-green-700' : 'text-gray-500'}`}><TrendingUp size={16}/> Increase</button>
              <button onClick={() => setDirection('decrease')} className={`flex-1 py-2 flex items-center justify-center gap-1 text-sm font-bold rounded-md ${direction === 'decrease' ? 'bg-red-100 text-red-700' : 'text-gray-500'}`}><TrendingDown size={16}/> Decrease</button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">Value ({updateType === 'percentage' ? '%' : '₹'})</label>
            <input type="number" min="0" value={amount} onChange={e => setAmount(e.target.value)} placeholder={`Enter ${updateType}...`} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-brand-purple font-black text-xl text-brand-navy text-center" />
          </div>

          <button 
            onClick={() => setShowModal(true)}
            disabled={!amount || Number(amount) <= 0 || filteredProducts.length === 0}
            className="w-full py-4 mt-4 rounded-xl font-bold bg-brand-navy text-white hover:bg-brand-purple flex justify-center gap-2 disabled:opacity-50"
          >
            Review Changes
          </button>
        </div>

        {/* Preview Panel (Col Span 3) */}
        <div className="lg:col-span-3 glass-panel overflow-hidden flex flex-col">
          <div className="p-6 border-b border-brand-charcoal/10 bg-white/30 flex justify-between items-center">
            <h3 className="font-bold text-brand-navy">Preview Changes ({filteredProducts.length} items)</h3>
            <span className="text-xs font-bold px-3 py-1 bg-brand-purple/10 text-brand-purple rounded-full">{category}</span>
          </div>
          <div className="overflow-x-auto p-4 flex-1">
            {filteredProducts.length === 0 ? (
              <p className="text-center text-gray-400 py-10">No products found in this category.</p>
            ) : (
              <table className="w-full text-left text-sm">
                <thead><tr className="border-b"><th className="pb-3 px-4">Product</th><th className="pb-3 px-4">Category</th><th className="pb-3 px-4 text-right">Old Price</th><th className="pb-3 px-4 text-right text-brand-purple">New Price</th><th className="pb-3 px-4 text-right">Change</th></tr></thead>
                <tbody className="divide-y divide-gray-100">
                  {previewData.map(p => {
                    const diff = p.newPrice - p.oldPrice;
                    const diffClass = diff > 0 ? 'text-green-600 bg-green-50' : diff < 0 ? 'text-red-600 bg-red-50' : 'text-gray-400';
                    return (
                      <tr key={p.id} className="hover:bg-gray-50">
                        <td className="py-3 px-4 font-bold text-brand-navy">{p.name}</td>
                        <td className="py-3 px-4 text-gray-500">{p.category}</td>
                        <td className="py-3 px-4 text-right">₹{p.oldPrice}</td>
                        <td className="py-3 px-4 text-right font-black text-brand-purple">₹{p.newPrice}</td>
                        <td className="py-3 px-4 text-right">
                          <span className={`inline-block px-2 py-1 rounded text-xs font-bold ${diffClass}`}>
                            {diff > 0 ? '+' : ''}{diff} (₹)
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>

      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => !isUpdating && setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-neu-dark overflow-hidden p-6 text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 text-yellow-600">
                <AlertTriangle size={32} />
              </div>
              <h3 className="font-black text-brand-navy text-xl mb-2">Confirm Bulk Update</h3>
              <p className="text-sm text-brand-charcoal/70 mb-6">
                You are about to update prices for <strong>{filteredProducts.length}</strong> products in the <strong>{category}</strong> category. This action will be logged in the audit trail.
              </p>
              <div className="flex gap-3">
                <button disabled={isUpdating} onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl text-sm font-bold bg-[#e0e5ec] text-brand-charcoal hover:bg-gray-200 transition-all disabled:opacity-50">Cancel</button>
                <button disabled={isUpdating} onClick={handleApplyChanges} className="flex-1 py-3 rounded-xl text-sm font-bold bg-brand-navy text-white hover:bg-brand-purple transition-all disabled:opacity-50 flex justify-center items-center gap-2">
                  {isUpdating ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Save size={18} /> Apply Changes</>}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
export default BulkPriceUpdate;
