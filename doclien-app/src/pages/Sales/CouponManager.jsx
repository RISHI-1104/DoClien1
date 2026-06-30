import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tag, Plus, Trash2, Power, X } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_COUPONS = [];

const CouponManager = () => {
  const [coupons, setCoupons] = useState(MOCK_COUPONS);
  const [showModal, setShowModal] = useState(false);
  const [newCoupon, setNewCoupon] = useState({ code: '', type: 'percentage', value: '', expiry: '', limit: '', minOrder: '' });

  const toggleActive = (id) => {
    setCoupons(prev => prev.map(c => c.id === id ? { ...c, active: !c.active } : c));
  };

  const deleteCoupon = (id) => {
    if(window.confirm('Delete this coupon?')) {
      setCoupons(prev => prev.filter(c => c.id !== id));
      toast.success('Coupon deleted');
    }
  };

  const handleAdd = (e) => {
    e.preventDefault();
    setCoupons([...coupons, { ...newCoupon, id: `c_${Date.now()}`, usage: 0, active: true, value: Number(newCoupon.value), limit: Number(newCoupon.limit), minOrder: Number(newCoupon.minOrder) }]);
    setShowModal(false);
    toast.success('Coupon created successfully!');
    setNewCoupon({ code: '', type: 'percentage', value: '', expiry: '', limit: '', minOrder: '' });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Tag className="text-brand-purple" /> Coupon Manager</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Create and manage discount codes for promotions.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-purple text-white rounded-lg shadow-md font-bold">
          <Plus size={16} /> Add Coupon
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coupons.map(coupon => {
          const isExpired = new Date(coupon.expiry) < new Date();
          const isMaxedOut = coupon.usage >= coupon.limit;
          const statusColor = !coupon.active || isExpired || isMaxedOut ? 'bg-gray-100 text-gray-500' : 'bg-green-100 text-green-700';

          return (
            <div key={coupon.id} className="glass-panel p-6 flex flex-col relative overflow-hidden group">
              <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-10 ${coupon.active ? 'bg-brand-purple' : 'bg-gray-500'}`} />
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-black text-xl font-mono tracking-widest text-brand-navy bg-brand-navy/5 px-3 py-1 rounded-md">{coupon.code}</h3>
                <button onClick={() => toggleActive(coupon.id)} className={`p-2 rounded-full ${coupon.active ? 'text-green-500 hover:bg-green-50' : 'text-gray-400 hover:bg-gray-50'}`}>
                  <Power size={20} />
                </button>
              </div>
              
              <div className="text-3xl font-black text-brand-purple mb-4">
                {coupon.type === 'percentage' ? `${coupon.value}%` : `₹${coupon.value}`} <span className="text-sm font-semibold text-gray-500 tracking-normal">OFF</span>
              </div>
              
              <div className="space-y-2 text-sm text-brand-charcoal/80 mb-6 flex-1">
                <div className="flex justify-between"><span>Min Order:</span><span className="font-bold">₹{coupon.minOrder}</span></div>
                <div className="flex justify-between"><span>Valid Till:</span><span className={`font-bold ${isExpired ? 'text-red-500' : ''}`}>{coupon.expiry}</span></div>
                <div className="flex justify-between"><span>Usage Limit:</span><span className="font-bold">{coupon.usage} / {coupon.limit}</span></div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-brand-charcoal/10">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusColor}`}>
                  {isExpired ? 'Expired' : isMaxedOut ? 'Limit Reached' : coupon.active ? 'Active' : 'Inactive'}
                </span>
                <button onClick={() => deleteCoupon(coupon.id)} className="text-red-400 hover:text-red-600"><Trash2 size={18} /></button>
              </div>
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-md bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">Create New Coupon</h3>
                <button onClick={() => setShowModal(false)}><X size={20}/></button>
              </div>
              <form onSubmit={handleAdd} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Coupon Code</label>
                  <input required type="text" value={newCoupon.code} onChange={e => setNewCoupon({...newCoupon, code: e.target.value.toUpperCase()})} className="w-full px-4 py-2 border rounded-xl font-mono uppercase" placeholder="e.g. SUMMER50" />
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-gray-500 mb-1">Discount Type</label>
                    <select value={newCoupon.type} onChange={e => setNewCoupon({...newCoupon, type: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white">
                      <option value="percentage">Percentage (%)</option>
                      <option value="flat">Flat Amount (₹)</option>
                    </select>
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-gray-500 mb-1">Value</label>
                    <input required type="number" min="1" value={newCoupon.value} onChange={e => setNewCoupon({...newCoupon, value: e.target.value})} className="w-full px-4 py-2 border rounded-xl" />
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-gray-500 mb-1">Min Order Value</label>
                    <input required type="number" min="0" value={newCoupon.minOrder} onChange={e => setNewCoupon({...newCoupon, minOrder: e.target.value})} className="w-full px-4 py-2 border rounded-xl" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-gray-500 mb-1">Max Usage Limit</label>
                    <input required type="number" min="1" value={newCoupon.limit} onChange={e => setNewCoupon({...newCoupon, limit: e.target.value})} className="w-full px-4 py-2 border rounded-xl" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Expiry Date</label>
                  <input required type="date" value={newCoupon.expiry} onChange={e => setNewCoupon({...newCoupon, expiry: e.target.value})} className="w-full px-4 py-2 border rounded-xl" />
                </div>
                <button type="submit" className="w-full py-3 bg-brand-purple text-white rounded-xl font-bold hover:bg-indigo-600 mt-2">Generate Coupon</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default CouponManager;
