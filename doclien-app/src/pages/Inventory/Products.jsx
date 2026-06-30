import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Filter, MoreVertical, Edit2, Trash2, Package, X, Save } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { addProduct, editProduct, deleteProduct } from '../../store/inventorySlice';
import toast from 'react-hot-toast';

const CATEGORIES = ['Construction', 'Paint', 'Chemical', 'Furniture', 'Electronics', 'Apparel', 'Accessories', 'Groceries', 'Other'];
const GST_RATES = [0, 5, 12, 18, 28];

const emptyForm = { name: '', sku: '', category: 'Construction', stock: '', price: '', gst: 18, specs: {} };

const Products = () => {
  const dispatch = useDispatch();
  const products = useSelector(state => state.inventory.products);

  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openAdd = () => {
    setEditingProduct(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (p) => {
    setEditingProduct(p);
    setForm({ name: p.name, sku: p.sku, category: p.category, stock: p.stock, price: p.price, gst: p.gst ?? 18, specs: p.specs ?? {} });
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingProduct) {
      dispatch(editProduct({
        id: editingProduct.id,
        name: form.name,
        sku: form.sku.toUpperCase(),
        category: form.category,
        stock: Number(form.stock),
        price: Number(form.price),
        gst: Number(form.gst),
        specs: form.specs,
      }));
      toast.success('Product updated!');
    } else {
      dispatch(addProduct({
        id: `p_${Date.now()}`,
        name: form.name,
        sku: form.sku.toUpperCase(),
        category: form.category,
        stock: Number(form.stock),
        price: Number(form.price),
        gst: Number(form.gst),
        specs: form.specs,
      }));
      toast.success('Product added!');
    }
    setShowModal(false);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Delete "${name}"? This cannot be undone.`)) {
      dispatch(deleteProduct(id));
      toast.success('Product deleted.');
    }
  };

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Header & Controls */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-black text-brand-navy tracking-tight">Product Inventory</h1>
          <p className="text-brand-charcoal/60 text-sm font-medium">Manage your products, stock levels, and pricing.</p>
        </div>
        <button
          onClick={openAdd}
          className="px-6 py-2.5 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all flex items-center gap-2"
        >
          <Plus size={18} /> Add Product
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

      {/* Table Area */}
      <div className="glass-panel flex-1 overflow-hidden shadow-neu-light flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10 sticky top-0 backdrop-blur-md z-10">
                <th className="px-6 py-4 font-semibold">Product Name</th>
                <th className="px-6 py-4 font-semibold">SKU</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold text-right">Stock Level</th>
                <th className="px-6 py-4 font-semibold text-right">Price</th>
                <th className="px-6 py-4 font-semibold text-right">GST</th>
                <th className="px-6 py-4 font-semibold text-center">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/10 text-sm">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center text-brand-charcoal/50 font-semibold">
                    No products found matching your search.
                  </td>
                </tr>
              ) : (
                filteredProducts.map(p => (
                  <tr key={p.id} className="hover:bg-white/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-brand-charcoal/5 flex items-center justify-center text-brand-charcoal/50 border border-white">
                          <Package size={20} />
                        </div>
                        <span className="font-bold text-brand-navy group-hover:text-brand-purple transition-colors">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-brand-charcoal font-mono text-xs">{p.sku}</td>
                    <td className="px-6 py-4 text-brand-charcoal font-semibold">{p.category}</td>
                    <td className="px-6 py-4 text-right font-bold text-brand-navy">{p.stock.toLocaleString()} units</td>
                    <td className="px-6 py-4 text-right font-bold text-brand-navy">₹{p.price.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right font-semibold text-gray-600">{p.gst ?? 18}%</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        p.status === 'In Stock' ? 'bg-green-100 text-green-700' :
                        p.status === 'Low Stock' ? 'bg-orange-100 text-orange-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openEdit(p)} className="p-2 bg-white/50 hover:bg-white rounded-lg text-brand-purple transition-colors border border-white" title="Edit"><Edit2 size={16} /></button>
                        <button onClick={() => handleDelete(p.id, p.name)} className="p-2 bg-white/50 hover:bg-red-50 rounded-lg text-red-500 transition-colors border border-white" title="Delete"><Trash2 size={16} /></button>
                        <button className="p-2 bg-white/50 hover:bg-white rounded-lg text-brand-charcoal transition-colors border border-white"><MoreVertical size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Info */}
        <div className="p-4 border-t border-brand-charcoal/10 bg-white/30 flex justify-between items-center text-sm font-semibold text-brand-charcoal/60">
          <span>Showing {filteredProducts.length} of {products.length} products</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 rounded border border-brand-charcoal/20 hover:bg-white transition-colors" disabled>Prev</button>
            <button className="px-3 py-1 rounded bg-brand-purple text-white transition-colors">1</button>
            <button className="px-3 py-1 rounded border border-brand-charcoal/20 hover:bg-white transition-colors">Next</button>
          </div>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-lg bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden max-h-[90vh] flex flex-col">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-red-500"><X size={20} /></button>
              </div>
              <form onSubmit={handleSave} className="p-6 space-y-4 overflow-y-auto flex-1">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Product Name *</label>
                  <input required type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2 border rounded-xl bg-white" placeholder="e.g. Premium Concrete Mix" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">SKU *</label>
                    <input required type="text" value={form.sku} onChange={e => setForm({ ...form, sku: e.target.value })} className="w-full px-4 py-2 border rounded-xl bg-white font-mono uppercase" placeholder="e.g. PCM-101" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Category *</label>
                    <select required value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-2 border rounded-xl bg-white font-semibold">
                      {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Stock (Units) *</label>
                    <input required type="number" min="0" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} className="w-full px-4 py-2 border rounded-xl bg-white" placeholder="0" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Price (₹) *</label>
                    <input required type="number" min="0" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} className="w-full px-4 py-2 border rounded-xl bg-white" placeholder="0" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">GST Rate</label>
                    <select value={form.gst} onChange={e => setForm({ ...form, gst: Number(e.target.value) })} className="w-full px-4 py-2 border rounded-xl bg-white font-semibold">
                      {GST_RATES.map(r => <option key={r} value={r}>{r}%</option>)}
                    </select>
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white/50 text-brand-charcoal hover:bg-white transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all flex justify-center items-center gap-2">
                    <Save size={16} /> {editingProduct ? 'Save Changes' : 'Add Product'}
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

export default Products;
