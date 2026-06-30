import React, { useState } from 'react';
import { Columns, Plus, X, Search, Package } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';

const ProductComparison = () => {
  const allProducts = useSelector(state => state.inventory.products);

  const [comparedProducts, setComparedProducts] = useState(() => {
    // Pre-select first 2 products from the live store
    return allProducts.slice(0, 2);
  });
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddProduct = (product) => {
    if (comparedProducts.length >= 3) {
      toast('You can compare up to 3 products at a time.', { icon: '⚠️' });
      return;
    }
    if (comparedProducts.find(p => p.id === product.id)) return;
    setComparedProducts([...comparedProducts, product]);
    setShowSearch(false);
    setSearchQuery('');
  };

  const removeProduct = (id) => {
    setComparedProducts(comparedProducts.filter(p => p.id !== id));
  };

  // Gather all spec keys from currently compared products
  const allSpecs = Array.from(
    new Set(comparedProducts.flatMap(p => Object.keys(p.specs ?? {})))
  );

  const filteredCatalog = allProducts.filter(
    p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !comparedProducts.find(cp => cp.id === p.id)
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2">
            <Columns className="text-brand-purple" /> Product Comparison
          </h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Side-by-side analysis of product specifications and pricing.</p>
        </div>
        <button
          onClick={() => setShowSearch(true)}
          disabled={comparedProducts.length >= 3}
          className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus size={16} /> Add to Compare
        </button>
      </div>

      <div className="glass-panel overflow-hidden shadow-neu-light">
        {comparedProducts.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center">
            <Columns size={48} className="text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-gray-500">No products selected</h3>
            <p className="text-sm text-gray-400 mt-2 mb-6">Add products to see a side-by-side comparison.</p>
            <button onClick={() => setShowSearch(true)} className="px-6 py-2 bg-brand-purple text-white rounded-lg font-bold shadow-md">Browse Catalog</button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr>
                  <th className="p-6 bg-brand-navy/5 border-b border-r border-brand-charcoal/10 w-48 align-bottom text-xs font-bold text-gray-500 uppercase tracking-widest">
                    Product Details
                  </th>
                  {comparedProducts.map(p => (
                    <th key={p.id} className="p-6 bg-white/40 border-b border-r border-brand-charcoal/10 relative text-center w-64 group">
                      <button onClick={() => removeProduct(p.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                        <X size={14} />
                      </button>
                      <div className="bg-gray-100 w-24 h-24 mx-auto rounded-xl flex items-center justify-center mb-4">
                        <Package size={32} className="text-gray-400" />
                      </div>
                      <h3 className="font-bold text-brand-navy text-lg mb-1">{p.name}</h3>
                      <p className="text-xs font-semibold text-gray-500">{p.category}</p>
                      <p className="text-[10px] font-mono text-gray-400 mt-0.5">{p.sku}</p>
                    </th>
                  ))}
                  {/* Empty filler slots if less than 3 */}
                  {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => (
                    <th key={i} className="p-6 bg-brand-navy/5 border-b border-brand-charcoal/10 text-center w-64 border-r border-brand-charcoal/10">
                      <button onClick={() => setShowSearch(true)} className="w-16 h-16 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center mx-auto text-gray-400 hover:text-brand-purple hover:border-brand-purple hover:bg-brand-purple/5 transition-colors">
                        <Plus size={24} />
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-charcoal/10 text-sm">

                {/* Price Row */}
                <tr className="hover:bg-white/30 transition-colors">
                  <td className="px-6 py-4 bg-brand-navy/5 border-r border-brand-charcoal/10 font-bold text-gray-600">Price (MRP)</td>
                  {comparedProducts.map(p => (
                    <td key={p.id} className="px-6 py-4 border-r border-brand-charcoal/10 text-center font-black text-brand-purple text-lg">
                      ₹{p.price.toLocaleString()}
                    </td>
                  ))}
                  {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => <td key={i} className="border-r border-brand-charcoal/10 bg-brand-navy/5" />)}
                </tr>

                {/* Stock Row */}
                <tr className="hover:bg-white/30 transition-colors">
                  <td className="px-6 py-4 bg-brand-navy/5 border-r border-brand-charcoal/10 font-bold text-gray-600">Stock Availability</td>
                  {comparedProducts.map(p => (
                    <td key={p.id} className="px-6 py-4 border-r border-brand-charcoal/10 text-center">
                      <span className={`px-2 py-1 rounded text-xs font-bold inline-flex items-center justify-center gap-1 ${
                        p.status === 'In Stock' ? 'bg-green-100 text-green-700' :
                        p.status === 'Low Stock' ? 'bg-orange-100 text-orange-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {p.stock.toLocaleString()} units
                      </span>
                    </td>
                  ))}
                  {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => <td key={i} className="border-r border-brand-charcoal/10 bg-brand-navy/5" />)}
                </tr>

                {/* GST Row */}
                <tr className="hover:bg-white/30 transition-colors">
                  <td className="px-6 py-4 bg-brand-navy/5 border-r border-brand-charcoal/10 font-bold text-gray-600">GST Rate</td>
                  {comparedProducts.map(p => (
                    <td key={p.id} className="px-6 py-4 border-r border-brand-charcoal/10 text-center font-semibold text-gray-700">
                      {p.gst ?? 18}%
                    </td>
                  ))}
                  {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => <td key={i} className="border-r border-brand-charcoal/10 bg-brand-navy/5" />)}
                </tr>

                {/* Dynamic Specs Rows */}
                {allSpecs.map(spec => (
                  <tr key={spec} className="hover:bg-white/30 transition-colors">
                    <td className="px-6 py-4 bg-brand-navy/5 border-r border-brand-charcoal/10 font-bold text-gray-600">{spec}</td>
                    {comparedProducts.map(p => (
                      <td key={p.id} className="px-6 py-4 border-r border-brand-charcoal/10 text-center text-gray-700 font-medium">
                        {(p.specs ?? {})[spec] || <span className="text-gray-300">—</span>}
                      </td>
                    ))}
                    {Array.from({ length: 3 - comparedProducts.length }).map((_, i) => <td key={i} className="border-r border-brand-charcoal/10 bg-brand-navy/5" />)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Search / Add Modal */}
      <AnimatePresence>
        {showSearch && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowSearch(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-lg bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-brand-navy">Add Product to Compare</h3>
                  <button onClick={() => setShowSearch(false)} className="text-gray-500 hover:text-red-500"><X size={20} /></button>
                </div>

                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    autoFocus
                    placeholder="Search by product name or SKU..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:border-brand-purple font-semibold"
                  />
                </div>

                <div className="max-h-64 overflow-y-auto space-y-2">
                  {filteredCatalog.length > 0 ? filteredCatalog.map(p => (
                    <div key={p.id} className="flex justify-between items-center p-3 bg-white/60 hover:bg-white rounded-lg border border-gray-100 transition-colors">
                      <div>
                        <p className="font-bold text-brand-navy text-sm">{p.name}</p>
                        <p className="text-xs text-gray-500">₹{p.price.toLocaleString()} • {p.category} • {p.sku}</p>
                      </div>
                      <button onClick={() => handleAddProduct(p)} className="px-3 py-1.5 bg-brand-purple/10 text-brand-purple hover:bg-brand-purple hover:text-white rounded-lg text-xs font-bold transition-colors">
                        Add
                      </button>
                    </div>
                  )) : (
                    <div className="text-center py-6 text-gray-500 font-semibold text-sm">
                      {searchQuery ? `No products found matching "${searchQuery}"` : 'All products are already being compared.'}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductComparison;
