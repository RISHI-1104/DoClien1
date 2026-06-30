import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Minus, Trash2, Printer, CreditCard, Banknote, Landmark, UserPlus, Receipt } from 'lucide-react';
import { db } from '../../utils/firebase';
import toast from 'react-hot-toast';

const Billing = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [loading, setLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Mock Products & Customers since Firebase might be empty
  useEffect(() => {
    const mockProducts = [
      { id: 'p1', name: 'Premium Cotton Shirt', sku: 'SHIRT-001', price: 1299, stock: 45, tax: 12 },
      { id: 'p2', name: 'Denim Jeans Classic', sku: 'JEAN-042', price: 1899, stock: 20, tax: 12 },
      { id: 'p3', name: 'Wireless Earbuds Pro', sku: 'TECH-101', price: 3499, stock: 15, tax: 18 },
      { id: 'p4', name: 'Organic Green Tea', sku: 'GROC-05', price: 350, stock: 120, tax: 5 },
    ];
    setProducts(mockProducts);
    
    const mockCustomers = [
      { id: 'c1', name: 'Rahul Sharma', phone: '9876543210', credit: 5000 },
      { id: 'c2', name: 'Priya Patel', phone: '9123456789', credit: 0 },
    ];
    setCustomers(mockCustomers);
  }, []);

  // Debounced Search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.trim() === '') {
        setFilteredProducts([]);
      } else {
        const lowerQ = searchQuery.toLowerCase();
        setFilteredProducts(products.filter(p => p.name.toLowerCase().includes(lowerQ) || p.sku.toLowerCase().includes(lowerQ)));
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery, products]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      if (existing.qty >= product.stock) {
        toast.error('Not enough stock available');
        return;
      }
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1, discountPct: 0 }]);
    }
    setSearchQuery('');
  };

  const updateQty = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.qty + delta);
        if (newQty > item.stock) {
          toast.error('Cannot exceed available stock');
          return item;
        }
        return { ...item, qty: newQty };
      }
      return item;
    }));
  };

  const updateDiscount = (id, pct) => {
    const val = Math.max(0, Math.min(100, Number(pct)));
    setCart(cart.map(item => item.id === id ? { ...item, discountPct: val } : item));
  };

  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));

  // Calculations
  const totals = useMemo(() => {
    let subtotal = 0;
    let totalDiscount = 0;
    let totalTax = 0;

    cart.forEach(item => {
      const lineTotal = item.price * item.qty;
      const discount = lineTotal * (item.discountPct / 100);
      const taxable = lineTotal - discount;
      const tax = taxable * (item.tax / 100);

      subtotal += lineTotal;
      totalDiscount += discount;
      totalTax += tax;
    });

    return {
      subtotal,
      discount: totalDiscount,
      taxable: subtotal - totalDiscount,
      tax: totalTax,
      grandTotal: subtotal - totalDiscount + totalTax
    };
  }, [cart]);

  const handleGenerateInvoice = async () => {
    if (cart.length === 0) return toast.error('Cart is empty');
    if (!selectedCustomer) return toast.error('Please select a customer');

    setIsGenerating(true);
    try {
      // Simulate API call to Firebase
      await new Promise(r => setTimeout(r, 1500));
      
      toast.success('Invoice Generated Successfully!', { icon: '🎉' });
      
      // Open Print View (Mock)
      window.print();
      
      // Reset
      setCart([]);
      setSelectedCustomer(null);
    } catch (e) {
      toast.error('Failed to generate invoice');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6 relative">
      {/* Print CSS explicitly hidden from normal view */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #print-section, #print-section * { visibility: visible; }
          #print-section { position: absolute; left: 0; top: 0; width: 100%; }
        }
      `}</style>

      {/* LEFT COLUMN: Products & Cart (60%) */}
      <div className="flex-1 flex flex-col gap-4">
        {/* Search Bar */}
        <div className="relative z-20">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-charcoal/50" size={20} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search products by name or SKU..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl glass-input text-brand-navy font-semibold outline-none focus:ring-2 focus:ring-brand-purple/40 shadow-neu-light"
            />
          </div>
          
          {/* Search Dropdown */}
          {filteredProducts.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="absolute top-full left-0 right-0 mt-2 p-2 glass-modal bg-white/90 max-h-64 overflow-y-auto z-50 border border-brand-charcoal/10"
            >
              {filteredProducts.map(p => (
                <div 
                  key={p.id} 
                  onClick={() => addToCart(p)}
                  className="p-3 hover:bg-brand-purple/10 rounded-xl cursor-pointer flex justify-between items-center transition-colors"
                >
                  <div>
                    <h4 className="font-bold text-brand-navy">{p.name}</h4>
                    <p className="text-xs text-brand-charcoal/60 font-mono">{p.sku}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-brand-purple">₹{p.price}</p>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-charcoal/10 text-brand-charcoal">Stock: {p.stock}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Cart Table */}
        <div className="glass-panel flex-1 flex flex-col overflow-hidden shadow-neu-light">
          <div className="p-4 border-b border-brand-charcoal/10 bg-white/30">
            <h3 className="font-bold text-brand-navy">Current Cart ({cart.length} items)</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-brand-charcoal/40">
                <Search size={48} className="mb-4 opacity-20" />
                <p className="font-semibold">Search products above to start billing</p>
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                    <th className="pb-3">Product</th>
                    <th className="pb-3 text-center">Qty</th>
                    <th className="pb-3 text-right">Price</th>
                    <th className="pb-3 text-center">Dis %</th>
                    <th className="pb-3 text-right">Total</th>
                    <th className="pb-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-charcoal/5">
                  {cart.map(item => (
                    <tr key={item.id} className="text-sm">
                      <td className="py-4">
                        <p className="font-bold text-brand-navy truncate max-w-[200px]">{item.name}</p>
                        <p className="text-xs text-brand-charcoal/50">{item.sku} (+{item.tax}% GST)</p>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 rounded bg-brand-charcoal/10 flex items-center justify-center hover:bg-brand-charcoal/20 transition-colors"><Minus size={12}/></button>
                          <span className="w-6 text-center font-bold">{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 rounded bg-brand-charcoal/10 flex items-center justify-center hover:bg-brand-charcoal/20 transition-colors"><Plus size={12}/></button>
                        </div>
                      </td>
                      <td className="py-4 text-right font-semibold text-brand-charcoal">₹{item.price}</td>
                      <td className="py-4 text-center">
                        <input 
                          type="number" value={item.discountPct} onChange={e => updateDiscount(item.id, e.target.value)}
                          className="w-12 text-center py-1 rounded bg-white/50 border border-brand-charcoal/20 outline-none focus:border-brand-purple"
                        />
                      </td>
                      <td className="py-4 text-right font-bold text-brand-navy">
                        ₹{((item.price * item.qty) * (1 - item.discountPct / 100)).toFixed(2)}
                      </td>
                      <td className="py-4 text-right">
                        <button onClick={() => removeFromCart(item.id)} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Customer & Payment (40%) */}
      <div className="w-full lg:w-[400px] flex flex-col gap-4 flex-shrink-0 z-10">
        
        {/* Customer Selector */}
        <div className="glass-panel p-5 shadow-neu-light">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-brand-navy">Customer Details</h3>
            {!selectedCustomer && (
              <button className="text-xs font-bold text-brand-purple flex items-center gap-1 hover:underline">
                <UserPlus size={14} /> New
              </button>
            )}
          </div>
          
          {selectedCustomer ? (
            <div className="p-4 bg-brand-purple/5 border border-brand-purple/20 rounded-xl relative">
              <button onClick={() => setSelectedCustomer(null)} className="absolute top-2 right-2 text-xs text-brand-charcoal/50 hover:text-red-500">Change</button>
              <h4 className="font-bold text-brand-navy text-lg">{selectedCustomer.name}</h4>
              <p className="text-sm text-brand-charcoal/70">{selectedCustomer.phone}</p>
              {selectedCustomer.credit > 0 && (
                <div className="mt-2 text-xs font-bold text-orange-600 bg-orange-100 inline-block px-2 py-1 rounded">
                  Outstanding: ₹{selectedCustomer.credit}
                </div>
              )}
            </div>
          ) : (
            <select 
              className="w-full px-4 py-3 rounded-xl bg-white/50 border border-brand-charcoal/20 outline-none focus:border-brand-purple font-semibold text-brand-charcoal"
              onChange={(e) => {
                if (e.target.value) {
                  setSelectedCustomer(customers.find(c => c.id === e.target.value));
                }
              }}
            >
              <option value="">Select an existing customer...</option>
              {customers.map(c => <option key={c.id} value={c.id}>{c.name} - {c.phone}</option>)}
            </select>
          )}
        </div>

        {/* Payment Methods */}
        <div className="glass-panel p-5 shadow-neu-light">
          <h3 className="font-bold text-brand-navy mb-4">Payment Method</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'UPI', icon: Landmark },
              { id: 'Card', icon: CreditCard },
              { id: 'Cash', icon: Banknote },
              { id: 'Credit', icon: Receipt },
            ].map(method => (
              <div 
                key={method.id}
                onClick={() => setPaymentMethod(method.id)}
                className={`p-3 rounded-xl border-2 flex items-center gap-2 cursor-pointer transition-all ${paymentMethod === method.id ? 'border-brand-purple bg-brand-purple/10 text-brand-purple' : 'border-transparent bg-white/50 text-brand-charcoal hover:bg-white/80'}`}
              >
                <method.icon size={18} />
                <span className="font-bold text-sm">{method.id}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bill Summary */}
        <div className="glass-panel p-5 shadow-neu-light mt-auto flex flex-col gap-3">
          <div className="flex justify-between text-sm text-brand-charcoal/80 font-medium">
            <span>Subtotal</span>
            <span>₹{totals.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-green-600 font-medium">
            <span>Discount</span>
            <span>-₹{totals.discount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-brand-charcoal/80 font-medium">
            <span>Taxable Amount</span>
            <span>₹{totals.taxable.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-brand-charcoal/80 font-medium pb-3 border-b border-brand-charcoal/10">
            <span>GST Amount</span>
            <span>₹{totals.tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-end pt-1">
            <span className="text-lg font-bold text-brand-navy">Grand Total</span>
            <span className="text-3xl font-black text-brand-purple">₹{totals.grandTotal.toFixed(2)}</span>
          </div>

          <button 
            onClick={handleGenerateInvoice}
            disabled={isGenerating || cart.length === 0}
            className="w-full py-4 mt-4 rounded-xl font-black text-lg bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple hover:shadow-[0_4px_25px_rgba(124,58,237,0.5)] transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isGenerating ? 'Processing...' : (
              <>
                <Printer size={20} /> Generate Invoice
              </>
            )}
          </button>
        </div>
      </div>

      {/* Hidden Print Section */}
      <div id="print-section" className="hidden bg-white text-black p-8 max-w-2xl mx-auto">
        <div className="text-center mb-8 border-b pb-4">
          <h1 className="text-3xl font-black tracking-widest">DOCLIEN</h1>
          <p className="text-sm">Tax Invoice</p>
        </div>
        <div className="mb-6 flex justify-between">
          <div>
            <p className="font-bold">Bill To:</p>
            <p>{selectedCustomer?.name}</p>
            <p>{selectedCustomer?.phone}</p>
          </div>
          <div className="text-right">
            <p className="font-bold">Date: {new Date().toLocaleDateString()}</p>
            <p>Method: {paymentMethod}</p>
          </div>
        </div>
        <table className="w-full mb-8 text-left border-t border-b py-2">
          <thead>
            <tr className="border-b">
              <th className="py-2">Item</th>
              <th>Qty</th>
              <th>Price</th>
              <th className="text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {cart.map(i => (
              <tr key={i.id} className="border-b border-gray-100">
                <td className="py-2">{i.name}</td>
                <td>{i.qty}</td>
                <td>₹{i.price}</td>
                <td className="text-right">₹{(i.price * i.qty).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-end">
          <div className="w-48">
            <div className="flex justify-between mb-1"><span>Subtotal:</span><span>₹{totals.subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between mb-1 text-green-600"><span>Discount:</span><span>-₹{totals.discount.toFixed(2)}</span></div>
            <div className="flex justify-between mb-1"><span>Tax:</span><span>₹{totals.tax.toFixed(2)}</span></div>
            <div className="flex justify-between font-bold text-xl mt-2 pt-2 border-t"><span>Total:</span><span>₹{totals.grandTotal.toFixed(2)}</span></div>
          </div>
        </div>
        <div className="text-center mt-12 text-sm text-gray-500">
          Thank you for your business!
        </div>
      </div>

    </div>
  );
};

export default Billing;
