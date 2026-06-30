import React, { useState, useEffect, useMemo } from 'react';
import { Search, Plus, Minus, Trash2, Printer, FileText, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const QuotationBuilder = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  
  // Quotation specific
  const [validUntil, setValidUntil] = useState('');
  const [terms, setTerms] = useState('1. Quotation valid until specified date.\n2. 50% advance required to process order.\n3. Taxes as applicable.');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const mockProducts = [
      { id: 'p1', name: 'Premium Cotton Shirt', sku: 'SHIRT-001', price: 1299, stock: 45, tax: 12 },
      { id: 'p2', name: 'Denim Jeans Classic', sku: 'JEAN-042', price: 1899, stock: 20, tax: 12 },
    ];
    setProducts(mockProducts);
    setCustomers([{ id: 'c1', name: 'Rahul Sharma', phone: '9876543210' }]);
    
    // Default valid until (30 days from now)
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 30);
    setValidUntil(futureDate.toISOString().split('T')[0]);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!searchQuery.trim()) setFilteredProducts([]);
      else setFilteredProducts(products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())));
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery, products]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    else setCart([...cart, { ...product, qty: 1, discountPct: 0 }]);
    setSearchQuery('');
  };

  const updateQty = (id, delta) => setCart(cart.map(item => item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item));
  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));

  const totals = useMemo(() => {
    let subtotal = 0;
    let totalDiscount = 0;
    cart.forEach(item => {
      const lineTotal = item.price * item.qty;
      const discount = lineTotal * (item.discountPct / 100);
      subtotal += lineTotal;
      totalDiscount += discount;
    });
    return { subtotal, discount: totalDiscount, grandTotal: subtotal - totalDiscount };
  }, [cart]);

  const handleGenerateQuotation = () => {
    if (cart.length === 0 || !selectedCustomer) return toast.error('Missing cart items or customer.');
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      toast.success('Quotation generated successfully!');
      window.print();
    }, 1000);
  };

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6 relative">
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #print-section, #print-section * { visibility: visible; }
          #print-section { position: absolute; left: 0; top: 0; width: 100%; }
        }
      `}</style>

      {/* Left Column (60%) */}
      <div className="flex-1 flex flex-col gap-4">
        {/* Search */}
        <div className="relative z-20">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-charcoal/50" size={20} />
          <input 
            type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl glass-input outline-none focus:ring-2 focus:ring-brand-purple/40"
          />
          {filteredProducts.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 p-2 glass-modal bg-white/90 max-h-64 overflow-y-auto border border-brand-charcoal/10">
              {filteredProducts.map(p => (
                <div key={p.id} onClick={() => addToCart(p)} className="p-3 hover:bg-brand-purple/10 cursor-pointer">
                  <h4 className="font-bold">{p.name}</h4><p className="text-brand-purple">₹{p.price}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart */}
        <div className="glass-panel flex-1 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-brand-charcoal/10 bg-white/30"><h3 className="font-bold">Quotation Items</h3></div>
          <div className="flex-1 overflow-y-auto p-4">
            {cart.length === 0 ? <p className="text-center text-gray-400">Add products to build quotation</p> : (
              <table className="w-full text-left">
                <thead><tr className="text-xs uppercase text-gray-500 border-b"><th>Product</th><th>Qty</th><th>Price</th><th>Total</th><th></th></tr></thead>
                <tbody className="divide-y">
                  {cart.map(item => (
                    <tr key={item.id} className="text-sm">
                      <td className="py-3 font-bold">{item.name}</td>
                      <td className="py-3 flex gap-2 items-center">
                        <button onClick={() => updateQty(item.id, -1)} className="p-1 bg-gray-100 rounded"><Minus size={12}/></button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="p-1 bg-gray-100 rounded"><Plus size={12}/></button>
                      </td>
                      <td className="py-3">₹{item.price}</td>
                      <td className="py-3 font-bold">₹{item.price * item.qty}</td>
                      <td className="py-3"><button onClick={() => removeFromCart(item.id)} className="text-red-500"><Trash2 size={16}/></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* Right Column (40%) */}
      <div className="w-full lg:w-[400px] flex flex-col gap-4">
        <div className="glass-panel p-5">
          <h3 className="font-bold mb-4">Customer Details</h3>
          <select 
            className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-brand-purple"
            onChange={(e) => setSelectedCustomer(customers.find(c => c.id === e.target.value) || null)}
          >
            <option value="">Select customer...</option>
            {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>

        <div className="glass-panel p-5">
          <h3 className="font-bold mb-4">Quotation Settings</h3>
          <label className="block text-xs font-bold text-gray-500 mb-1">Valid Until</label>
          <input type="date" value={validUntil} onChange={e => setValidUntil(e.target.value)} className="w-full px-4 py-2 mb-4 rounded-lg border outline-none" />
          
          <label className="block text-xs font-bold text-gray-500 mb-1">Terms & Conditions</label>
          <textarea rows="3" value={terms} onChange={e => setTerms(e.target.value)} className="w-full px-4 py-2 rounded-lg border outline-none text-sm" />
        </div>

        <div className="glass-panel p-5 mt-auto">
          <div className="flex justify-between items-end mb-4 border-t pt-4">
            <span className="font-bold">Total Amount</span>
            <span className="text-3xl font-black text-brand-purple">₹{totals.grandTotal.toFixed(2)}</span>
          </div>
          <button 
            onClick={handleGenerateQuotation}
            disabled={isGenerating || cart.length === 0}
            className="w-full py-4 rounded-xl font-bold bg-brand-navy text-white hover:bg-brand-purple flex justify-center gap-2"
          >
            <FileText size={20} /> {isGenerating ? 'Processing...' : 'Generate Quotation'}
          </button>
        </div>
      </div>

      {/* Hidden Print Section */}
      <div id="print-section" className="hidden p-8 max-w-2xl mx-auto">
        <h1 className="text-2xl font-black text-center mb-4">QUOTATION</h1>
        <p><strong>To:</strong> {selectedCustomer?.name}</p>
        <p><strong>Valid Until:</strong> {validUntil}</p>
        <table className="w-full mt-4 mb-4 text-left border-t border-b">
          <thead><tr className="border-b"><th>Item</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead>
          <tbody>
            {cart.map(i => <tr key={i.id}><td className="py-2">{i.name}</td><td>{i.qty}</td><td>₹{i.price}</td><td>₹{i.price * i.qty}</td></tr>)}
          </tbody>
        </table>
        <div className="text-right font-bold text-xl mb-6">Total: ₹{totals.grandTotal.toFixed(2)}</div>
        <div className="text-sm text-gray-600"><p className="font-bold mb-1">Terms:</p><p className="whitespace-pre-line">{terms}</p></div>
      </div>
    </div>
  );
};
export default QuotationBuilder;
