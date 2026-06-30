import React, { useState } from 'react';
import { ShoppingCart, Plus, Building2, Truck, FileText, CheckCircle, Save, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { addPurchaseOrder, receivePurchaseOrder } from '../../store/inventorySlice';
import toast from 'react-hot-toast';

const MOCK_SUPPLIERS = [];

const Procurement = () => {
  const dispatch = useDispatch();
  const purchaseOrders = useSelector(state => state.inventory.purchaseOrders);
  const products = useSelector(state => state.inventory.products);

  const [activeTab, setActiveTab] = useState('pos');
  const [showPoModal, setShowPoModal] = useState(false);
  const [newPo, setNewPo] = useState({ supplier: '', expected: '' });
  const [items, setItems] = useState([{ id: 1, productId: '', product: '', qty: 1, price: 0 }]);

  const handleAddItem = () => {
    setItems([...items, { id: Date.now(), productId: '', product: '', qty: 1, price: 0 }]);
  };

  const handleRemoveItem = (id) => {
    setItems(items.filter(i => i.id !== id));
  };

  const updateItem = (id, field, value) => {
    setItems(items.map(i => i.id === id ? { ...i, [field]: value } : i));
  };

  const handleProductSelectForItem = (itemId, productId) => {
    const p = products.find(pr => pr.id === productId);
    if (p) {
      setItems(items.map(i =>
        i.id === itemId ? { ...i, productId: p.id, product: p.name, price: p.price } : i
      ));
    }
  };

  const handleSavePo = (e) => {
    e.preventDefault();
    if (!newPo.supplier) return toast.error('Supplier is required');
    const total = items.reduce((sum, item) => sum + (item.qty * item.price), 0);
    dispatch(addPurchaseOrder({
      id: `PO-2026-${String(purchaseOrders.length + 1).padStart(3, '0')}`,
      supplier: newPo.supplier,
      date: new Date().toISOString().split('T')[0],
      expected: newPo.expected,
      status: 'Draft',
      total,
    }));
    setShowPoModal(false);
    toast.success('Purchase Order Created!');
    setNewPo({ supplier: '', expected: '' });
    setItems([{ id: 1, productId: '', product: '', qty: 1, price: 0 }]);
  };

  const handleReceiveGoods = (id) => {
    dispatch(receivePurchaseOrder(id));
    toast.success(`Goods received for ${id}! Stock updated.`);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><ShoppingCart className="text-brand-purple" /> Procurement & POs</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage suppliers, create purchase orders, and track inbound goods.</p>
        </div>
        {activeTab === 'pos' && (
          <button onClick={() => setShowPoModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
            <Plus size={16} /> Create PO
          </button>
        )}
      </div>

      <div className="flex border-b border-brand-charcoal/10 bg-white/40 rounded-t-2xl overflow-hidden glass-panel">
        <button onClick={() => setActiveTab('pos')} className={`flex-1 py-4 font-bold text-sm flex justify-center items-center gap-2 ${activeTab === 'pos' ? 'text-brand-purple border-b-2 border-brand-purple bg-white/50' : 'text-gray-500 hover:bg-white/30'}`}>
          <FileText size={16} /> Purchase Orders
        </button>
        <button onClick={() => setActiveTab('suppliers')} className={`flex-1 py-4 font-bold text-sm flex justify-center items-center gap-2 ${activeTab === 'suppliers' ? 'text-brand-purple border-b-2 border-brand-purple bg-white/50' : 'text-gray-500 hover:bg-white/30'}`}>
          <Building2 size={16} /> Supplier Directory
        </button>
      </div>

      <div className="glass-panel p-6 shadow-neu-light min-h-[500px]">
        {activeTab === 'pos' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                  <th className="px-6 py-4 font-semibold">PO Number</th>
                  <th className="px-6 py-4 font-semibold">Supplier</th>
                  <th className="px-6 py-4 font-semibold">Expected Delivery</th>
                  <th className="px-6 py-4 font-semibold text-right">Total Amount</th>
                  <th className="px-6 py-4 font-semibold text-center">Status</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-charcoal/10 text-sm">
                {purchaseOrders.map(po => (
                  <tr key={po.id} className="hover:bg-white/30 transition-colors">
                    <td className="px-6 py-4 font-bold text-brand-navy">{po.id}</td>
                    <td className="px-6 py-4 font-semibold text-gray-700">{po.supplier}</td>
                    <td className="px-6 py-4 text-gray-500 flex items-center gap-1"><Truck size={14} /> {po.expected || '—'}</td>
                    <td className="px-6 py-4 text-right font-black text-brand-purple">₹{po.total.toLocaleString()}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                        po.status === 'Draft' ? 'bg-gray-100 text-gray-600' :
                        po.status === 'Sent' ? 'bg-blue-100 text-blue-700' :
                        po.status === 'Partially Received' ? 'bg-orange-100 text-orange-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {po.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {po.status !== 'Fulfilled' ? (
                        <button onClick={() => handleReceiveGoods(po.id)} className="text-xs font-bold bg-green-50 text-green-600 hover:bg-green-100 px-3 py-1.5 rounded transition-colors">
                          Receive Goods
                        </button>
                      ) : (
                        <span className="text-xs text-gray-400 font-semibold"><CheckCircle size={14} className="inline mr-1" />Received</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'suppliers' && (
          <div className="text-center py-12">
            <Building2 size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-brand-navy mb-2">Supplier Directory</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-6">Manage your vendors, their contact details, GSTIN, and payment terms in one place.</p>
            <div className="max-w-md mx-auto space-y-2">
              {MOCK_SUPPLIERS.map(s => (
                <div key={s} className="flex justify-between items-center p-3 bg-white/60 rounded-lg border border-gray-100 text-left">
                  <p className="font-bold text-brand-navy text-sm">{s}</p>
                  <button className="text-xs text-brand-purple font-bold hover:underline">View</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Create PO Modal */}
      <AnimatePresence>
        {showPoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowPoModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-3xl bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden max-h-[90vh] flex flex-col">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">Create Purchase Order</h3>
                <button onClick={() => setShowPoModal(false)} className="text-gray-500 hover:text-red-500 font-bold text-sm">Close</button>
              </div>
              <div className="p-6 overflow-y-auto flex-1">
                <form id="po-form" onSubmit={handleSavePo} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1">Supplier *</label>
                      <select required value={newPo.supplier} onChange={e => setNewPo({ ...newPo, supplier: e.target.value })} className="w-full px-4 py-2 border rounded-xl bg-white text-sm font-bold">
                        <option value="">Select Supplier...</option>
                        {MOCK_SUPPLIERS.map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1">Expected Delivery Date *</label>
                      <input required type="date" value={newPo.expected} onChange={e => setNewPo({ ...newPo, expected: e.target.value })} className="w-full px-4 py-2 border rounded-xl bg-white text-sm" />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <h4 className="font-bold text-sm text-brand-navy mb-3">Line Items</h4>
                    <div className="space-y-3">
                      <div className="grid grid-cols-12 gap-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider px-2">
                        <div className="col-span-6">Product</div>
                        <div className="col-span-2 text-center">Qty</div>
                        <div className="col-span-3 text-right">Unit Price (₹)</div>
                        <div className="col-span-1" />
                      </div>

                      {items.map(item => (
                        <div key={item.id} className="grid grid-cols-12 gap-3 items-center bg-white p-2 rounded-lg border border-gray-100">
                          <div className="col-span-6">
                            <select
                              required
                              value={item.productId}
                              onChange={e => handleProductSelectForItem(item.id, e.target.value)}
                              className="w-full px-3 py-1.5 border border-gray-200 rounded text-sm outline-none focus:border-brand-purple bg-white font-semibold"
                            >
                              <option value="" disabled>Select product...</option>
                              {products.map(p => <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>)}
                            </select>
                          </div>
                          <div className="col-span-2">
                            <input required type="number" min="1" value={item.qty} onChange={e => updateItem(item.id, 'qty', Number(e.target.value))} className="w-full px-3 py-1.5 border border-gray-200 rounded text-sm text-center outline-none focus:border-brand-purple" />
                          </div>
                          <div className="col-span-3 relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">₹</span>
                            <input required type="number" min="0" value={item.price} onChange={e => updateItem(item.id, 'price', Number(e.target.value))} className="w-full pl-6 pr-3 py-1.5 border border-gray-200 rounded text-sm text-right outline-none focus:border-brand-purple font-mono" />
                          </div>
                          <div className="col-span-1 text-center">
                            {items.length > 1 && (
                              <button type="button" onClick={() => handleRemoveItem(item.id)} className="text-red-400 hover:text-red-600 transition-colors p-1"><Trash2 size={16} /></button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    <button type="button" onClick={handleAddItem} className="mt-3 text-sm font-bold text-brand-purple flex items-center gap-1 hover:underline">
                      <Plus size={14} /> Add Line Item
                    </button>
                  </div>

                  <div className="bg-brand-navy/5 p-4 rounded-xl flex justify-between items-center">
                    <span className="font-bold text-gray-500 uppercase tracking-widest text-xs">Estimated Total</span>
                    <span className="text-2xl font-black text-brand-navy">₹{items.reduce((sum, i) => sum + (i.qty * i.price), 0).toLocaleString()}</span>
                  </div>
                </form>
              </div>
              <div className="px-6 py-4 bg-white/40 border-t border-brand-charcoal/10 flex justify-end gap-3">
                <button onClick={() => setShowPoModal(false)} className="px-6 py-2 rounded-xl font-bold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all">Cancel</button>
                <button type="submit" form="po-form" className="px-6 py-2 rounded-xl font-bold bg-brand-navy text-white shadow-md hover:bg-brand-purple transition-all flex items-center gap-2">
                  <Save size={16} /> Save Draft
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Procurement;
