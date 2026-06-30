import React, { useState } from 'react';
import { Package, Plus, Search, Filter, Edit2, Trash2, Barcode, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_PRODUCTS = [];

const Products = () => {
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newProduct, setNewProduct] = useState({ sku: '', name: '', category: 'Apparel', price: '', stock: '' });

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddProduct = (e) => {
    e.preventDefault();
    const stock = Number(newProduct.stock);
    const status = stock === 0 ? 'Out of Stock' : stock < 10 ? 'Low Stock' : 'In Stock';
    
    const product = {
      id: `p_${Date.now()}`,
      ...newProduct,
      price: Number(newProduct.price),
      stock,
      status
    };
    
    setProducts([product, ...products]);
    setShowModal(false);
    setNewProduct({ sku: '', name: '', category: 'Apparel', price: '', stock: '' });
    toast.success('Product added successfully!');
  };

  const handleGenerateBarcode = (sku) => {
    toast.success(`Barcode generated and printed for SKU: ${sku}`);
  };

  const handleDelete = (id) => {
    if(window.confirm('Delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
      toast.success('Product deleted.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Package className="text-brand-purple" /> Products Master</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage your inventory, pricing, and variants.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Plus size={16} /> Add Product
        </button>
      </div>

      <div className="glass-panel p-4 flex gap-4 items-center shadow-neu-light">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-charcoal/50" size={20} />
          <input 
            type="text" 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search products by name or SKU..."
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
                <th className="px-6 py-4 font-semibold">SKU / Barcode</th>
                <th className="px-6 py-4 font-semibold">Product Name</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold text-right">Price</th>
                <th className="px-6 py-4 font-semibold text-right">Stock</th>
                <th className="px-6 py-4 font-semibold text-center">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/10 text-sm">
              {filteredProducts.map(p => (
                <tr key={p.id} className="hover:bg-white/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-brand-purple bg-brand-purple/10 px-2 py-0.5 rounded">{p.sku}</span>
                      <button onClick={() => handleGenerateBarcode(p.sku)} className="p-1 text-gray-400 hover:text-brand-navy" title="Print Barcode">
                        <Barcode size={16} />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold text-brand-navy">{p.name}</td>
                  <td className="px-6 py-4 text-gray-500 font-semibold">{p.category}</td>
                  <td className="px-6 py-4 text-right font-black">₹{p.price.toLocaleString()}</td>
                  <td className="px-6 py-4 text-right font-bold">{p.stock}</td>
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
                      <button className="p-2 bg-white/50 hover:bg-white rounded-lg text-brand-purple transition-colors border border-white"><Edit2 size={16} /></button>
                      <button onClick={() => handleDelete(p.id)} className="p-2 bg-white/50 hover:bg-white rounded-lg text-red-500 transition-colors border border-white"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && (
                <tr><td colSpan="7" className="text-center py-10 text-gray-500 font-semibold">No products found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-lg bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">Add New Product</h3>
                <button onClick={() => setShowModal(false)}><X size={20}/></button>
              </div>
              <form onSubmit={handleAddProduct} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">SKU</label>
                    <input required type="text" value={newProduct.sku} onChange={e => setNewProduct({...newProduct, sku: e.target.value.toUpperCase()})} className="w-full px-4 py-2 border rounded-xl font-mono uppercase" placeholder="e.g. ITEM-001" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Category</label>
                    <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white">
                      <option>Apparel</option>
                      <option>Electronics</option>
                      <option>Groceries</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Product Name</label>
                  <input required type="text" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="Product name..." />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Selling Price (₹)</label>
                    <input required type="number" min="0" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} className="w-full px-4 py-2 border rounded-xl" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Initial Stock</label>
                    <input required type="number" min="0" value={newProduct.stock} onChange={e => setNewProduct({...newProduct, stock: e.target.value})} className="w-full px-4 py-2 border rounded-xl" />
                  </div>
                </div>

                <div className="p-4 bg-gray-100 rounded-xl border border-gray-200 border-dashed">
                  <p className="text-sm font-semibold text-gray-600 mb-2">Variants (Optional)</p>
                  <button type="button" className="text-xs font-bold text-brand-purple flex items-center gap-1 hover:underline"><Plus size={14}/> Add Size/Color Variant</button>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white/50 text-brand-charcoal hover:bg-white transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all">Save Product</button>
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
