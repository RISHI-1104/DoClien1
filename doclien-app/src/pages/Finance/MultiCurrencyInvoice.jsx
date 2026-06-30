import React, { useState, useMemo } from 'react';
import { FileText, Plus, Trash2, Globe, Save, IndianRupee } from 'lucide-react';
import toast from 'react-hot-toast';

const CURRENCIES = [
  { code: 'USD', symbol: '$', defaultRate: 83.5 },
  { code: 'EUR', symbol: '€', defaultRate: 89.2 },
  { code: 'GBP', symbol: '£', defaultRate: 104.1 },
  { code: 'AED', symbol: 'د.إ', defaultRate: 22.7 }
];

const MultiCurrencyInvoice = () => {
  const [customer, setCustomer] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [exchangeRate, setExchangeRate] = useState(83.5);
  const [items, setItems] = useState([{ id: 1, desc: '', qty: 1, price: 0 }]);

  // Handle currency change to set default exchange rate
  const handleCurrencyChange = (e) => {
    const code = e.target.value;
    setCurrency(code);
    const curr = CURRENCIES.find(c => c.code === code);
    if(curr) setExchangeRate(curr.defaultRate);
  };

  const handleAddItem = () => {
    setItems([...items, { id: Date.now(), desc: '', qty: 1, price: 0 }]);
  };

  const handleRemoveItem = (id) => {
    setItems(items.filter(i => i.id !== id));
  };

  const updateItem = (id, field, value) => {
    setItems(items.map(i => i.id === id ? { ...i, [field]: value } : i));
  };

  const currSymbol = CURRENCIES.find(c => c.code === currency)?.symbol || '';

  // Calculations
  const totalForeign = items.reduce((sum, item) => sum + (item.qty * item.price), 0);
  const totalInr = totalForeign * exchangeRate;

  const handleSaveInvoice = () => {
    if(!customer) return toast.error('Please enter customer name');
    toast.success('Multi-currency invoice generated successfully!');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Globe className="text-brand-purple" /> Foreign Currency Invoice</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Create international invoices with automatic INR conversion for accounting.</p>
        </div>
      </div>

      <div className="glass-panel p-8 shadow-neu-light space-y-8">
        
        {/* Settings Header */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white/40 p-6 rounded-2xl border border-gray-100">
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">Customer / Client</label>
            <input type="text" value={customer} onChange={e => setCustomer(e.target.value)} className="w-full px-4 py-2 border rounded-xl" placeholder="International Client Ltd" />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">Billing Currency</label>
            <select value={currency} onChange={handleCurrencyChange} className="w-full px-4 py-2 border rounded-xl bg-white font-bold text-brand-purple">
              {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.code} ({c.symbol})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">Exchange Rate (1 {currency} = ? INR)</label>
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-400">₹</span>
              <input type="number" step="0.01" value={exchangeRate} onChange={e => setExchangeRate(e.target.value)} className="w-full px-4 py-2 border rounded-xl font-mono" />
            </div>
          </div>
        </div>

        {/* Invoice Items */}
        <div>
          <h3 className="font-bold text-brand-navy mb-4 border-b border-gray-200 pb-2">Invoice Items</h3>
          
          <div className="space-y-3">
            <div className="grid grid-cols-12 gap-4 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
              <div className="col-span-6">Description</div>
              <div className="col-span-2 text-center">Qty</div>
              <div className="col-span-2 text-right">Unit Price ({currency})</div>
              <div className="col-span-2 text-right">Total ({currency})</div>
            </div>

            {items.map((item, index) => (
              <div key={item.id} className="grid grid-cols-12 gap-4 items-center bg-white/60 p-2 rounded-xl border border-gray-100 group">
                <div className="col-span-6">
                  <input type="text" value={item.desc} onChange={e => updateItem(item.id, 'desc', e.target.value)} placeholder="Service or Product..." className="w-full px-3 py-2 border-none bg-transparent outline-none focus:ring-1 focus:ring-brand-purple rounded" />
                </div>
                <div className="col-span-2">
                  <input type="number" min="1" value={item.qty} onChange={e => updateItem(item.id, 'qty', Number(e.target.value))} className="w-full px-3 py-2 text-center border-none bg-transparent outline-none font-bold" />
                </div>
                <div className="col-span-2 relative">
                  <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-sm">{currSymbol}</span>
                  <input type="number" min="0" value={item.price} onChange={e => updateItem(item.id, 'price', Number(e.target.value))} className="w-full pl-6 pr-2 py-2 text-right border-none bg-transparent outline-none" />
                </div>
                <div className="col-span-2 text-right font-bold flex items-center justify-end gap-2 pr-2">
                  <span>{currSymbol}{(item.qty * item.price).toFixed(2)}</span>
                  {items.length > 1 && (
                    <button onClick={() => handleRemoveItem(item.id)} className="text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={14}/></button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button onClick={handleAddItem} className="mt-4 text-sm font-bold text-brand-purple flex items-center gap-1 hover:underline">
            <Plus size={14} /> Add Line Item
          </button>
        </div>

        {/* Totals Section */}
        <div className="flex justify-end pt-6 border-t border-gray-200">
          <div className="w-full max-w-md bg-brand-navy/5 p-6 rounded-2xl border border-brand-navy/10 space-y-3">
            
            <div className="flex justify-between items-center text-sm font-semibold text-gray-600">
              <span>Total in {currency}</span>
              <span className="text-xl font-bold text-brand-navy">{currSymbol}{totalForeign.toFixed(2)}</span>
            </div>
            
            <div className="flex justify-between items-center text-xs text-brand-purple pb-3 border-b border-gray-200">
              <span>Conversion Rate</span>
              <span>1 {currency} = ₹{Number(exchangeRate).toFixed(2)}</span>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="text-sm font-bold text-gray-600 uppercase tracking-widest">Base Value (INR)</span>
              <span className="text-3xl font-black text-green-600 flex items-center"><IndianRupee size={24}/> {totalInr.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
            </div>

            <p className="text-[10px] text-gray-400 text-right mt-2 italic">* INR value is used internally for accounting & taxation.</p>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex justify-end gap-3 pt-6">
          <button className="px-6 py-3 bg-white border border-gray-200 text-brand-charcoal font-bold rounded-xl hover:bg-gray-50 transition-all">Preview PDF</button>
          <button onClick={handleSaveInvoice} className="px-6 py-3 bg-brand-navy text-white font-bold rounded-xl hover:bg-brand-purple transition-all shadow-neu-dark flex items-center gap-2">
            <Save size={18} /> Generate Invoice
          </button>
        </div>

      </div>
    </div>
  );
};

export default MultiCurrencyInvoice;
