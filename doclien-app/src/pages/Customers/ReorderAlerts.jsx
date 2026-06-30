import React, { useState } from 'react';
import { AlertTriangle, ShoppingCart, CheckCircle, Search, Mail, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_LOW_STOCK = [];

const ReorderAlerts = () => {
  const [items, setItems] = useState(MOCK_LOW_STOCK);
  const [searchQuery, setSearchQuery] = useState('');
  const [showPoModal, setShowPoModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [poQty, setPoQty] = useState('');

  const filteredItems = items.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleOpenPo = (item) => {
    setSelectedItem(item);
    setPoQty(item.reorderPoint * 2); // default suggest double the reorder point
    setShowPoModal(true);
  };

  const handleCreatePo = (e) => {
    e.preventDefault();
    toast.success(`Purchase Order for ${poQty}x ${selectedItem.name} sent to ${selectedItem.supplier}`);
    
    // Optimistic UI - remove from list assuming it will be restocked
    setItems(items.filter(i => i.id !== selectedItem.id));
    setShowPoModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><AlertTriangle className="text-red-500" /> Reorder Alerts</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Items falling below minimum stock levels needing immediate restock.</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-red-500">
          <div className="p-4 bg-red-100 text-red-600 rounded-2xl"><AlertTriangle size={24} /></div>
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Out of Stock</p>
            <p className="text-3xl font-black text-brand-navy">{items.filter(i => i.currentStock === 0).length}</p>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-orange-500">
          <div className="p-4 bg-orange-100 text-orange-600 rounded-2xl"><ShoppingCart size={24} /></div>
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Low Stock</p>
            <p className="text-3xl font-black text-brand-navy">{items.filter(i => i.currentStock > 0).length}</p>
          </div>
        </div>
      </div>

      <div className="glass-panel overflow-hidden shadow-neu-light flex flex-col min-h-[400px]">
        <div className="p-4 border-b border-brand-charcoal/10 bg-white/30 flex justify-between items-center">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-charcoal/50" size={16} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 outline-none focus:border-brand-purple text-sm"
            />
          </div>
          <button className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-brand-navy font-semibold hover:bg-gray-50 flex items-center gap-2 transition-all text-sm">
            <Filter size={14} /> Filter Supplier
          </button>
        </div>

        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                <th className="px-6 py-4 font-semibold">Product</th>
                <th className="px-6 py-4 font-semibold text-center">Status</th>
                <th className="px-6 py-4 font-semibold text-center">Current Stock</th>
                <th className="px-6 py-4 font-semibold text-center">Reorder Point</th>
                <th className="px-6 py-4 font-semibold">Supplier</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/10 text-sm">
              {filteredItems.map(item => (
                <tr key={item.id} className="hover:bg-white/30 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="font-bold text-brand-navy">{item.name}</p>
                    <p className="text-xs text-gray-500 font-mono mt-0.5">{item.sku}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${item.currentStock === 0 ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}>
                      {item.currentStock === 0 ? 'Out of Stock' : 'Low Stock'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center font-black text-red-600 text-lg">{item.currentStock}</td>
                  <td className="px-6 py-4 text-center font-bold text-gray-500">{item.reorderPoint}</td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-brand-navy">{item.supplier}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5"><Mail size={10}/> {item.email}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleOpenPo(item)} className="px-4 py-2 bg-brand-navy text-white hover:bg-brand-purple rounded-lg font-bold transition-colors flex items-center gap-2 text-xs ml-auto shadow-md">
                      <ShoppingCart size={14} /> Create PO
                    </button>
                  </td>
                </tr>
              ))}
              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-12">
                    <CheckCircle size={40} className="mx-auto text-green-500 mb-3 opacity-50" />
                    <p className="text-gray-500 font-semibold text-lg">All caught up! No low stock alerts.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create PO Modal */}
      <AnimatePresence>
        {showPoModal && selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowPoModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-md bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 bg-white/40">
                <h3 className="font-bold text-brand-navy">Create Purchase Order</h3>
              </div>
              <form onSubmit={handleCreatePo} className="p-6 space-y-4">
                <div className="bg-white/50 p-4 rounded-xl border border-gray-200">
                  <p className="text-xs font-bold text-gray-500 uppercase">Product Details</p>
                  <p className="font-bold text-brand-navy mt-1">{selectedItem.name}</p>
                  <p className="text-sm text-gray-500 mt-1">Current Stock: <strong className="text-red-500">{selectedItem.currentStock}</strong> | Reorder Point: {selectedItem.reorderPoint}</p>
                </div>

                <div className="bg-white/50 p-4 rounded-xl border border-gray-200">
                  <p className="text-xs font-bold text-gray-500 uppercase">Supplier Info</p>
                  <p className="font-bold text-brand-navy mt-1">{selectedItem.supplier}</p>
                  <p className="text-sm text-gray-500 mt-1">{selectedItem.email}</p>
                  <p className="text-xs text-brand-purple mt-2 font-bold">Last PO: {selectedItem.lastPo}</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Order Quantity</label>
                  <input required type="number" min="1" value={poQty} onChange={e => setPoQty(e.target.value)} className="w-full px-4 py-3 border rounded-xl font-bold text-lg" />
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button type="button" onClick={() => setShowPoModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white/50 text-brand-charcoal hover:bg-white transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-purple text-white shadow-neu-dark hover:bg-purple-600 transition-all flex justify-center items-center gap-2">
                    <Mail size={16} /> Send to Supplier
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

export default ReorderAlerts;
